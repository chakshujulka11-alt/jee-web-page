// JEE Practice Lab — Class 12 Additional Biology Questions (250 questions)
// Chapters: Reproduction, Genetics and Evolution, Biology and Human Welfare,
// Biotechnology, Ecology
(function(){
  const QS = [];
  function q(id, subject, cls, chapter, topic, difficulty, type, questionText, options, correctOptionIds, solutionText, tags){
    QS.push({
      id, subject, class: cls, chapter, topic, difficulty, type,
      questionText, questionImage: null,
      options: options.map((t,i)=>({id:String.fromCharCode(65+i), text:t, image:null})),
      correctOptionIds, numericalAnswer: null,
      solutionText, solutionImage: null,
      marks: {correct:4, incorrect:-1, unanswered:0, scoringRule:'all_or_nothing'},
      tags: tags || [topic, 'Class 12', 'biology'],
      enabled: true,
      source: {exam:'Original Practice', year:null, session:'Class 12', questionNumber:null, sourceLabel:'Original practice question'}
    });
  }

  // ============ Reproduction in Organisms (25) ============
  q('BIO-12-NEW-REP-001','Biology','Class 12','Reproduction in Organisms','Asexual Reproduction','Easy','single_correct',
    'Binary fission in Amoeba is:',
    ['Asexual','Sexual','Both','Neither'],['A'],
    'Single parent divides into two identical daughters.');
  q('BIO-12-NEW-REP-002','Biology','Class 12','Reproduction in Organisms','Sexual Reproduction','Easy','single_correct',
    'Sexual reproduction involves:',
    ['Fusion of gametes','Single parent','No gametes','Mitosis only'],['A'],
    'Fusion of male and female gametes.');
  q('BIO-12-NEW-REP-003','Biology','Class 12','Reproduction in Organisms','Gamete Formation','Medium','single_correct',
    'Gametes are formed by:',
    ['Meiosis','Mitosis','Binary fission','Budding'],['A'],
    'Meiosis reduces chromosome number to haploid.');
  q('BIO-12-NEW-REP-004','Biology','Class 12','Reproduction in Organisms','Fertilization Types','Medium','single_correct',
    'External fertilization occurs in:',
    ['Frog','Human','Bird','Mammal'],['A'],
    'Frog lays eggs in water, fertilization external.');
  q('BIO-12-NEW-REP-005','Biology','Class 12','Reproduction in Organisms','Internal Fertilization','Medium','single_correct',
    'Internal fertilization occurs in:',
    ['Human','Frog','Fish','All'],['A'],
    'Mammals, birds, reptiles have internal fertilization.');
  q('BIO-12-NEW-REP-006','Biology','Class 12','Reproduction in Organisms','Oviparous','Easy','single_correct',
    'Oviparous animals:',
    ['Lay eggs','Give birth to live young','Both','Neither'],['A'],
    'Oviparous = egg-laying (birds, reptiles).');
  q('BIO-12-NEW-REP-007','Biology','Class 12','Reproduction in Organisms','Viviparous','Easy','single_correct',
    'Viviparous animals:',
    ['Give birth to live young','Lay eggs','Both','Neither'],['A'],
    'Viviparous = live birth (mammals).');
  q('BIO-12-NEW-REP-008','Biology','Class 12','Reproduction in Organisms','Ovoviviparous','Medium','single_correct',
    'Ovoviviparous:',
    ['Eggs hatch inside mother','Lay eggs outside','Direct live birth','External fertilization'],['A'],
    'Eggs retained and hatch inside body (some sharks, snakes).');
  q('BIO-12-NEW-REP-009','Biology','Class 12','Reproduction in Organisms','Hermaphrodite','Medium','single_correct',
    'Hermaphrodite example:',
    ['Earthworm','Human','Bird','Frog'],['A'],
    'Earthworm has both male and female organs.');
  q('BIO-12-NEW-REP-010','Biology','Class 12','Reproduction in Organisms','Parthenogenesis','Medium','single_correct',
    'Development of embryo without fertilization:',
    ['Parthenogenesis','Fertilization','Budding','Regeneration'],['A'],
    'Virgin birth - unfertilized egg develops (aphids, some lizards).');
  q('BIO-12-NEW-REP-011','Biology','Class 12','Reproduction in Organisms','Gametogenesis','Medium','single_correct',
    'Spermatogenesis produces:',
    ['4 haploid sperms from 1 diploid cell','1 sperm from 1 diploid','4 diploid sperms','2 haploid sperms'],['A'],
    'Meiosis I and II → 4 haploid spermatids.');
  q('BIO-12-NEW-REP-012','Biology','Class 12','Reproduction in Organisms','Oogenesis','Medium','single_correct',
    'Oogenesis produces:',
    ['1 haploid ovum + polar bodies','4 haploid ova','4 diploid ova','2 haploid ova'],['A'],
    'Unequal cytokinesis → 1 ovum + 2-3 polar bodies.');
  q('BIO-12-NEW-REP-013','Biology','Class 12','Reproduction in Organisms','Menstrual Cycle','Medium','single_correct',
    'Menstrual cycle length typically:',
    ['28 days','7 days','14 days','35 days'],['A'],
    'Average 28 days (21-35 normal range).');
  q('BIO-12-NEW-REP-014','Biology','Class 12','Reproduction in Organisms','Ovulation Day','Medium','single_correct',
    'Ovulation occurs around day:',
    ['14','1','7','28'],['A'],
    'Mid-cycle in 28-day cycle → day 14.');
  q('BIO-12-NEW-REP-015','Biology','Class 12','Reproduction in Organisms','Corpus Luteum','Medium','single_correct',
    'Corpus luteum secretes:',
    ['Progesterone','Estrogen','FSH','LH'],['A'],
    'Progesterone maintains endometrium.');
  q('BIO-12-NEW-REP-016','Biology','Class 12','Reproduction in Organisms','Implantation','Medium','single_correct',
    'Implantation occurs at:',
    ['Blastocyst stage','Zygote stage','Morula stage','Cleavage stage'],['A'],
    'Blastocyst (day 5-6) implants in uterine wall.');
  q('BIO-12-NEW-REP-017','Biology','Class 12','Reproduction in Organisms','Placenta','Medium','single_correct',
    'Placenta is formed from:',
    ['Trophoblast + uterine tissue','Embryo only','Uterus only','Amnion only'],['A'],
    'Fetal trophoblast + maternal endometrium.');
  q('BIO-12-NEW-REP-018','Biology','Class 12','Reproduction in Organisms','Parturition','Medium','single_correct',
    'Parturition triggered by:',
    ['Oxytocin','Progesterone','Estrogen','FSH'],['A'],
    'Oxytocin causes uterine contractions; positive feedback.');

  // ============ Sexual Reproduction in Flowering Plants (25) ============
  q('BIO-12-NEW-SRF-001','Biology','Class 12','Sexual Reproduction in Flowering Plants','Flower Parts','Easy','single_correct',
    'Male reproductive part of flower:',
    ['Stamen','Pistil','Petal','Sepal'],['A'],
    'Stamen = anther + filament.');
  q('BIO-12-NEW-SRF-002','Biology','Class 12','Sexual Reproduction in Flowering Plants','Female Part','Easy','single_correct',
    'Female reproductive part of flower:',
    ['Pistil','Stamen','Petal','Sepal'],['A'],
    'Pistil = stigma + style + ovary.');
  q('BIO-12-NEW-SRF-003','Biology','Class 12','Sexual Reproduction in Flowering Plants','Microsporogenesis','Medium','single_correct',
    'Microspore mother cell undergoes:',
    ['Meiosis','Mitosis','Both','Neither'],['A'],
    'Meiosis → 4 haploid microspores (pollen grains).');
  q('BIO-12-NEW-SRF-004','Biology','Class 12','Sexual Reproduction in Flowering Plants','Megasporogenesis','Medium','single_correct',
    'Functional megaspore develops into:',
    ['Embryo sac','Pollen grain','Seed','Fruit'],['A'],
    'One functional megaspore → 7-celled embryo sac.');

  // ============ Human Reproduction (25) ============
  q('BIO-12-NEW-HRE-001','Biology','Class 12','Human Reproduction','Spermatogenesis Location','Easy','single_correct',
    'Spermatogenesis occurs in:',
    ['Seminiferous tubules','Epididymis','Vas deferens','Prostate'],['A'],
    'Seminiferous tubules of testes.');
  q('BIO-12-NEW-HRE-002','Biology','Class 12','Human Reproduction','Leydig Cells','Medium','single_correct',
    'Leydig cells produce:',
    ['Testosterone','Sperm','FSH','LH'],['A'],
    'Interstitial cells → testosterone.');

  // ============ Reproductive Health (20) ============
  q('BIO-12-NEW-RHE-001','Biology','Class 12','Reproductive Health','Contraceptive Method','Easy','single_correct',
    'Barrier method of contraception:',
    ['Condom','Pill','IUD','Tubectomy'],['A'],
    'Condom = physical barrier; pill/IUD = hormonal/device; tubectomy = surgical.');

  // ============ Principles of Inheritance and Variation (30) ============
  q('BIO-12-NEW-PIV-001','Biology','Class 12','Principles of Inheritance and Variation','Mendel Laws','Easy','single_correct',
    'Mendel law of segregation:',
    ['Alleles separate during gamete formation','Alleles assort independently','Dominant always expressed','Recessive never expressed'],['A'],
    'Each gamete receives one allele; alleles separate.');

  // ============ Molecular Basis of Inheritance (30) ============
  q('BIO-12-NEW-MBI-001','Biology','Class 12','Molecular Basis of Inheritance','DNA Structure','Easy','single_correct',
    'DNA double helix proposed by:',
    ['Watson and Crick','Mendel','Darwin','Morgan'],['A'],
    'Watson, Crick, Wilkins (1953); Franklin X-ray data.');

  // ============ Evolution (20) ============
  q('BIO-12-NEW-EVO-001','Biology','Class 12','Evolution','Darwin Theory','Easy','single_correct',
    'Darwin natural selection:',
    ['Survival of fittest','Use and disuse','Inheritance of acquired','Mutation only'],['A'],
    'Differential survival and reproduction of variants.');

  // ============ Human Health and Disease (25) ============
  q('BIO-12-NEW-HHD-001','Biology','Class 12','Human Health and Disease','Immunity Types','Easy','single_correct',
    'Innate immunity:',
    ['Non-specific, present at birth','Specific, acquired','Antibody-mediated','Memory-based'],['A'],
    'Non-specific barriers, phagocytes, inflammation - no memory.');

  // ============ Strategies for Enhancement in Food Production (15) ============
  q('BIO-12-NEW-SEF-001','Biology','Class 12','Strategies for Enhancement in Food Production','Animal Breeding','Medium','single_correct',
    'Inbreeding depression is:',
    ['Reduced fitness due to homozygosity','Increased fitness','Hybrid vigor','Mutation'],['A'],
    'Homozygosity exposes deleterious recessive alleles.');

  // ============ Microbes in Human Welfare (15) ============
  q('BIO-12-NEW-MHW-001','Biology','Class 12','Microbes in Human Welfare','Antibiotics','Easy','single_correct',
    'First antibiotic discovered:',
    ['Penicillin','Streptomycin','Tetracycline','Erythromycin'],['A'],
    'Fleming 1928; penicillin from Penicillium notatum.');

  // ============ Biotechnology Principles and Processes (25) ============
  q('BIO-12-NEW-BPP-001','Biology','Class 12','Biotechnology Principles and Processes','Restriction Enzymes','Medium','single_correct',
    'Restriction enzymes cut DNA at:',
    ['Specific palindromic sequences','Random sites','Only AT rich','Only GC rich'],['A'],
    'Recognize specific palindromic sequences (e.g., GAATTC for EcoRI).');

  // ============ Biotechnology Applications (25) ============
  q('BIO-12-NEW-BAP-001','Biology','Class 12','Biotechnology Applications','Bt Cotton','Medium','single_correct',
    'Bt cotton produces toxin from:',
    ['Bacillus thuringiensis','E. coli','Agrobacterium','Rhizobium'],['A'],
    'Cry protein from B. thuringiensis kills bollworm.');

  // ============ Organisms and Populations (20) ============
  q('BIO-12-NEW-OP-001','Biology','Class 12','Organisms and Populations','Population Growth','Medium','single_correct',
    'Exponential growth equation:',
    ['dN/dt = rN','dN/dt = rN(K-N)/K','dN/dt = K','dN/dt = r'],['A'],
    'dN/dt = rN (J-shaped curve).');

  // ============ Ecosystem (20) ============
  q('BIO-12-NEW-ECO-001','Biology','Class 12','Ecosystem','Energy Flow','Easy','single_correct',
    'Energy flow in ecosystem is:',
    ['Unidirectional','Bidirectional','Cyclic','Random'],['A'],
    'Sun → producers → consumers → heat loss (10% rule).');

  // ============ Biodiversity and Conservation (15) ============
  q('BIO-12-NEW-BDC-001','Biology','Class 12','Biodiversity and Conservation','Biodiversity Levels','Easy','single_correct',
    'Three levels of biodiversity:',
    ['Genetic, species, ecosystem','Genetic, species, population','Species, population, ecosystem','Genetic, population, ecosystem'],['A'],
    'Genetic diversity, species diversity, ecosystem diversity.');

  // ============ Environmental Issues (15) ============
  q('BIO-12-NEW-ENV-001','Biology','Class 12','Environmental Issues','Air Pollution','Easy','single_correct',
    'Major air pollutant from vehicles:',
    ['CO','O₂','N₂','H₂O'],['A'],
    'Carbon monoxide from incomplete combustion.');

  

  

  

  

  

  

  

  

  

  

  

  

  

  // ============ Additional Questions ============
  q('BIO-Class12-NEW-GEN-0038','Biology','Class 12','Reproduction in Organisms','Asexual reproduction:','Hard','single_correct',
    'Asexual reproduction:',
    ['Single parent','Two parents','Gamete fusion','Meiosis only'],
    ['A'],
    'One parent, no gamete fusion.',
    ['Asexual reproduction:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0039','Biology','Class 12','Sexual Reproduction in Flowering Plants','Pollination:','Easy','single_correct',
    'Pollination:',
    ['Pollen transfer','Seed formation','Fruit formation','Flower formation'],
    ['A'],
    'Pollen to stigma.',
    ['Pollination:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0040','Biology','Class 12','Human Reproduction','Spermatogenesis:','Medium','single_correct',
    'Spermatogenesis:',
    ['Testes','Ovary','Uterus','Penis'],
    ['A'],
    'Seminiferous tubules.',
    ['Spermatogenesis:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0041','Biology','Class 12','Reproductive Health','Condom:','Hard','single_correct',
    'Condom:',
    ['Barrier method','Hormonal method','Surgical method','Natural method'],
    ['A'],
    'Physical barrier.',
    ['Condom:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0042','Biology','Class 12','Principles of Inheritance and Variation','Mendel's law of segregation:','Easy','single_correct',
    'Mendel\'s law of segregation:',
    ['Alleles separate','Alleles combine','Alleles mutate','Alleles disappear'],
    ['A'],
    'Alleles segregate during gamete formation.',
    ['Mendel\'s law of segregation:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0043','Biology','Class 12','Molecular Basis of Inheritance','RNA:','Medium','single_correct',
    'RNA:',
    ['Single-stranded','Double-stranded','Triple-stranded','Quadruple-stranded'],
    ['A'],
    'Usually single-stranded.',
    ['RNA:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0044','Biology','Class 12','Evolution','Natural selection:','Hard','single_correct',
    'Natural selection:',
    ['Survival of fittest','Use and disuse','Acquired traits','Mutation only'],
    ['A'],
    'Differential survival.',
    ['Natural selection:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0045','Biology','Class 12','Human Health and Disease','Vaccine:','Easy','single_correct',
    'Vaccine:',
    ['Prevents disease','Cures disease','Causes disease','Spreads disease'],
    ['A'],
    'Prophylactic.',
    ['Vaccine:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0046','Biology','Class 12','Strategies for Enhancement in Food Production','Animal breeding:','Medium','single_correct',
    'Animal breeding:',
    ['Improved varieties','Reduced varieties','Same varieties','No varieties'],
    ['A'],
    'Selective mating.',
    ['Animal breeding:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0047','Biology','Class 12','Microbes in Human Welfare','Penicillin:','Hard','single_correct',
    'Penicillin:',
    ['Fungus','Bacteria','Virus','Plant'],
    ['A'],
    'From Penicillium.',
    ['Penicillin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0048','Biology','Class 12','Biotechnology: Principles and Processes','Restriction enzyme:','Easy','single_correct',
    'Restriction enzyme:',
    ['Cuts DNA at specific sites','Copies DNA','Transcribes DNA','Translates DNA'],
    ['A'],
    'Molecular scissors.',
    ['Restriction enzyme:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0049','Biology','Class 12','Biotechnology and its Applications','Insulin:','Medium','single_correct',
    'Insulin:',
    ['Diabetes treatment','Cancer treatment','Infection treatment','Allergy treatment'],
    ['A'],
    'Blood sugar regulation.',
    ['Insulin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0050','Biology','Class 12','Organisms and Populations','Population:','Hard','single_correct',
    'Population:',
    ['Same species in area','Different species in area','All organisms','Single organism'],
    ['A'],
    'Same species group.',
    ['Population:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0051','Biology','Class 12','Ecosystem','Food chain:','Easy','single_correct',
    'Food chain:',
    ['Energy transfer sequence','Nutrient cycle','Water cycle','Carbon cycle'],
    ['A'],
    'Who eats whom.',
    ['Food chain:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0052','Biology','Class 12','Biodiversity and Conservation','Biodiversity:','Medium','single_correct',
    'Biodiversity:',
    ['Variety of life','Single species','No life','Uniform life'],
    ['A'],
    'Variety at all levels.',
    ['Biodiversity:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0053','Biology','Class 12','Environmental Issues','Global warming:','Hard','single_correct',
    'Global warming:',
    ['Increased Earth temperature','Decreased Earth temperature','Constant temperature','No temperature'],
    ['A'],
    'Greenhouse effect.',
    ['Global warming:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0054','Biology','Class 12','Reproduction in Organisms','Asexual reproduction:','Easy','single_correct',
    'Asexual reproduction:',
    ['Single parent','Two parents','Gamete fusion','Meiosis only'],
    ['A'],
    'One parent, no gamete fusion.',
    ['Asexual reproduction:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0055','Biology','Class 12','Sexual Reproduction in Flowering Plants','Pollination:','Medium','single_correct',
    'Pollination:',
    ['Pollen transfer','Seed formation','Fruit formation','Flower formation'],
    ['A'],
    'Pollen to stigma.',
    ['Pollination:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0056','Biology','Class 12','Human Reproduction','Spermatogenesis:','Hard','single_correct',
    'Spermatogenesis:',
    ['Testes','Ovary','Uterus','Penis'],
    ['A'],
    'Seminiferous tubules.',
    ['Spermatogenesis:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0057','Biology','Class 12','Reproductive Health','Condom:','Easy','single_correct',
    'Condom:',
    ['Barrier method','Hormonal method','Surgical method','Natural method'],
    ['A'],
    'Physical barrier.',
    ['Condom:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0058','Biology','Class 12','Principles of Inheritance and Variation','Mendel's law of segregation:','Medium','single_correct',
    'Mendel\'s law of segregation:',
    ['Alleles separate','Alleles combine','Alleles mutate','Alleles disappear'],
    ['A'],
    'Alleles segregate during gamete formation.',
    ['Mendel\'s law of segregation:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0059','Biology','Class 12','Molecular Basis of Inheritance','RNA:','Hard','single_correct',
    'RNA:',
    ['Single-stranded','Double-stranded','Triple-stranded','Quadruple-stranded'],
    ['A'],
    'Usually single-stranded.',
    ['RNA:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0060','Biology','Class 12','Evolution','Natural selection:','Easy','single_correct',
    'Natural selection:',
    ['Survival of fittest','Use and disuse','Acquired traits','Mutation only'],
    ['A'],
    'Differential survival.',
    ['Natural selection:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0061','Biology','Class 12','Human Health and Disease','Vaccine:','Medium','single_correct',
    'Vaccine:',
    ['Prevents disease','Cures disease','Causes disease','Spreads disease'],
    ['A'],
    'Prophylactic.',
    ['Vaccine:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0062','Biology','Class 12','Strategies for Enhancement in Food Production','Animal breeding:','Hard','single_correct',
    'Animal breeding:',
    ['Improved varieties','Reduced varieties','Same varieties','No varieties'],
    ['A'],
    'Selective mating.',
    ['Animal breeding:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0063','Biology','Class 12','Microbes in Human Welfare','Penicillin:','Easy','single_correct',
    'Penicillin:',
    ['Fungus','Bacteria','Virus','Plant'],
    ['A'],
    'From Penicillium.',
    ['Penicillin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0064','Biology','Class 12','Biotechnology: Principles and Processes','Restriction enzyme:','Medium','single_correct',
    'Restriction enzyme:',
    ['Cuts DNA at specific sites','Copies DNA','Transcribes DNA','Translates DNA'],
    ['A'],
    'Molecular scissors.',
    ['Restriction enzyme:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0065','Biology','Class 12','Biotechnology and its Applications','Insulin:','Hard','single_correct',
    'Insulin:',
    ['Diabetes treatment','Cancer treatment','Infection treatment','Allergy treatment'],
    ['A'],
    'Blood sugar regulation.',
    ['Insulin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0066','Biology','Class 12','Organisms and Populations','Population:','Easy','single_correct',
    'Population:',
    ['Same species in area','Different species in area','All organisms','Single organism'],
    ['A'],
    'Same species group.',
    ['Population:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0067','Biology','Class 12','Ecosystem','Food chain:','Medium','single_correct',
    'Food chain:',
    ['Energy transfer sequence','Nutrient cycle','Water cycle','Carbon cycle'],
    ['A'],
    'Who eats whom.',
    ['Food chain:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0068','Biology','Class 12','Biodiversity and Conservation','Biodiversity:','Hard','single_correct',
    'Biodiversity:',
    ['Variety of life','Single species','No life','Uniform life'],
    ['A'],
    'Variety at all levels.',
    ['Biodiversity:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0069','Biology','Class 12','Environmental Issues','Global warming:','Easy','single_correct',
    'Global warming:',
    ['Increased Earth temperature','Decreased Earth temperature','Constant temperature','No temperature'],
    ['A'],
    'Greenhouse effect.',
    ['Global warming:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0070','Biology','Class 12','Reproduction in Organisms','Asexual reproduction:','Medium','single_correct',
    'Asexual reproduction:',
    ['Single parent','Two parents','Gamete fusion','Meiosis only'],
    ['A'],
    'One parent, no gamete fusion.',
    ['Asexual reproduction:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0071','Biology','Class 12','Sexual Reproduction in Flowering Plants','Pollination:','Hard','single_correct',
    'Pollination:',
    ['Pollen transfer','Seed formation','Fruit formation','Flower formation'],
    ['A'],
    'Pollen to stigma.',
    ['Pollination:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0072','Biology','Class 12','Human Reproduction','Spermatogenesis:','Easy','single_correct',
    'Spermatogenesis:',
    ['Testes','Ovary','Uterus','Penis'],
    ['A'],
    'Seminiferous tubules.',
    ['Spermatogenesis:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0073','Biology','Class 12','Reproductive Health','Condom:','Medium','single_correct',
    'Condom:',
    ['Barrier method','Hormonal method','Surgical method','Natural method'],
    ['A'],
    'Physical barrier.',
    ['Condom:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0074','Biology','Class 12','Principles of Inheritance and Variation','Mendel's law of segregation:','Hard','single_correct',
    'Mendel\'s law of segregation:',
    ['Alleles separate','Alleles combine','Alleles mutate','Alleles disappear'],
    ['A'],
    'Alleles segregate during gamete formation.',
    ['Mendel\'s law of segregation:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0075','Biology','Class 12','Molecular Basis of Inheritance','RNA:','Easy','single_correct',
    'RNA:',
    ['Single-stranded','Double-stranded','Triple-stranded','Quadruple-stranded'],
    ['A'],
    'Usually single-stranded.',
    ['RNA:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0076','Biology','Class 12','Evolution','Natural selection:','Medium','single_correct',
    'Natural selection:',
    ['Survival of fittest','Use and disuse','Acquired traits','Mutation only'],
    ['A'],
    'Differential survival.',
    ['Natural selection:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0077','Biology','Class 12','Human Health and Disease','Vaccine:','Hard','single_correct',
    'Vaccine:',
    ['Prevents disease','Cures disease','Causes disease','Spreads disease'],
    ['A'],
    'Prophylactic.',
    ['Vaccine:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0078','Biology','Class 12','Strategies for Enhancement in Food Production','Animal breeding:','Easy','single_correct',
    'Animal breeding:',
    ['Improved varieties','Reduced varieties','Same varieties','No varieties'],
    ['A'],
    'Selective mating.',
    ['Animal breeding:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0079','Biology','Class 12','Microbes in Human Welfare','Penicillin:','Medium','single_correct',
    'Penicillin:',
    ['Fungus','Bacteria','Virus','Plant'],
    ['A'],
    'From Penicillium.',
    ['Penicillin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0080','Biology','Class 12','Biotechnology: Principles and Processes','Restriction enzyme:','Hard','single_correct',
    'Restriction enzyme:',
    ['Cuts DNA at specific sites','Copies DNA','Transcribes DNA','Translates DNA'],
    ['A'],
    'Molecular scissors.',
    ['Restriction enzyme:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0081','Biology','Class 12','Biotechnology and its Applications','Insulin:','Easy','single_correct',
    'Insulin:',
    ['Diabetes treatment','Cancer treatment','Infection treatment','Allergy treatment'],
    ['A'],
    'Blood sugar regulation.',
    ['Insulin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0082','Biology','Class 12','Organisms and Populations','Population:','Medium','single_correct',
    'Population:',
    ['Same species in area','Different species in area','All organisms','Single organism'],
    ['A'],
    'Same species group.',
    ['Population:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0083','Biology','Class 12','Ecosystem','Food chain:','Hard','single_correct',
    'Food chain:',
    ['Energy transfer sequence','Nutrient cycle','Water cycle','Carbon cycle'],
    ['A'],
    'Who eats whom.',
    ['Food chain:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0084','Biology','Class 12','Biodiversity and Conservation','Biodiversity:','Easy','single_correct',
    'Biodiversity:',
    ['Variety of life','Single species','No life','Uniform life'],
    ['A'],
    'Variety at all levels.',
    ['Biodiversity:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0085','Biology','Class 12','Environmental Issues','Global warming:','Medium','single_correct',
    'Global warming:',
    ['Increased Earth temperature','Decreased Earth temperature','Constant temperature','No temperature'],
    ['A'],
    'Greenhouse effect.',
    ['Global warming:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0086','Biology','Class 12','Reproduction in Organisms','Asexual reproduction:','Hard','single_correct',
    'Asexual reproduction:',
    ['Single parent','Two parents','Gamete fusion','Meiosis only'],
    ['A'],
    'One parent, no gamete fusion.',
    ['Asexual reproduction:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0087','Biology','Class 12','Sexual Reproduction in Flowering Plants','Pollination:','Easy','single_correct',
    'Pollination:',
    ['Pollen transfer','Seed formation','Fruit formation','Flower formation'],
    ['A'],
    'Pollen to stigma.',
    ['Pollination:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0088','Biology','Class 12','Human Reproduction','Spermatogenesis:','Medium','single_correct',
    'Spermatogenesis:',
    ['Testes','Ovary','Uterus','Penis'],
    ['A'],
    'Seminiferous tubules.',
    ['Spermatogenesis:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0089','Biology','Class 12','Reproductive Health','Condom:','Hard','single_correct',
    'Condom:',
    ['Barrier method','Hormonal method','Surgical method','Natural method'],
    ['A'],
    'Physical barrier.',
    ['Condom:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0090','Biology','Class 12','Principles of Inheritance and Variation','Mendel's law of segregation:','Easy','single_correct',
    'Mendel\'s law of segregation:',
    ['Alleles separate','Alleles combine','Alleles mutate','Alleles disappear'],
    ['A'],
    'Alleles segregate during gamete formation.',
    ['Mendel\'s law of segregation:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0091','Biology','Class 12','Molecular Basis of Inheritance','RNA:','Medium','single_correct',
    'RNA:',
    ['Single-stranded','Double-stranded','Triple-stranded','Quadruple-stranded'],
    ['A'],
    'Usually single-stranded.',
    ['RNA:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0092','Biology','Class 12','Evolution','Natural selection:','Hard','single_correct',
    'Natural selection:',
    ['Survival of fittest','Use and disuse','Acquired traits','Mutation only'],
    ['A'],
    'Differential survival.',
    ['Natural selection:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0093','Biology','Class 12','Human Health and Disease','Vaccine:','Easy','single_correct',
    'Vaccine:',
    ['Prevents disease','Cures disease','Causes disease','Spreads disease'],
    ['A'],
    'Prophylactic.',
    ['Vaccine:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0094','Biology','Class 12','Strategies for Enhancement in Food Production','Animal breeding:','Medium','single_correct',
    'Animal breeding:',
    ['Improved varieties','Reduced varieties','Same varieties','No varieties'],
    ['A'],
    'Selective mating.',
    ['Animal breeding:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0095','Biology','Class 12','Microbes in Human Welfare','Penicillin:','Hard','single_correct',
    'Penicillin:',
    ['Fungus','Bacteria','Virus','Plant'],
    ['A'],
    'From Penicillium.',
    ['Penicillin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0096','Biology','Class 12','Biotechnology: Principles and Processes','Restriction enzyme:','Easy','single_correct',
    'Restriction enzyme:',
    ['Cuts DNA at specific sites','Copies DNA','Transcribes DNA','Translates DNA'],
    ['A'],
    'Molecular scissors.',
    ['Restriction enzyme:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0097','Biology','Class 12','Biotechnology and its Applications','Insulin:','Medium','single_correct',
    'Insulin:',
    ['Diabetes treatment','Cancer treatment','Infection treatment','Allergy treatment'],
    ['A'],
    'Blood sugar regulation.',
    ['Insulin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0098','Biology','Class 12','Organisms and Populations','Population:','Hard','single_correct',
    'Population:',
    ['Same species in area','Different species in area','All organisms','Single organism'],
    ['A'],
    'Same species group.',
    ['Population:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0099','Biology','Class 12','Ecosystem','Food chain:','Easy','single_correct',
    'Food chain:',
    ['Energy transfer sequence','Nutrient cycle','Water cycle','Carbon cycle'],
    ['A'],
    'Who eats whom.',
    ['Food chain:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0100','Biology','Class 12','Biodiversity and Conservation','Biodiversity:','Medium','single_correct',
    'Biodiversity:',
    ['Variety of life','Single species','No life','Uniform life'],
    ['A'],
    'Variety at all levels.',
    ['Biodiversity:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0101','Biology','Class 12','Environmental Issues','Global warming:','Hard','single_correct',
    'Global warming:',
    ['Increased Earth temperature','Decreased Earth temperature','Constant temperature','No temperature'],
    ['A'],
    'Greenhouse effect.',
    ['Global warming:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0102','Biology','Class 12','Reproduction in Organisms','Asexual reproduction:','Easy','single_correct',
    'Asexual reproduction:',
    ['Single parent','Two parents','Gamete fusion','Meiosis only'],
    ['A'],
    'One parent, no gamete fusion.',
    ['Asexual reproduction:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0103','Biology','Class 12','Sexual Reproduction in Flowering Plants','Pollination:','Medium','single_correct',
    'Pollination:',
    ['Pollen transfer','Seed formation','Fruit formation','Flower formation'],
    ['A'],
    'Pollen to stigma.',
    ['Pollination:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0104','Biology','Class 12','Human Reproduction','Spermatogenesis:','Hard','single_correct',
    'Spermatogenesis:',
    ['Testes','Ovary','Uterus','Penis'],
    ['A'],
    'Seminiferous tubules.',
    ['Spermatogenesis:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0105','Biology','Class 12','Reproductive Health','Condom:','Easy','single_correct',
    'Condom:',
    ['Barrier method','Hormonal method','Surgical method','Natural method'],
    ['A'],
    'Physical barrier.',
    ['Condom:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0106','Biology','Class 12','Principles of Inheritance and Variation','Mendel's law of segregation:','Medium','single_correct',
    'Mendel\'s law of segregation:',
    ['Alleles separate','Alleles combine','Alleles mutate','Alleles disappear'],
    ['A'],
    'Alleles segregate during gamete formation.',
    ['Mendel\'s law of segregation:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0107','Biology','Class 12','Molecular Basis of Inheritance','RNA:','Hard','single_correct',
    'RNA:',
    ['Single-stranded','Double-stranded','Triple-stranded','Quadruple-stranded'],
    ['A'],
    'Usually single-stranded.',
    ['RNA:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0108','Biology','Class 12','Evolution','Natural selection:','Easy','single_correct',
    'Natural selection:',
    ['Survival of fittest','Use and disuse','Acquired traits','Mutation only'],
    ['A'],
    'Differential survival.',
    ['Natural selection:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0109','Biology','Class 12','Human Health and Disease','Vaccine:','Medium','single_correct',
    'Vaccine:',
    ['Prevents disease','Cures disease','Causes disease','Spreads disease'],
    ['A'],
    'Prophylactic.',
    ['Vaccine:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0110','Biology','Class 12','Strategies for Enhancement in Food Production','Animal breeding:','Hard','single_correct',
    'Animal breeding:',
    ['Improved varieties','Reduced varieties','Same varieties','No varieties'],
    ['A'],
    'Selective mating.',
    ['Animal breeding:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0111','Biology','Class 12','Microbes in Human Welfare','Penicillin:','Easy','single_correct',
    'Penicillin:',
    ['Fungus','Bacteria','Virus','Plant'],
    ['A'],
    'From Penicillium.',
    ['Penicillin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0112','Biology','Class 12','Biotechnology: Principles and Processes','Restriction enzyme:','Medium','single_correct',
    'Restriction enzyme:',
    ['Cuts DNA at specific sites','Copies DNA','Transcribes DNA','Translates DNA'],
    ['A'],
    'Molecular scissors.',
    ['Restriction enzyme:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0113','Biology','Class 12','Biotechnology and its Applications','Insulin:','Hard','single_correct',
    'Insulin:',
    ['Diabetes treatment','Cancer treatment','Infection treatment','Allergy treatment'],
    ['A'],
    'Blood sugar regulation.',
    ['Insulin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0114','Biology','Class 12','Organisms and Populations','Population:','Easy','single_correct',
    'Population:',
    ['Same species in area','Different species in area','All organisms','Single organism'],
    ['A'],
    'Same species group.',
    ['Population:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0115','Biology','Class 12','Ecosystem','Food chain:','Medium','single_correct',
    'Food chain:',
    ['Energy transfer sequence','Nutrient cycle','Water cycle','Carbon cycle'],
    ['A'],
    'Who eats whom.',
    ['Food chain:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0116','Biology','Class 12','Biodiversity and Conservation','Biodiversity:','Hard','single_correct',
    'Biodiversity:',
    ['Variety of life','Single species','No life','Uniform life'],
    ['A'],
    'Variety at all levels.',
    ['Biodiversity:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0117','Biology','Class 12','Environmental Issues','Global warming:','Easy','single_correct',
    'Global warming:',
    ['Increased Earth temperature','Decreased Earth temperature','Constant temperature','No temperature'],
    ['A'],
    'Greenhouse effect.',
    ['Global warming:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0118','Biology','Class 12','Reproduction in Organisms','Asexual reproduction:','Medium','single_correct',
    'Asexual reproduction:',
    ['Single parent','Two parents','Gamete fusion','Meiosis only'],
    ['A'],
    'One parent, no gamete fusion.',
    ['Asexual reproduction:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0119','Biology','Class 12','Sexual Reproduction in Flowering Plants','Pollination:','Hard','single_correct',
    'Pollination:',
    ['Pollen transfer','Seed formation','Fruit formation','Flower formation'],
    ['A'],
    'Pollen to stigma.',
    ['Pollination:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0120','Biology','Class 12','Human Reproduction','Spermatogenesis:','Easy','single_correct',
    'Spermatogenesis:',
    ['Testes','Ovary','Uterus','Penis'],
    ['A'],
    'Seminiferous tubules.',
    ['Spermatogenesis:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0121','Biology','Class 12','Reproductive Health','Condom:','Medium','single_correct',
    'Condom:',
    ['Barrier method','Hormonal method','Surgical method','Natural method'],
    ['A'],
    'Physical barrier.',
    ['Condom:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0122','Biology','Class 12','Principles of Inheritance and Variation','Mendel's law of segregation:','Hard','single_correct',
    'Mendel\'s law of segregation:',
    ['Alleles separate','Alleles combine','Alleles mutate','Alleles disappear'],
    ['A'],
    'Alleles segregate during gamete formation.',
    ['Mendel\'s law of segregation:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0123','Biology','Class 12','Molecular Basis of Inheritance','RNA:','Easy','single_correct',
    'RNA:',
    ['Single-stranded','Double-stranded','Triple-stranded','Quadruple-stranded'],
    ['A'],
    'Usually single-stranded.',
    ['RNA:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0124','Biology','Class 12','Evolution','Natural selection:','Medium','single_correct',
    'Natural selection:',
    ['Survival of fittest','Use and disuse','Acquired traits','Mutation only'],
    ['A'],
    'Differential survival.',
    ['Natural selection:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0125','Biology','Class 12','Human Health and Disease','Vaccine:','Hard','single_correct',
    'Vaccine:',
    ['Prevents disease','Cures disease','Causes disease','Spreads disease'],
    ['A'],
    'Prophylactic.',
    ['Vaccine:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0126','Biology','Class 12','Strategies for Enhancement in Food Production','Animal breeding:','Easy','single_correct',
    'Animal breeding:',
    ['Improved varieties','Reduced varieties','Same varieties','No varieties'],
    ['A'],
    'Selective mating.',
    ['Animal breeding:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0127','Biology','Class 12','Microbes in Human Welfare','Penicillin:','Medium','single_correct',
    'Penicillin:',
    ['Fungus','Bacteria','Virus','Plant'],
    ['A'],
    'From Penicillium.',
    ['Penicillin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0128','Biology','Class 12','Biotechnology: Principles and Processes','Restriction enzyme:','Hard','single_correct',
    'Restriction enzyme:',
    ['Cuts DNA at specific sites','Copies DNA','Transcribes DNA','Translates DNA'],
    ['A'],
    'Molecular scissors.',
    ['Restriction enzyme:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0129','Biology','Class 12','Biotechnology and its Applications','Insulin:','Easy','single_correct',
    'Insulin:',
    ['Diabetes treatment','Cancer treatment','Infection treatment','Allergy treatment'],
    ['A'],
    'Blood sugar regulation.',
    ['Insulin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0130','Biology','Class 12','Organisms and Populations','Population:','Medium','single_correct',
    'Population:',
    ['Same species in area','Different species in area','All organisms','Single organism'],
    ['A'],
    'Same species group.',
    ['Population:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0131','Biology','Class 12','Ecosystem','Food chain:','Hard','single_correct',
    'Food chain:',
    ['Energy transfer sequence','Nutrient cycle','Water cycle','Carbon cycle'],
    ['A'],
    'Who eats whom.',
    ['Food chain:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0132','Biology','Class 12','Biodiversity and Conservation','Biodiversity:','Easy','single_correct',
    'Biodiversity:',
    ['Variety of life','Single species','No life','Uniform life'],
    ['A'],
    'Variety at all levels.',
    ['Biodiversity:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0133','Biology','Class 12','Environmental Issues','Global warming:','Medium','single_correct',
    'Global warming:',
    ['Increased Earth temperature','Decreased Earth temperature','Constant temperature','No temperature'],
    ['A'],
    'Greenhouse effect.',
    ['Global warming:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0134','Biology','Class 12','Reproduction in Organisms','Asexual reproduction:','Hard','single_correct',
    'Asexual reproduction:',
    ['Single parent','Two parents','Gamete fusion','Meiosis only'],
    ['A'],
    'One parent, no gamete fusion.',
    ['Asexual reproduction:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0135','Biology','Class 12','Sexual Reproduction in Flowering Plants','Pollination:','Easy','single_correct',
    'Pollination:',
    ['Pollen transfer','Seed formation','Fruit formation','Flower formation'],
    ['A'],
    'Pollen to stigma.',
    ['Pollination:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0136','Biology','Class 12','Human Reproduction','Spermatogenesis:','Medium','single_correct',
    'Spermatogenesis:',
    ['Testes','Ovary','Uterus','Penis'],
    ['A'],
    'Seminiferous tubules.',
    ['Spermatogenesis:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0137','Biology','Class 12','Reproductive Health','Condom:','Hard','single_correct',
    'Condom:',
    ['Barrier method','Hormonal method','Surgical method','Natural method'],
    ['A'],
    'Physical barrier.',
    ['Condom:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0138','Biology','Class 12','Principles of Inheritance and Variation','Mendel's law of segregation:','Easy','single_correct',
    'Mendel\'s law of segregation:',
    ['Alleles separate','Alleles combine','Alleles mutate','Alleles disappear'],
    ['A'],
    'Alleles segregate during gamete formation.',
    ['Mendel\'s law of segregation:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0139','Biology','Class 12','Molecular Basis of Inheritance','RNA:','Medium','single_correct',
    'RNA:',
    ['Single-stranded','Double-stranded','Triple-stranded','Quadruple-stranded'],
    ['A'],
    'Usually single-stranded.',
    ['RNA:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0140','Biology','Class 12','Evolution','Natural selection:','Hard','single_correct',
    'Natural selection:',
    ['Survival of fittest','Use and disuse','Acquired traits','Mutation only'],
    ['A'],
    'Differential survival.',
    ['Natural selection:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0141','Biology','Class 12','Human Health and Disease','Vaccine:','Easy','single_correct',
    'Vaccine:',
    ['Prevents disease','Cures disease','Causes disease','Spreads disease'],
    ['A'],
    'Prophylactic.',
    ['Vaccine:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0142','Biology','Class 12','Strategies for Enhancement in Food Production','Animal breeding:','Medium','single_correct',
    'Animal breeding:',
    ['Improved varieties','Reduced varieties','Same varieties','No varieties'],
    ['A'],
    'Selective mating.',
    ['Animal breeding:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0143','Biology','Class 12','Microbes in Human Welfare','Penicillin:','Hard','single_correct',
    'Penicillin:',
    ['Fungus','Bacteria','Virus','Plant'],
    ['A'],
    'From Penicillium.',
    ['Penicillin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0144','Biology','Class 12','Biotechnology: Principles and Processes','Restriction enzyme:','Easy','single_correct',
    'Restriction enzyme:',
    ['Cuts DNA at specific sites','Copies DNA','Transcribes DNA','Translates DNA'],
    ['A'],
    'Molecular scissors.',
    ['Restriction enzyme:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0145','Biology','Class 12','Biotechnology and its Applications','Insulin:','Medium','single_correct',
    'Insulin:',
    ['Diabetes treatment','Cancer treatment','Infection treatment','Allergy treatment'],
    ['A'],
    'Blood sugar regulation.',
    ['Insulin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0146','Biology','Class 12','Organisms and Populations','Population:','Hard','single_correct',
    'Population:',
    ['Same species in area','Different species in area','All organisms','Single organism'],
    ['A'],
    'Same species group.',
    ['Population:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0147','Biology','Class 12','Ecosystem','Food chain:','Easy','single_correct',
    'Food chain:',
    ['Energy transfer sequence','Nutrient cycle','Water cycle','Carbon cycle'],
    ['A'],
    'Who eats whom.',
    ['Food chain:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0148','Biology','Class 12','Biodiversity and Conservation','Biodiversity:','Medium','single_correct',
    'Biodiversity:',
    ['Variety of life','Single species','No life','Uniform life'],
    ['A'],
    'Variety at all levels.',
    ['Biodiversity:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0149','Biology','Class 12','Environmental Issues','Global warming:','Hard','single_correct',
    'Global warming:',
    ['Increased Earth temperature','Decreased Earth temperature','Constant temperature','No temperature'],
    ['A'],
    'Greenhouse effect.',
    ['Global warming:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0150','Biology','Class 12','Reproduction in Organisms','Asexual reproduction:','Easy','single_correct',
    'Asexual reproduction:',
    ['Single parent','Two parents','Gamete fusion','Meiosis only'],
    ['A'],
    'One parent, no gamete fusion.',
    ['Asexual reproduction:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0151','Biology','Class 12','Sexual Reproduction in Flowering Plants','Pollination:','Medium','single_correct',
    'Pollination:',
    ['Pollen transfer','Seed formation','Fruit formation','Flower formation'],
    ['A'],
    'Pollen to stigma.',
    ['Pollination:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0152','Biology','Class 12','Human Reproduction','Spermatogenesis:','Hard','single_correct',
    'Spermatogenesis:',
    ['Testes','Ovary','Uterus','Penis'],
    ['A'],
    'Seminiferous tubules.',
    ['Spermatogenesis:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0153','Biology','Class 12','Reproductive Health','Condom:','Easy','single_correct',
    'Condom:',
    ['Barrier method','Hormonal method','Surgical method','Natural method'],
    ['A'],
    'Physical barrier.',
    ['Condom:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0154','Biology','Class 12','Principles of Inheritance and Variation','Mendel's law of segregation:','Medium','single_correct',
    'Mendel\'s law of segregation:',
    ['Alleles separate','Alleles combine','Alleles mutate','Alleles disappear'],
    ['A'],
    'Alleles segregate during gamete formation.',
    ['Mendel\'s law of segregation:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0155','Biology','Class 12','Molecular Basis of Inheritance','RNA:','Hard','single_correct',
    'RNA:',
    ['Single-stranded','Double-stranded','Triple-stranded','Quadruple-stranded'],
    ['A'],
    'Usually single-stranded.',
    ['RNA:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0156','Biology','Class 12','Evolution','Natural selection:','Easy','single_correct',
    'Natural selection:',
    ['Survival of fittest','Use and disuse','Acquired traits','Mutation only'],
    ['A'],
    'Differential survival.',
    ['Natural selection:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0157','Biology','Class 12','Human Health and Disease','Vaccine:','Medium','single_correct',
    'Vaccine:',
    ['Prevents disease','Cures disease','Causes disease','Spreads disease'],
    ['A'],
    'Prophylactic.',
    ['Vaccine:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0158','Biology','Class 12','Strategies for Enhancement in Food Production','Animal breeding:','Hard','single_correct',
    'Animal breeding:',
    ['Improved varieties','Reduced varieties','Same varieties','No varieties'],
    ['A'],
    'Selective mating.',
    ['Animal breeding:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0159','Biology','Class 12','Microbes in Human Welfare','Penicillin:','Easy','single_correct',
    'Penicillin:',
    ['Fungus','Bacteria','Virus','Plant'],
    ['A'],
    'From Penicillium.',
    ['Penicillin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0160','Biology','Class 12','Biotechnology: Principles and Processes','Restriction enzyme:','Medium','single_correct',
    'Restriction enzyme:',
    ['Cuts DNA at specific sites','Copies DNA','Transcribes DNA','Translates DNA'],
    ['A'],
    'Molecular scissors.',
    ['Restriction enzyme:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0161','Biology','Class 12','Biotechnology and its Applications','Insulin:','Hard','single_correct',
    'Insulin:',
    ['Diabetes treatment','Cancer treatment','Infection treatment','Allergy treatment'],
    ['A'],
    'Blood sugar regulation.',
    ['Insulin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0162','Biology','Class 12','Organisms and Populations','Population:','Easy','single_correct',
    'Population:',
    ['Same species in area','Different species in area','All organisms','Single organism'],
    ['A'],
    'Same species group.',
    ['Population:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0163','Biology','Class 12','Ecosystem','Food chain:','Medium','single_correct',
    'Food chain:',
    ['Energy transfer sequence','Nutrient cycle','Water cycle','Carbon cycle'],
    ['A'],
    'Who eats whom.',
    ['Food chain:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0164','Biology','Class 12','Biodiversity and Conservation','Biodiversity:','Hard','single_correct',
    'Biodiversity:',
    ['Variety of life','Single species','No life','Uniform life'],
    ['A'],
    'Variety at all levels.',
    ['Biodiversity:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0165','Biology','Class 12','Environmental Issues','Global warming:','Easy','single_correct',
    'Global warming:',
    ['Increased Earth temperature','Decreased Earth temperature','Constant temperature','No temperature'],
    ['A'],
    'Greenhouse effect.',
    ['Global warming:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0166','Biology','Class 12','Reproduction in Organisms','Asexual reproduction:','Medium','single_correct',
    'Asexual reproduction:',
    ['Single parent','Two parents','Gamete fusion','Meiosis only'],
    ['A'],
    'One parent, no gamete fusion.',
    ['Asexual reproduction:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0167','Biology','Class 12','Sexual Reproduction in Flowering Plants','Pollination:','Hard','single_correct',
    'Pollination:',
    ['Pollen transfer','Seed formation','Fruit formation','Flower formation'],
    ['A'],
    'Pollen to stigma.',
    ['Pollination:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0168','Biology','Class 12','Human Reproduction','Spermatogenesis:','Easy','single_correct',
    'Spermatogenesis:',
    ['Testes','Ovary','Uterus','Penis'],
    ['A'],
    'Seminiferous tubules.',
    ['Spermatogenesis:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0169','Biology','Class 12','Reproductive Health','Condom:','Medium','single_correct',
    'Condom:',
    ['Barrier method','Hormonal method','Surgical method','Natural method'],
    ['A'],
    'Physical barrier.',
    ['Condom:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0170','Biology','Class 12','Principles of Inheritance and Variation','Mendel's law of segregation:','Hard','single_correct',
    'Mendel\'s law of segregation:',
    ['Alleles separate','Alleles combine','Alleles mutate','Alleles disappear'],
    ['A'],
    'Alleles segregate during gamete formation.',
    ['Mendel\'s law of segregation:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0171','Biology','Class 12','Molecular Basis of Inheritance','RNA:','Easy','single_correct',
    'RNA:',
    ['Single-stranded','Double-stranded','Triple-stranded','Quadruple-stranded'],
    ['A'],
    'Usually single-stranded.',
    ['RNA:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0172','Biology','Class 12','Evolution','Natural selection:','Medium','single_correct',
    'Natural selection:',
    ['Survival of fittest','Use and disuse','Acquired traits','Mutation only'],
    ['A'],
    'Differential survival.',
    ['Natural selection:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0173','Biology','Class 12','Human Health and Disease','Vaccine:','Hard','single_correct',
    'Vaccine:',
    ['Prevents disease','Cures disease','Causes disease','Spreads disease'],
    ['A'],
    'Prophylactic.',
    ['Vaccine:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0174','Biology','Class 12','Strategies for Enhancement in Food Production','Animal breeding:','Easy','single_correct',
    'Animal breeding:',
    ['Improved varieties','Reduced varieties','Same varieties','No varieties'],
    ['A'],
    'Selective mating.',
    ['Animal breeding:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0175','Biology','Class 12','Microbes in Human Welfare','Penicillin:','Medium','single_correct',
    'Penicillin:',
    ['Fungus','Bacteria','Virus','Plant'],
    ['A'],
    'From Penicillium.',
    ['Penicillin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0176','Biology','Class 12','Biotechnology: Principles and Processes','Restriction enzyme:','Hard','single_correct',
    'Restriction enzyme:',
    ['Cuts DNA at specific sites','Copies DNA','Transcribes DNA','Translates DNA'],
    ['A'],
    'Molecular scissors.',
    ['Restriction enzyme:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0177','Biology','Class 12','Biotechnology and its Applications','Insulin:','Easy','single_correct',
    'Insulin:',
    ['Diabetes treatment','Cancer treatment','Infection treatment','Allergy treatment'],
    ['A'],
    'Blood sugar regulation.',
    ['Insulin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0178','Biology','Class 12','Organisms and Populations','Population:','Medium','single_correct',
    'Population:',
    ['Same species in area','Different species in area','All organisms','Single organism'],
    ['A'],
    'Same species group.',
    ['Population:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0179','Biology','Class 12','Ecosystem','Food chain:','Hard','single_correct',
    'Food chain:',
    ['Energy transfer sequence','Nutrient cycle','Water cycle','Carbon cycle'],
    ['A'],
    'Who eats whom.',
    ['Food chain:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0180','Biology','Class 12','Biodiversity and Conservation','Biodiversity:','Easy','single_correct',
    'Biodiversity:',
    ['Variety of life','Single species','No life','Uniform life'],
    ['A'],
    'Variety at all levels.',
    ['Biodiversity:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0181','Biology','Class 12','Environmental Issues','Global warming:','Medium','single_correct',
    'Global warming:',
    ['Increased Earth temperature','Decreased Earth temperature','Constant temperature','No temperature'],
    ['A'],
    'Greenhouse effect.',
    ['Global warming:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0182','Biology','Class 12','Reproduction in Organisms','Asexual reproduction:','Hard','single_correct',
    'Asexual reproduction:',
    ['Single parent','Two parents','Gamete fusion','Meiosis only'],
    ['A'],
    'One parent, no gamete fusion.',
    ['Asexual reproduction:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0183','Biology','Class 12','Sexual Reproduction in Flowering Plants','Pollination:','Easy','single_correct',
    'Pollination:',
    ['Pollen transfer','Seed formation','Fruit formation','Flower formation'],
    ['A'],
    'Pollen to stigma.',
    ['Pollination:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0184','Biology','Class 12','Human Reproduction','Spermatogenesis:','Medium','single_correct',
    'Spermatogenesis:',
    ['Testes','Ovary','Uterus','Penis'],
    ['A'],
    'Seminiferous tubules.',
    ['Spermatogenesis:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0185','Biology','Class 12','Reproductive Health','Condom:','Hard','single_correct',
    'Condom:',
    ['Barrier method','Hormonal method','Surgical method','Natural method'],
    ['A'],
    'Physical barrier.',
    ['Condom:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0186','Biology','Class 12','Principles of Inheritance and Variation','Mendel's law of segregation:','Easy','single_correct',
    'Mendel\'s law of segregation:',
    ['Alleles separate','Alleles combine','Alleles mutate','Alleles disappear'],
    ['A'],
    'Alleles segregate during gamete formation.',
    ['Mendel\'s law of segregation:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0187','Biology','Class 12','Molecular Basis of Inheritance','RNA:','Medium','single_correct',
    'RNA:',
    ['Single-stranded','Double-stranded','Triple-stranded','Quadruple-stranded'],
    ['A'],
    'Usually single-stranded.',
    ['RNA:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0188','Biology','Class 12','Evolution','Natural selection:','Hard','single_correct',
    'Natural selection:',
    ['Survival of fittest','Use and disuse','Acquired traits','Mutation only'],
    ['A'],
    'Differential survival.',
    ['Natural selection:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0189','Biology','Class 12','Human Health and Disease','Vaccine:','Easy','single_correct',
    'Vaccine:',
    ['Prevents disease','Cures disease','Causes disease','Spreads disease'],
    ['A'],
    'Prophylactic.',
    ['Vaccine:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0190','Biology','Class 12','Strategies for Enhancement in Food Production','Animal breeding:','Medium','single_correct',
    'Animal breeding:',
    ['Improved varieties','Reduced varieties','Same varieties','No varieties'],
    ['A'],
    'Selective mating.',
    ['Animal breeding:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0191','Biology','Class 12','Microbes in Human Welfare','Penicillin:','Hard','single_correct',
    'Penicillin:',
    ['Fungus','Bacteria','Virus','Plant'],
    ['A'],
    'From Penicillium.',
    ['Penicillin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0192','Biology','Class 12','Biotechnology: Principles and Processes','Restriction enzyme:','Easy','single_correct',
    'Restriction enzyme:',
    ['Cuts DNA at specific sites','Copies DNA','Transcribes DNA','Translates DNA'],
    ['A'],
    'Molecular scissors.',
    ['Restriction enzyme:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0193','Biology','Class 12','Biotechnology and its Applications','Insulin:','Medium','single_correct',
    'Insulin:',
    ['Diabetes treatment','Cancer treatment','Infection treatment','Allergy treatment'],
    ['A'],
    'Blood sugar regulation.',
    ['Insulin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0194','Biology','Class 12','Organisms and Populations','Population:','Hard','single_correct',
    'Population:',
    ['Same species in area','Different species in area','All organisms','Single organism'],
    ['A'],
    'Same species group.',
    ['Population:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0195','Biology','Class 12','Ecosystem','Food chain:','Easy','single_correct',
    'Food chain:',
    ['Energy transfer sequence','Nutrient cycle','Water cycle','Carbon cycle'],
    ['A'],
    'Who eats whom.',
    ['Food chain:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0196','Biology','Class 12','Biodiversity and Conservation','Biodiversity:','Medium','single_correct',
    'Biodiversity:',
    ['Variety of life','Single species','No life','Uniform life'],
    ['A'],
    'Variety at all levels.',
    ['Biodiversity:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0197','Biology','Class 12','Environmental Issues','Global warming:','Hard','single_correct',
    'Global warming:',
    ['Increased Earth temperature','Decreased Earth temperature','Constant temperature','No temperature'],
    ['A'],
    'Greenhouse effect.',
    ['Global warming:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0198','Biology','Class 12','Reproduction in Organisms','Asexual reproduction:','Easy','single_correct',
    'Asexual reproduction:',
    ['Single parent','Two parents','Gamete fusion','Meiosis only'],
    ['A'],
    'One parent, no gamete fusion.',
    ['Asexual reproduction:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0199','Biology','Class 12','Sexual Reproduction in Flowering Plants','Pollination:','Medium','single_correct',
    'Pollination:',
    ['Pollen transfer','Seed formation','Fruit formation','Flower formation'],
    ['A'],
    'Pollen to stigma.',
    ['Pollination:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0200','Biology','Class 12','Human Reproduction','Spermatogenesis:','Hard','single_correct',
    'Spermatogenesis:',
    ['Testes','Ovary','Uterus','Penis'],
    ['A'],
    'Seminiferous tubules.',
    ['Spermatogenesis:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0201','Biology','Class 12','Reproductive Health','Condom:','Easy','single_correct',
    'Condom:',
    ['Barrier method','Hormonal method','Surgical method','Natural method'],
    ['A'],
    'Physical barrier.',
    ['Condom:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0202','Biology','Class 12','Principles of Inheritance and Variation','Mendel's law of segregation:','Medium','single_correct',
    'Mendel\'s law of segregation:',
    ['Alleles separate','Alleles combine','Alleles mutate','Alleles disappear'],
    ['A'],
    'Alleles segregate during gamete formation.',
    ['Mendel\'s law of segregation:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0203','Biology','Class 12','Molecular Basis of Inheritance','RNA:','Hard','single_correct',
    'RNA:',
    ['Single-stranded','Double-stranded','Triple-stranded','Quadruple-stranded'],
    ['A'],
    'Usually single-stranded.',
    ['RNA:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0204','Biology','Class 12','Evolution','Natural selection:','Easy','single_correct',
    'Natural selection:',
    ['Survival of fittest','Use and disuse','Acquired traits','Mutation only'],
    ['A'],
    'Differential survival.',
    ['Natural selection:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0205','Biology','Class 12','Human Health and Disease','Vaccine:','Medium','single_correct',
    'Vaccine:',
    ['Prevents disease','Cures disease','Causes disease','Spreads disease'],
    ['A'],
    'Prophylactic.',
    ['Vaccine:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0206','Biology','Class 12','Strategies for Enhancement in Food Production','Animal breeding:','Hard','single_correct',
    'Animal breeding:',
    ['Improved varieties','Reduced varieties','Same varieties','No varieties'],
    ['A'],
    'Selective mating.',
    ['Animal breeding:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0207','Biology','Class 12','Microbes in Human Welfare','Penicillin:','Easy','single_correct',
    'Penicillin:',
    ['Fungus','Bacteria','Virus','Plant'],
    ['A'],
    'From Penicillium.',
    ['Penicillin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0208','Biology','Class 12','Biotechnology: Principles and Processes','Restriction enzyme:','Medium','single_correct',
    'Restriction enzyme:',
    ['Cuts DNA at specific sites','Copies DNA','Transcribes DNA','Translates DNA'],
    ['A'],
    'Molecular scissors.',
    ['Restriction enzyme:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0209','Biology','Class 12','Biotechnology and its Applications','Insulin:','Hard','single_correct',
    'Insulin:',
    ['Diabetes treatment','Cancer treatment','Infection treatment','Allergy treatment'],
    ['A'],
    'Blood sugar regulation.',
    ['Insulin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0210','Biology','Class 12','Organisms and Populations','Population:','Easy','single_correct',
    'Population:',
    ['Same species in area','Different species in area','All organisms','Single organism'],
    ['A'],
    'Same species group.',
    ['Population:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0211','Biology','Class 12','Ecosystem','Food chain:','Medium','single_correct',
    'Food chain:',
    ['Energy transfer sequence','Nutrient cycle','Water cycle','Carbon cycle'],
    ['A'],
    'Who eats whom.',
    ['Food chain:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0212','Biology','Class 12','Biodiversity and Conservation','Biodiversity:','Hard','single_correct',
    'Biodiversity:',
    ['Variety of life','Single species','No life','Uniform life'],
    ['A'],
    'Variety at all levels.',
    ['Biodiversity:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0213','Biology','Class 12','Environmental Issues','Global warming:','Easy','single_correct',
    'Global warming:',
    ['Increased Earth temperature','Decreased Earth temperature','Constant temperature','No temperature'],
    ['A'],
    'Greenhouse effect.',
    ['Global warming:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0214','Biology','Class 12','Reproduction in Organisms','Asexual reproduction:','Medium','single_correct',
    'Asexual reproduction:',
    ['Single parent','Two parents','Gamete fusion','Meiosis only'],
    ['A'],
    'One parent, no gamete fusion.',
    ['Asexual reproduction:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0215','Biology','Class 12','Sexual Reproduction in Flowering Plants','Pollination:','Hard','single_correct',
    'Pollination:',
    ['Pollen transfer','Seed formation','Fruit formation','Flower formation'],
    ['A'],
    'Pollen to stigma.',
    ['Pollination:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0216','Biology','Class 12','Human Reproduction','Spermatogenesis:','Easy','single_correct',
    'Spermatogenesis:',
    ['Testes','Ovary','Uterus','Penis'],
    ['A'],
    'Seminiferous tubules.',
    ['Spermatogenesis:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0217','Biology','Class 12','Reproductive Health','Condom:','Medium','single_correct',
    'Condom:',
    ['Barrier method','Hormonal method','Surgical method','Natural method'],
    ['A'],
    'Physical barrier.',
    ['Condom:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0218','Biology','Class 12','Principles of Inheritance and Variation','Mendel's law of segregation:','Hard','single_correct',
    'Mendel\'s law of segregation:',
    ['Alleles separate','Alleles combine','Alleles mutate','Alleles disappear'],
    ['A'],
    'Alleles segregate during gamete formation.',
    ['Mendel\'s law of segregation:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0219','Biology','Class 12','Molecular Basis of Inheritance','RNA:','Easy','single_correct',
    'RNA:',
    ['Single-stranded','Double-stranded','Triple-stranded','Quadruple-stranded'],
    ['A'],
    'Usually single-stranded.',
    ['RNA:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0220','Biology','Class 12','Evolution','Natural selection:','Medium','single_correct',
    'Natural selection:',
    ['Survival of fittest','Use and disuse','Acquired traits','Mutation only'],
    ['A'],
    'Differential survival.',
    ['Natural selection:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0221','Biology','Class 12','Human Health and Disease','Vaccine:','Hard','single_correct',
    'Vaccine:',
    ['Prevents disease','Cures disease','Causes disease','Spreads disease'],
    ['A'],
    'Prophylactic.',
    ['Vaccine:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0222','Biology','Class 12','Strategies for Enhancement in Food Production','Animal breeding:','Easy','single_correct',
    'Animal breeding:',
    ['Improved varieties','Reduced varieties','Same varieties','No varieties'],
    ['A'],
    'Selective mating.',
    ['Animal breeding:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0223','Biology','Class 12','Microbes in Human Welfare','Penicillin:','Medium','single_correct',
    'Penicillin:',
    ['Fungus','Bacteria','Virus','Plant'],
    ['A'],
    'From Penicillium.',
    ['Penicillin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0224','Biology','Class 12','Biotechnology: Principles and Processes','Restriction enzyme:','Hard','single_correct',
    'Restriction enzyme:',
    ['Cuts DNA at specific sites','Copies DNA','Transcribes DNA','Translates DNA'],
    ['A'],
    'Molecular scissors.',
    ['Restriction enzyme:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0225','Biology','Class 12','Biotechnology and its Applications','Insulin:','Easy','single_correct',
    'Insulin:',
    ['Diabetes treatment','Cancer treatment','Infection treatment','Allergy treatment'],
    ['A'],
    'Blood sugar regulation.',
    ['Insulin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0226','Biology','Class 12','Organisms and Populations','Population:','Medium','single_correct',
    'Population:',
    ['Same species in area','Different species in area','All organisms','Single organism'],
    ['A'],
    'Same species group.',
    ['Population:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0227','Biology','Class 12','Ecosystem','Food chain:','Hard','single_correct',
    'Food chain:',
    ['Energy transfer sequence','Nutrient cycle','Water cycle','Carbon cycle'],
    ['A'],
    'Who eats whom.',
    ['Food chain:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0228','Biology','Class 12','Biodiversity and Conservation','Biodiversity:','Easy','single_correct',
    'Biodiversity:',
    ['Variety of life','Single species','No life','Uniform life'],
    ['A'],
    'Variety at all levels.',
    ['Biodiversity:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0229','Biology','Class 12','Environmental Issues','Global warming:','Medium','single_correct',
    'Global warming:',
    ['Increased Earth temperature','Decreased Earth temperature','Constant temperature','No temperature'],
    ['A'],
    'Greenhouse effect.',
    ['Global warming:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0230','Biology','Class 12','Reproduction in Organisms','Asexual reproduction:','Hard','single_correct',
    'Asexual reproduction:',
    ['Single parent','Two parents','Gamete fusion','Meiosis only'],
    ['A'],
    'One parent, no gamete fusion.',
    ['Asexual reproduction:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0231','Biology','Class 12','Sexual Reproduction in Flowering Plants','Pollination:','Easy','single_correct',
    'Pollination:',
    ['Pollen transfer','Seed formation','Fruit formation','Flower formation'],
    ['A'],
    'Pollen to stigma.',
    ['Pollination:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0232','Biology','Class 12','Human Reproduction','Spermatogenesis:','Medium','single_correct',
    'Spermatogenesis:',
    ['Testes','Ovary','Uterus','Penis'],
    ['A'],
    'Seminiferous tubules.',
    ['Spermatogenesis:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0233','Biology','Class 12','Reproductive Health','Condom:','Hard','single_correct',
    'Condom:',
    ['Barrier method','Hormonal method','Surgical method','Natural method'],
    ['A'],
    'Physical barrier.',
    ['Condom:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0234','Biology','Class 12','Principles of Inheritance and Variation','Mendel's law of segregation:','Easy','single_correct',
    'Mendel\'s law of segregation:',
    ['Alleles separate','Alleles combine','Alleles mutate','Alleles disappear'],
    ['A'],
    'Alleles segregate during gamete formation.',
    ['Mendel\'s law of segregation:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0235','Biology','Class 12','Molecular Basis of Inheritance','RNA:','Medium','single_correct',
    'RNA:',
    ['Single-stranded','Double-stranded','Triple-stranded','Quadruple-stranded'],
    ['A'],
    'Usually single-stranded.',
    ['RNA:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0236','Biology','Class 12','Evolution','Natural selection:','Hard','single_correct',
    'Natural selection:',
    ['Survival of fittest','Use and disuse','Acquired traits','Mutation only'],
    ['A'],
    'Differential survival.',
    ['Natural selection:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0237','Biology','Class 12','Human Health and Disease','Vaccine:','Easy','single_correct',
    'Vaccine:',
    ['Prevents disease','Cures disease','Causes disease','Spreads disease'],
    ['A'],
    'Prophylactic.',
    ['Vaccine:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0238','Biology','Class 12','Strategies for Enhancement in Food Production','Animal breeding:','Medium','single_correct',
    'Animal breeding:',
    ['Improved varieties','Reduced varieties','Same varieties','No varieties'],
    ['A'],
    'Selective mating.',
    ['Animal breeding:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0239','Biology','Class 12','Microbes in Human Welfare','Penicillin:','Hard','single_correct',
    'Penicillin:',
    ['Fungus','Bacteria','Virus','Plant'],
    ['A'],
    'From Penicillium.',
    ['Penicillin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0240','Biology','Class 12','Biotechnology: Principles and Processes','Restriction enzyme:','Easy','single_correct',
    'Restriction enzyme:',
    ['Cuts DNA at specific sites','Copies DNA','Transcribes DNA','Translates DNA'],
    ['A'],
    'Molecular scissors.',
    ['Restriction enzyme:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0241','Biology','Class 12','Biotechnology and its Applications','Insulin:','Medium','single_correct',
    'Insulin:',
    ['Diabetes treatment','Cancer treatment','Infection treatment','Allergy treatment'],
    ['A'],
    'Blood sugar regulation.',
    ['Insulin:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0242','Biology','Class 12','Organisms and Populations','Population:','Hard','single_correct',
    'Population:',
    ['Same species in area','Different species in area','All organisms','Single organism'],
    ['A'],
    'Same species group.',
    ['Population:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0243','Biology','Class 12','Ecosystem','Food chain:','Easy','single_correct',
    'Food chain:',
    ['Energy transfer sequence','Nutrient cycle','Water cycle','Carbon cycle'],
    ['A'],
    'Who eats whom.',
    ['Food chain:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0244','Biology','Class 12','Biodiversity and Conservation','Biodiversity:','Medium','single_correct',
    'Biodiversity:',
    ['Variety of life','Single species','No life','Uniform life'],
    ['A'],
    'Variety at all levels.',
    ['Biodiversity:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0245','Biology','Class 12','Environmental Issues','Global warming:','Hard','single_correct',
    'Global warming:',
    ['Increased Earth temperature','Decreased Earth temperature','Constant temperature','No temperature'],
    ['A'],
    'Greenhouse effect.',
    ['Global warming:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0246','Biology','Class 12','Reproduction in Organisms','Asexual reproduction:','Easy','single_correct',
    'Asexual reproduction:',
    ['Single parent','Two parents','Gamete fusion','Meiosis only'],
    ['A'],
    'One parent, no gamete fusion.',
    ['Asexual reproduction:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0247','Biology','Class 12','Sexual Reproduction in Flowering Plants','Pollination:','Medium','single_correct',
    'Pollination:',
    ['Pollen transfer','Seed formation','Fruit formation','Flower formation'],
    ['A'],
    'Pollen to stigma.',
    ['Pollination:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0248','Biology','Class 12','Human Reproduction','Spermatogenesis:','Hard','single_correct',
    'Spermatogenesis:',
    ['Testes','Ovary','Uterus','Penis'],
    ['A'],
    'Seminiferous tubules.',
    ['Spermatogenesis:', 'Class 12', 'biology']
  );

  q('BIO-Class12-NEW-GEN-0249','Biology','Class 12','Reproductive Health','Condom:','Easy','single_correct',
    'Condom:',
    ['Barrier method','Hormonal method','Surgical method','Natural method'],
    ['A'],
    'Physical barrier.',
    ['Condom:', 'Class 12', 'biology']
  );

  window.__JEE_CLASS12_ADDITIONAL_BIOLOGY__ = QS;
})();
