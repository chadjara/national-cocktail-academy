# Architecture decision records

Short records of decisions that are expensive to reverse. Each one says what we decided, why, and
what it costs us. Add a new record instead of rewriting an accepted one; mark the old one
**Superseded**.

| #                                            | Decision                                                  | Status                   |
| -------------------------------------------- | --------------------------------------------------------- | ------------------------ |
| [0001](0001-local-first-static-pwa.md)       | Local-first static PWA, no backend                        | Amended by 0009, 0010    |
| [0002](0002-vite-react-router.md)            | Vite + React Router 7 instead of Next.js                  | Accepted                 |
| [0003](0003-indexeddb-with-dexie.md)         | IndexedDB via Dexie, with versioned migrations            | Accepted                 |
| [0004](0004-content-as-typed-files.md)       | Curriculum and specs as typed files, validated at build   | Accepted                 |
| [0005](0005-fsrs-spaced-repetition.md)       | FSRS for spaced repetition                                | Accepted                 |
| [0006](0006-unverifiable-certificates.md)    | Certificates are completion certificates, not verifiable  | Accepted                 |
| [0007](0007-strict-csp.md)                   | Strict Content Security Policy from build-time hashes     | Accepted                 |
| [0008](0008-dependency-majors.md)            | Pin proven major versions; upgrade deliberately           | Accepted                 |
| [0009](0009-native-ios-capacitor.md)         | Native iOS app via Capacitor, built and signed in CI      | Accepted                 |
| [0010](0010-app-only-distribution.md)        | App-only distribution: no public website                  | Accepted                 |
| [0011](0011-curriculum-from-library-data.md) | Courses authored; drills generated from Library specs     | Accepted                 |
| [0012](0012-exams-and-scenarios.md)          | Course exams from course content; RS branching scenarios  | Accepted                 |
| [0013](0013-backup-and-certificate-files.md) | Backup files and the on-device certificate PDF            | Accepted                 |
| [0014](0014-imagery.md)                      | Verified photos, spec-drawn illustrations, all bundled    | Partly superseded (0015) |
| [0015](0015-drink-renders.md)                | Every drink rendered from its own recipe                  | Accepted                 |
| [0016](0016-navigation-motion-logo.md)       | Screen changes, key moments and one logo source           | Accepted                 |
| [0017](0017-focused-program.md)              | A focused program, optional depth, one technique standard | Accepted                 |
| [0018](0018-comfort.md)                      | Text size, focus, quick taps and the clock                | Accepted                 |
| [0019](0019-age-check.md)                    | Asking for age before the app opens                       | Accepted                 |
| [0020](0020-terms-of-use.md)                 | Accepting the Terms of Use on first use                   | Accepted                 |
