// Lecture inventory for Exam 3 (Modules 6 and 7). Build-time only: build.py does not ship this file.
// One entry per guide lesson (32, same ids and order as notes/plan.md).
//   a    = what the lesson has to teach.
//   core = [id, fact, lecture block(s), n, opt?]. n = how many questions the item should get (scenarios and
//          calcs included, so the targets add up to the planned bank). opt (optional):
//            alt:[...]  other names; some question in the lesson must use one of them (stem or options)
//            link:"..." the one-step link the lesson states; a question tagged "link" must cover the item
//            nolec:true no lecture block (PKU, gout, Lesch-Nyhan: homework topics); blocks must be ""
//   chk  = lecture knowledge checks, word for word: [id, block, prompt, opts, ans, opt?]
//            opts = array -> multiple choice (ans = the right option, verbatim)
//            ans boolean  -> true/false
//            otherwise    -> fill-in/drag: prompt = the completed sentence(s) from the answer, ans = the filled words
//            opt.sup = the lecture gives no question text, prompt is supplied (only opts/ans are checked)
//          Every check needs a question tagged "chk" that lists it in q.k ("m6-ess.k1"). Multiple choice and
//          true/false checks need a question with the lecture's prompt, options and answer. Fill-ins can share.
//   main = main-regulator sentences: [id, block, verbatim sentence]. Each needs a question tagged "main" with it in
//          q.k, its LEC on that block, and a LEC snippet taken from the sentence.
//   side = lecture content that gets no question.
// Facts follow the lecture's wording, including where it is off; see "Lecture wording problems" in notes/plan.md.
// LO ids stand in for the course list until Antonio has it: 6.1 to 6.5 and 7.1 to 7.4 = lecture lessons L1 to L5.
// A question points at items with inv:["m6-aa.c2"]. tests/validate_inv.js checks all of this.
const KINDS={ex:35,scn:27,calc:18,why:12,fig:8};   // planned share of the bank, percent
const TAGS=["chk","link","alt","main","best","ord"];
const INV=[
// ================= M6 L1 Structure and Function: From Amino Acid to Protein =================
{id:"m6-aa",mod:"m6",lec:"L1",lo:"6.1",h:"Amino acids and peptide bonds",
a:"An amino acid is an amino group, a carboxyl group and a side chain. Peptide bonds join them, and the side chain sets the properties of the amino acid and of the protein it ends up in.",
core:[
["c1","Parts of an amino acid: amino group, side chain, carboxyl group.","b2,b3",1],
["c2","Amino acids connected into a protein are bound by peptide bonds, so a chain of them is a polypeptide. The side chain determines the properties of the amino acid, and ultimately of the protein it is contained within.","b4,b16",2]],
chk:[
["k1","b3","Amino group, Side Chain, Carboxyl Group",null,["Amino group","Side Chain","Carboxyl Group"]],
["k2","b4","If we are connecting amino acids together to form a protein, they are bound by a peptide bond.",null,["peptide"]],
["k3","b4","What part of the amino acid is going to determine the properties of the amino acid, and ultimately the protein it is contained within? Answer: The side chain.",null,["side chain"]]],
main:[],
side:[]},
{id:"m6-groups",mod:"m6",lec:"L1",lo:"6.1",h:"The side-chain groups",
a:"Each side-chain group shares properties: nonpolar ones are hydrophobic and pack inside proteins (except glycine), polar neutral ones are hydrophilic with no net charge, acidic ones are negative, basic ones are positive, and the ionizable ones do acid-base catalysis.",
core:[
["c1","Non-polar: most have hydrocarbon side chains that pack together tightly into compact structures. Aromatic: phenylalanine, tyrosine, tryptophan. Aliphatic: glycine, alanine, valine, leucine, isoleucine, proline. Sulfur-containing: methionine. All hydrophobic except glycine.","b8",2],
["c2","Glycine is the simplest amino acid: just a hydrogen side chain (all others contain a carbon), so it is symmetrical and flexible. It is the only non-polar amino acid considered hydrophilic. Alanine is next simplest, with a methyl (-CH3) side chain.","b8",2],
["c3","Hydrophobic side chains cluster together inside proteins away from the aqueous environment (the hydrophobic effect), the driving force for the 3D structure of water-soluble proteins.","b8",1],
["c4","Polar neutral: electronegative atoms that hoard electrons, no net charge, hydrophilic. Hydroxylic (-OH): serine, threonine. Sulfur-containing: cysteine. Amidic (-CONH2): glutamine, asparagine. Pairs of cysteine sulfhydryl groups form disulfide bonds, which stabilize protein structure.","b8",2],
["c5","Polar acidic = negatively charged, hydrophilic: aspartic acid (aspartate) and glutamic acid (glutamate). They accept protons to neutralize their charge, and their names end in -ate or -acid.","b8",2,{alt:["aspartic acid","glutamic acid","aspartate","glutamate"]}],
["c6","Polar basic = positively charged, highly hydrophilic, three of them: lysine and arginine (hydrocarbon backbone, terminal positive charge) and histidine (imidazole group, uncharged or positive depending on the environment).","b8",2],
["c7","Ionizable side chains: aspartic acid, glutamic acid, arginine, lysine, histidine, plus tyrosine and cysteine. They donate or accept protons and enhance reactivity through acid-base catalysis, important for proteins that act as enzymes.","b8",1]],
chk:[
["k1","b9","I am an amino acid that is unique from all the rest. I am simple and non-polar, but also hydrophilic. What am I? Glycine",null,["Glycine"]],
["k2","b9","I am highly hydrophilic and positively charged. What am I? Basic",null,["Basic"]],
["k3","b9","I am aromatic and non-polar. What am I? Phenylalanine",null,["Phenylalanine"]],
["k4","b9","I am methionine and cysteine. What am I? Sulfur-containing",null,["Sulfur-containing"]],
["k5","b9","I help with acid-base catalysis. What am I? Ionizable",null,["Ionizable"]],
["k6","b9","I have no net charge, but I have an electronegative side chain. What am I? Polar Neutral",null,["Polar Neutral"]],
["k7","b9","I am polar basic, but I can also be uncharged if the environment requires. What am I? Histidine",null,["Histidine"]]],
main:[],
side:["Different sources group a few amino acids differently (the course uses the book's grouping)"]},
{id:"m6-levels",mod:"m6",lec:"L1",lo:"6.1",h:"Levels of protein structure",
a:"Protein structure builds in four levels, from the sequence up to several chains together, and the protein only works if every level is folded right.",
core:[
["c1","Proteins are linear polymers of amino acids joined by peptide bonds that fold into the functional 3D structure; function depends directly on that structure. A protein that misfolds in any way can no longer perform its job.","b12,b15",1],
["c2","Primary: the linear sequence of amino acids, always written N-terminal to C-terminal, determined by the DNA sequence. Altering even a single amino acid can alter the entire protein.","b16",2],
["c3","Secondary: hydrogen bonds between the oxygen and hydrogen of the peptide bonds. Alpha helix (more common; the chain folds on itself, side chains stick out) or beta sheet (on one chain or between adjacent chains; parallel or antiparallel). A single chain has many secondary structures.","b14,b16,b17",2],
["c4","Tertiary: secondary units assemble into the larger functional unit (mature polypeptide and its domains) through weak interactions of the side chains: hydrogen bonds, ionic bonds, disulfide bonds, hydrophobic interactions. Many proteins are fully functional at this level.","b16,b17",2],
["c5","Quaternary: multiple polypeptide chains interact and fold into an oligomeric protein (more than one subunit). Hemoglobin has four subunits, collagen three. Not required for all proteins.","b16,b17",2],
["c6","Fevers are dangerous because at high temperature the bonds holding proteins together break and the protein unfolds (denaturation), so it cannot function.","b15",1]],
chk:[
["k1","b14","Which is more common?",["Alpha helix","Beta sheet"],"Alpha helix"]],
main:[],
side:["Letters-to-paragraph analogy for the four levels"]},
{id:"m6-products",mod:"m6",lec:"L1",lo:"6.2",h:"Products other than protein",
a:"Amino acids are also the starting material for nucleotides, sphingosine and several hormones and signals, and you should know which amino acid makes which.",
core:[
["c1","Amino acids are vital in forming purines and pyrimidines (the nucleotides).","b18",1],
["c2","Sphingosine comes from serine.","b18",1],
["c3","Histamine comes from histidine. Thyroxine (a thyroid hormone), epinephrine and melanin come from tyrosine. Serotonin and NAD+ come from tryptophan.","b18",2,{link:"NAD+ is also made from niacin (vitamin B3), so tryptophan covers part of the niacin need. Thyroxine is T4."}],
["c4","Turkey is full of tryptophan, which triggers serotonin release (the lecture's Thanksgiving example).","b18",1]],
chk:[],main:[],
side:["Whether histamine is a hormone or a neurotransmitter","\"Or so they claim\" about turkey sleepiness"]},
// ================= M6 L2 Biosynthesis of Non-Essential Amino Acids =================
{id:"m6-ess",mod:"m6",lec:"L2",lo:"6.2",h:"Essential and non-essential amino acids",
a:"We keep no amino acid stores. We can make the non-essential ones quickly, the essential ones have to come from food, and the conditionally essential ones fall short when demand goes up.",
core:[
["c1","Amino acids have no reserves stored up, so they must be consumed or generated on demand.","b2",1],
["c2","Non-essential: made easily as needed, simple pathways often with a single enzyme. Essential for life but not required in the diet (nutritionally non-essential). 11 of 20: alanine, arginine, asparagine, aspartate, cysteine, glutamate, glutamine, glycine, proline, serine, tyrosine.","b4,b6",2],
["c3","Essential: not made easily, complex pathways of 5 to 10 enzymes; technically possible to make but not at the rate of demand. 9 of 20: histidine, isoleucine, leucine, lysine, methionine, phenylalanine, threonine, tryptophan, valine.","b6",2],
["c4","Conditionally essential: usually non-essential, but during injury, sickness, stress or growth (childhood, pregnancy) not made at the rate the body needs, so they must be in the diet.","b6",2]],
chk:[
["k1","b8","Non essential amino acids are not required for daily operation of our bodies.",null,false]],
main:[],
side:["Arginine's category (text says non-essential, the lecture table says otherwise; not asked)"]},
{id:"m6-nfix",mod:"m6",lec:"L2",lo:"6.2",h:"Nitrogen fixation",
a:"The nitrogen in air is useless until it is fixed into ammonia, an expensive job that humans can't do.",
core:[
["c1","Nitrogen gas (N2) is the most abundant gas in the atmosphere but chemically inert and useless to us. It must first be converted into NH3 or NH4+ (nitrogen fixation).","b9,b11",1],
["c2","Fixation uses an enzyme complex with several redox centers: a reductase provides electrons (reducing power) and a nitrogenase reduces N2 to NH3, powered by ATP hydrolysis.","b11,b12",1],
["c3","Converting N2 to NH3 requires 8 electrons and 16 ATP, an energy-intensive process. NH3 attracts a proton to form NH4+.","b13",2],
["c4","Humans can't fix nitrogen; bacteria, fungi, archaea (and lightning) can. Legumes fix it through rhizobia in their roots. The ATP needs oxygen (OxPhos) but the enzyme complex is inhibited by oxygen, so legumes limit oxygen in their roots.","b13",2]],
chk:[],main:[],
side:["Detailed steps of the nitrogen cycle (lecture: not needed)","Legume compartment detail beyond oxygen inhibiting the enzyme"]},
{id:"m6-assim",mod:"m6",lec:"L2",lo:"6.2",h:"Glutamate and glutamine",
a:"Fixed nitrogen enters amino acids through α-ketoglutarate, which becomes glutamate, the amine donor for most amino acids, and glutamate becomes glutamine, which carries nitrogen in the blood.",
core:[
["c1","Nitrogen is assimilated through α-ketoglutarate from the citric acid cycle: α-ketoglutarate + NH4+ -> glutamate by glutamate dehydrogenase (the lecture calls it a transamination).","b13,b15",2,{alt:["α-KG","2-oxoglutarate"]}],
["c2","Glutamate is the source of the amine groups for most amino acids, donated through transamination and rearrangement steps.","b15",2],
["c3","Glutamate + another NH4+ -> glutamine by glutamine synthetase. Glutamine donates its side-chain nitrogen to other amino acids and nitrogen compounds and is responsible for nitrogen transport through the blood.","b15",2]],
chk:[
["k1","b16","Nitrogen is an element vital for amino acid formation, it is what makes these amino acids.",null,["Nitrogen"]],
["k2","b16","Nitrogen gas is abundant in the atmosphere, but we can't use it in that form, so the first step that happens is nitrogen fixation. This is not done by humans.",null,["nitrogen fixation"]],
["k3","b16","The fixed nitrogen needs to be assimilated into the amino acids, which will be done by alpha ketoglutarate.",null,["assimilated","alpha ketoglutarate"]],
["k4","b16","This process will convert alpha ketoglutarate into glutamate, the source of the amine group for most amino acids.",null,["glutamate"]],
["k5","b16","Glutamate can then be converted into glutamine, which can donate its sidechain amine group to other amino acids and other products.",null,["glutamine"]]],
main:[],
side:[]},
{id:"m6-skel",mod:"m6",lec:"L2",lo:"6.2",h:"Where the carbon skeletons come from",
a:"The carbon skeletons of the non-essential amino acids branch off the citric acid cycle or glycolysis, and you should know the branch point molecule for each.",
core:[
["c1","Carbon skeletons come from the citric acid cycle or glycolysis; the lecture wants the pathway and the base molecule. With the amine group available, most form in one step by adding an amine group from glutamate or glutamine, most via an aminotransferase (asparagine, glycine, the alpha keto acids of valine, leucine, isoleucine).","b17,b19",2,{alt:["transaminase"]}],
["c2","Citric acid cycle branches: α-ketoglutarate -> glutamate -> glutamine, proline, arginine. Oxaloacetate -> aspartate -> asparagine.","b20",2],
["c3","Glycolysis branches: pyruvate -> alanine. Phosphoenolpyruvate + erythrose 4-phosphate -> tyrosine. 3-phosphoglycerate -> serine -> cysteine or glycine.","b20",2,{link:"Erythrose 4-phosphate is a pentose phosphate pathway product."}]],
chk:[
["k1","b23","Arginine",["Citric Acid Cycle","Glycolysis"],"Citric Acid Cycle"],
["k2","b23","Serine",["Glycolysis","Citric Acid Cycle"],"Glycolysis"],
["k3","b23","Glycine",["Glycolysis","Citric Acid Cycle"],"Glycolysis"],
["k4","b23","Alanine",["Glycolysis","Citric Acid Cycle"],"Glycolysis"],
["k5","b23","Glutamine",["Citric Acid Cycle","Glycolysis"],"Citric Acid Cycle"],
["k6","b23","Scurvy-hint disrupts proline formation and is due to a lack of Vitamin C.",["Citric Acid Cycle","Glycolysis"],"Citric Acid Cycle"]],
main:[],
side:["Histidine from a pentose phosphate pathway precursor (essential, not a focus)","Optional video on making each amino acid"]},
{id:"m6-aareg",mod:"m6",lec:"L2",lo:"6.2",h:"Regulation and deficiencies",
a:"Amino acid synthesis is run by feedback from the amino acids themselves, and missing vitamin C or folic acid shows up as scurvy or neural tube defects.",
core:[
["c1","With no stores, synthesis is controlled by feedback inhibition: the amino acid levels control the amount and activity of the biosynthetic enzymes, at the transcription level (more enzyme is made when more amino acid is needed).","b22",2],
["c2","Scurvy is a dietary lack of vitamin C. Without it peptidyl proline and lysine are not hydroxylated, and both are vital for mature collagen.","b22",2,{link:"Weak collagen is why scurvy shows up as bleeding gums and poor wound healing."}],
["c3","Tetrahydrofolate is a coenzyme essential for amino acid synthesis, especially in fetal nerve development. It comes from folic acid (prenatal vitamins; leafy greens such as spinach and broccoli). Deficiency leads to improper neuronal development, including spina bifida.","b22",3,{alt:["folate","vitamin B9"],link:"Folic acid (folate) is vitamin B9."}]],
chk:[],
main:[
["m1","b22","The levels of the amino acids themselves control the amounts of the biosynthetic enzymes generated and their activity levels."]],
side:[]},
// ================= M6 L3 Catabolism of Proteins =================
{id:"m6-turnover",mod:"m6",lec:"L3",lo:"6.2",h:"Protein as fuel and protein turnover",
a:"Protein covers a steady slice of our energy, most of a meal's worth right after eating it, and the body replaces a small share of its own protein every day.",
core:[
["c1","Amino acids come from de novo synthesis and from breakdown of dietary and cellular proteins. In an adult 15 to 20% of energy needs come from protein. Excess amino acids can't be stored and are broken down, so right after a meal up to 90% of energy needs can be met by amino acids.","b2",2],
["c2","Protein turnover: each day humans break down and replace 1 to 2% of total body protein, typically muscle; different proteins degrade at different rates depending on usage and damage.","b2",2]],
chk:[],main:[],side:[]},
{id:"m6-digest",mod:"m6",lec:"L3",lo:"6.2",h:"Digesting dietary protein",
a:"Dietary protein is taken apart in order: acid and pepsin in the stomach, pancreatic proteases in the small intestine, then peptidases on the intestinal cells release single amino acids.",
core:[
["c1","Digestion begins in the acidic stomach. The acid denatures the proteins, making the peptide bonds easier to reach.","b6,b7",1],
["c2","The acid also activates pepsin. At higher pH it is the inactive pepsinogen, so an active protein-digesting enzyme isn't running around everywhere. Pepsin cuts the polypeptide into smaller fragments.","b7",2,{link:"An inactive enzyme precursor like pepsinogen is called a zymogen."}],
["c3","In the small intestine, pancreatic proteases (trypsin and chymotrypsin) break polypeptides into oligopeptides (2 to 10 peptide pieces).","b7",2],
["c4","Peptidases on the external surface of the intestinal cells cleave oligopeptides into individual amino acids and place them into transporters. The most common is carboxypeptidase.","b7",1],
["c5","Celiac disease: gluten is rich in proline and glutamine, which resist complete digestion by pepsin and pancreatic proteases. The inflammatory response damages the intestinal epithelial cells and impairs nutrient absorption.","b7",2]],
chk:[],main:[],side:[]},
{id:"m6-ubq",mod:"m6",lec:"L3",lo:"6.2",h:"Degrading cellular proteins",
a:"Cells break down their own proteins two ways, and the ubiquitin route marks a protein through three enzymes before the proteasome destroys it.",
core:[
["c1","ATP-independent degradation (lysosomes): blood glycoproteins, extracellular or membrane-associated proteins, and long-lived intracellular proteins.","b9",2],
["c2","ATP and ubiquitin-dependent degradation: most intracellular proteins, including short-lived regulatory proteins and abnormal or misfolded proteins. The protein is tagged with ubiquitin (itself a polypeptide) through a non-alpha peptide bond.","b9",2],
["c3","Transmembrane proteins get a single ubiquitin tag, which changes their location and targets them for degradation. Soluble proteins are polyubiquitinated (4 or more). Tagged proteins are degraded by the proteasome.","b11",2],
["c4","E1 (ubiquitin activating) binds ubiquitin and activates it. E2 (ubiquitin conjugating enzyme), a transferase, takes it and attaches to E3. E3 (ubiquitin ligase), bound to E2 and the protein, ligates the ubiquitin onto the protein. Then the proteasome degrades it.","b12,b14",2,{alt:["ubiquitin ligase","ubiquitin conjugating","ubiquitin activating"]}],
["c5","Defects in the genes for ubiquitin, ubiquitin ligases or deubiquitinating enzymes cause Angelman syndrome and autosomal recessive juvenile Parkinson disease.","b13",1]],
chk:[
["k1","b10","Under which of the following circumstances would you expect the protein to undergo ATP-independent degradation",["An intracellular protein","A misfolded protein","A membrane associated protein","A short-lived protein"],"A membrane associated protein"],
["k2","b14","E1 Binds to ubiquitin to activate it.",null,["Binds to ubiquitin to activate it."]],
["k3","b14","E2 transferase enzyme",null,["transferase enzyme"]],
["k4","b14","E3 Ligates the ubiquitin onto the protein",null,["Ligates the ubiquitin onto the protein"]],
["k5","b14","Proteosome Digests the tagged protein",null,["Digests the tagged protein"]]],
main:[],
side:["2004 Nobel Prize for ubiquitin-mediated degradation"]},
// ================= M6 L4 Amino Acid Degradation Part 1: The Urea Cycle =================
{id:"m6-transam",mod:"m6",lec:"L4",lo:"6.2",h:"Step 1: transamination",
a:"Breaking an amino acid down starts by handing its amine group to α-ketoglutarate, the same reversible reaction that brought nitrogen in, and the enzyme needs PLP.",
core:[
["c1","Amino acids from digestion or degradation are recycled into new proteins or oxidized for energy. Breakdown starts by removing the amino group. The transamination that assimilated nitrogen is reversible.","b2,b5",1],
["c2","Transamination (the lecture: in the liver): an amino acid transfers its amine group to α-ketoglutarate, so the amino acid becomes a keto acid and α-ketoglutarate becomes glutamate. Run by aminotransferase.","b8,b9",2,{alt:["transaminase","alanine aminotransferase","aspartate aminotransferase","ALT","AST"]}],
["c3","Aminotransferase requires pyridoxal phosphate (PLP), a vitamin B derivative.","b9",2,{link:"Pyridoxal phosphate is the active form of vitamin B6."}]],
chk:[
["k1","b4","Name the reaction that assimilated nitrogen into the amino acids",["Dehydrogren synthesis","Deamination","Transamination","Phosphorylation"],"Transamination"],
["k2","b12","The first step of nitrogen removal is a transamination step.",null,["transamination"]],
["k3","b12","This first step happens in the liver.",null,["liver"]],
["k4","b12","In the first step, we are moving an amine group from an amino acid to α-Ketoglutarate.",null,["amine group","α-Ketoglutarate"]],
["k5","b12","The end result of the first step is a keto acid and glutamate.",null,["glutamate"]],
["k6","b12","The first reaction was run by a amino transferase enzyme that required the coenzyme pyridoxal phosphate.",null,["amino transferase enzyme","pyridoxal phosphate"]]],
main:[],
side:["Other, rare routes for removing the amine group"]},
{id:"m6-deam",mod:"m6",lec:"L4",lo:"6.2",h:"Step 2: oxidative deamination",
a:"Glutamate dehydrogenase pulls the amine off glutamate as ammonia and gives back α-ketoglutarate; it is the central regulatory enzyme of amino acid metabolism.",
core:[
["c1","Glutamate made in the liver or brought from the blood is converted back to α-ketoglutarate by glutamate dehydrogenase. This is deamination, strictly removing the amine group (as ammonia), not transamination; it is oxidative because the product is oxidized.","b10,b11",2],
["c2","Glutamate is the central amino acid for amino acid metabolism and glutamate dehydrogenase is the central regulatory enzyme.","b11",2]],
chk:[
["k1","b12","The second reaction is an oxidative deamination reaction.",null,["oxidative deamination"]],
["k2","b12","In the second step, we are once again removing an amine group from the glutamate, which turns it back into α-Ketoglutarate.",null,["amine","α-Ketoglutarate"]],
["k3","b12","However, in this second reaction, instead of merely moving the amine group, we removed it in the form of ammonia, hence the name deamination.",null,["removed"]],
["k4","b12","This second reaction was run by glutamate dehydrogenase.",null,["glutamate dehydrogenase"]]],
main:[
["m1","b11","glutamate dehydrogenase as the central regulatory enzyme"]],
side:[]},
{id:"m6-nh3",mod:"m6",lec:"L4",lo:"6.3",h:"Ammonia",
a:"The amine group comes off as ammonia, which is toxic, so it has to reach the liver fast; too much in the blood drains α-ketoglutarate and damages the brain.",
core:[
["c1","Oxidative deamination splits the amino acid into its carbon skeleton (the keto acid) and ammonia (NH3, which attracts a proton to form NH4+; used mostly interchangeably). Ammonia is toxic and must be neutralized or excreted immediately, in the liver; ammonia made elsewhere needs rapid transport there.","b13",2],
["c2","Toxic blood ammonia, as in impaired hepatic function, causes ammonia intoxication: tremors, slurred speech, blurred vision, coma, death. Likely because ammonia depletes α-ketoglutarate and impairs the citric acid cycle.","b13",3,{link:"Liver failure, such as cirrhosis, raises blood ammonia."}],
["c3","Excess ammonia travels in the blood as glutamine (ammonia + α-ketoglutarate -> glutamate -> glutamine). Glutaminase processes it in the intestines, kidneys and liver. Neonatal glutamine synthetase deficiency results in brain damage, organ failure and death.","b17",2]],
chk:[],main:[],side:[]},
{id:"m6-urea",mod:"m6",lec:"L4",lo:"6.2",h:"The urea cycle",
a:"The liver turns ammonia into urea in five reactions, two in the mitochondria and three in the cytosol; carbamoyl phosphate synthetase I sets the pace, aspartate brings the second nitrogen, and fumarate links the cycle to gluconeogenesis.",
core:[
["c1","The urea cycle removes ammonia from circulation in the liver, converts it to urea, and urea leaves in the urine. Five reactions: the first two in the mitochondria, the last three in the cytosol.","b13,b15",2],
["c2","Step 1 (mitochondrial matrix): CO2 + NH4+ + 2 ATP -> carbamoyl phosphate + 2 ADP, by carbamoyl phosphate synthetase I. The rate-limiting step; the enzyme is regulated by an allosteric activator.","b16",3,{alt:["CPS I"],link:"The allosteric activator of carbamoyl phosphate synthetase I is N-acetylglutamate."}],
["c3","Step 2 (mitochondrial matrix): ornithine + carbamoyl phosphate -> citrulline, by ornithine transcarbamoylase.","b16",2,{alt:["OTC","ornithine carbamoyltransferase"]}],
["c4","Steps 3 and 4 (cytosol): aspartate transfers a second amino group to citrulline, forming arginine and fumarate; requires a third ATP. That second amino group ends up on urea. Arginine is the immediate precursor of urea.","b16",2],
["c5","Fumarate leaving the cycle forms malate, which becomes oxaloacetate for gluconeogenesis in the liver.","b16",2],
["c6","Step 5 (cytosol): arginase hydrolyzes arginine into urea and ornithine. Ornithine is regenerated with each turn so the cycle continues.","b16",2],
["c7","Per turn: 3 ATP (2 at step 1, 1 at steps 3 and 4) and two nitrogens into urea, one from NH4+ (via carbamoyl phosphate) and one from aspartate.","b16",2]],
chk:[
["k1","b18","Step 1 Condensation of CO 2 , ammonia, and 2 ATP to form Carbamoyl Phosphate.",null,["Condensation of CO 2 , ammonia, and 2 ATP to form Carbamoyl Phosphate."]],
["k2","b18","Step 2 Ornithine combines with ammonia, now in the form of carbamoyl phosphate to form citrulline.",null,["Ornithine combines with ammonia, now in the form of carbamoyl phosphate to form citrulline."]],
["k3","b18","Steps 3-4 A second amino group is transfered to citrulline from aspartate to form arginine and fumarate,",null,["A second amino group is transfered to citrulline from aspartate to form arginine and fumarate,"]],
["k4","b18","Step 5 Arginine is hydrolyzed into urea and ornithine is regenerated",null,["Arginine is hydrolyzed into urea and ornithine is regenerated"]]],
main:[
["m1","b16","THIS is the rate limiting step of the cycle. The enzyme is regulated via an allosteric activator."]],
side:["Detailed mechanisms of the steps (lecture: stop the video at 5:10)"]},
// ================= M6 L5 Amino Acid Degradation Part 2: Carbon Skeleton Catabolism =================
{id:"m6-skelfate",mod:"m6",lec:"L5",lo:"6.2",h:"What happens to the carbon skeletons",
a:"Every carbon skeleton ends up as a citric acid cycle intermediate. Skeletons that give new oxaloacetate can make glucose; skeletons that give acetyl CoA or acetoacetyl CoA can only make fat or ketone bodies.",
core:[
["c1","All carbon skeletons are catabolized into citric acid cycle intermediates used for carbohydrate and/or lipid synthesis, so all or part of every amino acid's skeleton can become carbohydrate, fat or both.","b2,b4",2],
["c2","Glucogenic (the book says glycogenic; same thing): skeletons that form carbohydrate through gluconeogenesis (glucose, or glycogen). Ketogenic: skeletons that form fats, meaning fatty acids and/or ketone bodies.","b4",2,{alt:["glycogenic"]}],
["c3","Any skeleton that forms a citric acid cycle intermediate ends as a new oxaloacetate when the cycle completes; pyruvate forms oxaloacetate through pyruvate carboxylase. In the liver, excess oxaloacetate feeds gluconeogenesis.","b4",2],
["c4","Amino acids that form acetyl CoA or acetoacetyl CoA follow fatty acid synthesis or ketogenesis. Acetyl CoA can enter the citric acid cycle, but it first binds oxaloacetate, so there is no net oxaloacetate and no added gluconeogenesis.","b6",2]],
chk:[],main:[],side:[]},
{id:"m6-gk",mod:"m6",lec:"L5",lo:"6.2",h:"Glucogenic and ketogenic amino acids",
a:"Most amino acids are glucogenic, only leucine and lysine are strictly ketogenic, and four can go either way depending on what their skeleton forms.",
core:[
["c1","18 of the 20 common amino acids are glucogenic, 14 of them strictly glucogenic.","b4,b5",2],
["c2","Six are ketogenic. Leucine and lysine are the only strictly ketogenic amino acids.","b5,b6",2],
["c3","Both: tryptophan (ketogenic if it forms acetyl CoA or acetoacetyl CoA, glucogenic if pyruvate), isoleucine (acetyl CoA vs succinyl CoA), phenylalanine and tyrosine (acetoacetyl CoA vs fumarate).","b5,b6",2],
["c4","PKU: phenylalanine hydroxylase deficiency, so phenylalanine can't be converted to tyrosine and builds up. Tyrosine becomes essential. Treated with a low-phenylalanine diet (avoid aspartame); newborns are screened.","",2,{nolec:true}],
["c5","PKU: phenylpyruvate (the phenylketone in the urine) forms by transamination, phenylalanine + α-ketoglutarate -> phenylpyruvate + glutamate, driven by high phenylalanine.","",1,{nolec:true}],
["c6","PKU: tyrosine -> DOPA (neurotransmitter precursor) and melanin; phenylalanine competitively inhibits tyrosinase, so less DOPA (brain development) and less melanin (hypopigmentation).","",2,{nolec:true}],
["c7","PKU diet: low phenylalanine keeps plasma phenylalanine down, high tyrosine replaces what can't be made, preventing neurodevelopmental symptoms.","",1,{nolec:true}],
["c8","MSUD: defect in branched-chain alpha-keto acid dehydrogenase; leucine, isoleucine, valine and their alpha-keto acids build up (transamination still works), maple-syrup urine, brain damage; low branched-chain diet.","",1,{nolec:true}]],
chk:[
["k1","b7","Glycine",["Glucogenic","Ketogenic","Both"],"Glucogenic"],
["k2","b7","Isoleucine",["Both","Glucogenic","Ketogenic"],"Both"],
["k3","b7","Valine",["Glucogenic","Ketogenic","Both"],"Glucogenic"],
["k4","b7","Lysine",["Ketogenic","Both","Glucogenic"],"Ketogenic"],
["k5","b7","Leucine",["Ketogenic","Glucogenic","Both"],"Ketogenic"],
["k6","b7","Phenylalanine",["Both","Ketogenic","Glucogenic"],"Both"],
["k7","b7","Cysteine",["Glucogenic","Ketogenic","Both"],"Glucogenic"],
["k8","b7","Arginine",["Glucogenic","Ketogenic","Both"],"Glucogenic"],
["k9","b7","Threonine",["Glucogenic","Both","Ketogenic"],"Glucogenic"],
["k10","b7","Methionine",["Glucogenic","Both","Ketogenic"],"Glucogenic"]],
main:[],side:[]},
// ================= M7 L1 Structure and Function =================
{id:"m7-na",mod:"m7",lec:"L1",lo:"7.1",h:"Nucleic acids",
a:"DNA and RNA are chains of nucleotides joined 5' to 3' by phosphodiester linkages, so every strand has a 5' end and a 3' end.",
core:[
["c1","Nucleic acids (RNA and DNA) are polynucleotides: nucleotides linked by phosphodiester linkages, always between the 5' hydroxyl of one sugar and the 3' hydroxyl of the next. They are directional, with a 5' end and a 3' end named for the carbon with the free hydroxyl or phosphate.","b3,b4",2]],
chk:[],main:[],side:[]},
{id:"m7-rna",mod:"m7",lec:"L1",lo:"7.1",h:"RNA",
a:"RNA is single stranded with A, U, C and G, and its three main types each have a job in turning DNA into protein.",
core:[
["c1","RNA is single stranded; bases adenine, uracil, cytosine, guanine (A, U, C, G). It is the genetic material for some viruses; in eukaryotes most RNA types help convert DNA to protein.","b8",1],
["c2","mRNA: DNA is confined to the nucleus (or nucleoid) but proteins are made on ribosomes outside it, so DNA is transcribed into messenger RNA, which exits the nucleus carrying the information.","b10",1],
["c3","rRNA: the primary component of ribosomes; binds the mRNA on the ribosome to facilitate translation.","b10",1],
["c4","tRNA: interacts with the rRNA and brings the appropriate amino acids to the ribosome, adding them onto the growing polypeptide chain.","b10",1]],
chk:[
["k1","b12","Which of the following is not a base found in RNA?",["Uracil","Adenine","Thymine","Cytosine","Guanine"],"Thymine"],
["k2","b12","Which type RNA is responsible for bringing the amino acid onto the growing polypeptide chain?",["mRNA","rRNA","sRNA","tRNA"],"tRNA"],
["k3","b12","Which RNA is responsible for making up the ribosome?",["mRNA","rRNA","SRNA","tRNA"],"rRNA"],
["k4","b12","Which RNA is responsible for transcription of DNA?",["mRNA","rRNA","sRNA","tRNA"],"mRNA"],
["k5","b12","RNA is always single stranded in eukaryotic cells.",null,true]],
main:[],side:[]},
{id:"m7-dna",mod:"m7",lec:"L1",lo:"7.1",h:"DNA",
a:"DNA is two antiparallel strands held together by hydrogen bonds between complementary bases, A with T and C with G.",
core:[
["c1","DNA is double stranded. Each strand is held together by phosphodiester bonds; the two strands are linked by hydrogen bonds between the bases. The strands run antiparallel (the 5' end of one aligns with the 3' end of the other).","b14,b15",2],
["c2","The strands are complementary: A always pairs with T, C with G. DNA bases are A, T (in place of uracil), C, G. DNA carries the genetic code for all our proteins.","b15",2],
["c3","Writing the complementary strand: pair each base and reverse the end labels (5' across from 3').","b17",2],
["c4","Because A pairs with T and C with G, double-stranded DNA has equal amounts of A and T, and of C and G.","b15",1,{link:"So if a DNA sample is 30% A, it is 30% T, and C and G are 20% each."}]],
chk:[
["k1","b17","5' - 3' A - T C - G G - C G - C T - A A - T T - A 3' - 5'",null,["3'","T","G","C","C","A","T","A","5'"]]],
main:[],side:["Optional DNA structure video"]},
{id:"m7-nt",mod:"m7",lec:"L1",lo:"7.1",h:"Nucleotides",
a:"A nucleotide is a base, a pentose and a phosphate. Drop the phosphate and it's a nucleoside; drop the 2' oxygen and it's the DNA version.",
core:[
["c1","Nucleotides are the monomers of nucleic acids. They also serve in energy (ATP), as enzyme cofactors (NAD+) and in signal transduction (cAMP, GTP, GDP). Each has a nitrogenous base, a sugar ring and a phosphate group.","b18,b19",2],
["c2","The phosphate group makes a nucleotide a nucleotide; an unphosphorylated base + pentose is a nucleoside. The number of phosphates varies: AMP, ADP, ATP.","b19",2],
["c3","Nucleic acids are built from 5' triphosphate nucleotides. Two of the three phosphates form the leaving group, so there is always one phosphate per nucleotide in the chain.","b19",2],
["c4","The pentose carbons are numbered clockwise from the first carbon left of the oxygen; carbon 1 carries the base. The 5' and 3' ends are named by which has the phosphate and which the free hydroxyl.","b19",1],
["c5","The 2' carbon is oxygenated in ribonucleotides (RNA) and not in deoxyribonucleotides (DNA). Ribonucleotide reductase removes the oxygen and combines it with 2 H from NADPH, forming deoxyribose and water.","b19",2],
["c6","All bases are heteroaromatic nitrogen-containing molecules that absorb UV light around 250 to 270 nm. UV light (sunlight) chemically modifies the nucleotides of DNA, a mutagenic effect; hence sunscreen.","b19",2]],
chk:[
["k1","b21","sugar, phosphate, nitrogenous base",null,["phosphate","sugar","nitrogenous base"]]],
main:[],
side:["Phosphate groups bound elsewhere on nucleotides"]},
{id:"m7-purpyr",mod:"m7",lec:"L1",lo:"7.1",h:"Purines and pyrimidines",
a:"Purines (A, G) are the bigger two-ring bases and pyrimidines (C, T, U) the smaller one-ring bases, and in DNA a purine always pairs with a pyrimidine.",
core:[
["c1","There are two types of nitrogen-containing bases, purines and pyrimidines. In DNA a purine always binds a pyrimidine.","b22,b23",1],
["c2","Purines: shorter name, larger molecule. A six-atom ring attached to a five-atom ring, 9 atoms in all (2 shared). Adenine and guanine; the same adenine as in ATP and the same guanine as in GTP/GDP/GMP.","b26",2],
["c3","Pyrimidines: longer name, smaller molecule, a single six-atom ring. Cytosine, thymine, uracil.","b28",2]],
chk:[
["k1","b33","Adenine",["Purine","Pyrimidine"],"Purine"],
["k2","b33","Guanine",["Purine","Pyrimidine"],"Purine"],
["k3","b33","Cytosine",["Pyrimidine","Purine"],"Pyrimidine"],
["k4","b33","Uracil",["Pyrimidine","Purine"],"Pyrimidine"],
["k5","b33","Thymine",["Pyrimidine","Purine"],"Pyrimidine"],
["k6","b33","Two rings",["Purine","Pyrimidine"],"Purine"],
["k7","b33","Smaller of the two types of nucleotides",["Pyrimidine","Purine"],"Pyrimidine"]],
main:[],side:[]},
{id:"m7-names",mod:"m7",lec:"L1",lo:"7.1",h:"Base, nucleoside, nucleotide names",
a:"The name changes with what is attached: base alone, base plus sugar (-sine or -dine), base plus sugar plus phosphate.",
core:[
["c1","With nothing attached the bases are adenine, guanine, cytosine, uracil, thymine, and these names are used most of the time, even inside RNA and DNA.","b30",1],
["c2","Attached to a sugar, the name ends in -sine for purines and -dine for pyrimidines (adenosine, thymidine). With deoxyribose instead of ribose, add deoxy- (deoxyadenosine, deoxythymidine).","b29,b30",2],
["c3","Attached to a phosphorylated sugar, add mono-, di- or triphosphate: adenosine monophosphate (AMP), thymidine diphosphate (TDP).","b30",1]],
chk:[],main:[],
side:["Drawing the five bases or labeling every carbon (lecture: won't be asked)"]},
// ================= M7 L2 Pentose Phosphate Pathway =================
{id:"m7-ppp",mod:"m7",lec:"L2",lo:"7.3",h:"The pentose phosphate pathway",
a:"The PPP is a side route for glucose that makes NADPH and ribose, all in the cytoplasm, busiest in tissues that make fat or divide fast.",
core:[
["c1","An alternative route for glucose catabolism with two functions: NADPH (mostly for fatty acid synthesis) and ribose for nucleotides. It joins glucose catabolism to nucleotide anabolism.","b2",2],
["c2","Also called the hexose monophosphate shunt. The whole pathway is in the cytoplasm of most tissues, most active in liver, adipose and mammary glands and in rapidly dividing cells such as bone marrow.","b2",2,{alt:["hexose monophosphate shunt","phosphogluconate pathway"]}],
["c3","Why those tissues: liver, adipose and mammary gland make fatty acids (they need NADPH); dividing cells make nucleotides (they need ribose).","b2",2,{link:"The busy tissues are the ones making fatty acids (NADPH) or dividing (ribose)."}],
["c4","Summary: 3 glucose-6-phosphate -> 3 CO2 + 3 pentoses. The pentoses go to nucleotide synthesis or are rearranged into 2 glucose-6-phosphate + 1 glyceraldehyde-3-phosphate to keep making NADPH. Two phases: the irreversible oxidative phase (main focus) and the reversible non-oxidative phase.","b2",2]],
chk:[],main:[],
side:["Glucose, fructose and galactose from the GI tract"]},
{id:"m7-ox",mod:"m7",lec:"L2",lo:"7.3",h:"The oxidative phase",
a:"Three irreversible steps take glucose-6-phosphate to ribulose 5-phosphate, giving off one CO2 and making two NADPH; the first step commits and limits the rate.",
core:[
["c1","Glucose-6-phosphate -> ribulose-5-phosphate + CO2, with 2 NADPH per G6P. Summary: Glucose-6-Phosphate + 2NADP+ + H2O -> Ribulose-5-Phosphate + 2NADPH + 2H+ + CO2.","b4,b5",2],
["c2","Three steps, all irreversible. The first is the commitment step and the rate-limiting step.","b7",1],
["c3","Steps 1 and 2: glucose-6-phosphate dehydrogenase removes a hydrogen from G6P; the hydrogen goes to NADP+ (NADPH) and G6P becomes 6-phosphogluconate. Dehydrogenation = oxidation.","b8,b9",2,{alt:["G6PD"]}],
["c4","Step 3: oxidative decarboxylation of 6-phosphogluconate by 6-phosphogluconate dehydrogenase: NADPH again, a carbon leaves as CO2, and the product is ribulose-5-phosphate.","b10,b11",2]],
chk:[
["k1","b12","Phase 1: The Oxidative Phase",null,["Oxidative"]],
["k2","b12","Reaction 1-2:Glucose-6-Phosphate + NADP+ + H2O --> 6-Phosphogluconate + NADPH + 2H+ (ENZYME: Glucose-6-phosphate dehydrogenase)",null,["Glucose-6-Phosphate","H2O","6-Phosphogluconate","NADPH","Glucose-6-phosphate dehydrogenase"]],
["k3","b12","Reaction 3: 6-phosphogluconate + NADP+ --> Ribulose-5-Phosphate + NADPH + CO2 (ENZYME: 6-phosphogluconate dehydrogenase)",null,["NADP+","Ribulose-5-Phosphate","CO2","6-phosphogluconate dehydrogenase"]]],
main:[
["m1","b7","the first step is the commitment step, and the rate limiting step"]],
side:["The lactone intermediate","H6P dehydrogenase and cortisone to cortisol (Fun Fact)"]},
{id:"m7-g6pd",mod:"m7",lec:"L2",lo:"7.3",h:"G6P dehydrogenase: regulation and deficiency",
a:"NADPH feeds back on G6P dehydrogenase, and red blood cells depend on this pathway for all their NADPH, so a deficiency lets them burst.",
core:[
["c1","G6P dehydrogenase is the regulating point of the PPP. Its reaction is NADP+-dependent, so it is regulated by negative feedback with NADPH, which lowers NADP+ availability so there is nothing to accept the hydrogen.","b11",2],
["c2","The PPP is the only source of NADPH for red blood cells and protects them from oxidative damage. G6P dehydrogenase deficiency causes acute hemolysis of red blood cells, resulting in hemolytic anemia.","b11",3,{link:"Attacks follow oxidative stress such as fava beans, some drugs or infection; NADPH keeps glutathione able to protect the cell."}]],
chk:[],
main:[
["m1","b11","As we mentioned, the enzyme G6P dehydrogenase is the regulating point of the PPP."]],
side:[]},
{id:"m7-nonox",mod:"m7",lec:"L2",lo:"7.3",h:"The non-oxidative phase",
a:"Ribulose 5-phosphate becomes ribose 5-phosphate for nucleotides, or, when the cell needs NADPH more, transketolase and transaldolase shuffle carbons until three pentoses become two F6P and one G3P for glycolysis.",
core:[
["c1","The non-oxidative phase is a series of reversible reactions that rearrange the pentose depending on the cell's needs. First step: ribulose-5-phosphate becomes the epimer xylulose-5-phosphate or the isomer ribose-5-phosphate. Ribose-5-phosphate ketoisomerase forms R5P, which supplies the ribose for nucleotides.","b15,b17,b18,b19",2,{alt:["ribose-5-phosphate isomerase","phosphopentose isomerase"]}],
["c2","Many cells need NADPH far more than nucleotides; then R5P and X5P are converted to glyceraldehyde-3-phosphate and fructose-6-phosphate by transketolase (moves 2 carbons, ketose donor to aldose acceptor) and transaldolase (moves 3 carbons): transketolase, transaldolase, transketolase.","b19",2],
["c3","C5 + C5 <-> C3 + C7 (transketolase); C3 + C7 <-> C6 + C4 (transaldolase, first F6P); C4 + C5 <-> C6 + C3 (transketolase, second F6P and G3P). Overall 3 C5 <-> 2 C6 + C3.","b19,b20",3],
["c4","Transketolase and transaldolase link the PPP to glycolysis by turning excess R5P into glycolytic intermediates.","b19",1],
["c5","High fructose corn syrup: fructose reaches the liver through the hepatic portal vein and undergoes rapid glycolysis, bypassing glucose's regulatory steps. More fatty acid synthesis, VLDL secretion and fatty liver disease.","b19",1]],
chk:[
["k1","b20","Phase 2 is the non-oxidative phase",null,["non-oxidative"]],
["k2","b20","Most important for us is step one, the formation of (spell it out) ribose-5-phophate via the enzyme ribose-5-phosphate ketoisomerase because this will be used to make nucleotides in the next lesson.",null,["ribose-5-phophate","ribose-5-phosphate ketoisomerase","nucleotides"]],
["k3","b20","The other option would be to form more NADPH, which happens when a cell needs more energy or fat. In order to do this, it must convert R5P and X5P back into glyceraldehyde-3-phosphate and fructose-6-phosphate.",null,["NADPH","glyceraldehyde-3-phosphate"]],
["k4","b20","1. Two 5 carbon molecules convert to a 3 carbon and a 7 carbon molecule via the enzyme transketolase.",null,["3","7","transketolase"]],
["k5","b20","2. The 3 carbon and 7 carbon molecules are converted to a 4 carbon and 6 carbon molecule via the enzyme transaldolase. This has created a F6P.",null,["4","6","transaldolase"]],
["k6","b20","3. The final 5 carbon molecule and the remaining 4 carbon molecule are converted to a 3 carbon and 6 carbon molecule via another transketolase enzyme. These are the second F6P and a G3P.",null,["3","6","transketolase"]]],
main:[],
side:["Non-oxidative video detail beyond the summary"]},
// ================= M7 L3 Biosynthesis of Purine Nucleotides =================
{id:"m7-pur",mod:"m7",lec:"L3",lo:"7.2",h:"De novo purine synthesis",
a:"Purines are built right on the ribose: R5P is activated to PRPP, ten steps make IMP, and IMP becomes AMP or GMP. Glutamine gives the amino groups, glycine starts the ring and tetrahydrofolate gives the carbons.",
core:[
["c1","Nucleotides are made de novo (from the beginning) or through the salvage pathway from degraded nucleic acids. Humans depend mainly on de novo synthesis; many parasites rely only on salvage, which makes salvage an antiparasitic drug target.","b2",2],
["c2","De novo synthesis needs amino acids, ribose, CO2 and NH3. Glutamine (from glutamate) provides the amino groups.","b4,b6,b9",2],
["c3","Ribose-5-phosphate from the PPP is activated to PRPP: two phosphoryl groups from ATP are transferred to R5P by PRPP synthetase, which starts the de novo pathway.","b6,b7,b8",2,{alt:["5-phosphoribosyl-1-pyrophosphate"]}],
["c4","Ten steps later a purine ring is formed on the ribose: inosinate (IMP), the precursor of the other purines. Glycine is the precursor for all purines (attached in step 2); tetrahydrofolate contributes the carbons.","b8,b9",3,{alt:["inosinate","inosine monophosphate"]}],
["c5","IMP + aspartate (needs GTP) -> AMP -> ADP -> ATP. IMP + glutamine (needs ATP) -> GMP -> GDP -> GTP. Each can be deoxygenated (dAMP, dGMP and so on).","b9",2],
["c6","De novo purine synthesis runs in the cytosol, mostly in the liver.","",1,{nolec:true}]],
chk:[
["k1","b5","What is the precursor for most amino groups?",["Glycine--->Aspartate","Glutamate---->Aspartate","Glutamate--->Glutamine","Glutamine--->Glycine"],"Glutamate--->Glutamine"],
["k2","b11","What was the value of Glutamine in purine synthesis?",["It provides the amino group","It is the precursor for all purine rings","It contributes the carbons"],"It provides the amino group"],
["k3","b11","What is the value of Glycine in purine synthesis?",["It provides the amino group","It is the precursor for all purine rings","It contributes the carbons"],"It is the precursor for all purine rings",{sup:true}],
["k4","b11","What is the value of Tetrahydrofolate in purine synthesis?",["It provides the amino group","It is the precursor for all purine rings","It contributes the carbons"],"It contributes the carbons"]],
main:[],
side:["The individual ten steps"]},
{id:"m7-pursalv",mod:"m7",lec:"L3",lo:"7.2",h:"Purine salvage and regulation",
a:"Salvage reuses free purine bases with PRPP and saves ATP; PRPP supply is the main control, AMP and GMP feed back on IMP, and anticancer drugs cut off tetrahydrofolate.",
core:[
["c1","Salvage happens mainly in the liver, for tissues that can't synthesize nucleotides directly (brain, red and white blood cells). It recycles intact purines from degraded nucleic acids and nucleotides and skips most of the energy-consuming steps, saving a lot of ATP.","b12",2],
["c2","Main process, salvage of purine bases: free purine + PRPP -> purine mononucleotide + PPi (adenine -> AMP, hypoxanthine -> IMP). Minor process: purine ribonucleoside + ATP -> phosphorylated ribonucleoside + ADP.","b12",2],
["c3","De novo synthesis costs a lot of energy and is tightly regulated. The primary regulation site is PRPP concentration, controlled by R5P availability. AMP and GMP add negative feedback by inhibiting IMP synthesis.","b13",2],
["c4","Blocking nucleotide formation stops cancer cells from growing and spreading. Many anticancer therapies inhibit the formation of tetrahydrofolates and so block purine synthesis.","b13,b14",2,{link:"Tetrahydrofolate comes from folate (vitamin B9), the same coenzyme behind spina bifida in Module 6."}],
["c5","Gout: purines are broken down to uric acid (xanthine oxidase). Too much uric acid forms crystals in the joints. Allopurinol blocks xanthine oxidase; purine-rich food (red meat, organ meat, seafood) and alcohol raise uric acid.","",2,{nolec:true}],
["c6","Lesch-Nyhan syndrome is a defect in a purine salvage enzyme (HGPRT), so purines are broken down instead of salvaged and uric acid rises.","",1,{nolec:true}],
["c7","6-Mercaptopurine: purine analog that blocks de novo purine synthesis; activated by HGPRT.","",1,{nolec:true}]],
chk:[],
main:[
["m1","b13","The primary regulation site occurs via PRPP concentration, which is controlled via the availability of R5P."],
["m2","b13","Additional regulation sites occur though other negative feedback loops involving AMP and GMP, both of which will inhibit the synthesis of IMP."]],
side:[]},
// ================= M7 L4 Biosynthesis of Pyrimidine Nucleotides =================
{id:"m7-pyr",mod:"m7",lec:"L4",lo:"7.2",h:"Pyrimidine synthesis",
a:"Pyrimidines build the ring first: carbamoyl phosphate synthetase II in the cytosol, aspartate, orotate, then onto PRPP to make UMP, which leads to CTP and, through dUMP, to TMP.",
core:[
["c1","Pyrimidines: the ring is built first and then added to the ribose (PRPP), unlike purines, which are built on the ribose.","b2,b7",2],
["c2","Glutamine + CO2 (as bicarbonate) + 2 ATP -> carbamoyl phosphate by carbamoyl phosphate synthetase II, in the cytosol. It is a different enzyme from carbamoyl phosphate synthetase I, the mitochondrial urea cycle enzyme; the two compartments keep separate pools of carbamoyl phosphate.","b6,b7,b8",2,{alt:["CPS II"]}],
["c3","Aspartate is the precursor for all pyrimidines (attached in step 2). Five steps later the ring, orotate, binds PRPP to form uridine monophosphate (UMP), the precursor of the other pyrimidines; UMP -> UDP -> UTP.","b5,b7,b8",2],
["c4","CTP is formed from UTP by adding glutamine, with ATP; it can be deoxygenated to dCTP.","b8",1],
["c5","To make TMP, UMP is first reduced to dUMP by ribonucleotide reductase; dUMP -> TMP -> TDP -> TTP.","b8",2,{alt:["thymidylate","dTMP"]}],
["c6","Salvage: mammalian cells reuse few free pyrimidines; uridine, cytidine, thymidine and deoxycytidine are converted to their nucleotides, phosphorylated by ATP (NDP + ATP -> NTP + ADP).","b11",1],
["c7","Regulation is similar to purines: PRPP control affects both; additional negative feedback involves UMP.","b12",2],
["c8","Methotrexate (anticancer) targets dihydrofolate reductase, again hitting tetrahydrofolate, which dividing cells need to make TMP.","b12",2,{alt:["DHFR"]}],
["c9","5-FU blocks thymidylate synthase (dUMP -> TMP); hydroxyurea blocks ribonucleotide reductase (no deoxyribonucleotides for DNA).","",2,{nolec:true}]],
chk:[
["k1","b4","Remind me, what was the amino acid that I said was the precursor for all the purines? glycine",null,["glycine"]],
["k2","b10","Bicarbonate, NH3, 2 ATP, Carbamoyl Phosphate, Aspartate",null,["Bicarbonate","NH3","2 ATP","Carbamoyl Phosphate","Aspartate"]]],
main:[
["m1","b12","Additional regulation sites occur through negative feedback loops involving UMP."]],
side:["The individual five steps"]},
{id:"m7-pvp",mod:"m7",lec:"L4",lo:"7.2",h:"Purine vs pyrimidine synthesis",
a:"Purine and pyrimidine synthesis share their ribose source and PRPP, and differ in precursor amino acid, ring order, first product, carbon donor and carbamoyl phosphate synthetase II.",
core:[
["c1","Same: the origin of the ribose (R5P from the PPP, activated as PRPP). Different: precursor amino acid (glycine vs aspartate), ring order (on the ribose vs ring first), first product (IMP vs UMP), carbamoyl phosphate synthetase II (pyrimidines only).","b13",2],
["c2","Carbamoyl phosphate synthetase I vs II: mitochondria vs cytosol, ammonia vs glutamine as the nitrogen source, urea cycle vs pyrimidine synthesis.","b7",2]],
chk:[
["k1","b13","Which of the following is the same between purine and pyrimidine synthesis?",["The origin of the ribose","The precursor amino acid","The ring formation order","The carbon skeleton donor"],"The origin of the ribose"],
["k2","b13","Which of these is different between purine and pyrimidine formation?",["The requirement for carbon dioxide","The importance of PRPP","The importance of tetrahydrofolate","The important of carbamoyl phosphate synthetase II"],"The important of carbamoyl phosphate synthetase II"]],
main:[],side:[]}
];
INV.KINDS=KINDS;INV.TAGS=TAGS;
if(typeof module!=="undefined")module.exports=INV;
