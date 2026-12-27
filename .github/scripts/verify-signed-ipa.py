#!/usr/bin/env python3
"""Verify the exact locally exported distribution IPA; do not execute or publish it."""
import datetime
import hashlib
import os
from pathlib import Path
import plistlib
import subprocess
import sys
import tempfile

def require(condition, reason):
    if not condition:
        raise SystemExit("Verification failed: " + reason)

def cmd(*args):
    proc = subprocess.run(args, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    require(proc.returncode == 0, f"{Path(args[0]).name} rejected the artifact")
    return proc.stdout, proc.stderr

def digest(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for block in iter(lambda: f.read(1024 * 1024), b""):
            h.update(block)
    return h.hexdigest()

export_dir, expected_bundle, expected_version = sys.argv[1:]
team = os.environ.get("EXPECTED_TEAM_ID")
require(bool(team), "expected signing team is missing")
ipas = sorted(Path(export_dir).glob("*.ipa"))
require(len(ipas) == 1, "expected exactly one IPA")
ipa = ipas[0]
with tempfile.TemporaryDirectory(prefix="verify-ipa-", dir=os.environ["RUNNER_TEMP"]) as tmp:
    # This is our own local export from the trusted archive, not an external/untrusted ZIP.
    cmd("/usr/bin/ditto", "-x", "-k", str(ipa), tmp)
    apps = list(Path(tmp).glob("Payload/*.app"))
    require(len(apps) == 1, "expected exactly one application bundle")
    app = apps[0]
    info = plistlib.loads((app / "Info.plist").read_bytes())
    require(info.get("CFBundleIdentifier") == expected_bundle, "wrong bundle identifier")
    require(info.get("CFBundleShortVersionString") == expected_version, "wrong version")
    require(info.get("CFBundleVersion") == os.environ["GITHUB_RUN_NUMBER"], "wrong build number")
    require(info.get("CFBundlePackageType") == "APPL", "wrong package type")
    require("iPhoneOS" in info.get("CFBundleSupportedPlatforms", []), "not an iOS device build")
    executable = app / info["CFBundleExecutable"]
    require(executable.is_file(), "app executable missing")
    # Verify resource seals, all nested code and the issuing Apple signing chain.
    cmd("/usr/bin/codesign", "--verify", "--strict", "--deep", "--verbose=2", "-R=anchor apple generic", str(app))
    metadata, diagnostic = cmd("/usr/bin/codesign", "--display", "--verbose=4", str(app))
    lines = (metadata + diagnostic).decode(errors="replace").splitlines()
    require(any(s == "TeamIdentifier=" + team for s in lines), "unexpected code-signing team")
    require(any(s.startswith(("Authority=Apple Distribution:", "Authority=iPhone Distribution:")) for s in lines), "not an Apple distribution identity")
    # Deep validation covers embedded structured code; explicitly verify remaining Mach-O files too.
    magics = {bytes.fromhex(val) for val in ("feedface", "cefaedfe", "feedfacf", "cffaedfe", "cafebabe", "bebafeca", "cafebabf", "bfbafeca")}
    native = 0
    for p in app.rglob("*"):
        if not p.is_file() or p.is_symlink():
            continue
        with p.open("rb") as f:
            magic = f.read(4)
        if magic not in magics:
            continue
        cmd("/usr/bin/codesign", "--verify", "--strict", str(p))
        native += 1
    require(native >= 1, "no signed Mach-O executable found")
    raw, _ = cmd("/usr/bin/codesign", "--display", "--entitlements", ":-", str(app))
    entitlement = plistlib.loads(raw)
    require(entitlement.get("application-identifier") == team + "." + expected_bundle, "unexpected application identity entitlement")
    require(entitlement.get("com.apple.developer.team-identifier") == team, "unexpected team entitlement")
    require(entitlement.get("get-task-allow", False) is False, "debuggable distribution binary")
    require(entitlement.get("com.apple.security.get-task-allow", False) is False, "debuggable distribution binary")
    dangerous = {"platform-application", "task_for_pid-allow", "run-unsigned-code", "dynamic-codesigning",
                 "com.apple.security.cs.disable-library-validation", "com.apple.security.cs.allow-unsigned-executable-memory"}
    require(not any(v and (k.startswith("com.apple.private.") or k in dangerous) for k, v in entitlement.items()), "unexpected powerful entitlement")
    profile_path = app / "embedded.mobileprovision"
    require(profile_path.is_file(), "embedded distribution provisioning profile missing")
    profile_raw, _ = cmd("/usr/bin/security", "cms", "-D", "-i", str(profile_path))
    profile = plistlib.loads(profile_raw)
    require(team in profile.get("TeamIdentifier", []), "wrong provisioning team")
    profile_entitlements = profile["Entitlements"]
    require(profile_entitlements.get("application-identifier") == team + "." + expected_bundle, "wrong provisioning application")
    require(profile_entitlements.get("get-task-allow", False) is False, "debug entitlement in provisioning profile")
    require(not profile.get("ProvisionedDevices") and not profile.get("ProvisionsAllDevices"), "not an App Store distribution profile")
    expiry = profile.get("ExpirationDate")
    require(expiry is not None and expiry.replace(tzinfo=datetime.timezone.utc) > datetime.datetime.now(datetime.timezone.utc), "provisioning profile expired")
    # Only public app identifiers, digests and non-sensitive capability names are printed.
    summary = [
        "Signed binary verification PASSED",
        f"Source commit: {os.environ['GITHUB_SHA']}",
        f"Bundle: {expected_bundle} {expected_version} ({info['CFBundleVersion']})",
        "Apple distribution chain / strict seals / nested code / team / profile / non-debuggable: passed",
        f"Verified Mach-O files: {native}",
        "Entitlement keys: " + ", ".join(sorted(entitlement)),
        f"IPA SHA-256: {digest(ipa)}",
        f"Main executable SHA-256: {digest(executable)}",
        "Local export only; neither the IPA nor signing material was uploaded.",
        "Scope: signature integrity and package identity; not a malware-free certification or final App Store binary."
    ]
    print("\n".join(summary))
    with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as f:
        f.write("\n".join(summary) + "\n")
