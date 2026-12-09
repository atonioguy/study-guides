// Topics, mock blueprint (quota per mock), cheat sheet sections.
// quota = weight of each section in the Modules 7-8 half of a mock (15 of 30). Module weights are the sums
// (M7 10, M8 7), so a 30-question mock gets about 9 M7 + 6 M8 + 15 student questions.
const TOPICS = {
 'm7-hist':   {m:7, name:'History: three etiological theories', quota:2},
 'm7-humors': {m:7, name:'Hippocrates\' four humors', quota:1},
 'm7-dsm':    {m:7, name:'Diagnosing mental illness: the DSM', quota:2},
 'm7-mde':    {m:7, name:'Mood episodes: depressive and manic', quota:2},
 'm7-mood':   {m:7, name:'Unipolar and bipolar disorders', quota:1},
 'm7-asd':    {m:7, name:'Autism spectrum disorder', quota:1},
 'm7-pharm':  {m:7, name:'Psychopharmacology', quota:1},
 'm8-health': {m:8, name:'Health psychology, stress, and the GAS', quota:1},
 'm8-resp':   {m:8, name:'Psychological responses and stressors', quota:1},
 'm8-disease':{m:8, name:'Stress and disease', quota:1},
 'm8-protect':{m:8, name:'Eight strategies to protect health', quota:1},
 'm8-resil':  {m:8, name:'Resilience', quota:1},
 'm8-mind':   {m:8, name:'Mindset and mindfulness', quota:1},
 'm8-adv':    {m:8, name:'Psychology\'s advances in medicine', quota:1},
};
const B = s => `<b class="bt">${s}</b>`;
const TB = '<span class="tbm">textbook</span>';
const FIG = (k, alt) => `<img src="@o_${k}" alt="${alt}">`;
const LEC = t => `<span class="lect">lecture ${t}</span>`; // said in the lecture, not in the notes

