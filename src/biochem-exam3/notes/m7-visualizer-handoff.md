# Handoff: build the M7 visualizer (BMSC 3401 Exam 3, Module 7: Nucleic Acids)

Written Dec 7 2026 at the end of the M6 visualizer chat (shipped as v1.19). You are the chat that builds the Module 7 version. Read this file top to bottom before you write any code.

## 1. What this is for

Antonio (Tonio) is studying for BMSC 3401 Exam 3 at UNTHSC. The study guide site (`atonioguy/study-guides`, page `biochem-exam3.html`, live at https://atonioguy.github.io/study-guides/biochem-exam3.html) already has an **M6 visualizer** tab: an interactive board where you drag real skeletal structures onto enzymes laid out on a body map, watch reactions run, and sort amino acids onto a citric acid cycle diagram. He shares the site with classmates.

The M7 visualizer has the same purpose for Module 7. It should make exam questions feel approachable by letting you *see* the thing the question is about: where atoms come from, what each enzyme does, why a drug or deficiency causes what it causes. Every interaction has to teach a concept the exam tests. Anything that is only decoration is out.

## 2. Ground rules (from Antonio, keep them)

- **Commit and push only when Antonio says so.** For this build, **do not touch the live site at all until he approves.** See section 6 for the local-first workflow.
- Keep his school email and birth name out of everything public (repo, commits, site). Commit with `git -c user.name=Claude -c user.email=noreply@anthropic.com commit` plus the session trailers the system gives you.
- No em dashes in any built file. Each page is standalone, with no external libraries. Bump the version marker (`VERSION` in `src/biochem-exam3/build.py`) when you ship.
- Read `src/biochem-exam3/notes/handoff.md` (site architecture and the M6 visualizer history from v1.10 to v1.19) and `src/biochem-exam3/notes/plan.md` (the content plan, lessons 19 to 32 are M7) before you design anything. `src/biochem-exam3/m7.js` holds the M7 lessons and questions. Stay consistent with their facts and wording.

## 3. What Antonio wants from the UI (learned the hard way on M6)

Each of these points was a correction he made at least once on M6. If you get them right from the start, you save him a dozen rounds of tweaks.

**Content**
- Molecules are drawn as real skeletal structures (bonds, rings, labeled heteroatoms), never as formula text in boxes. Moving a molecule should look like you are moving the molecule itself.
- No distractor pieces. Only what the current step needs appears.
- **Never abbreviate enzyme or molecule names on the board** ("glucose 6-phosphate dehydrogenase", not "G6PD"). Badges like PLP, NAG and ATP are fine as icons, as long as the full name shows in the label or tooltip.
- Exam-relevant detail goes in tooltips and the explanation card, not in banners.
- Say *why*, with a visual where possible. Two examples from M6: a carbon-counting animation shows why acetyl CoA gives net 0 oxaloacetate, and "both" amino acids state which product is glucogenic and which is ketogenic.

**Layout**
- Everything happens on one shared map, with each enzyme in the compartment where it works. The camera pans between steps. M7 needs its own map, not the M6 body map.
- All steps are visible at a glance in a top step bar: groups of pill buttons with a green dot once a step is done. Clicking a step goes straight to it. Clicking a completed step shows its finished frame.
- **The whole UI fits a desktop window with no scrolling** (phones may scroll), and the page never resizes or jitters when you click things.
- In-board text (enzyme names, molecule names) must be big enough to read at desktop size.
- A bottom-right "you are here" mini-map with a zoom-out button. It's small and half opacity until hovered, with the main location label plus a smaller sub-label ("Liver" over "cytosol").
- In map view, hovering a station highlights its step pill and shows a tooltip. Only stations are clickable there; hidden board elements must not swallow clicks.

**Side panel, top to bottom**
- Title and goal.
- A checkbox row: **Hints** (off by default on free-choice boards), then **Tooltips** (desktop only, hidden on `hover:none`, setting saved).
- Tools: Show me, Show all (on free-choice boards it fills the board instantly), Reset.
- The message box, used only for useful feedback, wrong-drop errors and tap explanations. **No chatter**: no "Reacting…", no "Done…", no "Next step is…".
- A key points card.
- When a step finishes, it **stops** on the finished frame, and the key points card shows a **"Next: <step> →"** button. On the next step, the previous step's key points stay visible but greyed out (muted text, dashed border) and labelled "Previous step: …". Leave that card out where it makes no sense (on the sorter, for example).
- Reset clears that step's checkmark and its key points.

**Interaction**
- Hints show a ghost of the next piece sliding to its target, and hovering a "?" or an empty slot says what belongs there and why. Hints that only point somewhere are useless. Explain the chemistry ("glutamate gives 3-phosphoglycerate its amine"), say what has to be built first, and with Hints on, give the exact next move.
- Only things that can be dropped somewhere are draggable. Every molecule, draggable or not, explains itself on click or tap. Desktop gets hover tooltips, mobile gets tap-to-explain. Don't repeat an explanation that is already showing.
- On sorter-style boards, only items already sorted get tooltips; the category boxes themselves get none.
- Show me plays the steps in teaching order. For example, M6 Build makes glutamate first because everything else needs it.
- He dislikes generic "AI vibecoded" styling. Aim for calm, professional and self-explanatory. Use the M6 lab's palette and CSS variables so the two tabs match.

## 4. Suggested M7 content (check it against plan.md and m7.js, then propose it to Antonio before building)

Plan lessons 19 to 32. Each idea below is a step or board, with what it teaches.

**Structure and function (L1)**
1. *Build a nucleotide.* Drag a base, a pentose and a phosphate together. It becomes a nucleoside without the phosphate, then mono, di and triphosphate, with names changing live (adenine → adenosine → AMP/ADP/ATP, deoxy forms). Show the 2' OH difference between ribose and deoxyribose, and that ribonucleotide reductase removes it using NADPH.
2. *Purine or pyrimidine sorter.* Drag A, G, C, T and U into two groups. The ring atom count shows (9 vs 6), purine pairs with pyrimidine, and U appears only in RNA.
3. *Strand builder.* Add nucleotides to a growing chain 5' → 3'. The phosphodiester bond forms and pyrophosphate leaves (`M7_FEEDBACK_IMAGES.nucleotideIncorporation` in m7.js shows the same idea). Pair a complementary antiparallel strand (A-T, C-G, H bonds) and show a percent-composition readout (30% A → 20% G).

**Pentose phosphate pathway (L2)**, cytoplasm, with a liver, adipose and red blood cell context:

4. *Oxidative phase.* G6P on glucose 6-phosphate dehydrogenase (committed, rate limiting) makes NADPH. 6-phosphogluconate dehydrogenase makes a second NADPH plus CO₂, giving ribulose 5-phosphate. Tokens count: 2 NADPH, 1 CO₂ per G6P.
5. *Branch point.* Ribulose 5-P goes to ribose 5-P (isomerase, toward nucleotides) or xylulose 5-P (epimerase). A "cell needs NADPH more than ribose" toggle routes it through transketolase (moves 2 C), transaldolase (moves 3 C) and transketolase. Count carbons as dots like the M6 "Watch why" overlay: 3 C5 ⇌ 2 C6 + C3.
6. *Red blood cell / G6PD deficiency.* NADPH keeps glutathione working. Turn the enzyme off and oxidative stress (fava beans, drugs, infection) leads to hemolysis. Keep it to the plan's approved one-step links.

**Purines (L3)**

7. *PRPP.* Ribose 5-phosphate + ATP (2 phosphoryls) on PRPP synthetase gives PRPP.
8. *Build the purine ring on the sugar.* Atoms arrive from their sources: glycine as one block, glutamine amides, tetrahydrofolate carbons, aspartate, CO₂. The ring ends as IMP. Color-coded atom origins make "where does each atom come from" questions easy.
9. *IMP branch.* IMP + aspartate (GTP) → AMP; IMP + glutamine (ATP) → GMP. Show the feedback arrows.
10. *Salvage vs de novo.* Free base + PRPP → nucleotide (HGPRT for hypoxanthine/guanine), which saves ATP. Break HGPRT to show Lesch-Nyhan; send purines to uric acid via xanthine oxidase, with allopurinol blocking it (gout).

**Pyrimidines (L4)**

11. *Ring first, then sugar.* Glutamine + bicarbonate + 2 ATP on carbamoyl phosphate synthetase II **in the cytosol** (contrast it with M6's carbamoyl phosphate synthetase I in the mitochondrion). Aspartate leads to orotate; orotate + PRPP gives UMP, then UDP and UTP, and UTP + glutamine gives CTP.
12. *Thymidine.* dUMP → TMP needs a tetrahydrofolate carbon. Methotrexate blocks dihydrofolate reductase, so dividing cells can't make TMP.
13. *Purine vs pyrimidine side by side.* A sorter or matching board for ring order, precursor amino acid, first product, carbon donor and regulation.

Twelve or so steps is plenty. Fewer, richer steps beat many thin ones. Group them in the step bar by lecture (Structure, Pentose phosphate, Purines, Pyrimidines).

## 5. How the M6 lab is built (reuse it, don't reinvent it)

The source is `src/biochem-exam3/lab.html`: one self-contained HTML file with inline CSS, an SVG board and vanilla JS. Copy its engine into `src/biochem-exam3/lab7.html` and replace the content. Parts worth keeping:

- **Skeletal structure builder:** `chain`, `ring`, `endg`, `add`, `bond` at bond length L=26, with label trimming. Add the purine and pyrimidine rings and ribose (furanose) with it.
- **Tweens:** `tw`, `along`, `apply`, `ease`, `wait`, with a `FAST` flag for tests. **Camera:** viewBox lerp. The landscape frame is 1100×684; portrait (when `sv.clientWidth<639`) is 500×905.
- **Data-driven steps:** the `STEPS` array (sec, k, t, where, stn, need, ph phases, ex exit paths, park, goal, eq, facts, gate, enz). Special modes include a free-choice build board (`syn`) and a sorter (`sort2`).
- **Panel and flow:** `head()`, `showKP()` with `#res.prev`, `finish()` → `#nextb` → `advance()` / `go()`, `updLoc()` mini-map, `stnTip()` + `peek()` for map view, `tipHTML`/`hoverTip`/`explain`, `canDrag`/`updDrag`, and `qTip()`/`needs()` for useful hints.
- **`fit()`:** reads `--avail` and sizes the stage so everything fits. The side panel has a fixed height to stop jitter.
- **localStorage keys:** prefix them `bmsc3401-exam3-lab7…` so they don't collide with M6 (`bmsc3401-exam3-labhints`, `bmsc3401-exam3-labtips`).
- **Gotchas already hit:**
  - SVG elements ignore `.hidden`, so hide a wrapper instead.
  - `display:flex` overrides `[hidden]` unless you add `[hidden]{display:none!important}`.
  - `opacity:0` elements still catch clicks.
  - Long names need two-line wrapping.
  - Set `dataset.tip` raw (escape only inside attribute strings).
  - The key points card's id is `#res` but its class isn't `.res`.

## 6. Workflow: local first, live only when Antonio approves

**Phase 1: standalone, for Antonio to try**
- Build `src/biochem-exam3/lab7.html` so it works on its own. With no `--avail`, it falls back to `innerHeight`.
- Publish it as a **private claude.ai artifact** for him to play with, and republish the same artifact on each round.
- Don't edit `template.html` or `build.py` yet, and don't commit.

**Phase 2: local preview inside the real study guide (still not committed)**

This is what keeps "fits nicely in the study guide" from turning into round after round of tweaks. Test inside the real host from early on, not just at the end.

- Write a preview script, for example `src/biochem-exam3/tests/preview_m7.py`. It copies the repo to a temp folder and, **in the copy only**:
  - adds `lab7 = rd("lab7.html")` and `const LAB7_SRC=…` to build.py, the same way `LAB_SRC` is added;
  - adds a nav button `<button data-t="lab7" data-l="M7 visualizer">M7 visualizer</button>` after the M6 one, plus a `#lab7host` iframe host;
  - adds `tabs.lab7`, a copy of `tabs.lab` (template.html around line 1758) pointing at the new host and `LAB7_SRC`, and copies the `#labhost`/`body[data-tab=lab]` CSS rules for lab7.
- Then it runs the build in the copy and serves it locally.
- Screenshot `#lab7` with Playwright at 1280×800, 1440×900, 1920×1080 and 390×844, in light and dark themes.
- Check that:
  - nothing scrolls on desktop;
  - the iframe height stays constant while you click through steps;
  - the theme syncs;
  - there's no horizontal scroll on the phone;
  - there are no page errors.
- Keep the iframe host contract exactly as M6 has it: the parent sets `data-theme` on the iframe's `<html>`, sets `--avail` to the window height minus the header minus 14px, dispatches `resize`, and sizes the iframe to `body.offsetHeight`. lab7.html must not depend on anything else from the parent.

**Phase 3: ship, only after Antonio says so**
- Make the same edits for real in `template.html` and `build.py`.
- Add a `lab7_tab()` check to `tests/test_site.py` modeled on `lab_tab()`, and add "lab7" to the header-position loop.
- Update the README row and add a v1.20 note to `notes/handoff.md`. Bump `VERSION`.
- Run the suite with `timeout 590 python3 src/biochem-exam3/tests/test_site.py > /tmp/ts.log 2>&1; grep -E "FAIL|failure\(s\)" /tmp/ts.log` and get 0 failures.
- Then commit and push with `git -c push.negotiate=true push origin HEAD:main`.

## 7. Checks to run before you show Antonio anything

- Play every step with Show me, by hand-dragging, and with Show all and Reset, on desktop and phone sizes.
- Hover every station, slot and molecule: tooltips should say something useful, and the "?" or slot hints should explain the chemistry.
- Look at the screenshots yourself for overlapping labels. On M6 these overlapped: citrulline with the compartment label, a cofactor name with a product, and "inactive" in a confusing spot.
- Check the facts against plan.md and m7.js, and flag anything uncertain to Antonio rather than guessing.
- When you report back, keep it short: what changed, the artifact link or file, and the version. He reads the result, not a narration.
