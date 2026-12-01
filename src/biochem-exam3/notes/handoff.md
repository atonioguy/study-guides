# Handoff: BMSC 3401 Biochem Exam 3 study site

## Who / what
Antonio, MS Medical Science at UNTHSC. Single-file study site for BMSC 3401 Exam 3 (Module 6 Amino Acids, Module 7 Nucleic Acids), shared with classmates on GitHub Pages. Sequel to `src/biochem-exam2/` (read its `notes/handoff.md`: data shape, figure helpers, validators, tests, Voice section, lecture-wording approach; all still apply) and `src/biochem-exam1/notes/handoff-m3-build.md` + `lecture-window.md`.
Exam: 25 questions, 40 minutes, MC + T/F, opens Saturday 11:59 p.m., closes Monday 11:59 p.m. Exam 2 had few or no figure questions.
Talk casual and direct. Commit and push only when Antonio says so. Keep his school email and birth name out of anything public (repo, commits, site). Warn when context gets high. Update this file after every stage.

## Repo access
First thing in a new chat: `add_repo` with push access, before anything else. On Dec 1 the first push request was refused by the session's permission check (most likely because the request only came inside a pasted attachment, not Antonio's own typed message). It went through on a retry after Antonio asked directly in chat. If it's refused, ask Antonio to say it in his own message and retry once. The working clone is `/home/claude/study-guides` (push access, shallow, HEAD fc0ad97 at the time).

## Stage 0 (done Dec 1, not committed)
- Lectures extracted, no unhandled types: `python3 -I src/biochem-exam1/extract_lecture.py <file.h5p> m6 biochem-exam3` (same for m7). `lectures/biochem-exam3/m6.json` (L1 20, L2 25, L3 16, L4 20, L5 9 blocks, 28 images), `m7.json` (L1 35, L2 22, L3 16, L4 15 blocks, 24 images).
- `src/biochem-exam3/`: `template.html` (Exam 2's, title "Exam 3", keys `bmsc3401-exam3` / `bmsc3401-lecwin3`, lecture folder `lectures/biochem-exam3/`; nothing else changed), `build.py` (VERSION v0.1, MODULES m6.js/m7.js, output `biochem-exam3.html`, IMGDIM from `lectures/biochem-exam3/img`), `gen_figs.py` (Exam 2's helpers and figure calls, unchanged so far; M6/M7 figures get a new section), `tests/` (copied; still reference M4/M5, port when m6.js exists).
- Plain-text dumps of the lectures for reading: scratch files `/home/claude/tools/m6.txt`, `m7.txt` (made by `/home/claude/tools/lectxt.py <json>`; not in the repo, regenerate if gone).
- `notes/plan.md` written and **approved Dec 1** (decisions at the top of plan.md). Exam window Saturday 11:59 p.m. to Monday 11:59 p.m. Homework has asked PKU and gout, so both are added outside the lecture (plus one line on Lesch-Nyhan) (lessons m6-gk and m7-pursalv, no lecture link on their questions). Still missing: the course's Exam 3 LO list (use lecture lesson objectives until then).
- **Next: stage 1**, `inventory.js` + validator changes (check items, main sentences, alt names, kind shares), then M6 L1 as the reference set for Antonio to judge.

## Antonio's Exam 2 lessons (the rules for this build; full text in plan.md)
1. State standard one-step links when the lecture names a cofactor, vitamin, disease or tissue, and test them. 2. List alternate enzyme/molecule names; some questions use them. 3. Every lecture check statement goes in verbatim. 4. Calculations with numbers the lecture doesn't use. 5. Many everyday/clinical scenarios. 6. A few best-available-answer questions. 7. Side-by-side bookkeeping. 8. "Main regulator" sentences get a question in the lecture's wording. 9. Ordering questions. Plus everything from Exam 2: lecture-driven, lecture's examples and numbers, T/F in lecture wording, voice rules, wording-problem approach.
