# 0017. A focused program, optional depth, and one standard per technique

**Status:** Accepted · 2026-12-23. Changes which courses the certificate needs (0006, 0012, 0013).

## Context

A student needed 15 courses, 117 lessons and 15 exams for the certificate, and 49 of those lessons
came before the first cocktail. The owner asked for "a basic essentials place for tools and setup,
then the majority of the training with cocktails and recipes and common and accepted methods".

## Decision

### Three groups of courses

- **Essentials:** one course of 12 short lessons.
- **Core Cocktails:** six courses teaching exactly forty drinks, most-ordered first.
- **Go Deeper:** the six full Foundations courses, Tiki and More Classics. Optional.

The certificate needs the first two groups, 66 lessons and 7 exams, plus the Service Sim.
`listProgramCourses()` is that list, and Today, the progress line, the certificate and the Service
Sim all use it. Nothing was deleted: the app has 131 lessons.

### One written standard per technique

`src/content/standards.ts` holds one standard each for build order, ice, shake, stir, build,
muddle, strain and garnish, with at least three independent sources and a note on where bars vary.
Lessons show it with a `standard` block, so the wording can't drift. What varies is never quizzed.

### Exams always ask what matters

`buildExam` first deals one question on each critical topic a course teaches (checking ID, cutting
someone off, allergens), and in a drink course a recipe, a method and a "what went wrong?". The
rest are dealt across lessons as before.

### Nobody loses anything

`src/content/curriculum/moves.ts` records how 0.8.0 maps onto 0.9.0, and `carryOver`
(`src/lib/db/carry-over.ts`) applies it, in the Dexie v8 upgrade and when a version 1 backup is
read.

- A finished lesson follows its lesson to the new course. An Essentials lesson counts as finished
  if every lesson it condenses was.
- A new exam counts as passed if every old exam it replaces was. This is noted in `meta`
  (`credited-exams`) at the upgrade, and no attempt is ever invented. Working it out later instead
  would let the new, shorter Tiki exam count toward Mint, Herbs & Tropical.
- A passed exam settles its course, even if a lesson has been added to it since.
- The Lemon Drop and the Long Island are new and required. If they would leave a student with more
  to do than before, they're waived (`waived-lessons`).
- Certificates are untouched. One earned before 0.9.0 still says "every course", which was true.

## Consequences

- `moves.ts` is a released migration. Add to it; never edit it.
- Passing the five full Foundations exams after 0.9.0 doesn't count as the Essentials exam.
- A drink moving into or out of the forty changes what the certificate means. Treat it as a
  decision, not an edit; `curriculum.test.ts` lists the forty by name.
