// Module 6: Amino Acids
// Lessons: one per inventory.js entry, same id, in lecture order inside each LO. Lecture figures go in through img.
// Questions: id = m6 + lecture letter (a = L1, b = L2, c = L3, d = L4, e = L5) + number. src = lecture lesson, ref = lesson id.
// kind = ex | scn | calc | why | fig, inv = inventory items, t = tags (chk, link, alt, main, best, ord), k = check/main ids.
// All four are build-time only and never shown.
// HL (study-guide highlight) and LEC (lecture block + verbatim snippet) maps are at the bottom.
// LO ids stand in for the course list: 6.1 to 6.5 = lecture lessons L1 to L5.
MODS.push({
id:"m6", short:"M6", name:"Module 6: Amino Acids",
los:[
{id:"6.1", nick:"Amino acids and protein structure", title:"Structure and Function: From Amino Acid to Protein"}
],

guide:{
"6.1":[
// ---------------- L1 Structure and Function: From Amino Acid to Protein ----------------
{id:"m6-aa",h:"Amino acids and peptide bonds",
img:{src:"lectures/biochem-exam3/img/m6/background-62e9836634886.webp",alt:"An amino acid in three boxes: the amino group (nitrogen with two hydrogens) on the left, the side chain (R) below the central carbon, and the carboxyl group (carbon with a double-bonded oxygen and an OH) on the right",credit:"Lecture figure, Lesson 1."},
b:`<p>Every amino acid has the same three parts around a central carbon:</p>
<ul><li><b>Amino group</b> (–NH₂), on the left in the figure</li>
<li><b>Carboxyl group</b> (–COOH), on the right</li>
<li><b>Side chain</b> (R group), below the central carbon. This is the part that differs from one amino acid to the next.</li></ul>
<p>Amino acids connected together to form a protein are bound by <b>peptide bonds</b>. That is why a chain of amino acids is called a polypeptide chain.</p>
<p>The side chain determines the properties of the amino acid, and ultimately of the protein it is contained within.</p>`,
so:"Amino group, carboxyl group, side chain. Peptide bonds link amino acids, and the side chain decides how each one behaves."},

{id:"m6-groups",h:"The side-chain groups",
b:`<p>The groups below follow your book. Some sources place a few amino acids differently. Within each group the side chains share properties.</p>
<p><b>Non-polar.</b> Most have hydrocarbon side chains, made of only hydrogen and carbon. These pack together tightly into compact structures with little empty space.</p>
<ul><li>Aromatic: phenylalanine, tyrosine, tryptophan</li>
<li>Aliphatic: glycine, alanine, valine, leucine, isoleucine, proline</li>
<li>Sulfur-containing: methionine</li></ul>
<p>All of them are hydrophobic except glycine. Hydrophobic side chains cluster together inside proteins, away from the aqueous environment. This is the hydrophobic effect, and it is the driving force for the 3D structure of water-soluble proteins.</p>
<p><b>Glycine</b> is the simplest amino acid. Its side chain is just a hydrogen (every other amino acid has a carbon there), so it is symmetrical and flexible. It is the only non-polar amino acid considered hydrophilic. Alanine is the next simplest, with a methyl group (–CH₃).</p>
<p><b>Polar neutral.</b> The side chains have electronegative atoms that hoard electrons, but the amino acid has no net charge. These are hydrophilic.</p>
<ul><li>Hydroxylic (–OH): serine, threonine</li>
<li>Sulfur-containing (sulfhydryl, –SH): cysteine</li>
<li>Amidic (–CONH₂): glutamine, asparagine</li></ul>
<p>Pairs of cysteine sulfhydryl groups can form disulfide bonds, which stabilize protein structure.</p>
<p><b>Polar acidic</b> (negatively charged). Aspartic acid (aspartate) and glutamic acid (glutamate). Their side chains are acidic and carry a negative charge, which they neutralize by accepting protons. They are hydrophilic, and the names end in -ate or -acid.</p>
<p><b>Polar basic</b> (positively charged). Three of them, all highly hydrophilic. Lysine and arginine have a hydrocarbon backbone with a positive charge at the end. Histidine has an imidazole group, so it can be uncharged or positively charged depending on the environment.</p>
<p><b>Ionizable side chains.</b> Aspartic acid, glutamic acid, arginine, lysine and histidine, plus tyrosine and cysteine. They can donate or accept protons, which lets them take part in acid-base catalysis. Many enzymes depend on this.</p>
<table><tr><th>Group</th><th>Charge and water</th></tr>
<tr><td>Non-polar</td><td>No charge. Hydrophobic, except glycine.</td></tr>
<tr><td>Polar neutral</td><td>No net charge. Hydrophilic.</td></tr>
<tr><td>Polar acidic</td><td>Negative. Hydrophilic.</td></tr>
<tr><td>Polar basic</td><td>Positive (histidine can be uncharged). Highly hydrophilic.</td></tr></table>`,
nl:"Lecture wording",note:`The text calls disulfide bonds "aka salt bridges." The tertiary-structure figure in the next lesson labels them separately: a salt bridge is an ionic attraction between oppositely charged side chains, and a disulfide bond links two cysteines. The text also says glycine is often lumped in with polar neutral. In the list it is non-polar, and either way it is hydrophilic.`,
so:"Non-polar side chains hide from water (except glycine). Acidic ones are negative, basic ones positive, and the ionizable ones do acid-base catalysis."},

{id:"m6-levels",h:"Levels of protein structure",
img:{src:"lectures/biochem-exam3/img/m6/image-62e9b59ef17c4.webp",alt:"The four levels of protein structure, numbered 1 to 4: a column of amino acid residues (primary), an alpha helix (secondary), a folded polypeptide chain (tertiary), and assembled subunits (quaternary)",credit:"Lecture figure, Lesson 1."},
b:`<p>Proteins are linear polymers of amino acids joined by peptide bonds. The chain then folds into a 3D structure, and the function of the protein depends directly on that structure. If a protein misfolds in any way, it can no longer perform its job.</p>
<p>Structure is described in four levels, each building on the one before it.</p>
<p><b>Primary</b>: the linear sequence of amino acids in the polypeptide chain. It is always written from the N-terminal to the C-terminal, and the order is set by the DNA sequence that codes for the polypeptide. The side chains in this sequence are what interact later to form the final protein, so altering even a single amino acid can alter the entire protein.</p>
<p><b>Secondary</b>: hydrogen bonds between the oxygen and hydrogen of the peptide bonds fold short stretches of the chain into geometrically ordered units. The side chains point outward and stay free for later bonding.</p>
<ul><li><b>Alpha helix</b>: the more common one. The chain folds on itself.</li>
<li><b>Beta sheet</b>: less common. Forms within one chain or between two different chains, lined up parallel (ends on the same side) or antiparallel (ends on opposite sides).</li></ul>
<p>A single polypeptide chain has many secondary structures, not just one helix or one sheet.</p>
<p><b>Tertiary</b>: the secondary units assemble into the larger functional unit, the mature polypeptide and its domains. This comes from weak interactions of the side chains: hydrogen bonds, ionic bonds, disulfide bonds and hydrophobic interactions. Many proteins are fully functional at this level.</p>
<p><b>Quaternary</b>: more than one polypeptide chain comes together and folds into an oligomeric protein (more than one subunit). Hemoglobin has four subunits and collagen has three. Not every protein has this level.</p>
<p>This is also why high fevers are dangerous. At high temperatures the bonds holding proteins together begin to break, and the protein unfolds. This is denaturation, and a denatured protein cannot function.</p>`,
nl:"Lecture wording",note:`The text says a beta sheet "can form between polypeptides on a side chain." It means within the same chain, as opposed to between two different chains.`,
so:"Sequence, then backbone hydrogen bonds, then side-chain interactions, then more than one chain. Break the bonds and the protein stops working."},

{id:"m6-products",h:"Products other than protein",
b:`<p>Amino acids are the starting material for more than protein.</p>
<table><tr><th>Amino acid</th><th>Also makes</th></tr>
<tr><td>Serine</td><td>Sphingosine</td></tr>
<tr><td>Histidine</td><td>Histamine (the allergy molecule)</td></tr>
<tr><td>Tyrosine</td><td>Thyroxine (a thyroid hormone, T4), epinephrine, melanin</td></tr>
<tr><td>Tryptophan</td><td>Serotonin, NAD⁺</td></tr></table>
<p>Amino acids are also vital in forming purines and pyrimidines, the nucleotides that build DNA and RNA (Module 7).</p>
<p>NAD⁺ can also be made from niacin (vitamin B3), so the tryptophan in dietary protein covers part of the niacin requirement.</p>
<p>The lecture's example: turkey is full of tryptophan, which triggers serotonin release, and that is the usual explanation for feeling sleepy after Thanksgiving dinner.</p>`,
so:"Serine: sphingosine. Histidine: histamine. Tyrosine: thyroxine, epinephrine, melanin. Tryptophan: serotonin and NAD⁺."}
]
},

questions:[
// ---------------- L1 ----------------
{id:"m6a01",lo:"6.1",src:"L1",ref:"m6-aa",type:"mc",kind:"fig",inv:["m6-aa.c1"],t:["chk"],k:["m6-aa.k1"],fig:"q-aa",
stem:"The figure shows an amino acid with its three parts boxed. Which part is in box 3?",
opts:["Carboxyl group","Amino group","Side chain","Peptide bond"],ans:0,
exp:"Box 3 is the carboxyl group, a carbon with a double-bonded oxygen and an OH. Box 1 is the amino group and box 2 is the side chain."},
{id:"m6a02",lo:"6.1",src:"L1",ref:"m6-aa",type:"mc",kind:"fig",inv:["m6-aa.c2"],t:["chk"],k:["m6-aa.k3"],fig:"q-aa",fixed:true,
stem:"In the figure, which box holds the part that determines the properties of the amino acid, and ultimately of the protein it is contained within?",
opts:["Box 1, the amino group","Box 2, the side chain","Box 3, the carboxyl group","Boxes 1 and 3 together"],ans:1,
exp:"The side chain (R group) is the part that differs between amino acids, and it determines their properties."},
{id:"m6a03",lo:"6.1",src:"L1",ref:"m6-aa",type:"mc",kind:"ex",inv:["m6-aa.c2"],t:["chk"],k:["m6-aa.k2"],
stem:"When amino acids are connected together to form a protein, what type of bond holds them together?",
opts:["Peptide bond","Glycosidic bond","Phosphodiester bond","Ester bond"],ans:0,
exp:"Amino acids are bound by peptide bonds. Glycosidic bonds join sugars."},
{id:"m6a04",lo:"6.1",src:"L1",ref:"m6-aa",type:"mc",kind:"calc",inv:["m6-aa.c2"],fixed:true,
stem:"A short polypeptide is a single chain of 7 amino acids. How many peptide bonds does it contain?",
opts:["6","7","8","14"],ans:0,
exp:"Each peptide bond joins two neighboring amino acids, so a chain of 7 has 6 peptide bonds."},
{id:"m6a05",lo:"6.1",src:"L1",ref:"m6-groups",type:"mc",kind:"ex",inv:["m6-groups.c2"],t:["chk"],k:["m6-groups.k1"],
stem:"Which amino acid is simple and non-polar, but also hydrophilic?",
opts:["Glycine","Alanine","Proline","Methionine"],ans:0,
exp:"Glycine's side chain is just a hydrogen. It is the only non-polar amino acid considered hydrophilic."},
{id:"m6a06",lo:"6.1",src:"L1",ref:"m6-groups",type:"mc",kind:"ex",inv:["m6-groups.c6"],t:["chk"],k:["m6-groups.k2"],
stem:"Which group of amino acids is highly hydrophilic and positively charged?",
opts:["Polar basic","Polar acidic","Polar neutral","Non-polar aromatic"],ans:0,
exp:"The polar basic amino acids (lysine, arginine, histidine) are positively charged and highly hydrophilic. The acidic ones are negatively charged."},
{id:"m6a07",lo:"6.1",src:"L1",ref:"m6-groups",type:"mc",kind:"ex",inv:["m6-groups.c1"],t:["chk"],k:["m6-groups.k3"],
stem:"Which amino acid is aromatic and non-polar?",
opts:["Phenylalanine","Methionine","Alanine","Serine"],ans:0,
exp:"Phenylalanine, tyrosine and tryptophan are the aromatic non-polar amino acids. Methionine is sulfur-containing and alanine is aliphatic."},
{id:"m6a08",lo:"6.1",src:"L1",ref:"m6-groups",type:"mc",kind:"ex",inv:["m6-groups.c1","m6-groups.c4"],t:["chk"],k:["m6-groups.k4"],
stem:"Methionine and cysteine are in different groups. What do their side chains have in common?",
opts:["Both contain sulfur","Both are aromatic","Both are positively charged","Both have a hydroxyl group"],ans:0,
exp:"Methionine (non-polar) and cysteine (polar neutral) are the sulfur-containing amino acids."},
{id:"m6a09",lo:"6.1",src:"L1",ref:"m6-groups",type:"mc",kind:"scn",inv:["m6-groups.c7"],t:["chk"],k:["m6-groups.k5"],
stem:"An enzyme's active site uses an amino acid side chain to hand a proton to its substrate. Which kind of side chain can do this?",
opts:["An ionizable side chain, such as histidine","A hydrocarbon side chain, such as leucine","An aliphatic side chain, such as valine","A hydrogen side chain, as in glycine"],ans:0,
exp:"Ionizable side chains can donate or accept protons, which is how they take part in acid-base catalysis. Histidine's is one of them."},
{id:"m6a10",lo:"6.1",src:"L1",ref:"m6-groups",type:"mc",kind:"ex",inv:["m6-groups.c4"],t:["chk"],k:["m6-groups.k6"],
stem:"An amino acid has no net charge, but its side chain contains electronegative atoms. Which group does it belong to?",
opts:["Polar neutral","Polar acidic","Polar basic","Non-polar"],ans:0,
exp:"Polar neutral side chains have electronegative atoms that hoard electrons, but the amino acid carries no net charge."},
{id:"m6a11",lo:"6.1",src:"L1",ref:"m6-groups",type:"mc",kind:"ex",inv:["m6-groups.c6"],t:["chk"],k:["m6-groups.k7"],
stem:"Which polar basic amino acid can be uncharged or positively charged, depending on the environment?",
opts:["Histidine","Lysine","Arginine","Glutamate"],ans:0,
exp:"Histidine has an imidazole group, so its charge depends on the environment. Lysine and arginine carry a positive charge at the end of the side chain."},
{id:"m6a12",lo:"6.1",src:"L1",ref:"m6-groups",type:"tf",kind:"ex",inv:["m6-groups.c5"],t:["alt"],
stem:"Aspartate and glutamate are positively charged amino acids.",ans:false,
exp:"Aspartate (aspartic acid) and glutamate (glutamic acid) are the acidic amino acids, and their charge is negative."},
{id:"m6a13",lo:"6.1",src:"L1",ref:"m6-groups",type:"mc",kind:"why",inv:["m6-groups.c5"],t:["alt"],
stem:"Why does the side chain of glutamic acid accept protons?",
opts:["To neutralize its negative charge","To gain a positive charge","To form a disulfide bond","To become hydrophobic"],ans:0,
exp:"Acidic side chains carry a negative charge, and accepting a proton neutralizes it."},
{id:"m6a14",lo:"6.1",src:"L1",ref:"m6-groups",type:"mc",kind:"why",inv:["m6-groups.c3"],
stem:"In a water-soluble protein, why do side chains like leucine and valine end up in the interior?",
opts:["They are hydrophobic and cluster away from the aqueous environment","They form peptide bonds with the center of the protein","They are positively charged and attract each other","They are always the first amino acids in the sequence"],ans:0,
exp:"Hydrophobic side chains cluster inside the protein, away from water. This hydrophobic effect is the driving force for the 3D structure of water-soluble proteins."},
{id:"m6a15",lo:"6.1",src:"L1",ref:"m6-groups",type:"mc",kind:"ex",inv:["m6-groups.c1","m6-groups.c2"],
stem:"Which list contains only hydrophobic amino acids?",
opts:["Alanine, valine, leucine","Glycine, alanine, valine","Serine, threonine, cysteine","Lysine, arginine, histidine"],ans:0,
exp:"Every non-polar amino acid except glycine is hydrophobic. Glycine is non-polar but hydrophilic, and the last two lists are polar."},
{id:"m6a16",lo:"6.1",src:"L1",ref:"m6-groups",type:"mc",kind:"calc",inv:["m6-groups.c5","m6-groups.c6"],fixed:true,
stem:"A short peptide has one lysine, one arginine and one aspartate, plus several alanines. Counting only side-chain charges, what is its net charge?",
opts:["−1","0","+1","+3"],ans:2,
exp:"Lysine and arginine are positively charged and aspartate is negatively charged, so +1 +1 −1 = +1. Alanine's side chain has no charge."},
{id:"m6a17",lo:"6.1",src:"L1",ref:"m6-groups",type:"mc",kind:"calc",inv:["m6-groups.c1","m6-groups.c2"],fixed:true,
stem:"How many of these amino acids are hydrophobic: glycine, alanine, serine, leucine, proline, lysine?",
opts:["2","3","4","5"],ans:1,
exp:"Alanine, leucine and proline are hydrophobic. Glycine is non-polar but hydrophilic, serine is polar neutral and lysine is basic."},
{id:"m6a18",lo:"6.1",src:"L1",ref:"m6-groups",type:"mc",kind:"ex",inv:["m6-groups.c4"],
stem:"Which amino acid's side chain can pair with another of the same kind to form a disulfide bond that stabilizes protein structure?",
opts:["Cysteine","Serine","Methionine","Histidine"],ans:0,
exp:"Cysteine has a sulfhydryl side chain, and pairs of sulfhydryl groups form disulfide bonds. Methionine contains sulfur but no sulfhydryl group."},
{id:"m6a19",lo:"6.1",src:"L1",ref:"m6-groups",type:"tf",kind:"ex",inv:["m6-groups.c7"],
stem:"Tyrosine and cysteine have ionizable side chains, even though neither is in the acidic or basic group.",ans:true,
exp:"The ionizable side chains are those of aspartic acid, glutamic acid, arginine, lysine and histidine, plus tyrosine and cysteine."},
{id:"m6a20",lo:"6.1",src:"L1",ref:"m6-levels",type:"mc",kind:"ex",inv:["m6-levels.c3"],t:["chk"],k:["m6-levels.k1"],fixed:true,
stem:"Secondary structures come in two forms. Which is more common?",
opts:["Alpha helix","Beta sheet"],ans:0,
exp:"The alpha helix is the more common secondary structure. It forms when the chain folds on itself."},
{id:"m6a21",lo:"6.1",src:"L1",ref:"m6-levels",type:"mc",kind:"calc",inv:["m6-levels.c2","m6-levels.c3","m6-levels.c4","m6-levels.c5"],t:["ord"],fixed:true,
stem:"Put these in order, from the first level of protein structure to the last.<br>A. Several polypeptide chains interact and fold together.<br>B. Hydrogen bonds form between the oxygen and hydrogen of the peptide bonds.<br>C. Amino acids are joined in a linear sequence.<br>D. Side chains interact through hydrogen bonds, ionic bonds, disulfide bonds and hydrophobic interactions.",
opts:["C → B → D → A","C → D → B → A","B → C → D → A","C → B → A → D"],ans:0,
exp:"Primary is the sequence, secondary the hydrogen bonds of the peptide bonds, tertiary the side-chain interactions and quaternary more than one chain."},
{id:"m6a22",lo:"6.1",src:"L1",ref:"m6-levels",type:"mc",kind:"fig",inv:["m6-levels.c2"],fig:"q-pep",fixed:true,
stem:"The figure shows the primary structure of a short polypeptide, Gly-Ala-Ser-Lys, written the standard way. What are ends 1 and 2?",
opts:["1 is the N-terminal, 2 is the C-terminal","1 is the C-terminal, 2 is the N-terminal","Both are N-terminals","Both are C-terminals"],ans:0,
exp:"A primary structure is always written from the N-terminal to the C-terminal, so the first amino acid listed is at the N-terminal end."},
{id:"m6a23",lo:"6.1",src:"L1",ref:"m6-levels",type:"mc",kind:"scn",inv:["m6-levels.c2"],
stem:"A mutation in one gene changes a single amino acid in a protein's sequence. What can that do to the protein?",
opts:["It can alter the entire protein, because side chains decide how the chain folds and interacts","Nothing, because one amino acid is too small to matter","It can only change the protein's quaternary structure","It removes the protein's peptide bonds"],ans:0,
exp:"The order of amino acids is set by the DNA, and the side chains in that sequence interact to form the final protein. Altering even a single amino acid can alter the entire protein."},
{id:"m6a24",lo:"6.1",src:"L1",ref:"m6-levels",type:"mc",kind:"ex",inv:["m6-levels.c3"],
stem:"What forms the hydrogen bonds that hold secondary structure together?",
opts:["The oxygen and hydrogen of the peptide bonds","The side chains of neighboring amino acids","Pairs of cysteine sulfhydryl groups","Separate polypeptide subunits"],ans:0,
exp:"Secondary structure comes from hydrogen bonds between the oxygen and hydrogen of the peptide bonds. The side chains stick out, free for later levels."},
{id:"m6a25",lo:"6.1",src:"L1",ref:"m6-levels",type:"tf",kind:"ex",inv:["m6-levels.c3"],
stem:"Each polypeptide chain contains a single alpha helix or a single beta sheet.",ans:false,
exp:"A single polypeptide chain has many secondary structures, not just one helix or one sheet."},
{id:"m6a26",lo:"6.1",src:"L1",ref:"m6-levels",type:"mc",kind:"ex",inv:["m6-levels.c4"],
stem:"Tertiary structure comes from weak interactions between side chains. Which of these is not one of them?",
opts:["Peptide bonds","Hydrogen bonds","Disulfide bonds","Hydrophobic interactions"],ans:0,
exp:"The weak interactions are hydrogen bonds, ionic bonds, disulfide bonds and hydrophobic interactions. Peptide bonds join the amino acids in the primary structure."},
{id:"m6a27",lo:"6.1",src:"L1",ref:"m6-levels",type:"tf",kind:"ex",inv:["m6-levels.c4","m6-levels.c5"],
stem:"A protein must have quaternary structure to be functional.",ans:false,
exp:"Many proteins are fully functional at the tertiary level. Quaternary structure belongs to proteins made of more than one polypeptide chain."},
{id:"m6a28",lo:"6.1",src:"L1",ref:"m6-levels",type:"mc",kind:"ex",inv:["m6-levels.c5"],fixed:true,
stem:"Hemoglobin and collagen are both oligomeric proteins. How many subunits does each have?",
opts:["Hemoglobin 4, collagen 3","Hemoglobin 3, collagen 4","Hemoglobin 2, collagen 3","Hemoglobin 4, collagen 2"],ans:0,
exp:"Hemoglobin is made of four polypeptide subunits and collagen of three."},
{id:"m6a29",lo:"6.1",src:"L1",ref:"m6-levels",type:"mc",kind:"scn",inv:["m6-levels.c6","m6-levels.c1"],
stem:"A child runs a fever of 104 °F. Why are very high fevers dangerous?",
opts:["The bonds holding proteins together break, so proteins unfold and stop working","Peptide bonds form faster, so proteins grow too long","Amino acids are converted into nucleotides","Proteins gain extra quaternary structure"],ans:0,
exp:"At high temperatures the bonds that hold a protein together break and the protein unfolds (denaturation). A denatured protein cannot function."},
{id:"m6a30",lo:"6.1",src:"L1",ref:"m6-levels",type:"mc",kind:"why",inv:["m6-levels.c1"],
stem:"Why does a protein that misfolds lose its function?",
opts:["Its function depends directly on its 3D structure","Misfolding breaks its peptide bonds","Misfolding changes its amino acid sequence","Misfolded proteins lose their side chains"],ans:0,
exp:"The function of a protein depends directly on its 3D structure, so a protein that misfolds in any way can no longer perform its job."},
{id:"m6a31",lo:"6.1",src:"L1",ref:"m6-products",type:"mc",kind:"ex",inv:["m6-products.c1"],
stem:"Amino acids are vital for forming which building blocks of DNA and RNA?",
opts:["Purines and pyrimidines","Monosaccharides","Fatty acids","Glycerol and phosphate"],ans:0,
exp:"Amino acids are needed to form purines and pyrimidines, the nucleotides that build DNA and RNA."},
{id:"m6a32",lo:"6.1",src:"L1",ref:"m6-products",type:"mc",kind:"ex",inv:["m6-products.c2"],
stem:"Sphingosine, the backbone of the sphingolipids from Module 5, is made from which amino acid?",
opts:["Serine","Tyrosine","Tryptophan","Histidine"],ans:0,
exp:"Sphingosine comes from serine."},
{id:"m6a33",lo:"6.1",src:"L1",ref:"m6-products",type:"mc",kind:"scn",inv:["m6-products.c4","m6-products.c3"],
stem:"After Thanksgiving dinner, a relative blames the turkey for making everyone sleepy. Turkey is full of tryptophan. Which product of tryptophan is behind the claim?",
opts:["Serotonin","Histamine","Epinephrine","Melanin"],ans:0,
exp:"Tryptophan is used to make serotonin and NAD⁺. In the lecture's example, the tryptophan in turkey triggers serotonin release."},
{id:"m6a34",lo:"6.1",src:"L1",ref:"m6-products",type:"tf",kind:"ex",inv:["m6-products.c3"],t:["link"],
stem:"Because NAD⁺ can be made from tryptophan, the protein in the diet covers part of the need for niacin (vitamin B3).",ans:true,
exp:"NAD⁺ is made from niacin or from tryptophan, so tryptophan from dietary protein makes up part of the niacin requirement."},
{id:"m6a35",lo:"6.1",src:"L1",ref:"m6-products",type:"mc",kind:"scn",inv:["m6-products.c3"],t:["link"],
stem:"A patient's thyroid panel reports a T4 (thyroxine) level. Which amino acid is this hormone made from?",
opts:["Tyrosine","Tryptophan","Histidine","Serine"],ans:0,
exp:"Thyroxine (T4), a thyroid hormone, comes from tyrosine. So do epinephrine and melanin."},
{id:"m6a36",lo:"6.1",src:"L1",ref:"m6-products",type:"mc",kind:"scn",inv:["m6-products.c3"],
stem:"During allergy season, histamine release causes sneezing and itchy eyes. Which amino acid is histamine made from?",
opts:["Histidine","Tyrosine","Tryptophan","Serine"],ans:0,
exp:"Histamine comes from histidine."}
],

// Drills: les = lessons whose missed questions link to the drill; every text a tool shows carries inv (build-time only).
drills:[]
});

