import { beforeEach, describe, expect, it, vi } from "vitest";

const { write, share, remove } = vi.hoisted(() => ({
  write: vi.fn<(options: { path: string }) => Promise<{ uri: string }>>(),
  share: vi.fn<() => Promise<object>>(),
  remove: vi.fn<(options: { path: string }) => Promise<void>>(),
}));
vi.mock("@capacitor/filesystem", () => ({
  Directory: { Cache: "CACHE" },
  Filesystem: { writeFile: write, rmdir: remove },
}));
vi.mock("@capacitor/share", () => ({ Share: { share } }));
vi.mock("./platform", () => ({ isNativeApp: () => true }));

import { saveFile } from "./files";

describe("native share cache", () => {
  beforeEach(() => {
    write.mockReset().mockResolvedValue({ uri: "file:///test/cache/file.json" });
    share.mockReset().mockResolvedValue({});
    remove.mockReset().mockResolvedValue(undefined);
  });

  it("preserves the filename but removes the isolated folder after sharing", async () => {
    expect(await saveFile("backup.json", new Uint8Array([1]), "application/json")).toBe(true);
    const path = write.mock.calls[0]?.[0].path;
    if (!path) throw new Error("Missing export path");
    expect(path).toMatch(/^share-[^/]+\/backup\.json$/);
    expect(remove).toHaveBeenCalledWith({
      path: path.split("/")[0],
      directory: "CACHE",
      recursive: true,
    });
    expect(share.mock.invocationCallOrder[0]).toBeLessThan(remove.mock.invocationCallOrder[0] ?? 0);
  });

  it("removes temporary plaintext even when sharing or writing fails", async () => {
    share.mockRejectedValueOnce(new Error("dismissed"));
    expect(await saveFile("backup.json", new Uint8Array([1]), "application/json")).toBe(false);
    write.mockRejectedValueOnce(new Error("partial write"));
    expect(await saveFile("backup.json", new Uint8Array([1]), "application/json")).toBe(false);
    expect(remove).toHaveBeenCalledTimes(2);
    expect(remove.mock.calls[0]?.[0].path).not.toEqual(remove.mock.calls[1]?.[0].path);
  });
});