const SHEET = {
/* ============ MODULE 7: PSYCHOLOGICAL DISORDERS ============ */
'm7-hist': `
<p>Mental illness is harder to diagnose than physical illness: its precursors and symptoms are hard to observe and measure. So its history is <b>non-linear (cyclical)</b>. Behaviors that deviated from the norms of the time were called abnormal, and the people who showed them were isolated, ridiculed, and ostracized.</p>
<p>Three historical approaches, <b>in the order they arrived</b>: supernatural → somatogenic → psychogenic.</p>
<dl>
<dt>${B('Supernatural theories')}</dt><dd>Evil spirits, displeasure of the gods, eclipses, planetary gravitation, curses, sin. Religious and philosophical explanations from before science.</dd>
<dd>${B('Trephination')}: drilling holes in the skull to treat head injuries and epilepsy and to release trapped evil spirits (1525 cave engravings). "Clearly it was not effective." ${LEC('03:54')}</dd>
<dt>${B('Somatogenic theories')}</dt><dd>Disturbances in physical functioning: illness, genetic inheritance, brain damage or imbalance.</dd>
<dd>Egypt, 1900 BC: the "wandering uterus," named ${B('hysteria')} by the Greeks; treated by sniffing strong substances to guide the uterus back. Freud's earliest patients were also women diagnosed with hysteria. ${LEC('05:18')}</dd>
<dd>${B('Hippocrates')} (~400 BC): separated superstition and religion from medicine with an observable, measurable explanation, the four humors (next section). Made medicine empirical, pioneered "do no harm." ${B('Humorism')} lasted as a somatogenic theory until the 19th century.</dd>
<dt>${B('Psychogenic theories')}</dt><dd>Traumatic or stressful experiences, maladaptive learned associations and cognitions, distorted perceptions. <b>Galen</b> (130–201 AD), a Greek physician, recognized psychological stress as a cause of abnormal behavior.</dd>
</dl>
<h4>Asylums to humanism</h4>
<ul><li><b>16th century</b>: hospitals and asylums confined the mentally ill together with the poor, homeless, unemployed, and criminals. Goal: <b>protect the public</b>, not the patient. Mental illness seen as ${B('animalism')}: no capacity to reason or self-control; fear was the treatment.</li>
<li><b>18th century humanism</b>: better hospital conditions, purposeful activity, freedom to move about the grounds.</li></ul>
<p>Today somatogenic and psychogenic theories coexist in the ${B('Biopsychosocial model')}: mental illness is <b>multi-factorial</b> (biological + psychological + social).</p>
<table><tr><th>Circle</th><th>Examples in the figure</th></tr>
<tr><td>Biological</td><td>physical health, disability, genetic vulnerabilities</td></tr>
<tr><td>Psychological</td><td>coping skills, social skills, self-esteem</td></tr>
<tr><td>Social</td><td>peers, family circumstances, school</td></tr>
<tr><td>Overlaps</td><td>drug effects, temperament, IQ, family relationships, trauma</td></tr></table>
<p class="ez">Easy to confuse: somatogenic = the <b>body</b> (soma) causes it; psychogenic = the <b>mind</b>/experience causes it. Hippocrates = somatogenic; Galen = psychogenic. Trephination and evil spirits = supernatural.</p>`,

'm7-humors': `
<p>Hippocrates: health is a <b>balance</b> of four bodily fluids, each tied to a temperament (personality) and an organ. Too much of one gives its behavior.</p>
<table><tr><th>Humor</th><th>Temperament</th><th>Organ (per the notes)</th><th>Behavior</th></tr>
<tr><td>Blood</td><td>Sanguine</td><td>Liver</td><td>Carefree, happy, hopeful</td></tr>
<tr><td>Yellow bile</td><td>Choleric</td><td>Spleen</td><td>Volatile, irritable</td></tr>
<tr><td>Black bile</td><td>Melancholic</td><td>Gall bladder</td><td>Apathetic, introspective</td></tr>
<tr><td>Phlegm</td><td>Phlegmatic</td><td>Lungs</td><td>Sluggish, lazy</td></tr></table>
<ul><li>Why the liver: in early autopsies the liver held the most blood; we now know blood is made in the bone marrow. ${LEC('07:25')}</li>
<li>Too much blood: bled with leeches. ${LEC('08:31')}</li></ul>
<p class="ez">Easy to confuse: choleric (yellow, irritable) vs melancholic (black, apathetic). Sanguine is the only "happy" humor. Phlegmatic = lazy. The organ pairing for the two biles follows the notes and lecture (see Source conflicts).</p>`,

'm7-dsm': `
<p>Before the 19th century there was no standard classification; each physician treated by what he knew.</p>
<dl>
<dt>Emil Kräpelin (1883)</dt><dd>German psychiatrist; comprehensive system of disorders built on <b>patterns of symptoms suggesting an underlying physiological cause</b>. Paved the way for the DSM.</dd>
<dt>${B('Diagnostic and Statistical Manual of Mental Disorders (DSM)')}</dt><dd>First edition published by the APA in <b>1952</b>. Early versions evolved organically: topical, descriptions of specific problem behaviors (physicians' notes analyzed for themes ${LEC('15:30')}).</dd>
<dt>DSM-III (1980)</dt><dd>Overhaul: <b>multiaxial</b> system accounting for the whole person. First use of ${B('operational definitions')} → better validity and reliability internationally.</dd>
</dl>
<table><tr><th>Axis</th><th>Covers</th></tr>
<tr><td>I</td><td>Clinical syndrome</td></tr><tr><td>II</td><td>Personality disorders / mental retardation</td></tr>
<tr><td>III</td><td>Medical conditions</td></tr><tr><td>IV</td><td>Psychosocial and environmental stressors</td></tr>
<tr><td>V</td><td>Global assessment of functioning</td></tr></table>
<ul><li><b>DSM-III key results</b>: <b>fewer</b> schizophrenia diagnoses (it had become a catch-all ${LEC('18:37')}), more consistent diagnoses, better research, <b>more</b> unipolar/bipolar affective and personality disorder diagnoses.</li>
<li><b>Pitfall</b>: clinicians used the symptoms as a <b>checklist</b>.</li></ul>
<h4>Today: DSM-5 (2013), text revision DSM-5-TR (2022)</h4>
<p>Operational definitions, common symptomology, and measures of <b>frequency, severity, and duration</b>, plus degree of impaired functioning.</p>
<table><tr><th>Section</th><th>Contents</th></tr>
<tr><td>I: Basics</td><td>Guidelines for professional use ("it isn't just a checklist" ${LEC('21:24')})</td></tr>
<tr><td>II: Criteria and codes</td><td>Each chapter a condition; <b>largest</b> section</td></tr>
<tr><td>III: Emerging measures and models</td><td>Assessment tools, cultural differences, emerging conditions</td></tr></table>
<p><b>Key results</b>: disorders grouped by underlying vulnerabilities and symptom characteristics; aligned with the <b>WHO</b>'s international classification of disease; considers gender, race, ethnicity. Diagnosable disorders have <b>tripled</b> since 1952; <b>50%</b> of Americans will have at least one diagnosis in their lifetime.</p>
<p class="ez">Easy to confuse: DSM-I 1952 (first) · DSM-III 1980 (axes, operational definitions, checklist pitfall) · DSM-5 2013 / TR 2022 (sections, WHO alignment). Kräpelin 1883 came before all of them.</p>`,

'm7-mde': `
<p>${B('Mood disorders')}: extended periods of depressed, euphoric, or irritable mood that, with other symptoms, cause <b>significant distress</b> and interfere with daily functioning. Include depression, mania, unipolar, and bipolar disorders. A <i>disorder</i> needs symptoms <b>plus</b> ${B('impaired functioning')}.</p>
<p class="mut">Kerr: "I'm not going to ask you to memorize this table," but know that diagnosis is multi-pronged: minimum symptoms + minimum time + distress and impairment. ${LEC('25:56')}</p>
<table><tr><th></th><th>Major depressive episode (MDE)</th><th>Manic / hypomanic episode</th></tr>
<tr><td>Duration</td><td><b>Two weeks</b></td><td>Mania <b>one week</b> or longer; hypomania <b>four or more days</b></td></tr>
<tr><td>Required</td><td>Significant distress and impaired functioning; ${B('Anhedonia')} (loss of interest in joyful things); <b>5 or more</b> symptoms, all day, almost every day</td><td>Distinct period of abnormal, persistent euphoria, expansive or irritable mood; increased goal-directed activity/energy; <b>at least 3</b> symptoms</td></tr>
<tr><td>Symptoms</td><td>Depressed mood; diminished interest; weight loss or gain; insomnia/hypersomnia; psychomotor agitation or retardation; fatigue; worthlessness/excessive guilt; diminished concentration, indecisiveness; recurrent thoughts of death, suicidal ideation or attempt</td><td>Inflated self-esteem or ${B('grandiosity')}; increased goal-directed activity or psychomotor agitation; reduced need for sleep; racing thoughts/flight of ideas; distractibility; increased talkativeness; excessive involvement in risky behaviors</td></tr>
<tr><td>Treatment</td><td>Rule out substances and medical conditions first. 1. Psychoactive drugs: MAOIs (earliest), tricyclics, <b>SSRIs</b> (most common now), SNRIs · 2. ECT · 3. TMS · 4. Deep brain stimulation (electrode) · 5. Behavioral, cognitive, interpersonal therapy</td><td>1. <b>Mood stabilizers</b>: lithium (Lithobid), valproic acid (Depakene), divalproex sodium (Depakote), carbamazepine (Tegretol, Equetro), lamotrigine (Lamictal) · 2. Antipsychotics: haloperidol, chlorpromazine · 3. Self-care: sleep, avoid stimulating drugs and events · 4. Various therapies</td></tr></table>
<h4>From the lecture</h4>
<ul><li>SSRIs work for about <b>80%</b> of people; for the other 20%, an SNRI or an SSRI + SNRI combination. ${LEC('29:47')}</li>
<li>Behavioral, cognitive, CBT, and interpersonal therapy have the most consistent results for an MDE, usually <b>combined</b> with a drug; drugs often come first for <b>2–4 weeks</b> so the person can focus enough for therapy. ${LEC('30:49')}</li>
<li>Lithium historically works best but is kept for extreme cases because of its side effects. ${LEC('34:21')}</li>
<li>Antipsychotics can leave the person "numb." Therapy is <b>less effective</b> for mania than for depression: hard to have a rational conversation in a manic state. ${LEC('35:29')}</li></ul>
<p class="ez">Easy to confuse: MDE needs 5 symptoms for 2 weeks; mania needs 3 symptoms for 1 week; hypomania 4 days. Anhedonia (no joy, depression) vs grandiosity (inflated self, mania). Mood stabilizers treat mania; SSRIs treat depression.</p>`,

'm7-mood': `
<p>Now from a single <b>episode</b> to a <b>disorder</b>.</p>
<table><tr><th></th><th>Unipolar: MDD and PDD (dysthymia)</th><th>Bipolar: BD I, BD II, cyclothymic</th></tr>
<tr><td>Criteria</td><td>At least <b>1 or more MDEs</b>; <b>no history</b> of manic or hypomanic episodes; depression most of the day on more days than not; at least <b>2 years</b>; at least <b>two</b> of the symptoms</td><td>A single manic episode, <b>or</b> a single hypomanic <b>and</b> depressive episode, <b>or</b> numerous alternating hypomania and depression; at least <b>2 years</b>; no more than <b>2 symptom-free months</b>; significant distress and impairment</td></tr>
<tr><td>Symptoms</td><td>Poor appetite or overeating; insomnia or hypersomnia; low energy or fatigue; low self-esteem; poor concentration or difficulty deciding; hopelessness</td><td>Same as the manic/hypomanic and depressive episodes</td></tr>
<tr><td>Treatment</td><td>Rule out substances/medical causes. High comorbidity of MDD and PDD. 1. Psychotherapy · 2. Psychoactive drugs (same as above)</td><td>High comorbidity: anxiety, ADHD, PTSD. 1. Psychoeducation · 2. Psychotherapy, family-focused therapy · 3. Drugs: mood stabilizers, antipsychotics, antidepressants · 4. Self-management · 5. Healthy lifestyle habits · 6. ECT</td></tr></table>
<ul><li>Lifetime prevalence: MDD <b>15%</b>, PDD <b>0.5%</b>. Average onset in the <b>mid-20s</b> for both sexes. Females are <b>2–3 times</b> more likely to develop a mood disorder.</li>
<li>Bipolar: "numerous" usually means more than five ${LEC('38:58')}; no cure, worsens with age, so psychoeducation matters; family therapy because it is hard on relationships ${LEC('39:40')}.</li></ul>
<p class="ez">Easy to confuse: unipolar = depression only (any mania rules it out); bipolar = mania or hypomania present. Both rows require at least 2 years. Comorbidity: MDD with PDD (unipolar) vs anxiety, ADHD, PTSD (bipolar).</p>`,

'm7-asd': `
<p>${B('Autism Spectrum Disorder (ASD)')}: a developmental disorder emerging in the <b>first 3 years</b> and persisting for life; a profound social disability. Social brain systems emerge in infancy, so social neuroscience can help diagnose ASD <b>before symptoms are clearly present</b>.</p>
<p>Defined by profound difficulty in <b>social interaction and communication</b> AND <b>repetitive or restricted interests, cognitions, and behaviors</b>.</p>
<table><tr><th>Before 2013 (historical)</th><th>Severity</th><th>Description</th></tr>
<tr><td>${B('Autistic Disorder')}</td><td>Most severe</td><td>Communication troubles, repetitive behaviors, social challenges</td></tr>
<tr><td>${B('Pervasive Development Disorder, Not Otherwise Specified')}</td><td>Middle</td><td>Didn't fully meet autistic disorder or Asperger's</td></tr>
<tr><td>${B('Asperger\'s Syndrome')}</td><td>Mildest</td><td>Milder symptoms affecting communication or social skills</td></tr></table>
<table><tr><th>DSM-5 level</th><th>Support</th><th>Examples</th></tr>
<tr><td>${B('ASD Level 1')}</td><td><b>Some</b> support (lowest)</td><td>Inhibited social interaction, poor organization and planning</td></tr>
<tr><td>${B('ASD Level 2')}</td><td><b>Substantial</b> support (mid)</td><td>Trouble with verbal communication, very restricted interests, frequent repetitive behaviors; problems readily obvious to others</td></tr>
<tr><td>${B('ASD Level 3')}</td><td><b>Very substantial</b> support (most severe)</td><td>Level 1 and 2 signs, far more severe; limited ability to communicate and interact</td></tr></table>
<ul><li>Classrooms ${LEC('43:35')}: autistic disorder → special-education classroom; Asperger's and PDD-NOS → mainstreamed with pull-out. Level 1 and 2 → mainstreamed (Level 2 with substantial support); Level 3 → unlikely mainstreamed, may live in a group home.</li>
<li>Repetitive movements (rocking, tapping) are a comfort behavior for the person. ${LEC('43:13')}</li></ul>
<p class="ez">Easy to confuse: the old labels ran severe → mild as Autistic → PDD-NOS → Asperger's; the new levels run mild → severe as 1 → 2 → 3 ("some," "substantial," "very substantial").</p>`,

'm7-pharm': `
<dl>
<dt>${B('Psychopharmacology')}</dt><dd>The study of how drugs affect behavior.</dd>
<dt>${B('Mechanism of action (MOA)')}</dt><dd>The specific biochemical interaction through which a drug produces its effect; how it enters and works in the body to relieve symptoms.</dd>
<dt>${B('Neurotransmitter')}, ${B('synapse')}</dt><dd>~86 billion neurons release neurotransmitters across the synapse; the neurotransmitter binds a postsynaptic receptor (a protein) on the receiving neuron.</dd>
<dt>${B('Psychoactive drugs')}</dt><dd>Any drug that changes how we feel does so by <b>altering neuronal communication</b>: the level of neurotransmitter or how long it stays active ${LEC('47:19')}.</dd>
<dt>${B('Agonists')} vs ${B('antagonists')}</dt><dd>Agonists <b>increase</b> activity at the synapse; antagonists <b>reduce</b> it.</dd>
</dl>
<table><tr><th>Neurotransmitter</th><th>Behaviors and diseases</th></tr>
<tr><td>Acetylcholine (ACh)</td><td>Learning and memory; Alzheimer's; muscle movement in the PNS</td></tr>
<tr><td>Dopamine (DA)</td><td>Reward circuits; motor circuits in Parkinson's; schizophrenia</td></tr>
<tr><td>Norepinephrine (NE)</td><td>Arousal; depression</td></tr>
<tr><td>Serotonin (5HT)</td><td>Depression; aggression; schizophrenia (+ anxiety: "should be listed here" ${LEC('49:47')})</td></tr>
<tr><td>Glutamate (GLU)</td><td>Learning; <b>major excitatory</b> neurotransmitter</td></tr>
<tr><td>GABA</td><td>Anxiety disorders; epilepsy; <b>major inhibitory</b> neurotransmitter ("calming" ${LEC('50:29')})</td></tr>
<tr><td>Endogenous opioids (endorphins, enkephalins)</td><td>Pain; analgesia; reward</td></tr></table>
<p>Not a one-to-one map: drugs usually affect <b>combinations</b> of neurotransmitters, rarely one alone. Schizophrenia involves both dopamine and serotonin.</p>
<p>${B('Pharmacokinetics')}: how the body handles a drug. <b>LADME</b>:</p>
<table><tr><th></th><th>Step</th><th>How the drug…</th></tr>
<tr><td>L</td><td>Liberation</td><td>is administered</td></tr><tr><td>A</td><td>Absorption</td><td>is absorbed into the body</td></tr>
<tr><td>D</td><td>Distribution</td><td>gets to the organ of interest (brain) and starts its effect</td></tr>
<tr><td>M</td><td>Metabolism</td><td>is broken down so it no longer works; mainly in the <b>liver</b></td></tr>
<tr><td>E</td><td>Excretion</td><td>leaves the body</td></tr></table>
<p><b>Future concerns</b>: individualized therapy (metabolism differences), drug-resistance options (depression), psychedelics (psilocybin for treatment-resistant depression ${LEC('53:14')}), genetic testing, and drug use in <b>developing juveniles</b>, which needs clinical trials.</p>
<p class="ez">Easy to confuse: glutamate (excitatory) vs GABA (inhibitory). Pharmacokinetics (what the body does to the drug: LADME) vs mechanism of action (what the drug does in the body). Metabolism (broken down, liver) vs excretion (leaves).</p>`,

/* ============ MODULE 8: PSYCHOLOGICAL WELL-BEING ============ */
'm8-health': `
<p>We face more chronic disease than ever: living longer while behaving in unhealthy ways; stress has never been higher. Example: <b>coronary heart disease</b>, the number one cause of death worldwide (WHO, 2013), develops slowly and appears midlife.</p>
<p>Psychological factors in chronic disease: do patients seek help, follow recommendations, develop depression from lasting illness, have resources to prioritize recovery?</p>
<p>PhD psychologists fall in three categories: <b>experimental</b> (research; Kerr), <b>counseling</b> (acute life setbacks, licensed professional counselors), and <b>clinical</b> (conditions with biological comorbidity, often with medication). Health psychology is a specialty any of them can have. ${LEC('01:51')}</p>
<p><b>Health psychology</b>: a relatively new field on psychology's role in <b>maintaining health and preventing and treating illness</b>. It is <b>prevention focused</b>: choices, behaviors, thoughts, and emotions shape health.</p>
<dl><dt>${B('Stress')}</dt><dd>A complex set of reactions to <b>real or perceived</b> threats to well-being that <b>motivates adaptation</b> (a call to action). Has physiological and psychological responses.</dd></dl>
<h4>${B('Selye\'s General Adaptation Syndrome')} (physiological)</h4>
<p>The body mobilizes; hormones act on muscles and organs. The response is <b>nonspecific</b> (a tiger or a traffic jam: same reaction ${LEC('08:28')}). Unmanaged stress can damage tissue.</p>
<p>A stressor first triggers <b>adrenaline</b>: faster heartbeat, more efficient breathing, more blood to brain and muscles, higher blood pressure, alertness, <b>higher blood sugar</b>. ${LEC('07:47')}</p>
<table><tr><th>Phase</th><th>What happens</th><th>Nervous system</th></tr>
<tr><td>${B('Alarm')}</td><td>Exposed to the stressor, mobilize to meet the threat; highly aroused, <b>short</b></td><td>Sympathetic</td></tr>
<tr><td>${B('Resistance')}</td><td>Braking mechanism for stimulated organs; resources drawn at an above-normal rate; <b>long-term coping</b></td><td>Parasympathetic</td></tr>
<tr><td>${B('Exhaustion')}</td><td>Stress prolonged past resistance; wear and tear, <b>immune suppression</b>; serious illness, collapse, or death</td><td></td></tr></table>
<ul><li>Alarm lasts seconds, maybe 2–3 minutes ("don't quote me"). ${LEC('10:15')}</li>
<li>Example: supervisor quits (alarm) → a week of no news (resistance) → another week, no clarity (exhaustion). ${LEC('11:43')}</li>
<li>Stress can cause <b>premature death</b> (research supported). Beyond exhaustion is <b>burnout</b>. ${LEC('12:45')}</li></ul>
<p class="ez">Easy to confuse: alarm = sympathetic, short; resistance = parasympathetic brake, longer coping; exhaustion = immune system suppressed.</p>`,

'm8-resp': `
<p>Three psychological responses to stress:</p>
<dl>
<dt>${B('Cognitive')}</dt><dd>Reduced concentration, high distractibility, impaired performance on cognitive tasks (reading, writing).</dd>
<dd>Primary appraisal is not highly conscious: a fast, "thin slicing" label of positive, negative, or neutral. ${LEC('16:08')}</dd>
<dd><b>Lazarus and Folkman (1984): transactional model</b> of coping: (a) potential stressor (an external event, e.g. a break-up) → (b) <b>primary appraisal</b>: positive, negative, or neutral; if negative, is it harmful or threatening in the future? → (c) <b>secondary appraisal</b>: are my coping abilities sufficient to overcome the harm?</dd>
<dt>${B('Emotional')}</dt><dd>Anxiety, embarrassment, anger. Anxiety is dangerous when the stress is <b>not controllable</b> (can't cope with the harm); ongoing uncontrollable stress raises the risk of many disorders.</dd>
<dd><b>Kerr: uncontrollable stress is the worst type of stress</b> (test cue). ${LEC('17:37')}</dd>
<dt>${B('Behavioral')}</dt><dd>Assertive action (<b>fight</b>), withdrawal (<b>flight</b>), paralysis (<b>freeze</b>), or simply <b>adapt</b> (the roommate's 6:30 a.m. alarm).</dd>
<dd>A brief freeze can be protective: we process events better than if we jumped straight to full arousal. ${LEC('21:01')}</dd>
</dl>
<h4>The nature of ${B('stressors')}</h4>
<table><tr><th>Factor</th><th>More stressful</th><th>Less stressful</th></tr>
<tr><td>${B('Lack of control')}</td><td>Death of a chronically ill relative</td><td>A flat tire</td></tr>
<tr><td>${B('Suddenness')}</td><td>Death in a wreck (unexpected)</td><td>Death after a long illness</td></tr>
<tr><td>${B('Ambiguity')}</td><td>Unclear ("my boss wants to meet")</td><td>Clear</td></tr></table>
<p><b>Caveat</b>: stressors need not be negative; a wedding is very stressful despite being joyous. A promotion to interim director is pleasant when expected and clear, frightening when sudden and ambiguous. ${LEC('24:06')}</p>
<h4>Yerkes-Dodson: the inverted U ${LEC('14:31')}</h4>
<p>Yerkes and Dodson, <b>1908</b>. The notes' "stress curve / human function curve": performance <b>rises</b> with arousal up to an <b>optimum</b>, then <b>falls</b> (too much → fatigue → exhaustion → breakdown). Too little arousal = <b>boredom</b>; too much = <b>distress</b>. Kerr calls Lazarus and Folkman's "optimum level" a renamed version of this older theory.</p>
<p class="ez">Easy to confuse: primary appraisal (is it a threat?) vs secondary appraisal (can I cope?). Lack of control vs suddenness: the ill relative is about control; the wreck is about suddenness.</p>`,

'm8-disease': `
<table><tr><th>Disease</th><th>Facts in the notes</th></tr>
<tr><td>${B('Coronary Heart Disease')}</td><td>~<b>50%</b> of all U.S. deaths. Eating, smoking, obesity, high blood pressure, high cholesterol, and the rest linked to stress.</td></tr>
<tr><td>${B('Hypertension')}</td><td>High blood pressure; <b>122 million</b> Americans (AHA, 2023). Same factors plus stress (healthy pregnancy, high stress → high BP).</td></tr>
<tr><td>${B('Cancer')}</td><td>Link to stress still being researched; cohort studies show patients had higher stress <b>before</b> getting cancer than peers.</td></tr></table>
<table><tr><th></th><th>Type A personality</th><th>Type B personality</th></tr>
<tr><td>Traits</td><td>Competitive, ambitious, easily angered</td><td>Relaxed, easy-going, not perfection driven</td></tr>
<tr><td>Heart attack</td><td><b>More</b> likely to have one, but <b>more likely to survive</b> it</td><td><b>Less</b> likely to have one, but if they do, more likely to be <b>severe or fatal</b></td></tr></table>
<ul><li>Why Type A survives: the heart and vessels are used to high stress hormones; that small protective value doesn't outweigh stress's long-term harm. ${LEC('28:55')}</li>
<li>The types are descriptive, not a validated psychometric test; you can be some of both by domain. ${LEC('27:33')}</li></ul>
<p class="ez">Easy to confuse: Type A has more heart attacks but survives; Type B has fewer but they're worse.</p>`,

'm8-protect': `
<p>Some stress keeps us healthy, motivated, and alert, so the goal isn't avoiding all stress: it is <b>permanent behavior change from experience with stress (learning)</b> and healthy coping and prevention.</p>
<table><tr><th>#</th><th>Strategy</th><th>Key ideas</th></tr>
<tr><td>1</td><td>${B('Identify stressors')}</td><td>Acknowledge it exists; what is the source? Avoid if possible (career, life-work balance)</td></tr>
<tr><td>2</td><td>${B('Remove or Negate the Stressor')}</td><td>What can I do? Take control; turn obstacle into opportunity</td></tr>
<tr><td>3</td><td>${B('Reappraise the Situation')}</td><td>Real or imagined? Be objective; ask trusted others</td></tr>
<tr><td>4</td><td>${B('Inoculate Against Future Stressors')}</td><td>Learn from it; accept stress will recur and will pass; mindset of competence and growth</td></tr>
<tr><td>5</td><td>${B('Take Time with Important Decisions')}</td><td>Careful thought, pro/con lists, time to meet deadlines</td></tr>
<tr><td>6</td><td>${B('Learn Techniques of Relaxation')}</td><td>Biofeedback, meditation, prayer, changing environments, hobbies</td></tr>
<tr><td>7</td><td>${B('Physical Exercise')}</td><td>Physical and mental health, stamina, self-esteem, self-confidence; direct: clearer cognition, longer attention span, stronger heart</td></tr>
<tr><td>8</td><td>${B('Social Support')}</td><td>Don't face it alone; vent; think, cope, and strategize aloud</td></tr></table>
<ul><li>Not a one-time thing: "sharpening the saw" (rest, recovery, cathartic activities beyond sleep). ${LEC('32:22')}</li>
<li>#1: simply acknowledging and labeling a stressor, without evaluating it, reduces the stress response. A toxic job → look for another job if you can. ${LEC('33:04')}</li>
<li>#5: don't make major decisions while highly emotional; quick decisions bring regret. ${LEC('36:49')}</li>
<li>#7: aerobic and resistance exercise; also better memory and concentration. ${LEC('38:14')}</li>
<li>#8 caveat: venting that feeds negativity, villainizes someone, and drops your own accountability spirals into more self-made stress. ${LEC('39:43')}</li>
<li>All eight are learnable; nobody is born good at handling stress. ${LEC('41:07')}</li></ul>
<p class="ez">Easy to confuse: reappraise (is it real?) vs inoculate (learn for next time) vs remove/negate (take control now).</p>`,

'm8-resil': `
<p>${B('Psychological resilience')}: the ability to <b>"bounce back"</b> from negative situations to normal functioning, or to not show poor outcomes despite adversity. Sometimes leads to <b>better</b> functioning (post-traumatic growth).</p>
<ul><li><b>Michael Rutter, MD</b> has led the research since the mid-1980s. Before that it was called <b>"hardiness,"</b> traced back to <b>Erik Erikson</b>'s psychosocial theory.</li>
<li>We are <b>not born resilient</b>: it is taught and learned through life experiences and, more importantly, our <b>response to and evaluation of</b> them.</li></ul>
<table><tr><th>Five factors (protect OR harm health)</th><th>Includes</th></tr>
<tr><td>1. Coping</td><td>Problem-based; emotion-based</td></tr>
<tr><td>2. Control (belief) and self-efficacy</td><td></td></tr>
<tr><td>3. Social relationships</td><td>Social support; social integration</td></tr>
<tr><td>4. Dispositions and emotions</td><td>Positivity, optimism, humor</td></tr>
<tr><td>5. Stress management</td><td></td></tr></table>
<ul><li>Motto: "what doesn't kill us makes us stronger." ${LEC('42:11')}</li>
<li>Growth opportunities bring more stress, but more chances to build resilience. ${LEC('43:13')}</li>
<li><b>Problem-based</b> coping: cognitive, aimed at the current problem. <b>Emotion-based</b>: managing your body's and emotions' reaction, whatever the trigger. ${LEC('44:13')}</li>
<li>Control belief ↔ <b>self-efficacy</b>: overcoming adversity raises self-efficacy, which makes you take on more growth opportunities. ${LEC('44:55')}</li>
<li>Social relationships: <b>quality</b> over quantity. Social integration = handling all your roles well, tied to a healthy <b>achieved identity</b> (identity theory, earlier in the course). ${LEC('45:36')}</li>
<li>Positive, optimistic people and those who use humor build more resilience. ${LEC('47:21')}</li></ul>
<p>Resilience is a lifelong goal: be a <b>victor</b>, not a victim.</p>`,

'm8-mind': `
<p>Carol <b>Dweck</b>, <i>Mindset: The New Psychology of Success</i> (2006): what separates the most successful is <b>fixed vs growth mindset</b>. Like resilience, mindset isn't inborn; it develops from early experiences and views of self.</p>
<table><tr><th></th><th>Fixed mindset</th><th>Growth mindset</th></tr>
<tr><td>Belief</td><td>Intelligence is static</td><td>Intelligence can be developed</td></tr>
<tr><td>Desire</td><td>To look smart</td><td>To learn</td></tr>
<tr><td>Challenges</td><td>Avoid</td><td>Embrace</td></tr>
<tr><td>Obstacles</td><td>Give up easily</td><td>Persist through setbacks</td></tr>
<tr><td>Effort</td><td>Fruitless or worse</td><td>The path to mastery</td></tr>
<tr><td>Criticism</td><td>Ignore useful negative feedback</td><td>Learn from it</td></tr>
<tr><td>Success of others</td><td>Feel threatened</td><td>Find lessons and inspiration</td></tr>
<tr><td>Result</td><td>Plateau early; a deterministic view of the world</td><td>Ever-higher achievement; greater sense of free will</td></tr></table>
<p>Mindset develops from early experiences, including <b>attachment figures</b>. ${LEC('50:50')} It is a <b>continuum</b> and can differ by domain (fixed in sports, growth in school). ${LEC('56:24')}</p>
<p>Fixed: fears failure, doesn't see setbacks as teaching moments, won't work at domains they think they aren't gifted in. Growth: values the learning that comes with challenges.</p>
<p>Step 1 is self-reflection. "Yet" instills <b>hope</b>. ${LEC('59:34')} Mindfulness is non-evaluative and can take just seconds a day. ${LEC('1:03:05')}</p>
<p><b>10 steps to a growth mindset</b>: identify your mindset · look at your own improvements · review others' success · seek feedback · harness the power of "yet" · learn something new · make mistakes · be kind to yourself · look at examples · set realistic goals.</p>
<dl><dt>${B('Meditation')}</dt><dd>A practice that aims to increase awareness of the mind and concentration. Mindfulness has its roots in <b>Buddhist</b> meditation.</dd>
<dt>${B('Mindfulness')}</dt><dd>Awareness and observation of our thoughts, feelings, sensations, and environment <b>without judgement</b> (NIH, 2021).</dd>
<dd>Mindfulness-based treatments reduce anxiety and depression, lower blood pressure, improve sleep, improve coping with pain.</dd></dl>`,

'm8-adv': `
<p>Top 10 psychological advances in medicine in the last 25 years (Psycom.net, 2021):</p>
<table><tr><th>#</th><th>Advance</th><th>Details</th></tr>
<tr><td>1</td><td>Telemedicine / teletherapy</td><td>First by phone over landlines; early 2000s (rural clients); video software; COVID-19 (2020); expanded reach; lower cost ${LEC('1:04:27')}</td></tr>
<tr><td>2</td><td>Rapid-acting antidepressants</td><td>Current meds take weeks, hard to dose, side effects → <b>ketamine</b> and psychedelics (<b>psilocybin</b>)</td></tr>
<tr><td>3</td><td>Mental health help on smartphones</td><td>Crisis hotlines; apps (drug reminders, menses trackers); smartwatches (BP, fall alerts); cheaper hearing aids (Lexie)</td></tr>
<tr><td>4</td><td>More CBT and evidence-based therapies</td><td>Old: psychoanalysis (talk therapy): very long, no cure, insurers wouldn't pay. CBT is <b>short-term and structured</b>; brief therapy; exposure therapy ${LEC('1:09:20')}</td></tr>
<tr><td>5</td><td>Insurance coverage for mental health and substance use</td><td>Mental Health Parity and Addiction Equity Act (<b>2008</b>); Affordable Care Act (2014); practitioner-determined number of sessions</td></tr>
<tr><td>6</td><td>Prevention in utero</td><td>Prenatal vitamins (<b>choline</b>); genetic testing; role of stress and chronic pain; <b>debunk the old egg theory</b>, biological age ${LEC('1:12:24')}. Old theory: older women's eggs are less viable. Now: no "bad egg"; what declines with age is the body's ability to <b>detect errors</b> in a fertilized egg and miscarry early (optimum age 18–28). Vitamins weren't studied much because they aren't FDA-regulated.</td></tr>
<tr><td>7</td><td>Pain relief via therapy</td><td>Reduce opioid addiction; fibromyalgia, migraine, IBS, back pain; PSRT; <b>MBSR</b></td></tr>
<tr><td>8</td><td>Gut–brain connection</td><td>The gut is our "second brain" ${LEC('1:15:35')}; antibiotic misuse harms the gut biome; anxiety and depression linked to IBS; healthy microbes prevent inflammation; <b>95% of serotonin</b> is made in the gut</td></tr>
<tr><td>9</td><td>Digital data</td><td>AI-generated techniques; genetic databases (23andMe); machine learning and big data</td></tr>
<tr><td>10</td><td>Alternative treatments</td><td>"Epidemic of pill popping"; functional medicine psychiatry; blood testing, brain mapping; find root causes</td></tr></table>`,
};