// Study-guide highlight: must appear verbatim (tags stripped) inside one p, li or tr of the question's ref lesson.
(function(){const HL={
m6a01:"Carboxyl group (–COOH), on the right",
m6a02:"The side chain determines the properties of the amino acid, and ultimately of the protein it is contained within.",
m6a03:"Amino acids connected together to form a protein are bound by peptide bonds.",
m6a04:"That is why a chain of amino acids is called a polypeptide chain.",
m6a05:"It is the only non-polar amino acid considered hydrophilic.",
m6a06:"Three of them, all highly hydrophilic.",
m6a07:"Aromatic: phenylalanine, tyrosine, tryptophan",
m6a08:"Sulfur-containing: methionine",
m6a09:"They can donate or accept protons, which lets them take part in acid-base catalysis.",
m6a10:"The side chains have electronegative atoms that hoard electrons, but the amino acid has no net charge.",
m6a11:"Histidine has an imidazole group, so it can be uncharged or positively charged depending on the environment.",
m6a12:"Aspartic acid (aspartate) and glutamic acid (glutamate).",
m6a13:"which they neutralize by accepting protons",
m6a14:"This is the hydrophobic effect, and it is the driving force for the 3D structure of water-soluble proteins.",
m6a15:"All of them are hydrophobic except glycine.",
m6a16:"Lysine and arginine have a hydrocarbon backbone with a positive charge at the end.",
m6a17:"Aliphatic: glycine, alanine, valine, leucine, isoleucine, proline",
m6a18:"Pairs of cysteine sulfhydryl groups can form disulfide bonds, which stabilize protein structure.",
m6a19:"Aspartic acid, glutamic acid, arginine, lysine and histidine, plus tyrosine and cysteine.",
m6a20:"Alpha helix: the more common one.",
m6a21:"Structure is described in four levels, each building on the one before it.",
m6a22:"It is always written from the N-terminal to the C-terminal",
m6a23:"so altering even a single amino acid can alter the entire protein.",
m6a24:"hydrogen bonds between the oxygen and hydrogen of the peptide bonds fold short stretches of the chain into geometrically ordered units",
m6a25:"A single polypeptide chain has many secondary structures, not just one helix or one sheet.",
m6a26:"hydrogen bonds, ionic bonds, disulfide bonds and hydrophobic interactions",
m6a27:"Many proteins are fully functional at this level.",
m6a28:"Hemoglobin has four subunits and collagen has three.",
m6a29:"This is denaturation, and a denatured protein cannot function.",
m6a30:"If a protein misfolds in any way, it can no longer perform its job.",
m6a31:"Amino acids are also vital in forming purines and pyrimidines",
m6a32:"Sphingosine",
m6a33:"turkey is full of tryptophan, which triggers serotonin release",
m6a34:"so the tryptophan in dietary protein covers part of the niacin requirement.",
m6a35:"Thyroxine (a thyroid hormone, T4), epinephrine, melanin",
m6a36:"Histamine (the allergy molecule)"};
const M=MODS[MODS.length-1];M.questions.forEach(q=>{if(HL[q.id])q.hl=HL[q.id];});})();

