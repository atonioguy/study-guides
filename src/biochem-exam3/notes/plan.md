# BMSC 3401 Biochem Exam 3 build plan (approved Dec 1)

## Decisions (Dec 1, Antonio)
- Exam window: opens Saturday 11:59 p.m., closes Monday 11:59 p.m. (calendar weekend not given).
- Plan, mix and size approved as written (about 230; 35 / 27 / 18 / 12 / 8).
- All four drills approved.
- One-step links: Antonio wasn't sure, so the recommendations in open question 4 stand (yes: B6, B9, vitamin C/collagen, niacin T/F, N-acetylglutamate, fava beans + glutathione, ALT/AST as names only, cirrhosis → ammonia; no: MSUD, 5-FU, thiamine). Revisit if a homework set, the professor or classmates point at any of the "no" ones.
- Homework so far has asked about PKU and gout, so both are in (Dec 1), outside the lecture and kept to the textbook basics (see lessons 18 and 30). Lesch-Nyhan gets one line in lesson 30 (approved) because it ties the lecture's salvage pathway to gout.
- Course LO list: not given yet; lecture lesson objectives stand in for `los` until it is.
- Borderline calls: as proposed.

Drafted Dec 1 2026 from the two .h5p lectures (Module 6 Amino Acids, Module 7 Nucleic Acids), the Exam 2 build (`src/biochem-exam2/notes/handoff.md`) and Antonio's notes on what Exam 2 actually asked. Nothing past setup is built.

Output: `src/biochem-exam3/` builds `biochem-exam3.html`. Lecture data is in `lectures/biochem-exam3/`.