// extra cheat-sheet sections after the modules: [id, sidebar label, title, html]
const SHEET_X = [
['conflicts', 'Source conflicts', 'Source conflicts: which version to trust', `
<p class="mut sm">Rule: the notes and their tables win over spoken asides, unless Kerr explicitly says otherwise. Times in the Module 7 table are from the Module 7 lecture; times in the Module 8 table are from the Module 8 lecture.</p>
<h4>Module 7</h4>
<table><tr><th>Where</th><th>Conflict</th><th>Trust</th></tr>
<tr><td>Mood table, 25:56</td><td>Kerr: "I'm not going to ask you to memorize this table," yet the table holds every criterion, symptom, and drug.</td><td>Know the minimums (number of symptoms, duration) and the drug classes; don't memorize brand names.</td></tr>
<tr><td>Unipolar row, 37:15</td><td>The notes merge MDD and PDD into one row with "at least 2 years," and Kerr says you won't get this diagnosis in under two years. The DSM's 2-year rule is for PDD (dysthymia); an MDE itself is 2 weeks (also keyed in the student bank, J4-A43 and J4-B1).</td><td>Kerr explicitly says it: unipolar disorder row = 2 years. MDE = 2 weeks.</td></tr>
<tr><td>Manic row, 32:33</td><td>Kerr reads "at least one or more MDEs have occurred" under mania, then catches herself ("Where am I?"). That line belongs to the unipolar row.</td><td>Notes: mania needs at least 3 symptoms; no MDE required.</td></tr>
<tr><td>DSM-III axes, 16:51</td><td>Kerr says Axis IV is "where you found most of your mood and anxiety disorders." The notes' table puts clinical syndromes on Axis I and stressors on Axis IV.</td><td>Notes: Axis IV = psychosocial and environmental stressors.</td></tr>
<tr><td>Antipsychotics, 35:06</td><td>Notes list haloperidol and chlorpromazine; Kerr adds clozapine.</td><td>Notes for the list; clozapine is lecture-only (and keyed in J4-B40 for treatment-resistant schizophrenia).</td></tr>
<tr><td>Serotonin row, 49:47</td><td>The table lists depression, aggression, schizophrenia; Kerr says anxiety "should be listed here."</td><td>Kerr explicitly adds it: serotonin also = anxiety.</td></tr>
<tr><td>ASD categories, 42:32 and 44:56</td><td>Kerr says the old categories are "from the DSM-III" and calls the levels "the current DSM-IV." The notes say the levels are DSM-5 and the old categories ended in 2013 (they were DSM-IV labels).</td><td>Notes: Levels 1–3 = DSM-5; old categories = before 2013.</td></tr>
<tr><td>LADME, 52:11</td><td>Kerr gives "BID, once a day" as a dosing example; BID means twice a day.</td><td>Not tested in the notes; ignore the aside.</td></tr>
<tr><td>Four humors</td><td>The notes and Kerr pair yellow bile with the spleen and black bile with the gall bladder. Classical sources reverse the two organs.</td><td>Notes (her table) for her items.</td></tr>
<tr><td>Learning objectives</td><td>LO 3 (criteria for normality vs abnormality) has no section of its own; the closest is "a disorder = symptoms + significant distress + impaired functioning." LO 5 promises ASD <b>treatments</b>, but the ASD section has none. The LO list also runs LO 5 and 6 together.</td><td>Expect LO 3 as "distress + impaired functioning" and the history's "deviated from norms."</td></tr>
<tr><td>Captions</td><td>Auto-caption errors: "some autogenic" = somatogenic (04:38); "Hypocrisies" = Hippocrates (09:54); "maladactive" = maladaptive (10:16); "and hedonia" = anhedonia (27:42); "uniform mood disorders" = unipolar (36:34); "MDDs have to have occurred" = MDEs (36:54); "high morbidity" = comorbidity (37:56); "social brain symptoms" = systems (41:51); "ASD-III / ASD-I" = Level 3 / Level 1 (44:56).</td><td>Notes' wording.</td></tr>
</table>
<h4>Module 8</h4>
<table><tr><th>Where</th><th>Conflict</th><th>Trust</th></tr>
<tr><td>Learning objectives, 01:04</td><td>LO 3 asks you to self-assess the "eight pillars of wellness," but neither the notes nor the lecture lists them; Kerr says the self-assessment happens "not just in this lecture, but also in discussions." LO 5's self-reflection shows up only as growth-mindset step 1.</td><td>The eight pillars live in the discussions; the eight <b>strategies</b> to protect health are the eight-item list in the notes.</td></tr>
<tr><td>Strategy count, 32:43 and 38:56</td><td>Kerr says "I think there's 10 on this list," then "I thought it was 10. Eight is the last one."</td><td>Notes: eight strategies.</td></tr>
<tr><td>Growth-mindset steps, 1:01:17</td><td>Kerr refers to "these one through nine strategies"; the notes list ten steps.</td><td>Notes: ten steps.</td></tr>
<tr><td>Behavioral responses, 18:32</td><td>Kerr: fight, flight, and freeze are "the three human responses to an extreme stressor," then adds adapting with the roommate example. The notes list four.</td><td>Notes: fight, flight, freeze, or adapt (adapting is for everyday stressors).</td></tr>
<tr><td>Cancer, 30:38</td><td>Kerr says cohort studies show "clearly a cause and effect relationship" between stress and cancer. The notes say the link "continues to be researched," and cohort studies show association, not cause.</td><td>Notes: the link is still being researched.</td></tr>
<tr><td>Humor, 48:24</td><td>Kerr says laughter "initiates the sympathetic nervous system" while calling it stress-reducing; the sympathetic system drives the stress response.</td><td>Not in the notes; know only that humor reduces stress and builds resilience.</td></tr>
<tr><td>Transactional model figure</td><td>The figure beside Lazarus and Folkman's transactional model is a stress/performance "human function curve," not the appraisal model. Kerr names it the Yerkes-Dodson curve (14:31).</td><td>Transactional model = the text (stressor → primary → secondary appraisal). The figure = Yerkes-Dodson.</td></tr>
<tr><td>Hypertension, 29:56</td><td>The lecture says "120 million Americans have stress… per the American Heart Association"; the notes say 122 million Americans have hypertension (AHA, 2023).</td><td>Notes: 122 million, hypertension.</td></tr>
<tr><td>Resilience figure</td><td>The figure shows four areas (supportive relationships, autonomy, managing emotions, personal challenge); the text lists five factors.</td><td>The text's five factors.</td></tr>
<tr><td>GAS resistance phase</td><td>The notes put resistance on the parasympathetic system; many textbooks describe continued sympathetic and cortisol activity.</td><td>Notes.</td></tr>
<tr><td>Heart disease</td><td>CHD is "the number one cause of death worldwide" and "~50% of all deaths in the U.S." (current U.S. figures are far lower).</td><td>Notes' numbers for her items.</td></tr>
<tr><td>Small slips</td><td><i>Mindset</i> is called a "novel" in both the notes and the lecture (it's nonfiction); the Affordable Care Act is dated 2014, "six years" after 2008 (passed 2010, main coverage 2014); "opioid addition" = addiction; the source is "Psycom.net" in the notes and "a meta analysis review in 2021" in the lecture.</td><td>Notes' dates.</td></tr>
<tr><td>Captions</td><td>"cell's general adaptation syndrome" = Selye's (07:23); "thermal diagnosis" = terminal (23:06); "Michael Ruder" = Rutter (42:11); "a motion-based coping" = emotion-based (44:13); "Dr. Duck" = Dweck (51:12); "slobin" = psilocybin (1:06:53); "Insys trackers" = menses trackers (1:07:57).</td><td>Notes' wording.</td></tr>
</table>
<h4>Student bank vs the notes</h4>
<p>No new contradictions. Most of Jigsaw 4 (GAD, PTSD, eating disorders, schizophrenia, ADHD, personality disorders) isn't in Kerr's Module 7 notes, so those come only from the student bank. Jigsaw 2's "four tastes" and "tympanic membrane = middle ear" match Kerr's Module 3 notes.</p>`],
['stuhi', 'Student bank: most asked', 'Student bank: the facts asked most often', `
<p class="mut sm">Facts that several groups wrote questions on, so the same idea shows up again and again in the bank.</p>
<h4>Jigsaw 1: founding figures (M1)</h4>
<table><tr><th>Person or idea</th><th>Answer they want</th></tr>
<tr><td>Helmholtz</td><td>Neural impulses travel at a <b>measurable</b> speed (frogs; compared distances and delays; ~90 ft/sec)</td></tr>
<tr><td>Calkins</td><td><b>Paired-associate</b> learning; frequency beat recency and vividness; also self-psychology</td></tr>
<tr><td>Darwin</td><td>Natural selection (advantageous traits become more common); peacock tail = sexual selection</td></tr>
<tr><td>Descartes</td><td>Dualism: mind and body are distinct but interact through the <b>pineal gland</b></td></tr>
<tr><td>Rogers</td><td>Person-centered therapy: empathy, <b>unconditional positive regard</b>, congruence</td></tr>
<tr><td>Maslow</td><td>Hierarchy of needs; <b>self-actualization</b> at the top; peak experiences</td></tr>
<tr><td>Operant conditioning</td><td>Negative reinforcement = removing something unpleasant (aspirin, alarm); punishment decreases behavior</td></tr>
<tr><td>Cattell</td><td>Mental tests of <b>individual differences</b> (Wissler: no link to grades)</td></tr>
<tr><td>James</td><td>Functionalism (how the mind helps us adapt); James-Lange: body change first, then emotion</td></tr>
<tr><td>Locke / Freud / Watson</td><td>Tabula rasa, empiricism · ego = reality principle · observable behavior, Little Albert</td></tr></table>
<h4>Jigsaw 2: the senses (M3)</h4>
<table><tr><th>Topic</th><th>Answer they want</th></tr>
<tr><td>Olfaction</td><td>Receptors are <b>GPCRs</b> → G<sub>olf</sub> → adenylyl cyclase III → cAMP → CNG channels (Na⁺, Ca²⁺ in); first synapse in the <b>olfactory bulb</b></td></tr>
<tr><td>Modality effect</td><td>Better recall of the <b>last</b> items when <b>heard</b> (echoic memory, ~3 sec)</td></tr>
<tr><td>Phototransduction</td><td>Light → cGMP falls, channels close, cell <b>hyperpolarizes</b>, <b>less</b> glutamate</td></tr>
<tr><td>Conditioned taste aversion</td><td>One pairing of a taste with nausea, even hours apart (Garcia)</td></tr>
<tr><td>Hearing</td><td>Hair cells in the <b>cochlea</b> transduce; ossicles (hammer, anvil, stirrup); 20–20,000 Hz</td></tr>
<tr><td>Pain</td><td>Nociception = detecting harmful stimuli; thalamus relays; somatosensory cortex locates</td></tr></table>
<h4>Jigsaw 3: aging (M5)</h4>
<table><tr><th>Normal aging</th><th>Abnormal (see a doctor)</th></tr>
<tr><td>Forgetting a name and recalling it later or with a cue</td><td>Repeatedly forgetting recent conversations; lost in familiar places (Alzheimer's: <b>hippocampus</b> first)</td></tr>
<tr><td>Earlier bedtime and waking, less deep (N3) sleep, brief awakenings</td><td>Loud snoring, breathing pauses (sleep apnea → sleep study, CPAP)</td></tr>
<tr><td>Preferring a smaller circle of friends</td><td>New personality change, neglected hygiene, disinhibition</td></tr>
<tr><td>Slower, shorter steps; slower planning</td><td>Shuffling gait, freezing, bradykinesia (Parkinson's: <b>substantia nigra</b>)</td></tr>
<tr><td>Word-finding pauses</td><td>Broca's (effortful, comprehension OK) vs Wernicke's (fluent nonsense, poor comprehension)</td></tr></table>
<h4>Jigsaw 4: disorders (M7)</h4>
<table><tr><th>Disorder</th><th>Numbers and treatments they want</th></tr>
<tr><td>Major depressive episode</td><td><b>5 symptoms, 2 weeks</b>; any mania rules MDD out; SSRIs first-line (fewer side effects); MAOIs: tyramine</td></tr>
<tr><td>Bipolar I</td><td>At least one <b>manic</b> episode (≥7 days)</td></tr>
<tr><td>GAD</td><td>Excessive worry, <b>6 months</b>; restlessness, irritability; CBT</td></tr>
<tr><td>PTSD</td><td><b>More than 1 month</b>; triggers and flashbacks; 4 symptom groups; PE, CPT, EMDR</td></tr>
<tr><td>Schizophrenia</td><td><b>6 months</b> including 1 month active; positive (hallucinations, delusions) vs negative symptoms; D2 antagonists; clozapine if treatment-resistant</td></tr>
<tr><td>ADHD</td><td>Inattention, hyperactivity, impulsivity; several symptoms <b>before 12</b>, in 2+ settings; methylphenidate blocks DA/NE reuptake</td></tr>
<tr><td>Eating disorders</td><td>Anorexia: restriction, low weight, fear of gain. Bulimia: binge + compensate, weekly for 3 months, normal weight; CBT-E, fluoxetine</td></tr>
<tr><td>ASD</td><td>Social communication + restricted/repetitive behavior (≥2 of 4 types); speech therapy; social perception</td></tr>
<tr><td>Personality disorders</td><td>Clusters: odd · dramatic · anxious. ASPD needs conduct disorder before 15; BPD → DBT</td></tr></table>`],
];