// Lecture window: question -> [lecture block, snippet copied verbatim from one text element of that block, {fig, ans}?].
// The block must be in the lesson named by q.src. A list of snippets marks each one.
(function(){const LEC={
m6a01:["m6L1-b3","Labels: Amino group, Side Chain, Carboxyl Group",{ans:true}],
m6a02:["m6L1-b4","Answer: The side chain."],
m6a03:["m6L1-b4","they are bound by a peptide bond."],
m6a04:["m6L1-b12","Proteins are linear polymers of amino acids bound together by peptide bonds"],
m6a05:["m6L1-b9","I am simple and non-polar, but also hydrophilic."],
m6a06:["m6L1-b9","I am highly hydrophilic and positively charged."],
m6a07:["m6L1-b9","I am aromatic and non-polar."],
m6a08:["m6L1-b9","I am methionine and cysteine."],
m6a09:["m6L1-b9","I help with acid-base catalysis."],
m6a10:["m6L1-b9","I have no net charge, but I have an electronegative side chain."],
m6a11:["m6L1-b9","I am polar basic, but I can also be uncharged if the environment requires."],
m6a12:["m6L1-b8","These amino acids are also known as negatively charged amino acids."],
m6a13:["m6L1-b8","Acidic amino acids accept protons to neutralize their negative charge."],
m6a14:["m6L1-b8","This is the driving force for the 3D structure of water-soluble proteins."],
m6a15:["m6L1-b8","*Hydrophilic and non-polar. All the rest are hydrophobic"],
m6a16:["m6L1-b8","Lysine and Arginine have a hydrocarbone backbone with a terminal positive charge."],
m6a17:["m6L1-b8","Aliphatic: Glycine*, Alanine, Valine, Leucine, Isoleucine, Proline"],
m6a18:["m6L1-b8","Cysteine contains a sulfhydryl group for a side chain."],
m6a19:["m6L1-b8","along with the side chains of tyrosine and cysteine are all ionizable"],
m6a20:["m6L1-b14","Which is more common?",{ans:true}],
m6a21:["m6L1-b15","Every level of the structure builds upon itself to create interactions that form a functioning protein"],
m6a22:["m6L1-b16","The sequence is always written from the N-terminal to the C-terminal of the polypeptide chain."],
m6a23:["m6L1-b16","Altering even a single amino acid in the sequence can alter the entire protein formation."],
m6a24:["m6L1-b16","The secondary structure results from the oxygen and hydrogen molecules within the peptide bonds that are available for hydrogen bond formation."],
m6a25:["m6L1-b16","A single polypeptide chain will have a multitude of secondary structures"],
m6a26:["m6L1-b16","weak interactions can include hydrogen bonds, ionic bonds, disulfide bonds, and hydrophobic interactions"],
m6a27:["m6L1-b16","Many proteins are fully functional at this level of structure."],
m6a28:["m6L1-b16","Examples include hemoglobin, which is composed of four polypeptide subunits, and collagen, composed of three subunits."],
m6a29:["m6L1-b15","the protein unfolds in a process called denaturation"],
m6a30:["m6L1-b15","if the protein mis-folds in any way, it can no longer preform the job it is intended to perform"],
m6a31:["m6L1-b18","amino acids are going to be vital in the formation of purines and pyrimidines"],
m6a32:["m6L1-b18","If you said serine, which I know you did, then you are correct!"],
m6a33:["m6L1-b18","Turkey is full of tryptophan, which triggers serotonin release"],
m6a34:["m6L1-b18","Serotonin and NAD+"],
m6a35:["m6L1-b18","Thyroxine - a thyroid hormone - comes from tyrosine. So do epinephrine and melanin."],
m6a36:["m6L1-b18","Histamine comes from histidine."]};
const M=MODS[MODS.length-1];
M.lecture="m6";
// Lecture blocks whose wording is off -> the lesson whose note explains it.
M.lecnotes={"m6L1-b8":["m6-groups"],"m6L1-b16":["m6-levels"]};
M.questions.forEach(q=>{if(LEC[q.id])q.lec=Object.assign({b:LEC[q.id][0],hl:LEC[q.id][1]},LEC[q.id][2]);});})();