## Exam facts
- Modules 6 and 7. Opens Saturday 11:59 p.m., closes Monday 11:59 p.m.
- 25 questions, 40 minutes, MC + T/F.
- Exam 2 had few or no figure questions, so figures drop from 40% to a small share.
- **Course LO wording for 6.x and 7.x: still needed** (Exam 2 used the course's exam LO list for `los` titles). Until then the lecture's own lesson objectives stand in.

## What the lectures contain
| Lecture lesson | Blocks | Images |
|---|---|---|
| M6 L1 Structure and Function: From Amino Acid to Protein | 20 | |
| M6 L2 Biosynthesis of Non-Essential Amino Acids | 25 | |
| M6 L3 Catabolism of Proteins | 16 | |
| M6 L4 Amino Acid Degradation Part 1: The Urea Cycle | 20 | |
| M6 L5 Amino Acid Degradation Part 2: Carbon Skeleton Catabolism | 9 | |
| M6 total | 90 | 28 |
| M7 L1 Structure and Function | 35 | |
| M7 L2 Pentose Phosphate Pathway | 22 | |
| M7 L3 Biosynthesis of Purine Nucleotides | 16 | |
| M7 L4 Biosynthesis of Pyrimidine Nucleotides | 15 | |
| M7 total | 88 | 24 |

About 55% of Exam 2's lecture size (325 blocks). The extractor ran clean (no unhandled types). Much of both modules is videos the text tells you to skip past; the text and the checks carry the testable content.

## Guide lessons and their takeaways (32)
Each line is what the lesson leaves you able to do. **Alt** = other names the lesson lists. **Link** = the one-step link the lesson states (rule 1). Confirm or correct.

### M6 L1 Structure and Function
1. m6-aa: An amino acid is an amino group, a carboxyl group and a side chain. Peptide bonds join them, and the side chain sets the properties of the amino acid and the protein.
2. m6-groups: The side-chain groups and what each shares. Nonpolar (aromatic Phe, Tyr, Trp; aliphatic Gly, Ala, Val, Leu, Ile, Pro; sulfur Met) are hydrophobic and pack inside proteins (the hydrophobic effect), except glycine, the simplest, which is nonpolar but hydrophilic. Polar neutral (Ser, Thr; Cys; Gln, Asn). Acidic (Asp, Glu; names end in -ate or -acid, negative). Basic (Lys, Arg, His; positive, His can be uncharged). Ionizable side chains (Asp, Glu, Arg, Lys, His, Tyr, Cys) do acid-base catalysis. **Alt:** aspartic acid/aspartate, glutamic acid/glutamate.
3. m6-levels: Four levels. Primary = sequence, written N to C, set by DNA; one change can change the whole protein. Secondary = H bonds in the backbone, alpha helix (more common) and beta sheet (parallel or antiparallel), many per chain. Tertiary = side-chain weak interactions (H, ionic, disulfide, hydrophobic); many proteins are done here. Quaternary = more than one chain, oligomeric (hemoglobin 4 subunits, collagen 3). Fever denatures proteins. **Link:** denatured = unfolded, so it loses function (ties to the pepsin acid step in L3).
4. m6-products: Amino acids also make nucleotides (purines and pyrimidines), sphingosine (serine), histamine (histidine), thyroxine, epinephrine and melanin (tyrosine), serotonin and NAD⁺ (tryptophan). **Link:** NAD⁺ from tryptophan is why niacin (vitamin B3) need is partly covered by protein; thyroxine = T4. (See open question 4.)

### M6 L2 Biosynthesis of Non-Essential Amino Acids
5. m6-ess: There are no amino acid stores. Non-essential (11) have short pathways, often one enzyme, and are still needed for life, just not in the diet. Essential (9) take 5 to 10 enzymes and can't be made at the rate needed. Conditionally essential ones fall short in injury, illness, stress, growth, childhood, pregnancy. Lecture check: "Non essential amino acids are not required for daily operation of our bodies" is False.
6. m6-nfix: N₂ is inert. Nitrogen fixation (reductase + nitrogenase) makes NH₃, which picks up a proton to NH₄⁺. It costs 8 electrons and 16 ATP per N₂. Humans can't do it (bacteria, fungi, archaea, lightning; legumes via rhizobia). Oxygen is needed for the ATP but inhibits the enzyme, so legumes keep their roots low in O₂.
7. m6-assim: α-Ketoglutarate (citric acid cycle) + NH₄⁺ → glutamate (glutamate dehydrogenase). Glutamate is the amine source for most amino acids. Glutamate + NH₄⁺ → glutamine (glutamine synthetase); glutamine donates its side-chain N and carries nitrogen in the blood. **Alt:** α-KG, 2-oxoglutarate.
8. m6-skel: The carbon skeletons come from two places. Citric acid cycle: α-KG → Glu → Gln, Pro, Arg; oxaloacetate → Asp → Asn. Glycolysis: pyruvate → Ala; PEP + erythrose 4-phosphate → Tyr; 3-phosphoglycerate → Ser → Cys, Gly. Most are one transfer of an amine (aminotransferase). Includes the lecture's 6-item check verbatim. **Alt:** aminotransferase = transaminase. **Link:** erythrose 4-phosphate is a pentose phosphate pathway product (M7 L2).
9. m6-aareg: Control is feedback inhibition by the amino acids themselves, at transcription (more enzyme when more is needed). Scurvy: no vitamin C, no hydroxylation of proline and lysine, no mature collagen. Tetrahydrofolate (from folic acid) is needed for amino acid synthesis, especially fetal nerve development; deficiency → spina bifida; prenatal vitamins, leafy greens. **Link:** folic acid = folate = vitamin B9; scurvy symptoms come from weak collagen (bleeding gums, poor wound healing).

### M6 L3 Catabolism of Proteins
10. m6-turnover: 15 to 20% of adult energy comes from protein, up to 90% right after a protein-heavy meal (excess can't be stored, so it's burned). Protein turnover: 1 to 2% of body protein replaced daily, mostly muscle.
11. m6-digest: Stomach acid denatures protein and activates pepsinogen to pepsin, which cuts polypeptides into fragments. Small intestine: pancreatic proteases trypsin and chymotrypsin make oligopeptides (2 to 10). Peptidases on the intestinal cell surface (most often carboxypeptidase) release single amino acids into transporters. Celiac: gluten is rich in Pro and Gln, resists digestion, inflammation damages the intestinal lining. **Link:** inactive precursor = zymogen.
12. m6-ubq: ATP-independent degradation (lysosomes): blood glycoproteins, extracellular and membrane-associated proteins, long-lived intracellular proteins. ATP and ubiquitin-dependent: most intracellular proteins, short-lived regulatory and misfolded ones. Transmembrane proteins get one ubiquitin, soluble proteins four or more (polyubiquitination). E1 activates, E2 (transferase/conjugating) carries, E3 (ligase) attaches, proteasome degrades. Defects: Angelman syndrome, autosomal recessive juvenile Parkinson disease. Lecture check verbatim.

### M6 L4 The Urea Cycle
13. m6-transam: Step 1, transamination (liver): an amino acid hands its amine to α-KG, giving a keto acid and glutamate. Aminotransferase needs pyridoxal phosphate (PLP). Same reversible reaction that brought nitrogen in. **Link:** PLP is vitamin B6. **Alt:** transaminase, ALT/AST (see open question 4).
14. m6-deam: Step 2, oxidative deamination: glutamate dehydrogenase removes the amine from glutamate as ammonia, giving back α-KG. Glutamate is the central amino acid and glutamate dehydrogenase the central regulatory enzyme of amino acid metabolism (main-regulator sentence, asked in the lecture's wording).
15. m6-nh3: Ammonia (NH₃/NH₄⁺) is toxic and is handled in the liver. High blood ammonia (impaired liver function) → tremors, slurred speech, blurred vision, coma, death, likely by draining α-KG from the citric acid cycle. Extra ammonia travels as glutamine; glutaminase in intestine, kidney and liver releases it. Neonatal glutamine synthetase deficiency → brain damage, organ failure, death. **Link:** liver failure (cirrhosis) → high blood ammonia.
16. m6-urea: Five reactions, two in the mitochondrial matrix, three in the cytosol. 1: CO₂ + NH₄⁺ + 2 ATP → carbamoyl phosphate (carbamoyl phosphate synthetase I, rate limiting, allosteric activator). 2: ornithine + carbamoyl phosphate → citrulline (ornithine transcarbamoylase). 3 to 4: aspartate brings the second N, giving arginine and fumarate (third ATP). 5: arginase splits arginine into urea + ornithine. Arginine is the immediate precursor of urea; fumarate → malate → oxaloacetate → gluconeogenesis; ornithine is regenerated. **Alt:** CPS I, OTC (ornithine carbamoyltransferase), argininosuccinate is the intermediate in steps 3 to 4. **Link:** the allosteric activator is N-acetylglutamate (see open question 4).

### M6 L5 Carbon Skeleton Catabolism
17. m6-skelfate: Every carbon skeleton becomes a citric acid cycle intermediate. Glucogenic (the book says glycogenic) skeletons make carbohydrate: any CAC intermediate ends as new oxaloacetate, pyruvate becomes oxaloacetate by pyruvate carboxylase, and the liver sends extra oxaloacetate to gluconeogenesis. Ketogenic skeletons make acetyl CoA or acetoacetyl CoA → fatty acids or ketone bodies; acetyl CoA entering the cycle uses up an oxaloacetate, so no net glucose.
18. m6-gk: 18 of 20 glucogenic, 14 strictly. 6 ketogenic: Leu and Lys strictly; Trp (acetyl CoA/acetoacetyl CoA vs pyruvate), Ile (acetyl CoA vs succinyl CoA), Phe and Tyr (acetoacetyl CoA vs fumarate) both. The lecture's 10-item check verbatim. **Link:** ketogenic → ketone bodies (Exam 2 L2 content). **PKU (homework):** phenylalanine hydroxylase deficiency, so phenylalanine can't become tyrosine and builds up; tyrosine becomes essential; low-phenylalanine diet (avoid aspartame); newborn screening. No lecture block, so these questions have no lecture link.

### M7 L1 Structure and Function
19. m7-na: Nucleic acids are polynucleotides joined by phosphodiester linkages (5' of one sugar to 3' of the next), with a 5' end and a 3' end.
20. m7-rna: RNA is single stranded with A, U, C, G; genetic material for some viruses. mRNA carries DNA's information out of the nucleus, rRNA makes up the ribosome and binds mRNA, tRNA brings amino acids onto the growing chain. The five-item check verbatim.
21. m7-dna: DNA is double stranded, H bonds between bases, antiparallel, complementary (A-T, C-G), carries the genetic code. Writing the complementary strand (the lecture's own exercise, with new sequences).
22. m7-nt: Nucleotide = base + pentose + phosphate; without the phosphate it's a nucleoside. Mono, di, tri. Nucleic acids are built from 5' triphosphates and keep one phosphate per nucleotide. Nucleotides also serve as energy (ATP), cofactors (NAD⁺) and signals (cAMP, GTP, GDP). 2' carbon has an OH in ribose, not in deoxyribose; ribonucleotide reductase removes it using NADPH. Bases absorb UV at 250 to 270 nm, so sunlight is mutagenic.
23. m7-purpyr: Purines (A, G) are the larger molecule, two rings, 9 atoms. Pyrimidines (C, T, U) are smaller, one 6-atom ring. A purine pairs with a pyrimidine. The seven-item check verbatim.
24. m7-names: Base (adenine), nucleoside (+ sugar: adenosine, thymidine; deoxy- for deoxyribose), nucleotide (+ phosphate: AMP, TDP). **Alt:** this lesson is the name list.

### M7 L2 Pentose Phosphate Pathway
25. m7-ppp: Two jobs: NADPH (mostly for fatty acid synthesis) and ribose for nucleotides. Also called the hexose monophosphate shunt. All in the cytoplasm, most active in liver, adipose, mammary gland and rapidly dividing cells (bone marrow). 3 G6P → 3 CO₂ + 3 pentoses, which go to nucleotides or are rearranged to 2 G6P + 1 G3P. **Alt:** phosphogluconate pathway.
26. m7-ox: Oxidative phase, three irreversible steps. G6P dehydrogenase (first, committed, rate limiting) makes NADPH; 6-phosphogluconate; 6-phosphogluconate dehydrogenase does an oxidative decarboxylation (second NADPH, CO₂) → ribulose 5-phosphate. Net: G6P + 2 NADP⁺ + H₂O → ribulose 5-P + 2 NADPH + 2 H⁺ + CO₂. Dehydrogenation = oxidation. **Alt:** G6PD.
27. m7-g6pd: G6PD is the regulating point, controlled by NADPH feedback (NADP⁺ availability). The PPP is red blood cells' only NADPH source, which protects them from oxidative damage. G6PD deficiency → acute hemolysis, hemolytic anemia. Main-regulator sentence in the lecture's wording. **Link:** attacks are set off by oxidative stress (fava beans, some drugs, infection); NADPH keeps glutathione working (see open question 4).
28. m7-nonox: Non-oxidative phase, reversible. Ribulose 5-P → xylulose 5-P (epimer) or ribose 5-P (isomer, ribose-5-phosphate ketoisomerase); R5P goes to nucleotides. When the cell needs NADPH more than nucleotides: transketolase (2 C, ketose donor to aldose acceptor), transaldolase (3 C), transketolase. 3 C5 ⇌ 2 C6 + C3 (2 F6P + G3P), linking the PPP to glycolysis. **Alt:** ribose-5-phosphate isomerase, phosphopentose isomerase.

### M7 L3 Purines
29. m7-pur: De novo needs amino acids, ribose, CO₂, NH₃. R5P + 2 phosphoryls from ATP → PRPP (PRPP synthetase). The purine ring is built on the ribose over 10 steps → IMP (inosinate). Glutamine gives amino groups, glycine is the precursor of all purines (step 2), tetrahydrofolate gives the carbons. IMP + aspartate (GTP) → AMP; IMP + glutamine (ATP) → GMP; then di- and triphosphates and deoxy forms. The three-item check verbatim. **Alt:** PRPP = 5-phosphoribosyl-1-pyrophosphate; IMP = inosine monophosphate = inosinate.
30. m7-pursalv: Salvage, mainly in the liver, supplies brain and blood cells and saves ATP. Main route: free base + PRPP → nucleotide + PPi (adenine → AMP, guanine → GMP, hypoxanthine → IMP). Minor route: nucleoside + ATP. Parasites rely on salvage alone, so salvage is an antiparasitic target. Regulation: PRPP concentration (set by R5P supply) is the primary site; AMP and GMP feed back on IMP synthesis. Anticancer drugs block tetrahydrofolate formation. Main-regulator sentence in the lecture's wording. **Link:** tetrahydrofolate comes from folate (B9), so this is the same molecule as M6's spina bifida lesson. **Gout (homework):** purines are broken down to uric acid (via xanthine oxidase); too much uric acid forms crystals in joints (gout); allopurinol blocks xanthine oxidase; purine-rich food (red meat, organ meat, seafood) and alcohol raise it. One line (approved): Lesch-Nyhan syndrome is a salvage enzyme defect (HGPRT), so purines are broken down instead of salvaged and uric acid rises. No lecture block, so these questions have no lecture link.

### M7 L4 Pyrimidines
31. m7-pyr: Ring first, then onto PRPP. Glutamine + bicarbonate + 2 ATP → carbamoyl phosphate (CPS II, cytosol; CPS I is the mitochondrial urea-cycle enzyme, separate pools). Aspartate is the precursor of all pyrimidines (step 2). Five steps → orotate; orotate + PRPP → UMP → UDP → UTP. UTP + glutamine (ATP) → CTP. UMP → dUMP (ribonucleotide reductase) → TMP → TDP → TTP. Salvage: few free bases; nucleosides (uridine, cytidine, thymidine, deoxycytidine) are phosphorylated by ATP. Regulation: PRPP, UMP feedback. Methotrexate blocks dihydrofolate reductase → no tetrahydrofolate → no TMP in dividing cells. **Alt:** DHFR, dTMP = thymidylate.
32. m7-pvp: Purine vs pyrimidine side by side: ribose source (same), precursor amino acid, ring order, first product, carbon donor, CPS II, feedback, drug. The two lecture checks verbatim. Also CPS I vs CPS II (location, N source, pathway).

## The nine Exam 2 lessons, applied

### 1. One-step links (lesson states it, a question tests it)
Approved list in the lessons above. Questions on these say only the one step, e.g. "Pyridoxal phosphate, required by aminotransferases, is a form of vitamin B6" (T), "A woman planning pregnancy is told to take vitamin B9. This supports..." Count: about 12 questions.

### 2. Other names
Each lesson lists the common alternates (marked **Alt** above). About 15 questions put an alternate name in the stem or the right option: transaminase, glycogenic, hexose monophosphate shunt, G6PD, CPS I/II, OTC, inosinate, 5-phosphoribosyl-1-pyrophosphate, phosphopentose isomerase, thymidylate, aspartic acid, ubiquitin ligase.

### 3. Every lecture check, word for word
38 MC/T-F check items (M6: L1 b14; L2 b8, b23 ×6; L3 b10; L4 b4; L5 b7 ×10. M7: L1 b12 ×5, b33 ×7; L3 b5, b11 ×3; L4 b13 ×2). Each becomes a question with the lecture's stem and options. Fill-in-the-blank and drag-and-drop checks (M6 L1 b4, b9; L2 b16; L4 b12, b18; L3 b14; M7 L1 b17; L2 b12, b20; L4 b4, b10) become questions built from their completed sentences, about 25 more. Tagged `chk`; a validator fails if any check item has no question. M7 L3 b11's second item has no question text in the lecture ("It is the precursor for all purine rings"): stem supplied as "What is the value of Glycine in purine synthesis?".

### 4. Calculations with new numbers (`calc`, about 25)
The lecture works these; questions use numbers it doesn't:
- N₂ fixation: 8 e⁻ and 16 ATP per N₂ → per NH₃ (8 ATP), for 3 N₂, etc.
- Urea: 3 ATP per urea (the lecture's count), 2 N per urea (one from NH₄⁺, one from aspartate) → urea from n amino groups, ATP for n urea.
- PPP oxidative: 2 NADPH + 1 CO₂ per G6P → for 5 G6P, CO₂ lost from 4 G6P, carbon in vs out.
- PPP non-oxidative: 3 C5 ⇌ 2 C6 + C3 → 6 C5 or 9 C5; carbon counts on each transketolase/transaldolase step.
- Purine 9 atoms (6 + 5 - 2 shared), pyrimidine 6.
- Complementary strand and base pairing (A-T, C-G), including percent composition (if 30% A, G is 20%) as the one-step extension.
- Phosphates: ATP vs AMP; two phosphates leave as the leaving group when a 5' triphosphate is added, one stays per nucleotide (so "how many phosphates stay in a strand of n nucleotides" uses the lecture's one-per-nucleotide rule, nothing about the ends).
- Protein turnover 1 to 2% per day applied to a given body protein; oligopeptide length 2 to 10.
- Counting: 11/9 essential, 18/14/6/2 glucogenic-ketogenic.

### 5. Scenarios (`scn`, about 60, the biggest group)
Everyday and clinical cases answered with a lecture fact. Planned set (each one or more questions):
protein shake after the gym (digestion order, protein as fuel); turkey dinner and sleepiness (Trp → serotonin); a fever of 104 °F (denaturation); a sailor with bleeding gums (vitamin C, collagen); a pregnant patient and prenatal vitamins (folate, spina bifida); a celiac patient eating bread (Pro/Gln in gluten); a patient with liver cirrhosis, tremors and slurred speech (ammonia, urea cycle, α-KG); a newborn with very high ammonia (urea cycle / CPS I / glutamine synthetase deficiency); a high-protein diet (more urea, more amino groups to dump); a 3-day fast (muscle protein → glucogenic skeletons → gluconeogenesis; fumarate → oxaloacetate); a keto dieter choosing leucine/lysine; a G6PD-deficient student with dark urine after fava beans (if the link is approved); a cancer patient on methotrexate (DHFR, TMP); an antiparasitic drug that blocks salvage; a sunburn (UV 250 to 270 nm, DNA damage); a soda with high-fructose corn syrup (fatty liver; lecture Fun Fact); a farmer planting legumes (nitrogen fixation); a misfolded protein in a cell (ubiquitin); a rapidly growing tumor or bone marrow (PPP, nucleotides); a child's growth spurt (conditionally essential); a vegetarian missing an essential amino acid; a lab that knocks out a regulator (AMP/GMP feedback, PRPP).

### 6. Best available answer (`best`, about 8)
The correct option is the closest one, not the textbook phrase. E.g. "Which describes glycine?" with no "nonpolar and hydrophilic" choice, only "hydrophilic"; a PPP question whose choices lack "NADPH and ribose" so "NADPH" is the answer; urea cycle location without "both", so "mitochondria" for step 1.

### 7. Bookkeeping side by side (part of `calc`)
Lesson tables, two or three columns (390 px rule), with questions on each cell:
- PPP oxidative vs non-oxidative: reversible?, enzymes, products, NADPH made.
- PPP when the cell needs NADPH vs when it needs ribose: what runs, what comes out.
- Urea cycle: mitochondrial steps vs cytosolic steps, ATP used, N in, products.
- Transamination vs oxidative deamination: enzyme, cofactor, what happens to the N, products.
- CPS I vs CPS II.
- Purine vs pyrimidine synthesis.
- ATP-independent vs ubiquitin-dependent degradation.
- Nucleobase vs nucleoside vs nucleotide.

### 8. Main-regulator sentences (`main`, lecture wording)
- Glutamate dehydrogenase is the central regulatory enzyme (M6 L4 b11).
- CPS I is the rate-limiting step of the urea cycle, regulated by an allosteric activator (M6 L4 b16).
- G6P dehydrogenase is the regulating point of the PPP; negative feedback with NADPH (M7 L2 b11).
- The primary regulation site of purine synthesis is PRPP concentration, controlled by R5P availability; AMP and GMP inhibit IMP synthesis (M7 L3 b13).
- UMP feedback for pyrimidines (M7 L4 b12).
- Amino acid synthesis is controlled by feedback inhibition at transcription (M6 L2 b22).
Each gets at least one question in the lecture's wording.

### 9. Ordering (`ord`, about 10)
Protein structure levels; protein digestion (stomach → pancreatic proteases → brush-border peptidases); E1 → E2 → E3 → proteasome; urea cycle (carbamoyl phosphate → citrulline → arginine → urea + ornithine); N₂ → NH₃ → glutamate → glutamine; G6P → 6-phosphogluconate → ribulose 5-P → ribose 5-P → PRPP; IMP → AMP → ADP → ATP; carbamoyl phosphate → orotate → UMP → UDP → UTP → CTP; UMP → dUMP → TMP; size order (pyrimidine < purine). Options are full orders ("A → C → B → D"), `fixed:true`.

## Questions: size and mix
Exam 2: about 40% figure, 40% example, 20% why, 243 total. For Exam 3:

| kind | share | about | what |
|---|---|---|---|
| ex | 35% | 80 | lecture facts, its examples and numbers, T/F in its wording, checks verbatim, alt names, main-regulator sentences |
| scn | 27% | 62 | everyday and clinical scenarios |
| calc | 18% | 40 | calculations with new numbers, side-by-side bookkeeping, ordering |
| why | 12% | 28 | why a fact is so (one step, lecture's reason) |
| fig | 8% | 18 | unlabeled figure with a blank (urea cycle, PPP, purine/pyrimidine builds, nucleotide parts) |
| total | | about 230 | M6 about 130, M7 about 100 |

`kind` stays one value per question. The other rules are tags (`t:["chk","link","alt","main","best","ord"]`), internal like `kind` and `inv`, never shown. Every core item still gets at least one question; scenarios and calcs come on top. About a quarter T/F, half of those false.

Mock: 25 questions, 40 min: 9 ex, 7 scn, 4 calc, 3 why, 2 fig, split across M6/M7 (M6 13, M7 12, alternating which gets the extra), unseen first, then oldest. 230 gives 9 mocks before repeats.

## Inventory
`inventory.js` as in Exam 2: per lesson, takeaway, core items with lecture block refs, side items. New fields: `alt:[...]` and `link:"..."` on items, and the list of check items and main-regulator sentences. `validate_inv.js` additionally fails if a check item has no `chk` question, a `main` sentence has no `main` question, an item with `alt` has no question using an alternate somewhere in the lesson, or the bank's kind shares drift more than 5 points from the table.

### Side content (no questions)
M6: protein-level analogy (letters to paragraph), turkey sleepiness "or so they claim" beyond Trp → serotonin, the Nobel Prize, legume compartment detail beyond "O₂ inhibits the enzyme", histamine hormone/neurotransmitter debate, the optional "make each amino acid" video, rare other N-removal routes. M7: H6P dehydrogenase and cortisone/cortisol (Fun Fact), the lactone intermediate, details of the 10 purine and 5 pyrimidine steps, the non-oxidative video detail beyond the summary, carbon numbering direction, other phosphate positions.
Borderline, my call: HFCS → fatty liver is core (one scenario; it ties PPP/glycolysis to VLDL from Exam 2). Celiac is core. Angelman / juvenile Parkinson's get one T/F. Nobel Prize is side.

## Lecture wording problems (answer keys follow the lecture; questions written so both readings give the same answer)
M6
- L1: disulfide bonds "aka salt bridges" (salt bridges are ionic). Ask only that disulfide bonds come from cysteine and stabilize structure.
- L1: glycine listed as nonpolar, then "often lumped" into polar neutral. Ask what the lecture's list says: nonpolar and hydrophilic.
- L1: beta sheets form "between polypeptides on a side chain" (means the same chain).
- L2: text says 11 non-essential including arginine and tyrosine; the lecture's own table puts arginine under essential ("semiessential"). Don't ask arginine's category; tyrosine is safe as non-essential in both.
- L2: "Alamine" for alanine.
- L2 b15 and L4 b4: α-KG + NH₄⁺ by glutamate dehydrogenase called a "transamination" (it's a reductive amination). The L4 check's answer is Transamination; keep it verbatim, don't write other questions that depend on the name of the GDH assimilation reaction.
- L2: tyrosine from PEP + erythrose 4-phosphate (in humans tyrosine is made from phenylalanine). Ask only the lecture's branch point (glycolysis).
- L2 check: scurvy placed under the citric acid cycle (through proline from α-KG). Keep verbatim; scenarios ask about vitamin C and collagen, not the pathway.
- L3: pH and "catalase activity" for pepsin (means catalytic). "Pepsinogen in higher pH" is fine.
- L4: transamination said to happen "in the liver" (also muscle and elsewhere). Ask "the lecture's location" only as the check blank does; scenarios don't hinge on it.
- L4: urea cycle ATP given as 3 (2 + 1; the third ATP goes to AMP + PPi, which many sources count as 4 high-energy bonds). Calcs say "ATP molecules", never "high-energy phosphate bonds".
- L4 b16: "allosteric activator" unnamed (N-acetylglutamate). Only named if open question 4 approves it.
M7
- L1 check: "Which RNA is responsible for transcription of DNA?" answer mRNA (mRNA is the product of transcription). Keep verbatim; other questions ask "which RNA carries DNA's information out of the nucleus".
- L1 check: "RNA is always single stranded in eukaryotic cells" True. Keep verbatim; no other question leans on it.
- L1: "mono-, di-, or tri-nucleotide depending on if there is one, two, or three nucleotides" (means phosphates; mono-, di-, triphosphate).
- L1: in DNA a purine binds "Thymine, Uracil, or Cytosine" (no uracil in DNA).
- L1: "deoxygenated" for the ribonucleotide reductase step (it's a reduction removing the 2' OH). Questions say "remove the oxygen at the 2' carbon" as the lecture does.
- L3 b12: "Guanine + PRPP → AMP + PPi" (should be GMP). Ask guanine → GMP only through the sentence before it ("free purine + PRPP → purine mononucleotide"), or not at all.
- L3 b11: second check item has no stem (supplied, see rule 3).
- L4 b13 check: "the important of carbamoyl phosphate synthetase II" as the difference. Keep verbatim.
- L2: "H5P", "cortizone" (Fun Fact, side content anyway). "mammory", "dihydroflate".

## Figures (few)
About 18 `fig` questions from about 6 base figures in `gen_figs.py` (keep its helpers, new M6/M7 section): urea cycle (mitochondria/cytosol split, numbered blanks), PPP oxidative ladder + non-oxidative carbon shuffle, purine build on PRPP, pyrimidine build then PRPP, nucleotide parts (base, sugar, phosphate, 2'/3'/5'), purine vs pyrimidine rings. No masked lecture images. Lessons use lecture images directly (credit "Lecture figure, Lesson N.").

## Drills (proposed, small tools under Exam 2's rule: one picture, one or two controls, one-line prompt)
1. Urea cycle step-through: Step/Back, the matrix/cytosol line, ATP and nitrogen tallies only on the steps that use them.
2. PPP mode switch: "Cell needs NADPH" / "Cell needs ribose", the pathway lights the branch that runs and tallies NADPH, CO₂, R5P from 3 G6P.
3. Purine vs pyrimidine build: one toggle, the two builds side by side (ring on ribose vs ring first), donors light up per step.
4. Glucogenic/ketogenic map: tap an amino acid, its skeleton's entry point into the cycle lights, with "glucose", "ketone bodies" or both.
Each carries `inv` refs and stays inside lecture scope. Proposing all four; cut any you don't want.

## Build stages (tests after each, `notes/handoff.md` updated after each)
0. Setup (done Dec 1): lectures extracted, template/build/gen_figs/tests copied and renamed. Tests still reference M4/M5 and get ported when M6 exists.
1. `inventory.js` + validator changes. Report counts.
2. M6 L1 as the reference set (lessons + questions + any figure), for Antonio to judge voice and question style before the rest.
3. M6 L2 to L5. 4. M7 L1 to L4.
5. Figures not made along the way.
6. Mock builder with the new kinds, drills, test_site port (M6/M7, new block counts), full pass at 1280 and 390, voice read, VERSION bump.
Commit and push only on Antonio's word.

## Open questions for Antonio
1. Exam dates (open and close).
2. The course's Exam 3 LO list (exact wording for 6.x and 7.x), and whether any LO is a team activity with no lecture content (like 5.5).
3. Mix and size: about 230 questions, 35 / 27 / 18 / 12 / 8 (ex / scn / calc / why / fig). OK, or shift?
4. One-step links that go a little further. My recommendation in brackets:
   - PLP = vitamin B6 [yes]; folate = vitamin B9 [yes]; vitamin C → collagen symptoms [yes].
   - NAD⁺ from tryptophan → niacin (B3) [yes, one T/F].
   - CPS I's allosteric activator is N-acetylglutamate [yes].
   - G6PD deficiency set off by fava beans or oxidant drugs, and NADPH → glutathione [yes, fava beans is the classic exam scenario].
   - ALT/AST are aminotransferases (liver blood tests) [yes as an alternate name, no clinical interpretation].
   - Liver cirrhosis → high ammonia [yes].
   - Carbon skeleton diseases: PKU is in (homework asked it); maple syrup urine disease stays out [no; it would be two steps].
   - Gout/allopurinol is in (homework asked it). Lesch-Nyhan (HGPRT): one line in lesson 30 [approved].
   - Thymidylate synthase and 5-fluorouracil (the dUMP → TMP step, enzyme unnamed) [no].
   - Transketolase needs thiamine (B1): the lecture names no cofactor for it [no].
5. Drills: all four, some, or none.
6. Borderline calls in Side content.
