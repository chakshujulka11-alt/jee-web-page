// JEE Practice Lab — Chemistry Questions (1166 questions)
// Generated from JSONL import
(function(){
  const QS = [];
  function q(id, subject, cls, chapter, topic, difficulty, type, questionText, options, correctOptionIds, solutionText, tags, visual){
    const question = {
      id, subject, class: cls, chapter, topic, difficulty, type,
      questionText, questionImage: null,
      options: options.map((t,i)=>({id:String.fromCharCode(65+i), text:t, image:null})),
      correctOptionIds, numericalAnswer: null,
      solutionText, solutionImage: null,
      marks: {correct:4, incorrect:-1, unanswered:0, scoringRule:'all_or_nothing'},
      tags: tags || [topic, 'Class 11', subject.toLowerCase()],
      enabled: true,
      source: {exam:'Original Practice', year:null, session:'Class 11', questionNumber:null, sourceLabel:'Original practice question'}
    };
    if (visual) question.visual = visual;
    QS.push(question);
  }

  q('JEE-STYLE-CHE-00001', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.2 L and concentration 0.1 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.02","1.02","-0.98","2.02"],
    ["A"],
    "n = M×V = 0.1×0.2 = 0.02 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00002', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 1.0. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.1","0.1","1.1","-0.9"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻1.0 = 0.1 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00003', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.01 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["83.16","55.44","69.3","97.02"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.01 = 69.3 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00004', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 1 mol of an ideal gas?",
    ["31.36","26.88","22.4","17.92"],
    ["C"],
    "V = n×22.4 = 1×22.4 = 22.4 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00005', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 0.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-11.58","-19.3","-15.44","-23.16"],
    ["B"],
    "ΔG° = −nFE° = −1×96500×0.2 J mol⁻¹ = -19.3 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00006', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 15.0% element X (atomic mass 12) and 85.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.24","1.24","2.24","-0.76"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (15.0/12)/(85.0/16) = 0.24.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00007', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.2 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["-0.6","1.4","2.4","0.4"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (0.2)²/0.1 = 0.4.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00008', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "100 mL of a 1 mol L⁻¹ solution is diluted to a final volume of 300 mL. Find the final concentration.",
    ["2.33","-0.67","1.33","0.33"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 1×100/300 = 0.33 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00009', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 20 mL Fe²⁺ sample has concentration 0.05 mol L⁻¹. What volume of 0.020 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["8","12","14","10"],
    ["D"],
    "n(Fe²⁺) = 0.05×20/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.020) = 10 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00010', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 1.0. Calculate its pH.",
    ["10.4","15.6","18.2","13"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 1.0 = 13.0.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00011', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 4.5 g of product when the theoretical yield is 10 g. Calculate the percentage yield.",
    ["36","45","54","63"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (4.5/10)×100 = 45%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00012', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 12 g of a substance with molar mass 22 g mol⁻¹. How many moles are present?",
    ["1.55","0.55","2.55","-0.45"],
    ["B"],
    "n = m/M = 12/22 = 0.55 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00013', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.2 L and concentration 0.2 mol L⁻¹. Calculate the amount of solute in moles.",
    ["-0.95","1.05","0.05","2.05"],
    ["C"],
    "n = M×V = 0.2×0.2 = 0.05 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00014', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 1.1. What is its hydrogen ion concentration in mol L⁻¹?",
    ["-0.92","2.08","1.08","0.08"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻1.1 = 0.08 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00015', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.01 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["57.75","80.85","69.3","46.2"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.01 = 57.75 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00016', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 2 mol of an ideal gas?",
    ["53.76","35.84","62.72","44.8"],
    ["D"],
    "V = n×22.4 = 2×22.4 = 44.8 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00017', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 0.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-48.64","-32.42","-40.53","-24.32"],
    ["C"],
    "ΔG° = −nFE° = −2×96500×0.2 J mol⁻¹ = -40.53 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00018', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 15.5% element X (atomic mass 12) and 84.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["-0.76","0.24","1.24","2.24"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (15.5/12)/(84.5/16) = 0.24.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00019', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.2 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["0.32","2.32","1.32","-0.68"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (0.2)²/0.2 = 0.32.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00020', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "120 mL of a 2 mol L⁻¹ solution is diluted to a final volume of 310 mL. Find the final concentration.",
    ["0.77","-0.23","2.77","1.77"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 2×120/310 = 0.77 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00021', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 21 mL Fe²⁺ sample has concentration 0.06 mol L⁻¹. What volume of 0.021 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["16.8","14.4","9.6","12"],
    ["D"],
    "n(Fe²⁺) = 0.06×21/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.021) = 12 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00022', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 1.2. Calculate its pH.",
    ["12.8","15.36","10.24","17.92"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 1.2 = 12.8.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00023', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 5.5 g of product when the theoretical yield is 12 g. Calculate the percentage yield.",
    ["64.4","36.8","55.2","46"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (5.5/12)×100 = 46%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00024', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 14 g of a substance with molar mass 24 g mol⁻¹. How many moles are present?",
    ["0.58","2.58","1.58","-0.42"],
    ["A"],
    "n = m/M = 14/24 = 0.58 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00025', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.3 L and concentration 0.3 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.09","-0.91","0.09","2.09"],
    ["C"],
    "n = M×V = 0.3×0.3 = 0.09 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00026', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 1.2. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.06","1.06","-0.94","0.06"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻1.2 = 0.06 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00027', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.01 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["69.3","59.4","39.6","49.5"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.01 = 49.5 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00028', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 3 mol of an ideal gas?",
    ["53.76","80.64","94.08","67.2"],
    ["D"],
    "V = n×22.4 = 3×22.4 = 67.2 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00029', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 0.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-50.95","-76.43","-38.21","-63.69"],
    ["D"],
    "ΔG° = −nFE° = −3×96500×0.2 J mol⁻¹ = -63.69 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00030', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 16.0% element X (atomic mass 12) and 84.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["-0.75","1.25","2.25","0.25"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (16.0/12)/(84.0/16) = 0.25.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00031', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.2 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["-0.71","1.29","2.29","0.29"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (0.2)²/0.2 = 0.29.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00032', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "140 mL of a 3 mol L⁻¹ solution is diluted to a final volume of 320 mL. Find the final concentration.",
    ["0.31","1.31","3.31","2.31"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 3×140/320 = 1.31 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00033', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 22 mL Fe²⁺ sample has concentration 0.07 mol L⁻¹. What volume of 0.022 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["11.2","16.8","14","19.6"],
    ["C"],
    "n(Fe²⁺) = 0.07×22/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.022) = 14 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00034', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 1.4. Calculate its pH.",
    ["12.6","17.64","15.12","10.08"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 1.4 = 12.6.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00035', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 6.6 g of product when the theoretical yield is 14 g. Calculate the percentage yield.",
    ["37.6","47","56.4","65.8"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (6.6/14)×100 = 47%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00036', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 16 g of a substance with molar mass 26 g mol⁻¹. How many moles are present?",
    ["1.62","2.62","0.62","-0.38"],
    ["C"],
    "n = m/M = 16/26 = 0.62 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00037', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.4 L and concentration 0.4 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.14","-0.86","1.14","2.14"],
    ["A"],
    "n = M×V = 0.4×0.4 = 0.14 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00038', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 1.3. What is its hydrogen ion concentration in mol L⁻¹?",
    ["0.05","-0.95","2.05","1.05"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻1.3 = 0.05 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00039', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.02 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["51.97","34.65","43.31","60.64"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.02 = 43.31 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00040', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 4 mol of an ideal gas?",
    ["107.52","89.6","71.68","125.44"],
    ["B"],
    "V = n×22.4 = 4×22.4 = 89.6 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00041', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 0.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-106.54","-53.27","-88.78","-71.02"],
    ["C"],
    "ΔG° = −nFE° = −4×96500×0.2 J mol⁻¹ = -88.78 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00042', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 16.5% element X (atomic mass 12) and 83.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.26","-0.74","0.26","2.26"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (16.5/12)/(83.5/16) = 0.26.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00043', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.3 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["1.27","0.27","-0.73","2.27"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (0.3)²/0.2 = 0.27.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00044', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "160 mL of a 4 mol L⁻¹ solution is diluted to a final volume of 330 mL. Find the final concentration.",
    ["1.94","3.94","0.94","2.94"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 4×160/330 = 1.94 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00045', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 23 mL Fe²⁺ sample has concentration 0.08 mol L⁻¹. What volume of 0.023 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["16","19.2","22.4","12.8"],
    ["A"],
    "n(Fe²⁺) = 0.08×23/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.023) = 16 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00046', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 1.6. Calculate its pH.",
    ["9.92","12.4","17.36","14.88"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 1.6 = 12.4.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00047', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 7.7 g of product when the theoretical yield is 16 g. Calculate the percentage yield.",
    ["57.6","67.2","38.4","48"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (7.7/16)×100 = 48%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00048', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 18 g of a substance with molar mass 28 g mol⁻¹. How many moles are present?",
    ["0.64","2.64","-0.36","1.64"],
    ["A"],
    "n = m/M = 18/28 = 0.64 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00049', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.4 L and concentration 0.5 mol L⁻¹. Calculate the amount of solute in moles.",
    ["-0.8","1.2","2.2","0.2"],
    ["D"],
    "n = M×V = 0.5×0.4 = 0.2 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00050', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 1.4. What is its hydrogen ion concentration in mol L⁻¹?",
    ["0.04","2.04","1.04","-0.96"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻1.4 = 0.04 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00051', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.02 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["30.8","53.9","46.2","38.5"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.02 = 38.5 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00052', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 5 mol of an ideal gas?",
    ["89.6","112","134.4","156.8"],
    ["B"],
    "V = n×22.4 = 5×22.4 = 112 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00053', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 0.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-23.16","-27.79","-18.53","-13.9"],
    ["A"],
    "ΔG° = −nFE° = −1×96500×0.2 J mol⁻¹ = -23.16 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00054', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 17.0% element X (atomic mass 12) and 83.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.27","1.27","-0.73","2.27"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (17.0/12)/(83.0/16) = 0.27.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00055', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.3 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["0.26","1.26","-0.74","2.26"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (0.3)²/0.3 = 0.26.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00056', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "180 mL of a 5 mol L⁻¹ solution is diluted to a final volume of 340 mL. Find the final concentration.",
    ["3.65","2.65","1.65","4.65"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 5×180/340 = 2.65 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00057', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 24 mL Fe²⁺ sample has concentration 0.09 mol L⁻¹. What volume of 0.024 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["14.4","21.6","18","25.2"],
    ["C"],
    "n(Fe²⁺) = 0.09×24/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.024) = 18 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00058', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 1.8. Calculate its pH.",
    ["17.08","14.64","9.76","12.2"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 1.8 = 12.2.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00059', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 8.8 g of product when the theoretical yield is 18 g. Calculate the percentage yield.",
    ["49","58.8","39.2","68.6"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (8.8/18)×100 = 49%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00060', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 20 g of a substance with molar mass 30 g mol⁻¹. How many moles are present?",
    ["1.67","0.67","2.67","-0.33"],
    ["B"],
    "n = m/M = 20/30 = 0.67 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00061', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.5 L and concentration 0.6 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.27","2.27","-0.73","1.27"],
    ["A"],
    "n = M×V = 0.6×0.5 = 0.27 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00062', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 1.5. What is its hydrogen ion concentration in mol L⁻¹?",
    ["0.03","-0.97","1.03","2.03"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻1.5 = 0.03 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00063', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.02 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["27.72","48.51","41.58","34.65"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.02 = 34.65 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00064', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 6 mol of an ideal gas?",
    ["188.16","134.4","161.28","107.52"],
    ["B"],
    "V = n×22.4 = 6×22.4 = 134.4 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00065', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 0.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-48.25","-38.6","-57.9","-28.95"],
    ["A"],
    "ΔG° = −nFE° = −2×96500×0.2 J mol⁻¹ = -48.25 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00066', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 17.5% element X (atomic mass 12) and 82.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["-0.72","0.28","1.28","2.28"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (17.5/12)/(82.5/16) = 0.28.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00067', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.3 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["-0.1","0.9","2.9","1.9"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (0.3)²/0.1 = 0.9.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00068', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "200 mL of a 6 mol L⁻¹ solution is diluted to a final volume of 350 mL. Find the final concentration.",
    ["3.43","5.43","4.43","2.43"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 6×200/350 = 3.43 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00069', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 25 mL Fe²⁺ sample has concentration 0.10 mol L⁻¹. What volume of 0.025 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["28","24","16","20"],
    ["D"],
    "n(Fe²⁺) = 0.10×25/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.025) = 20 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00070', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 2.0. Calculate its pH.",
    ["9.6","16.8","12","14.4"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 2.0 = 12.0.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00071', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 10.0 g of product when the theoretical yield is 20 g. Calculate the percentage yield.",
    ["70","50","60","40"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (10.0/20)×100 = 50%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00072', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 22 g of a substance with molar mass 32 g mol⁻¹. How many moles are present?",
    ["0.69","2.69","-0.31","1.69"],
    ["A"],
    "n = m/M = 22/32 = 0.69 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00073', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.5 L and concentration 0.7 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.35","1.35","-0.65","2.35"],
    ["A"],
    "n = M×V = 0.7×0.5 = 0.35 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00074', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 1.6. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.03","2.03","0.03","-0.97"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻1.6 = 0.03 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00075', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.02 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["31.5","44.1","25.2","37.8"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.02 = 31.5 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00076', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 7 mol of an ideal gas?",
    ["156.8","219.52","125.44","188.16"],
    ["A"],
    "V = n×22.4 = 7×22.4 = 156.8 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00077', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 0.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-60.22","-45.16","-75.27","-90.32"],
    ["C"],
    "ΔG° = −nFE° = −3×96500×0.3 J mol⁻¹ = -75.27 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00078', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 18.0% element X (atomic mass 12) and 82.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.29","1.29","2.29","-0.71"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (18.0/12)/(82.0/16) = 0.29.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00079', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.3 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["0.68","-0.32","1.68","2.68"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (0.3)²/0.2 = 0.68.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00080', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "100 mL of a 7 mol L⁻¹ solution is diluted to a final volume of 360 mL. Find the final concentration.",
    ["2.94","1.94","3.94","0.94"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 7×100/360 = 1.94 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00081', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 26 mL Fe²⁺ sample has concentration 0.11 mol L⁻¹. What volume of 0.026 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["17.6","26.4","22","30.8"],
    ["C"],
    "n(Fe²⁺) = 0.11×26/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.026) = 22 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00082', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 2.2. Calculate its pH.",
    ["14.16","16.52","11.8","9.44"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 2.2 = 11.8.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00083', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 11.2 g of product when the theoretical yield is 22 g. Calculate the percentage yield.",
    ["40.8","51","61.2","71.4"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (11.2/22)×100 = 51%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00084', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 24 g of a substance with molar mass 34 g mol⁻¹. How many moles are present?",
    ["2.71","1.71","-0.29","0.71"],
    ["D"],
    "n = m/M = 24/34 = 0.71 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00085', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.6 L and concentration 0.8 mol L⁻¹. Calculate the amount of solute in moles.",
    ["-0.56","0.44","2.44","1.44"],
    ["B"],
    "n = M×V = 0.8×0.6 = 0.44 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00086', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 1.7000000000000002. What is its hydrogen ion concentration in mol L⁻¹?",
    ["-0.98","2.02","1.02","0.02"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻1.7000000000000002 = 0.02 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00087', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.02 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["34.65","40.42","28.87","23.1"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.02 = 28.87 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00088', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 8 mol of an ideal gas?",
    ["215.04","179.2","143.36","250.88"],
    ["B"],
    "V = n×22.4 = 8×22.4 = 179.2 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00089', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 0.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-83.38","-125.06","-62.53","-104.22"],
    ["D"],
    "ΔG° = −nFE° = −4×96500×0.3 J mol⁻¹ = -104.22 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00090', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 18.5% element X (atomic mass 12) and 81.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.3","2.3","0.3","-0.7"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (18.5/12)/(81.5/16) = 0.3.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00091', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.3 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["0.58","2.58","1.58","-0.42"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (0.3)²/0.2 = 0.58.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00092', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "120 mL of a 8 mol L⁻¹ solution is diluted to a final volume of 370 mL. Find the final concentration.",
    ["3.59","2.59","4.59","1.59"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 8×120/370 = 2.59 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00093', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 27 mL Fe²⁺ sample has concentration 0.12 mol L⁻¹. What volume of 0.027 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["28.8","19.2","33.6","24"],
    ["D"],
    "n(Fe²⁺) = 0.12×27/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.027) = 24 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00094', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 2.4000000000000004. Calculate its pH.",
    ["16.24","13.92","9.28","11.6"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 2.4000000000000004 = 11.6.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00095', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 12.5 g of product when the theoretical yield is 24 g. Calculate the percentage yield.",
    ["72.8","62.4","52","41.6"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (12.5/24)×100 = 52%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00096', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 26 g of a substance with molar mass 36 g mol⁻¹. How many moles are present?",
    ["1.72","-0.28","2.72","0.72"],
    ["D"],
    "n = m/M = 26/36 = 0.72 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00097', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.6 L and concentration 0.9 mol L⁻¹. Calculate the amount of solute in moles.",
    ["-0.46","2.54","1.54","0.54"],
    ["D"],
    "n = M×V = 0.9×0.6 = 0.54 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00098', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 1.8. What is its hydrogen ion concentration in mol L⁻¹?",
    ["-0.98","0.02","2.02","1.02"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻1.8 = 0.02 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00099', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.03 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["31.98","21.32","26.65","37.32"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.03 = 26.65 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00100', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 9 mol of an ideal gas?",
    ["201.6","241.92","282.24","161.28"],
    ["A"],
    "V = n×22.4 = 9×22.4 = 201.6 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00101', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 0.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-16.21","-21.62","-32.42","-27.02"],
    ["D"],
    "ΔG° = −nFE° = −1×96500×0.3 J mol⁻¹ = -27.02 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00102', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 19.0% element X (atomic mass 12) and 81.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.31","-0.69","2.31","0.31"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (19.0/12)/(81.0/16) = 0.31.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00103', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.4 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["2.52","-0.48","1.52","0.52"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (0.4)²/0.2 = 0.52.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00104', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "140 mL of a 9 mol L⁻¹ solution is diluted to a final volume of 380 mL. Find the final concentration.",
    ["4.32","3.32","2.32","5.32"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 9×140/380 = 3.32 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00105', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 28 mL Fe²⁺ sample has concentration 0.13 mol L⁻¹. What volume of 0.028 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["20.8","36.4","26","31.2"],
    ["C"],
    "n(Fe²⁺) = 0.13×28/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.028) = 26 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00106', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 2.6. Calculate its pH.",
    ["9.12","11.4","15.96","13.68"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 2.6 = 11.4.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00107', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 13.8 g of product when the theoretical yield is 26 g. Calculate the percentage yield.",
    ["63.6","74.2","53","42.4"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (13.8/26)×100 = 53%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00108', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 28 g of a substance with molar mass 38 g mol⁻¹. How many moles are present?",
    ["-0.26","2.74","0.74","1.74"],
    ["C"],
    "n = m/M = 28/38 = 0.74 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00109', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.7 L and concentration 0.1 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.06","1.06","-0.94","0.07"],
    ["D"],
    "n = M×V = 0.1×0.7 = 0.07 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00110', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 1.9. What is its hydrogen ion concentration in mol L⁻¹?",
    ["-0.99","1.01","0.01","2.01"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻1.9 = 0.01 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00111', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.03 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["29.7","19.8","34.65","24.75"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.03 = 24.75 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00112', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 10 mol of an ideal gas?",
    ["179.2","268.8","313.6","224"],
    ["D"],
    "V = n×22.4 = 10×22.4 = 224 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00113', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 0.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-44.78","-33.58","-55.97","-67.16"],
    ["C"],
    "ΔG° = −nFE° = −2×96500×0.3 J mol⁻¹ = -55.97 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00114', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 19.5% element X (atomic mass 12) and 80.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["2.32","1.32","-0.68","0.32"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (19.5/12)/(80.5/16) = 0.32.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00115', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.4 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["-0.52","1.48","2.48","0.48"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (0.4)²/0.3 = 0.48.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00116', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "160 mL of a 10 mol L⁻¹ solution is diluted to a final volume of 390 mL. Find the final concentration.",
    ["3.1","6.1","4.1","5.1"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 10×160/390 = 4.1 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00117', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 29 mL Fe²⁺ sample has concentration 0.14 mol L⁻¹. What volume of 0.029 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["33.6","22.4","39.2","28"],
    ["D"],
    "n(Fe²⁺) = 0.14×29/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.029) = 28 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00118', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 2.8. Calculate its pH.",
    ["13.44","8.96","11.2","15.68"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 2.8 = 11.2.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00119', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 15.1 g of product when the theoretical yield is 28 g. Calculate the percentage yield.",
    ["54","43.2","75.6","64.8"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (15.1/28)×100 = 54%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00120', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 30 g of a substance with molar mass 40 g mol⁻¹. How many moles are present?",
    ["1.75","-0.25","2.75","0.75"],
    ["D"],
    "n = m/M = 30/40 = 0.75 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00121', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.7 L and concentration 0.2 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.14","-0.86","1.14","0.14"],
    ["D"],
    "n = M×V = 0.2×0.7 = 0.14 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00122', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 2.0. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.01","-0.99","2.01","0.01"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻2.0 = 0.01 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00123', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.03 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["32.34","18.48","27.72","23.1"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.03 = 23.1 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00124', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 11 mol of an ideal gas?",
    ["295.68","344.96","197.12","246.4"],
    ["D"],
    "V = n×22.4 = 11×22.4 = 246.4 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00125', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 0.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-104.22","-69.48","-52.11","-86.85"],
    ["D"],
    "ΔG° = −nFE° = −3×96500×0.3 J mol⁻¹ = -86.85 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00126', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 20.0% element X (atomic mass 12) and 80.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.33","-0.67","1.33","2.33"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (20.0/12)/(80.0/16) = 0.33.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00127', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.4 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["2.6","1.6","3.6","0.6"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (0.4)²/0.1 = 1.6.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00128', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "180 mL of a 11 mol L⁻¹ solution is diluted to a final volume of 400 mL. Find the final concentration.",
    ["3.95","6.95","5.95","4.95"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 11×180/400 = 4.95 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00129', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 30 mL Fe²⁺ sample has concentration 0.15 mol L⁻¹. What volume of 0.030 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["30","42","36","24"],
    ["A"],
    "n(Fe²⁺) = 0.15×30/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.030) = 30 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00130', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 3.0. Calculate its pH.",
    ["8.8","15.4","11","13.2"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 3.0 = 11.0.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00131', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 16.5 g of product when the theoretical yield is 30 g. Calculate the percentage yield.",
    ["44","66","77","55"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (16.5/30)×100 = 55%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00132', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 32 g of a substance with molar mass 42 g mol⁻¹. How many moles are present?",
    ["1.76","0.76","-0.24","2.76"],
    ["B"],
    "n = m/M = 32/42 = 0.76 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00133', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.8 L and concentration 0.3 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.23","0.23","2.23","-0.77"],
    ["B"],
    "n = M×V = 0.3×0.8 = 0.23 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00134', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 2.1. What is its hydrogen ion concentration in mol L⁻¹?",
    ["6.35e-03","7.94e-03","9.53e-03","0.01"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻2.1 = 7.94e-03 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00135', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.03 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["21.66","17.32","30.32","25.99"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.03 = 21.66 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00136', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 12 mol of an ideal gas?",
    ["268.8","322.56","376.32","215.04"],
    ["A"],
    "V = n×22.4 = 12×22.4 = 268.8 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00137', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 0.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-119.66","-71.8","-95.73","-143.59"],
    ["A"],
    "ΔG° = −nFE° = −4×96500×0.3 J mol⁻¹ = -119.66 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00138', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 20.5% element X (atomic mass 12) and 79.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["-0.66","1.34","0.34","2.34"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (20.5/12)/(79.5/16) = 0.34.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00139', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.4 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["1.18","3.18","0.18","2.18"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (0.4)²/0.2 = 1.18.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00140', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "200 mL of a 12 mol L⁻¹ solution is diluted to a final volume of 410 mL. Find the final concentration.",
    ["4.68","7.02","8.2","5.85"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 12×200/410 = 5.85 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00141', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 31 mL Fe²⁺ sample has concentration 0.16 mol L⁻¹. What volume of 0.031 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["38.4","44.8","25.6","32"],
    ["D"],
    "n(Fe²⁺) = 0.16×31/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.031) = 32 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00142', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 3.2. Calculate its pH.",
    ["12.96","15.12","8.64","10.8"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 3.2 = 10.8.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00143', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 17.9 g of product when the theoretical yield is 32 g. Calculate the percentage yield.",
    ["78.4","44.8","67.2","56"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (17.9/32)×100 = 56%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00144', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 34 g of a substance with molar mass 44 g mol⁻¹. How many moles are present?",
    ["1.77","-0.23","2.77","0.77"],
    ["D"],
    "n = m/M = 34/44 = 0.77 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00145', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.8 L and concentration 0.4 mol L⁻¹. Calculate the amount of solute in moles.",
    ["-0.68","2.32","0.32","1.32"],
    ["C"],
    "n = M×V = 0.4×0.8 = 0.32 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00146', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 2.2. What is its hydrogen ion concentration in mol L⁻¹?",
    ["7.57e-03","5.05e-03","8.83e-03","6.31e-03"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻2.2 = 6.31e-03 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00147', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.03 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["28.54","16.31","24.46","20.38"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.03 = 20.38 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00148', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 13 mol of an ideal gas?",
    ["232.96","349.44","407.68","291.2"],
    ["D"],
    "V = n×22.4 = 13×22.4 = 291.2 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00149', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 0.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-30.88","-37.06","-24.7","-18.53"],
    ["A"],
    "ΔG° = −nFE° = −1×96500×0.3 J mol⁻¹ = -30.88 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00150', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 21.0% element X (atomic mass 12) and 79.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["-0.65","2.35","1.35","0.35"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (21.0/12)/(79.0/16) = 0.35.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00151', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.4 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["2.97","0.97","1.97","-0.03"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (0.4)²/0.2 = 0.97.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00152', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "100 mL of a 13 mol L⁻¹ solution is diluted to a final volume of 420 mL. Find the final concentration.",
    ["4.1","2.1","3.1","5.1"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 13×100/420 = 3.1 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00153', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 32 mL Fe²⁺ sample has concentration 0.17 mol L⁻¹. What volume of 0.032 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["40.8","27.2","34","47.6"],
    ["C"],
    "n(Fe²⁺) = 0.17×32/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.032) = 34 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00154', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 3.4000000000000004. Calculate its pH.",
    ["12.72","14.84","8.48","10.6"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 3.4000000000000004 = 10.6.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00155', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 19.4 g of product when the theoretical yield is 34 g. Calculate the percentage yield.",
    ["45.6","57","79.8","68.4"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (19.4/34)×100 = 57%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00156', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 36 g of a substance with molar mass 46 g mol⁻¹. How many moles are present?",
    ["1.78","2.78","-0.22","0.78"],
    ["D"],
    "n = m/M = 36/46 = 0.78 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00157', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.9 L and concentration 0.5 mol L⁻¹. Calculate the amount of solute in moles.",
    ["-0.57","2.42","0.43","1.43"],
    ["C"],
    "n = M×V = 0.5×0.9 = 0.43 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00158', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 2.3. What is its hydrogen ion concentration in mol L⁻¹?",
    ["5.01e-03","6.01e-03","4.01e-03","7.02e-03"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻2.3 = 5.01e-03 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00159', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.04 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["23.1","19.25","26.95","15.4"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.04 = 19.25 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00160', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 14 mol of an ideal gas?",
    ["439.04","313.6","250.88","376.32"],
    ["B"],
    "V = n×22.4 = 14×22.4 = 313.6 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00161', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 0.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-63.69","-38.21","-50.95","-76.43"],
    ["A"],
    "ΔG° = −nFE° = −2×96500×0.3 J mol⁻¹ = -63.69 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00162', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 21.5% element X (atomic mass 12) and 78.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["2.37","1.37","-0.63","0.37"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (21.5/12)/(78.5/16) = 0.37.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00163', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.5 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["-0.15","0.85","1.85","2.85"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (0.5)²/0.2 = 0.85.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00164', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "120 mL of a 14 mol L⁻¹ solution is diluted to a final volume of 430 mL. Find the final concentration.",
    ["3.91","4.91","5.91","2.91"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 14×120/430 = 3.91 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00165', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 33 mL Fe²⁺ sample has concentration 0.18 mol L⁻¹. What volume of 0.033 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["50.4","28.8","43.2","36"],
    ["D"],
    "n(Fe²⁺) = 0.18×33/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.033) = 36 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00166', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 3.6. Calculate its pH.",
    ["10.4","14.56","12.48","8.32"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 3.6 = 10.4.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00167', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 20.9 g of product when the theoretical yield is 36 g. Calculate the percentage yield.",
    ["81.2","69.6","46.4","58"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (20.9/36)×100 = 58%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00168', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 38 g of a substance with molar mass 48 g mol⁻¹. How many moles are present?",
    ["0.79","2.79","-0.21","1.79"],
    ["A"],
    "n = m/M = 38/48 = 0.79 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00169', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.9 L and concentration 0.6 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.54","0.54","-0.46","2.54"],
    ["B"],
    "n = M×V = 0.6×0.9 = 0.54 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00170', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 2.4000000000000004. What is its hydrogen ion concentration in mol L⁻¹?",
    ["5.57e-03","3.98e-03","3.18e-03","4.78e-03"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻2.4000000000000004 = 3.98e-03 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00171', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.04 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["25.53","21.88","14.59","18.24"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.04 = 18.24 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00172', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 15 mol of an ideal gas?",
    ["336","470.4","268.8","403.2"],
    ["A"],
    "V = n×22.4 = 15×22.4 = 336 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00173', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 0.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-78.74","-59.06","-98.43","-118.12"],
    ["C"],
    "ΔG° = −nFE° = −3×96500×0.3 J mol⁻¹ = -98.43 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00174', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 22.0% element X (atomic mass 12) and 78.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["-0.62","0.38","2.38","1.38"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (22.0/12)/(78.0/16) = 0.38.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00175', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.5 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["0.77","1.77","-0.23","2.77"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (0.5)²/0.3 = 0.77.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00176', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "140 mL of a 15 mol L⁻¹ solution is diluted to a final volume of 440 mL. Find the final concentration.",
    ["6.77","4.77","3.77","5.77"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 15×140/440 = 4.77 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00177', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 34 mL Fe²⁺ sample has concentration 0.19 mol L⁻¹. What volume of 0.034 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["30.4","45.6","38","53.2"],
    ["C"],
    "n(Fe²⁺) = 0.19×34/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.034) = 38 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00178', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 3.8000000000000003. Calculate its pH.",
    ["14.28","12.24","10.2","8.16"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 3.8000000000000003 = 10.2.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00179', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 22.4 g of product when the theoretical yield is 38 g. Calculate the percentage yield.",
    ["82.6","59","47.2","70.8"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (22.4/38)×100 = 59%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00180', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 40 g of a substance with molar mass 50 g mol⁻¹. How many moles are present?",
    ["1.8","2.8","-0.2","0.8"],
    ["D"],
    "n = m/M = 40/50 = 0.8 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00181', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 0.9 L and concentration 0.7 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.67","-0.33","2.67","0.67"],
    ["D"],
    "n = M×V = 0.7×0.9 = 0.67 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00182', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 2.5. What is its hydrogen ion concentration in mol L⁻¹?",
    ["3.79e-03","2.53e-03","3.16e-03","4.43e-03"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻2.5 = 3.16e-03 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00183', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.04 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["20.79","13.86","17.32","24.25"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.04 = 17.32 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00184', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 16 mol of an ideal gas?",
    ["286.72","501.76","430.08","358.4"],
    ["D"],
    "V = n×22.4 = 16×22.4 = 358.4 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00185', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 0.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-135.1","-162.12","-108.08","-81.06"],
    ["A"],
    "ΔG° = −nFE° = −4×96500×0.3 J mol⁻¹ = -135.1 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00186', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 22.5% element X (atomic mass 12) and 77.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.39","1.39","2.39","-0.61"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (22.5/12)/(77.5/16) = 0.39.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00187', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.5 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["1.5","4.5","3.5","2.5"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (0.5)²/0.1 = 2.5.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00188', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "160 mL of a 16 mol L⁻¹ solution is diluted to a final volume of 450 mL. Find the final concentration.",
    ["4.55","5.69","7.96","6.83"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 16×160/450 = 5.69 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00189', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 35 mL Fe²⁺ sample has concentration 0.20 mol L⁻¹. What volume of 0.035 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["40","48","56","32"],
    ["A"],
    "n(Fe²⁺) = 0.20×35/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.035) = 40 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00190', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 4.0. Calculate its pH.",
    ["14","12","8","10"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 4.0 = 10.0.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00191', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 24.0 g of product when the theoretical yield is 40 g. Calculate the percentage yield.",
    ["72","60","84","48"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (24.0/40)×100 = 60%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00192', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 42 g of a substance with molar mass 52 g mol⁻¹. How many moles are present?",
    ["1.81","0.81","-0.19","2.81"],
    ["B"],
    "n = m/M = 42/52 = 0.81 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00193', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 1.0 L and concentration 0.8 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.8","-0.2","1.8","2.8"],
    ["A"],
    "n = M×V = 0.8×1.0 = 0.8 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00194', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 2.6. What is its hydrogen ion concentration in mol L⁻¹?",
    ["3.52e-03","2.51e-03","3.01e-03","2.01e-03"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻2.6 = 2.51e-03 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00195', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.04 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["13.2","19.8","16.5","23.1"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.04 = 16.5 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00196', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 17 mol of an ideal gas?",
    ["304.64","533.12","380.8","456.96"],
    ["C"],
    "V = n×22.4 = 17×22.4 = 380.8 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00197', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 0.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-27.79","-20.84","-34.74","-41.69"],
    ["C"],
    "ΔG° = −nFE° = −1×96500×0.4 J mol⁻¹ = -34.74 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00198', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 23.0% element X (atomic mass 12) and 77.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.4","2.4","-0.6","0.4"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (23.0/12)/(77.0/16) = 0.4.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00199', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.5 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["0.8","1.8","3.8","2.8"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (0.5)²/0.2 = 1.8.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00200', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "180 mL of a 17 mol L⁻¹ solution is diluted to a final volume of 460 mL. Find the final concentration.",
    ["6.65","7.98","9.31","5.32"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 17×180/460 = 6.65 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00201', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 36 mL Fe²⁺ sample has concentration 0.21 mol L⁻¹. What volume of 0.036 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["50.4","33.6","42","58.8"],
    ["C"],
    "n(Fe²⁺) = 0.21×36/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.036) = 42 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00202', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 4.2. Calculate its pH.",
    ["11.76","13.72","9.8","7.84"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 4.2 = 9.8.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00203', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 25.6 g of product when the theoretical yield is 42 g. Calculate the percentage yield.",
    ["61","85.4","48.8","73.2"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (25.6/42)×100 = 61%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00204', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 44 g of a substance with molar mass 54 g mol⁻¹. How many moles are present?",
    ["1.81","2.81","0.81","-0.19"],
    ["C"],
    "n = m/M = 44/54 = 0.81 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00205', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 1.1 L and concentration 0.9 mol L⁻¹. Calculate the amount of solute in moles.",
    ["-0.05","1.95","2.95","0.95"],
    ["D"],
    "n = M×V = 0.9×1.1 = 0.95 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00206', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 2.7. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-03","2.79e-03","1.60e-03","2.39e-03"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻2.7 = 2.00e-03 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00207', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.04 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["12.6","18.9","22.05","15.75"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.04 = 15.75 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00208', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 18 mol of an ideal gas?",
    ["322.56","403.2","564.48","483.84"],
    ["B"],
    "V = n×22.4 = 18×22.4 = 403.2 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00209', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 0.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-85.69","-57.13","-42.85","-71.41"],
    ["D"],
    "ΔG° = −nFE° = −2×96500×0.4 J mol⁻¹ = -71.41 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00210', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 23.5% element X (atomic mass 12) and 76.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.41","-0.59","2.41","1.41"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (23.5/12)/(76.5/16) = 0.41.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00211', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.5 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["1.46","0.46","3.46","2.46"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (0.5)²/0.2 = 1.46.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00212', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "200 mL of a 18 mol L⁻¹ solution is diluted to a final volume of 470 mL. Find the final concentration.",
    ["6.13","7.66","10.72","9.19"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 18×200/470 = 7.66 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00213', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 37 mL Fe²⁺ sample has concentration 0.22 mol L⁻¹. What volume of 0.037 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["61.6","44","35.2","52.8"],
    ["B"],
    "n(Fe²⁺) = 0.22×37/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.037) = 44 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00214', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 4.4. Calculate its pH.",
    ["7.68","11.52","13.44","9.6"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 4.4 = 9.6.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00215', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 27.3 g of product when the theoretical yield is 44 g. Calculate the percentage yield.",
    ["74.4","49.6","62","86.8"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (27.3/44)×100 = 62%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00216', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 46 g of a substance with molar mass 56 g mol⁻¹. How many moles are present?",
    ["2.82","1.82","0.82","-0.18"],
    ["C"],
    "n = m/M = 46/56 = 0.82 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00217', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 1.1 L and concentration 0.1 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.11","2.11","0.11","-0.89"],
    ["C"],
    "n = M×V = 0.1×1.1 = 0.11 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00218', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 2.8. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.22e-03","1.27e-03","1.58e-03","1.90e-03"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻2.8 = 1.58e-03 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00219', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.05 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["18.08","12.05","15.07","21.09"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.05 = 15.07 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00220', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 19 mol of an ideal gas?",
    ["425.6","595.84","340.48","510.72"],
    ["A"],
    "V = n×22.4 = 19×22.4 = 425.6 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00221', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 0.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-88.01","-132.01","-66.01","-110.01"],
    ["D"],
    "ΔG° = −nFE° = −3×96500×0.4 J mol⁻¹ = -110.01 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00222', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 24.0% element X (atomic mass 12) and 76.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["2.42","-0.58","0.42","1.42"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (24.0/12)/(76.0/16) = 0.42.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00223', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.6 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["1.25","3.25","2.25","0.25"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (0.6)²/0.2 = 1.25.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00224', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "100 mL of a 19 mol L⁻¹ solution is diluted to a final volume of 480 mL. Find the final concentration.",
    ["3.96","2.96","4.96","5.96"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 19×100/480 = 3.96 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00225', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 38 mL Fe²⁺ sample has concentration 0.23 mol L⁻¹. What volume of 0.038 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["55.2","64.4","36.8","46"],
    ["D"],
    "n(Fe²⁺) = 0.23×38/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.038) = 46 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00226', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 4.6. Calculate its pH.",
    ["9.4","7.52","13.16","11.28"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 4.6 = 9.4.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00227', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 29.0 g of product when the theoretical yield is 46 g. Calculate the percentage yield.",
    ["88.2","75.6","50.4","63"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (29.0/46)×100 = 63%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00228', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 48 g of a substance with molar mass 58 g mol⁻¹. How many moles are present?",
    ["2.83","-0.17","1.83","0.83"],
    ["D"],
    "n = m/M = 48/58 = 0.83 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00229', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 1.2 L and concentration 0.2 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.23","1.23","0.23","-0.77"],
    ["C"],
    "n = M×V = 0.2×1.2 = 0.23 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00230', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 2.9000000000000004. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.26e-03","1.76e-03","1.01e-03","1.51e-03"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻2.9000000000000004 = 1.26e-03 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00231', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.05 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["14.44","20.21","17.32","11.55"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.05 = 14.44 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00232', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 20 mol of an ideal gas?",
    ["448","627.2","537.6","358.4"],
    ["A"],
    "V = n×22.4 = 20×22.4 = 448 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00233', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 0.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-150.54","-120.43","-180.65","-90.32"],
    ["A"],
    "ΔG° = −nFE° = −4×96500×0.4 J mol⁻¹ = -150.54 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00234', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 24.5% element X (atomic mass 12) and 75.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.43","-0.57","0.43","2.43"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (24.5/12)/(75.5/16) = 0.43.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00235', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.6 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["0.12","2.12","3.12","1.12"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (0.6)²/0.3 = 1.12.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00236', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "120 mL of a 20 mol L⁻¹ solution is diluted to a final volume of 490 mL. Find the final concentration.",
    ["3.9","5.9","4.9","6.9"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 20×120/490 = 4.9 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00237', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 39 mL Fe²⁺ sample has concentration 0.24 mol L⁻¹. What volume of 0.039 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["38.4","57.6","67.2","48"],
    ["D"],
    "n(Fe²⁺) = 0.24×39/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.039) = 48 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00238', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 4.800000000000001. Calculate its pH.",
    ["11.04","9.2","7.36","12.88"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 4.800000000000001 = 9.2.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00239', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 30.7 g of product when the theoretical yield is 48 g. Calculate the percentage yield.",
    ["64","76.8","89.6","51.2"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (30.7/48)×100 = 64%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00240', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 50 g of a substance with molar mass 20 g mol⁻¹. How many moles are present?",
    ["1.5","3.5","4.5","2.5"],
    ["D"],
    "n = m/M = 50/20 = 2.5 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00241', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 1.2 L and concentration 0.3 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.36","1.36","-0.64","2.36"],
    ["A"],
    "n = M×V = 0.3×1.2 = 0.36 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00242', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 3.0. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.40e-03","1.00e-03","8.00e-04","1.20e-03"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻3.0 = 1.00e-03 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00243', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.05 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["11.09","13.86","16.63","19.4"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.05 = 13.86 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00244', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 21 mol of an ideal gas?",
    ["470.4","564.48","658.56","376.32"],
    ["A"],
    "V = n×22.4 = 21×22.4 = 470.4 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00245', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 0.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-23.16","-46.32","-38.6","-30.88"],
    ["C"],
    "ΔG° = −nFE° = −1×96500×0.4 J mol⁻¹ = -38.6 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00246', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 25.0% element X (atomic mass 12) and 75.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["2.44","0.44","1.44","-0.56"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (25.0/12)/(75.0/16) = 0.44.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00247', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.6 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["5.6","4.6","3.6","2.6"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (0.6)²/0.1 = 3.6.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00248', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "140 mL of a 21 mol L⁻¹ solution is diluted to a final volume of 500 mL. Find the final concentration.",
    ["7.06","4.7","8.23","5.88"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 21×140/500 = 5.88 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00249', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 40 mL Fe²⁺ sample has concentration 0.25 mol L⁻¹. What volume of 0.040 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["60","40","70","50"],
    ["D"],
    "n(Fe²⁺) = 0.25×40/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.040) = 50 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00250', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 5.0. Calculate its pH.",
    ["7.2","10.8","12.6","9"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 5.0 = 9.0.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00251', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 32.5 g of product when the theoretical yield is 50 g. Calculate the percentage yield.",
    ["52","65","91","78"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (32.5/50)×100 = 65%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00252', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 52 g of a substance with molar mass 22 g mol⁻¹. How many moles are present?",
    ["4.36","2.36","3.36","1.36"],
    ["B"],
    "n = m/M = 52/22 = 2.36 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00253', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 1.2 L and concentration 0.4 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.5","0.5","2.5","-0.5"],
    ["B"],
    "n = M×V = 0.4×1.2 = 0.5 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00254', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 3.1. What is its hydrogen ion concentration in mol L⁻¹?",
    ["7.94e-04","1.11e-03","9.53e-04","6.35e-04"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻3.1 = 7.94e-04 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00255', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.05 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["10.66","13.33","18.66","15.99"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.05 = 13.33 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00256', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 22 mol of an ideal gas?",
    ["492.8","689.92","591.36","394.24"],
    ["A"],
    "V = n×22.4 = 22×22.4 = 492.8 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00257', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 0.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-79.13","-47.48","-63.3","-94.96"],
    ["A"],
    "ΔG° = −nFE° = −2×96500×0.4 J mol⁻¹ = -79.13 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00258', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 25.5% element X (atomic mass 12) and 74.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.46","-0.54","2.46","1.46"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (25.5/12)/(74.5/16) = 0.46.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00259', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.6 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["1.56","3.56","4.56","2.56"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (0.6)²/0.2 = 2.56.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00260', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "160 mL of a 22 mol L⁻¹ solution is diluted to a final volume of 510 mL. Find the final concentration.",
    ["6.9","5.52","9.66","8.28"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 22×160/510 = 6.9 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00261', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 41 mL Fe²⁺ sample has concentration 0.26 mol L⁻¹. What volume of 0.041 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["41.6","62.4","72.8","52"],
    ["D"],
    "n(Fe²⁺) = 0.26×41/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.041) = 52 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00262', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 5.2. Calculate its pH.",
    ["7.04","8.8","10.56","12.32"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 5.2 = 8.8.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00263', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 34.3 g of product when the theoretical yield is 52 g. Calculate the percentage yield.",
    ["92.4","52.8","79.2","66"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (34.3/52)×100 = 66%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00264', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 54 g of a substance with molar mass 24 g mol⁻¹. How many moles are present?",
    ["2.25","1.25","3.25","4.25"],
    ["A"],
    "n = m/M = 54/24 = 2.25 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00265', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 1.3 L and concentration 0.5 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.65","0.65","-0.35","1.65"],
    ["B"],
    "n = M×V = 0.5×1.3 = 0.65 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00266', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 3.2. What is its hydrogen ion concentration in mol L⁻¹?",
    ["7.57e-04","5.05e-04","6.31e-04","8.83e-04"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻3.2 = 6.31e-04 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00267', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.05 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["15.4","17.97","12.83","10.27"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.05 = 12.83 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00268', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 23 mol of an ideal gas?",
    ["515.2","721.28","412.16","618.24"],
    ["A"],
    "V = n×22.4 = 23×22.4 = 515.2 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00269', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 0.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-121.59","-72.95","-97.27","-145.91"],
    ["A"],
    "ΔG° = −nFE° = −3×96500×0.4 J mol⁻¹ = -121.59 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00270', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 26.0% element X (atomic mass 12) and 74.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.47","-0.53","0.47","2.47"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (26.0/12)/(74.0/16) = 0.47.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00271', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.6 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["1.05","2.05","4.05","3.05"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (0.6)²/0.2 = 2.05.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00272', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "180 mL of a 23 mol L⁻¹ solution is diluted to a final volume of 520 mL. Find the final concentration.",
    ["9.55","6.37","11.15","7.96"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 23×180/520 = 7.96 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00273', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 42 mL Fe²⁺ sample has concentration 0.27 mol L⁻¹. What volume of 0.042 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["64.8","54","43.2","75.6"],
    ["B"],
    "n(Fe²⁺) = 0.27×42/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.042) = 54 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00274', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 5.4. Calculate its pH.",
    ["12.04","6.88","10.32","8.6"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 5.4 = 8.6.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00275', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 36.2 g of product when the theoretical yield is 54 g. Calculate the percentage yield.",
    ["93.8","80.4","67","53.6"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (36.2/54)×100 = 67%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00276', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 56 g of a substance with molar mass 26 g mol⁻¹. How many moles are present?",
    ["2.15","3.15","1.15","4.15"],
    ["A"],
    "n = m/M = 56/26 = 2.15 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00277', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 1.4 L and concentration 0.6 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.81","1.81","-0.19","2.81"],
    ["A"],
    "n = M×V = 0.6×1.4 = 0.81 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00278', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 3.3000000000000003. What is its hydrogen ion concentration in mol L⁻¹?",
    ["6.01e-04","5.01e-04","4.01e-04","7.02e-04"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻3.3000000000000003 = 5.01e-04 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00279', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.06 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["9.9","14.85","12.37","17.32"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.06 = 12.37 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00280', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 24 mol of an ideal gas?",
    ["430.08","752.64","537.6","645.12"],
    ["C"],
    "V = n×22.4 = 24×22.4 = 537.6 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00281', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 0.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-165.98","-99.59","-199.18","-132.78"],
    ["A"],
    "ΔG° = −nFE° = −4×96500×0.4 J mol⁻¹ = -165.98 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00282', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 26.5% element X (atomic mass 12) and 73.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.48","2.48","1.48","-0.52"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (26.5/12)/(73.5/16) = 0.48.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00283', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.7 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["3.74","1.74","0.74","2.74"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (0.7)²/0.2 = 1.74.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00284', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "200 mL of a 24 mol L⁻¹ solution is diluted to a final volume of 530 mL. Find the final concentration.",
    ["10.87","12.68","7.25","9.06"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 24×200/530 = 9.06 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00285', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 43 mL Fe²⁺ sample has concentration 0.28 mol L⁻¹. What volume of 0.043 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["56","67.2","78.4","44.8"],
    ["A"],
    "n(Fe²⁺) = 0.28×43/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.043) = 56 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00286', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 5.6000000000000005. Calculate its pH.",
    ["11.76","10.08","6.72","8.4"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 5.6000000000000005 = 8.399999999999999.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00287', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 38.1 g of product when the theoretical yield is 56 g. Calculate the percentage yield.",
    ["81.6","68","54.4","95.2"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (38.1/56)×100 = 68%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00288', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 58 g of a substance with molar mass 28 g mol⁻¹. How many moles are present?",
    ["3.07","2.07","4.07","1.07"],
    ["B"],
    "n = m/M = 58/28 = 2.07 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00289', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 1.4 L and concentration 0.7 mol L⁻¹. Calculate the amount of solute in moles.",
    ["-0.02","1.98","0.98","2.98"],
    ["C"],
    "n = M×V = 0.7×1.4 = 0.98 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00290', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 3.4000000000000004. What is its hydrogen ion concentration in mol L⁻¹?",
    ["3.18e-04","3.98e-04","5.57e-04","4.78e-04"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻3.4000000000000004 = 3.98e-04 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00291', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.06 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["14.34","16.73","9.56","11.95"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.06 = 11.95 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00292', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 25 mol of an ideal gas?",
    ["448","560","784","672"],
    ["B"],
    "V = n×22.4 = 25×22.4 = 560 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00293', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 0.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-42.46","-25.48","-33.97","-50.95"],
    ["A"],
    "ΔG° = −nFE° = −1×96500×0.4 J mol⁻¹ = -42.46 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00294', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 27.0% element X (atomic mass 12) and 73.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.49","2.49","0.49","-0.51"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (27.0/12)/(73.0/16) = 0.49.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00295', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.7 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["1.54","3.54","0.54","2.54"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (0.7)²/0.3 = 1.54.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00296', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "100 mL of a 25 mol L⁻¹ solution is diluted to a final volume of 540 mL. Find the final concentration.",
    ["3.63","6.63","5.63","4.63"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 25×100/540 = 4.63 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00297', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 44 mL Fe²⁺ sample has concentration 0.29 mol L⁻¹. What volume of 0.044 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["58","46.4","69.6","81.2"],
    ["A"],
    "n(Fe²⁺) = 0.29×44/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.044) = 58 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00298', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 5.800000000000001. Calculate its pH.",
    ["8.2","9.84","6.56","11.48"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 5.800000000000001 = 8.2.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00299', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 40.0 g of product when the theoretical yield is 58 g. Calculate the percentage yield.",
    ["96.6","55.2","69","82.8"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (40.0/58)×100 = 69%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00300', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 60 g of a substance with molar mass 30 g mol⁻¹. How many moles are present?",
    ["2","3","1","4"],
    ["A"],
    "n = m/M = 60/30 = 2 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00301', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 1.4 L and concentration 0.8 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.16","3.16","0.16","2.16"],
    ["A"],
    "n = M×V = 0.8×1.4 = 1.16 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00302', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 3.5. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.53e-04","3.79e-04","3.16e-04","4.43e-04"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻3.5 = 3.16e-04 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00303', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.06 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["11.55","13.86","9.24","16.17"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.06 = 11.55 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00304', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 26 mol of an ideal gas?",
    ["465.92","698.88","582.4","815.36"],
    ["C"],
    "V = n×22.4 = 26×22.4 = 582.4 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00305', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 0.5 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-52.11","-86.85","-104.22","-69.48"],
    ["B"],
    "ΔG° = −nFE° = −2×96500×0.5 J mol⁻¹ = -86.85 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00306', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 27.5% element X (atomic mass 12) and 72.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.51","2.51","-0.49","0.51"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (27.5/12)/(72.5/16) = 0.51.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00307', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.7 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["5.9","4.9","6.9","3.9"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (0.7)²/0.1 = 4.9.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00308', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "120 mL of a 26 mol L⁻¹ solution is diluted to a final volume of 550 mL. Find the final concentration.",
    ["5.67","7.94","6.81","4.54"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 26×120/550 = 5.67 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00309', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 45 mL Fe²⁺ sample has concentration 0.30 mol L⁻¹. What volume of 0.045 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["60","84","72","48"],
    ["A"],
    "n(Fe²⁺) = 0.30×45/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.045) = 60 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00310', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 6.0. Calculate its pH.",
    ["11.2","6.4","9.6","8"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 6.0 = 8.0.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00311', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 42.0 g of product when the theoretical yield is 60 g. Calculate the percentage yield.",
    ["84","56","70","98"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (42.0/60)×100 = 70%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00312', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 62 g of a substance with molar mass 32 g mol⁻¹. How many moles are present?",
    ["3.94","1.94","2.94","0.94"],
    ["B"],
    "n = m/M = 62/32 = 1.94 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00313', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 1.5 L and concentration 0.9 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.35","1.35","0.35","3.35"],
    ["B"],
    "n = M×V = 0.9×1.5 = 1.35 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00314', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 3.6. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.51e-04","2.01e-04","3.01e-04","3.52e-04"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻3.6 = 2.51e-04 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00315', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.06 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["8.94","13.41","15.65","11.18"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.06 = 11.18 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00316', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 27 mol of an ideal gas?",
    ["725.76","604.8","483.84","846.72"],
    ["B"],
    "V = n×22.4 = 27×22.4 = 604.8 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00317', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 0.5 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-159.8","-79.9","-106.54","-133.17"],
    ["D"],
    "ΔG° = −nFE° = −3×96500×0.5 J mol⁻¹ = -133.17 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00318', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 28.0% element X (atomic mass 12) and 72.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.52","-0.48","2.52","0.52"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (28.0/12)/(72.0/16) = 0.52.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00319', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.7 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["2.46","3.46","4.46","5.46"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (0.7)²/0.2 = 3.46.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00320', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "140 mL of a 27 mol L⁻¹ solution is diluted to a final volume of 560 mL. Find the final concentration.",
    ["8.1","9.45","6.75","5.4"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 27×140/560 = 6.75 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00321', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 46 mL Fe²⁺ sample has concentration 0.31 mol L⁻¹. What volume of 0.046 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["74.4","62","49.6","86.8"],
    ["B"],
    "n(Fe²⁺) = 0.31×46/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.046) = 62 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00322', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 6.2. Calculate its pH.",
    ["10.92","6.24","9.36","7.8"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 6.2 = 7.8.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00323', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Medium', 'single_correct',
    "A reaction produces 44.0 g of product when the theoretical yield is 62 g. Calculate the percentage yield.",
    ["56.8","85.2","71","99.4"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (44.0/62)×100 = 71%.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00324', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 64 g of a substance with molar mass 34 g mol⁻¹. How many moles are present?",
    ["2.88","0.88","3.88","1.88"],
    ["D"],
    "n = m/M = 64/34 = 1.88 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00325', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 1.6 L and concentration 0.1 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.16","1.16","-0.84","2.16"],
    ["A"],
    "n = M×V = 0.1×1.6 = 0.16 mol.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00326', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Medium', 'single_correct',
    "A strong monoprotic acid solution has pH 3.7. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.39e-04","2.79e-04","2.00e-04","1.60e-04"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻3.7 = 2.00e-04 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00327', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.06 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["15.16","8.66","12.99","10.83"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.06 = 10.83 min.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00328', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 28 mol of an ideal gas?",
    ["752.64","501.76","627.2","878.08"],
    ["C"],
    "V = n×22.4 = 28×22.4 = 627.2 L.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00329', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Medium', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 0.5 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-217.7","-108.85","-181.42","-145.14"],
    ["C"],
    "ΔG° = −nFE° = −4×96500×0.5 J mol⁻¹ = -181.42 kJ mol⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00330', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 28.5% element X (atomic mass 12) and 71.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["2.53","1.53","0.53","-0.47"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (28.5/12)/(71.5/16) = 0.53.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00331', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 0.7 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["2.74","3.74","4.74","1.74"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (0.7)²/0.2 = 2.74.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00332', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Medium', 'single_correct',
    "160 mL of a 28 mol L⁻¹ solution is diluted to a final volume of 570 mL. Find the final concentration.",
    ["6.29","11","9.43","7.86"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 28×160/570 = 7.86 mol L⁻¹.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-CHE-00333', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 47 mL Fe²⁺ sample has concentration 0.32 mol L⁻¹. What volume of 0.047 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["64","76.8","51.2","89.6"],
    ["A"],
    "n(Fe²⁺) = 0.32×47/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.047) = 64 mL.",
    ["exam:jee_main_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00001', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 61 mL Fe²⁺ sample has concentration 0.46 mol L⁻¹. What volume of 0.061 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["73.6","110.4","92","128.8"],
    ["C"],
    "n(Fe²⁺) = 0.46×61/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.061) = 92 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00002', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 9.200000000000001. Calculate its pH.",
    ["6.8","5.8","4.8","3.8"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 9.200000000000001 = 4.799999999999999.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00003', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 79.1 g of product when the theoretical yield is 92 g. Calculate the percentage yield.",
    ["86","68.8","120.4","103.2"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (79.1/92)×100 = 86%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00004', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 94 g of a substance with molar mass 24 g mol⁻¹. How many moles are present?",
    ["5.92","3.92","2.92","4.92"],
    ["B"],
    "n = m/M = 94/24 = 3.92 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00005', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 2.3 L and concentration 0.7 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.61","1.61","3.61","2.61"],
    ["B"],
    "n = M×V = 0.7×2.3 = 1.61 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00006', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 5.2. What is its hydrogen ion concentration in mol L⁻¹?",
    ["8.83e-06","5.05e-06","6.31e-06","7.57e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻5.2 = 6.31e-06 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00007', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.09 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["8.85","5.9","7.37","10.32"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.09 = 7.37 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00008', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 43 mol of an ideal gas?",
    ["1155.84","1348.48","963.2","770.56"],
    ["C"],
    "V = n×22.4 = 43×22.4 = 963.2 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00009', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 0.6 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-215.39","-143.59","-107.69","-179.49"],
    ["D"],
    "ΔG° = −nFE° = −3×96500×0.6 J mol⁻¹ = -179.49 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00010', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 36.0% element X (atomic mass 12) and 64.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.75","1.75","-0.25","2.75"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (36.0/12)/(64.0/16) = 0.75.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00011', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.0 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["7.57","5.41","6.49","4.33"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (1.0)²/0.2 = 5.41.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00012', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "100 mL of a 43 mol L⁻¹ solution is diluted to a final volume of 720 mL. Find the final concentration.",
    ["7.17","8.36","5.97","4.78"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 43×100/720 = 5.97 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00013', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 62 mL Fe²⁺ sample has concentration 0.47 mol L⁻¹. What volume of 0.062 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["131.6","75.2","94","112.8"],
    ["C"],
    "n(Fe²⁺) = 0.47×62/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.062) = 94 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00014', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 9.4. Calculate its pH.",
    ["6.6","4.6","3.6","5.6"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 9.4 = 4.6.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00015', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 81.8 g of product when the theoretical yield is 94 g. Calculate the percentage yield.",
    ["121.8","69.6","104.4","87"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (81.8/94)×100 = 87%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00016', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 96 g of a substance with molar mass 26 g mol⁻¹. How many moles are present?",
    ["4.69","2.69","3.69","5.69"],
    ["C"],
    "n = m/M = 96/26 = 3.69 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00017', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 2.4 L and concentration 0.8 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.88","3.88","2.88","0.88"],
    ["A"],
    "n = M×V = 0.8×2.4 = 1.88 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00018', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 5.3. What is its hydrogen ion concentration in mol L⁻¹?",
    ["4.01e-06","6.01e-06","7.02e-06","5.01e-06"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻5.3 = 5.01e-06 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00019', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.10 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["7.22","5.77","10.11","8.66"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.10 = 7.22 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00020', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 44 mol of an ideal gas?",
    ["1379.84","1182.72","788.48","985.6"],
    ["D"],
    "V = n×22.4 = 44×22.4 = 985.6 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00021', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 0.6 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-145.91","-194.54","-243.18","-291.82"],
    ["C"],
    "ΔG° = −nFE° = −4×96500×0.6 J mol⁻¹ = -243.18 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00022', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 36.5% element X (atomic mass 12) and 63.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.77","2.77","1.77","-0.23"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (36.5/12)/(63.5/16) = 0.77.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00023', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.1 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["5.49","3.49","4.49","6.49"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (1.1)²/0.2 = 4.49.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00024', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "120 mL of a 44 mol L⁻¹ solution is diluted to a final volume of 730 mL. Find the final concentration.",
    ["5.79","10.13","8.68","7.23"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 44×120/730 = 7.23 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00025', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 63 mL Fe²⁺ sample has concentration 0.48 mol L⁻¹. What volume of 0.063 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["96","76.8","115.2","134.4"],
    ["A"],
    "n(Fe²⁺) = 0.48×63/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.063) = 96 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00026', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 9.6. Calculate its pH.",
    ["6.4","4.4","3.4","5.4"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 9.6 = 4.4.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00027', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 84.5 g of product when the theoretical yield is 96 g. Calculate the percentage yield.",
    ["88","70.4","123.2","105.6"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (84.5/96)×100 = 88%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00028', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 98 g of a substance with molar mass 28 g mol⁻¹. How many moles are present?",
    ["3.5","4.5","5.5","2.5"],
    ["A"],
    "n = m/M = 98/28 = 3.5 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00029', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 2.4 L and concentration 0.9 mol L⁻¹. Calculate the amount of solute in moles.",
    ["3.16","4.16","1.16","2.16"],
    ["D"],
    "n = M×V = 0.9×2.4 = 2.16 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00030', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 5.4. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.98e-06","4.98e-06","5.98e-06","3.98e-06"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻5.4 = 3.98e-06 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00031', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.10 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["5.66","7.07","8.49","9.9"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.10 = 7.07 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00032', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 45 mol of an ideal gas?",
    ["1411.2","1008","1209.6","806.4"],
    ["B"],
    "V = n×22.4 = 45×22.4 = 1008 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00033', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 0.6 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-49.41","-37.06","-61.76","-74.11"],
    ["C"],
    "ΔG° = −nFE° = −1×96500×0.6 J mol⁻¹ = -61.76 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00034', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 37.0% element X (atomic mass 12) and 63.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["-0.22","2.78","1.78","0.78"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (37.0/12)/(63.0/16) = 0.78.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00035', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.1 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["5.89","2.89","4.89","3.89"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (1.1)²/0.3 = 3.89.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00036', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "140 mL of a 45 mol L⁻¹ solution is diluted to a final volume of 740 mL. Find the final concentration.",
    ["6.81","8.51","10.22","11.92"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 45×140/740 = 8.51 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00037', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 64 mL Fe²⁺ sample has concentration 0.49 mol L⁻¹. What volume of 0.064 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["98","137.2","117.6","78.4"],
    ["A"],
    "n(Fe²⁺) = 0.49×64/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.064) = 98 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00038', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 9.8. Calculate its pH.",
    ["5.2","3.2","6.2","4.2"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 9.8 = 4.199999999999999.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00039', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 87.2 g of product when the theoretical yield is 98 g. Calculate the percentage yield.",
    ["89","106.8","71.2","124.6"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (87.2/98)×100 = 89%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00040', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 100 g of a substance with molar mass 30 g mol⁻¹. How many moles are present?",
    ["3.33","2.33","5.33","4.33"],
    ["A"],
    "n = m/M = 100/30 = 3.33 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00041', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 2.5 L and concentration 0.1 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.25","1.25","-0.76","0.25"],
    ["D"],
    "n = M×V = 0.1×2.5 = 0.25 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00042', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 5.5. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.16e-06","4.16e-06","5.16e-06","3.16e-06"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻5.5 = 3.16e-06 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00043', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.10 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["8.32","6.93","9.7","5.54"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.10 = 6.93 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00044', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 46 mol of an ideal gas?",
    ["1030.4","1442.56","824.32","1236.48"],
    ["A"],
    "V = n×22.4 = 46×22.4 = 1030.4 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00045', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 0.7 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-125.45","-75.27","-100.36","-150.54"],
    ["A"],
    "ΔG° = −nFE° = −2×96500×0.7 J mol⁻¹ = -125.45 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00046', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 37.5% element X (atomic mass 12) and 62.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["-0.2","1.8","0.8","2.8"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (37.5/12)/(62.5/16) = 0.8.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00047', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.1 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["9.68","14.52","16.94","12.1"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (1.1)²/0.1 = 12.1.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00048', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "160 mL of a 46 mol L⁻¹ solution is diluted to a final volume of 750 mL. Find the final concentration.",
    ["13.74","11.78","9.81","7.85"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 46×160/750 = 9.81 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00049', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 65 mL Fe²⁺ sample has concentration 0.50 mol L⁻¹. What volume of 0.065 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["80","100","140","120"],
    ["B"],
    "n(Fe²⁺) = 0.50×65/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.065) = 100 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00050', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 10.0. Calculate its pH.",
    ["4","5","6","3"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 10.0 = 4.0.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00051', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 45.0 g of product when the theoretical yield is 100 g. Calculate the percentage yield.",
    ["63","36","45","54"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (45.0/100)×100 = 45%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00052', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 102 g of a substance with molar mass 32 g mol⁻¹. How many moles are present?",
    ["5.19","2.19","3.19","4.19"],
    ["C"],
    "n = m/M = 102/32 = 3.19 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00053', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 2.5 L and concentration 0.2 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.5","-0.5","1.5","0.5"],
    ["D"],
    "n = M×V = 0.2×2.5 = 0.5 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00054', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 5.6000000000000005. What is its hydrogen ion concentration in mol L⁻¹?",
    ["3.51e-06","2.51e-06","1.51e-06","4.51e-06"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻5.6000000000000005 = 2.51e-06 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00055', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.10 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["8.15","6.79","9.51","5.44"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.10 = 6.79 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00056', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 47 mol of an ideal gas?",
    ["1263.36","842.24","1473.92","1052.8"],
    ["D"],
    "V = n×22.4 = 47×22.4 = 1052.8 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00057', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 0.7 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-114.64","-152.86","-229.28","-191.07"],
    ["D"],
    "ΔG° = −nFE° = −3×96500×0.7 J mol⁻¹ = -191.07 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00058', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 38.0% element X (atomic mass 12) and 62.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["-0.18","2.82","0.82","1.82"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (38.0/12)/(62.0/16) = 0.82.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00059', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.1 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["6.69","10.04","8.36","11.71"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (1.1)²/0.2 = 8.36.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00060', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "180 mL of a 47 mol L⁻¹ solution is diluted to a final volume of 760 mL. Find the final concentration.",
    ["11.13","8.91","15.58","13.36"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 47×180/760 = 11.13 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00061', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 66 mL Fe²⁺ sample has concentration 0.51 mol L⁻¹. What volume of 0.066 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["142.8","122.4","102","81.6"],
    ["C"],
    "n(Fe²⁺) = 0.51×66/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.066) = 102 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00062', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 10.200000000000001. Calculate its pH.",
    ["5.8","4.8","2.8","3.8"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 10.200000000000001 = 3.799999999999999.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00063', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 46.9 g of product when the theoretical yield is 102 g. Calculate the percentage yield.",
    ["36.8","55.2","64.4","46"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (46.9/102)×100 = 46%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00064', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 104 g of a substance with molar mass 34 g mol⁻¹. How many moles are present?",
    ["2.06","4.06","3.06","5.06"],
    ["C"],
    "n = m/M = 104/34 = 3.06 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00065', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 2.6 L and concentration 0.3 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.77","1.77","-0.23","2.77"],
    ["A"],
    "n = M×V = 0.3×2.6 = 0.77 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00066', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 5.7. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-06","9.95e-07","4.00e-06","3.00e-06"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻5.7 = 2.00e-06 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00067', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.10 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["9.33","6.66","8","5.33"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.10 = 6.66 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00068', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 48 mol of an ideal gas?",
    ["1075.2","1505.28","1290.24","860.16"],
    ["A"],
    "V = n×22.4 = 48×22.4 = 1075.2 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00069', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 0.7 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-155.17","-310.34","-206.9","-258.62"],
    ["D"],
    "ΔG° = −nFE° = −4×96500×0.7 J mol⁻¹ = -258.62 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00070', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 38.5% element X (atomic mass 12) and 61.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["-0.17","2.83","1.83","0.83"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (38.5/12)/(61.5/16) = 0.83.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00071', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.1 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["6.5","9.1","7.8","5.2"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (1.1)²/0.2 = 6.5.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00072', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "200 mL of a 48 mol L⁻¹ solution is diluted to a final volume of 770 mL. Find the final concentration.",
    ["17.45","12.47","9.97","14.96"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 48×200/770 = 12.47 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00073', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 67 mL Fe²⁺ sample has concentration 0.52 mol L⁻¹. What volume of 0.067 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["104","145.6","83.2","124.8"],
    ["A"],
    "n(Fe²⁺) = 0.52×67/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.067) = 104 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00074', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 10.4. Calculate its pH.",
    ["3.6","2.6","5.6","4.6"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 10.4 = 3.5999999999999996.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00075', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 48.9 g of product when the theoretical yield is 104 g. Calculate the percentage yield.",
    ["47","56.4","37.6","65.8"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (48.9/104)×100 = 47%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00076', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 106 g of a substance with molar mass 36 g mol⁻¹. How many moles are present?",
    ["4.94","2.94","3.94","1.94"],
    ["B"],
    "n = m/M = 106/36 = 2.94 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00077', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 2.6 L and concentration 0.4 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.04","1.04","3.04","0.04"],
    ["B"],
    "n = M×V = 0.4×2.6 = 1.04 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00078', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 5.800000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.58e-06","1.58e-06","3.58e-06","5.85e-07"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻5.800000000000001 = 1.58e-06 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00079', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.11 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["7.85","6.54","9.15","5.23"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.11 = 6.54 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00080', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 49 mol of an ideal gas?",
    ["1097.6","1536.64","1317.12","878.08"],
    ["A"],
    "V = n×22.4 = 49×22.4 = 1097.6 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00081', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 0.7 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-78.74","-52.5","-65.62","-39.37"],
    ["C"],
    "ΔG° = −nFE° = −1×96500×0.7 J mol⁻¹ = -65.62 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00082', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 39.0% element X (atomic mass 12) and 61.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["-0.15","0.85","1.85","2.85"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (39.0/12)/(61.0/16) = 0.85.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00083', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.2 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["5.38","4.31","6.46","7.54"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (1.2)²/0.2 = 5.38.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00084', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "100 mL of a 49 mol L⁻¹ solution is diluted to a final volume of 780 mL. Find the final concentration.",
    ["6.28","5.03","7.54","8.79"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 49×100/780 = 6.28 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00085', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 68 mL Fe²⁺ sample has concentration 0.53 mol L⁻¹. What volume of 0.068 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["127.2","106","84.8","148.4"],
    ["B"],
    "n(Fe²⁺) = 0.53×68/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.068) = 106 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00086', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 10.600000000000001. Calculate its pH.",
    ["4.4","3.4","5.4","2.4"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 10.600000000000001 = 3.3999999999999986.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00087', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 50.9 g of product when the theoretical yield is 106 g. Calculate the percentage yield.",
    ["48","38.4","57.6","67.2"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (50.9/106)×100 = 48%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00088', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 108 g of a substance with molar mass 38 g mol⁻¹. How many moles are present?",
    ["2.84","3.84","1.84","4.84"],
    ["A"],
    "n = m/M = 108/38 = 2.84 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00089', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 2.7 L and concentration 0.5 mol L⁻¹. Calculate the amount of solute in moles.",
    ["3.33","2.33","1.33","0.33"],
    ["C"],
    "n = M×V = 0.5×2.7 = 1.33 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00090', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 5.9. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.26e-06","3.26e-06","2.59e-07","1.26e-06"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻5.9 = 1.26e-06 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00091', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.11 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["8.98","7.7","6.42","5.13"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.11 = 6.42 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00092', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 50 mol of an ideal gas?",
    ["1568","1344","1120","896"],
    ["C"],
    "V = n×22.4 = 50×22.4 = 1120 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00093', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 0.7 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-159.8","-79.9","-133.17","-106.54"],
    ["C"],
    "ΔG° = −nFE° = −2×96500×0.7 J mol⁻¹ = -133.17 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00094', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 39.5% element X (atomic mass 12) and 60.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.87","-0.13","2.87","1.87"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (39.5/12)/(60.5/16) = 0.87.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00095', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.2 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["6.64","3.64","4.64","5.64"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (1.2)²/0.3 = 4.64.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00096', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "120 mL of a 50 mol L⁻¹ solution is diluted to a final volume of 790 mL. Find the final concentration.",
    ["7.59","10.63","9.11","6.08"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 50×120/790 = 7.59 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00097', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 69 mL Fe²⁺ sample has concentration 0.54 mol L⁻¹. What volume of 0.069 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["108","129.6","151.2","86.4"],
    ["A"],
    "n(Fe²⁺) = 0.54×69/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.069) = 108 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00098', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 10.8. Calculate its pH.",
    ["3.2","5.2","4.2","2.2"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 10.8 = 3.1999999999999993.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00099', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 52.9 g of product when the theoretical yield is 108 g. Calculate the percentage yield.",
    ["68.6","49","58.8","39.2"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (52.9/108)×100 = 49%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00100', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 110 g of a substance with molar mass 40 g mol⁻¹. How many moles are present?",
    ["2.75","4.75","1.75","3.75"],
    ["A"],
    "n = m/M = 110/40 = 2.75 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00101', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 2.7 L and concentration 0.6 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.62","1.62","3.62","0.62"],
    ["B"],
    "n = M×V = 0.6×2.7 = 1.62 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00102', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 6.0. What is its hydrogen ion concentration in mol L⁻¹?",
    ["0","3.00e-06","1.00e-06","2.00e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻6.0 = 1.00e-06 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00103', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.11 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["8.82","7.56","6.3","5.04"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.11 = 6.3 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00104', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 51 mol of an ideal gas?",
    ["1370.88","1142.4","913.92","1599.36"],
    ["B"],
    "V = n×22.4 = 51×22.4 = 1142.4 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00105', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 0.7 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-202.65","-162.12","-243.18","-121.59"],
    ["A"],
    "ΔG° = −nFE° = −3×96500×0.7 J mol⁻¹ = -202.65 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00106', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 40.0% element X (atomic mass 12) and 60.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.89","-0.11","2.89","1.89"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (40.0/12)/(60.0/16) = 0.89.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00107', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.2 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["20.16","17.28","14.4","11.52"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (1.2)²/0.1 = 14.4.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00108', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "140 mL of a 51 mol L⁻¹ solution is diluted to a final volume of 800 mL. Find the final concentration.",
    ["12.5","7.14","10.71","8.93"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 51×140/800 = 8.93 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00109', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 70 mL Fe²⁺ sample has concentration 0.55 mol L⁻¹. What volume of 0.070 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["154","132","88","110"],
    ["D"],
    "n(Fe²⁺) = 0.55×70/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.070) = 110 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00110', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 11.0. Calculate its pH.",
    ["3","2","5","4"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 11.0 = 3.0.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00111', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 55.0 g of product when the theoretical yield is 110 g. Calculate the percentage yield.",
    ["60","50","40","70"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (55.0/110)×100 = 50%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00112', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 112 g of a substance with molar mass 42 g mol⁻¹. How many moles are present?",
    ["3.67","1.67","4.67","2.67"],
    ["D"],
    "n = m/M = 112/42 = 2.67 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00113', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 2.8 L and concentration 0.7 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.93","2.93","3.93","0.93"],
    ["A"],
    "n = M×V = 0.7×2.8 = 1.93 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00114', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 6.1000000000000005. What is its hydrogen ion concentration in mol L⁻¹?",
    ["7.94e-07","2.79e-06","-2.06e-07","1.79e-06"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻6.1000000000000005 = 7.94e-07 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00115', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.11 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["7.42","4.95","6.19","8.66"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.11 = 6.19 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00116', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 52 mol of an ideal gas?",
    ["1164.8","1630.72","931.84","1397.76"],
    ["A"],
    "V = n×22.4 = 52×22.4 = 1164.8 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00117', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 0.7 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-219.25","-328.87","-164.44","-274.06"],
    ["D"],
    "ΔG° = −nFE° = −4×96500×0.7 J mol⁻¹ = -274.06 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00118', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 40.5% element X (atomic mass 12) and 59.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.91","2.91","1.91","-0.09"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (40.5/12)/(59.5/16) = 0.91.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00119', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.2 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["9.92","11.91","7.94","13.89"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (1.2)²/0.2 = 9.92.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00120', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "160 mL of a 52 mol L⁻¹ solution is diluted to a final volume of 810 mL. Find the final concentration.",
    ["8.22","12.33","10.27","14.38"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 52×160/810 = 10.27 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00121', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 71 mL Fe²⁺ sample has concentration 0.56 mol L⁻¹. What volume of 0.071 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["112","134.4","156.8","89.6"],
    ["A"],
    "n(Fe²⁺) = 0.56×71/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.071) = 112 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00122', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 11.200000000000001. Calculate its pH.",
    ["4.8","1.8","3.8","2.8"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 11.200000000000001 = 2.799999999999999.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00123', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 57.1 g of product when the theoretical yield is 112 g. Calculate the percentage yield.",
    ["71.4","61.2","40.8","51"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (57.1/112)×100 = 51%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00124', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 114 g of a substance with molar mass 44 g mol⁻¹. How many moles are present?",
    ["1.59","4.59","2.59","3.59"],
    ["C"],
    "n = m/M = 114/44 = 2.59 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00125', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 2.8 L and concentration 0.8 mol L⁻¹. Calculate the amount of solute in moles.",
    ["3.24","4.24","2.24","1.24"],
    ["C"],
    "n = M×V = 0.8×2.8 = 2.24 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00126', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 6.2. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.63e-06","-3.69e-07","6.31e-07","2.63e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻6.2 = 6.31e-07 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00127', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.11 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["8.51","6.08","4.86","7.29"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.11 = 6.08 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00128', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 53 mol of an ideal gas?",
    ["949.76","1424.64","1187.2","1662.08"],
    ["C"],
    "V = n×22.4 = 53×22.4 = 1187.2 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00129', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 0.7 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-55.58","-83.38","-69.48","-41.69"],
    ["C"],
    "ΔG° = −nFE° = −1×96500×0.7 J mol⁻¹ = -69.48 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00130', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 41.0% element X (atomic mass 12) and 59.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["-0.07","2.93","1.93","0.93"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (41.0/12)/(59.0/16) = 0.93.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00131', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.2 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["6.15","10.76","7.69","9.23"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (1.2)²/0.2 = 7.69.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00132', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "180 mL of a 53 mol L⁻¹ solution is diluted to a final volume of 820 mL. Find the final concentration.",
    ["11.63","9.31","16.29","13.96"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 53×180/820 = 11.63 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00133', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 72 mL Fe²⁺ sample has concentration 0.57 mol L⁻¹. What volume of 0.072 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["91.2","114","159.6","136.8"],
    ["B"],
    "n(Fe²⁺) = 0.57×72/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.072) = 114 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00134', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 11.4. Calculate its pH.",
    ["2.6","4.6","1.6","3.6"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 11.4 = 2.5999999999999996.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00135', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 59.3 g of product when the theoretical yield is 114 g. Calculate the percentage yield.",
    ["62.4","41.6","52","72.8"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (59.3/114)×100 = 52%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00136', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 116 g of a substance with molar mass 46 g mol⁻¹. How many moles are present?",
    ["3.52","2.52","4.52","1.52"],
    ["B"],
    "n = m/M = 116/46 = 2.52 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00137', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 2.9 L and concentration 0.9 mol L⁻¹. Calculate the amount of solute in moles.",
    ["4.57","1.57","3.57","2.57"],
    ["D"],
    "n = M×V = 0.9×2.9 = 2.57 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00138', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 6.300000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["5.01e-07","2.50e-06","-4.99e-07","1.50e-06"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻6.300000000000001 = 5.01e-07 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00139', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.12 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.78","5.97","7.17","8.36"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.12 = 5.97 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00140', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 54 mol of an ideal gas?",
    ["1451.52","1209.6","967.68","1693.44"],
    ["B"],
    "V = n×22.4 = 54×22.4 = 1209.6 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00141', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 0.7 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-169.07","-140.89","-84.53","-112.71"],
    ["B"],
    "ΔG° = −nFE° = −2×96500×0.7 J mol⁻¹ = -140.89 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00142', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 41.5% element X (atomic mass 12) and 58.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["-0.05","1.95","2.95","0.95"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (41.5/12)/(58.5/16) = 0.95.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00143', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.3 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["8.89","5.08","6.35","7.62"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (1.3)²/0.2 = 6.35.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00144', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "200 mL of a 54 mol L⁻¹ solution is diluted to a final volume of 830 mL. Find the final concentration.",
    ["15.61","13.01","10.41","18.22"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 54×200/830 = 13.01 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00145', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 73 mL Fe²⁺ sample has concentration 0.58 mol L⁻¹. What volume of 0.073 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["139.2","116","162.4","92.8"],
    ["B"],
    "n(Fe²⁺) = 0.58×73/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.073) = 116 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00146', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 11.600000000000001. Calculate its pH.",
    ["2.4","3.4","4.4","1.4"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 11.600000000000001 = 2.3999999999999986.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00147', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 61.5 g of product when the theoretical yield is 116 g. Calculate the percentage yield.",
    ["42.4","63.6","53","74.2"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (61.5/116)×100 = 53%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00148', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 118 g of a substance with molar mass 48 g mol⁻¹. How many moles are present?",
    ["2.46","1.46","3.46","4.46"],
    ["A"],
    "n = m/M = 118/48 = 2.46 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00149', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 2.9 L and concentration 0.1 mol L⁻¹. Calculate the amount of solute in moles.",
    ["-0.71","2.29","0.29","1.29"],
    ["C"],
    "n = M×V = 0.1×2.9 = 0.29 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00150', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 6.4. What is its hydrogen ion concentration in mol L⁻¹?",
    ["-6.02e-07","2.40e-06","3.98e-07","1.40e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻6.4 = 3.98e-07 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00151', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.12 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.7","7.05","8.22","5.87"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.12 = 5.87 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00152', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 55 mol of an ideal gas?",
    ["1478.4","1724.8","985.6","1232"],
    ["D"],
    "V = n×22.4 = 55×22.4 = 1232 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00153', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 0.7 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-257.08","-128.54","-214.23","-171.38"],
    ["C"],
    "ΔG° = −nFE° = −3×96500×0.7 J mol⁻¹ = -214.23 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00154', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 42.0% element X (atomic mass 12) and 58.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["-0.03","2.97","0.97","1.97"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (42.0/12)/(58.0/16) = 0.97.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00155', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.3 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["4.37","5.46","7.65","6.55"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (1.3)²/0.3 = 5.46.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00156', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "100 mL of a 55 mol L⁻¹ solution is diluted to a final volume of 840 mL. Find the final concentration.",
    ["6.55","7.86","5.24","9.17"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 55×100/840 = 6.55 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00157', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 74 mL Fe²⁺ sample has concentration 0.59 mol L⁻¹. What volume of 0.074 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["165.2","118","94.4","141.6"],
    ["B"],
    "n(Fe²⁺) = 0.59×74/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.074) = 118 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00158', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 11.8. Calculate its pH.",
    ["4.2","1.2","3.2","2.2"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 11.8 = 2.1999999999999993.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00159', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 63.7 g of product when the theoretical yield is 118 g. Calculate the percentage yield.",
    ["43.2","75.6","64.8","54"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (63.7/118)×100 = 54%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00160', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 120 g of a substance with molar mass 50 g mol⁻¹. How many moles are present?",
    ["2.4","4.4","1.4","3.4"],
    ["A"],
    "n = m/M = 120/50 = 2.4 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00161', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 3.0 L and concentration 0.2 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.59","0.59","-0.41","2.59"],
    ["B"],
    "n = M×V = 0.2×3.0 = 0.59 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00162', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 6.5. What is its hydrogen ion concentration in mol L⁻¹?",
    ["-6.84e-07","2.32e-06","1.32e-06","3.16e-07"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻6.5 = 3.16e-07 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00163', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.12 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["5.77","4.62","6.93","8.08"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.12 = 5.77 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00164', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 56 mol of an ideal gas?",
    ["1505.28","1756.16","1254.4","1003.52"],
    ["C"],
    "V = n×22.4 = 56×22.4 = 1254.4 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00165', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 0.8 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-289.5","-173.7","-231.6","-347.4"],
    ["A"],
    "ΔG° = −nFE° = −4×96500×0.8 J mol⁻¹ = -289.5 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00166', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 42.5% element X (atomic mass 12) and 57.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["2.99","1.99","0.99","-0.01"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (42.5/12)/(57.5/16) = 0.99.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00167', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.3 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["23.66","13.52","20.28","16.9"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (1.3)²/0.1 = 16.9.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00168', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "120 mL of a 56 mol L⁻¹ solution is diluted to a final volume of 850 mL. Find the final concentration.",
    ["7.91","11.07","6.32","9.49"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 56×120/850 = 7.91 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00169', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 75 mL Fe²⁺ sample has concentration 0.60 mol L⁻¹. What volume of 0.075 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["120","144","168","96"],
    ["A"],
    "n(Fe²⁺) = 0.60×75/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.075) = 120 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00170', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 12.0. Calculate its pH.",
    ["4","3","2","1"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 12.0 = 2.0.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00171', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 66.0 g of product when the theoretical yield is 120 g. Calculate the percentage yield.",
    ["77","55","66","44"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (66.0/120)×100 = 55%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00172', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 122 g of a substance with molar mass 52 g mol⁻¹. How many moles are present?",
    ["1.35","2.35","3.35","4.35"],
    ["B"],
    "n = m/M = 122/52 = 2.35 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00173', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 3.0 L and concentration 0.3 mol L⁻¹. Calculate the amount of solute in moles.",
    ["-0.1","0.9","1.9","2.9"],
    ["B"],
    "n = M×V = 0.3×3.0 = 0.9 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00174', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 6.6000000000000005. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.25e-06","2.25e-06","2.51e-07","-7.49e-07"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻6.6000000000000005 = 2.51e-07 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00175', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.12 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["5.68","6.82","7.95","4.54"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.12 = 5.68 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00176', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 57 mol of an ideal gas?",
    ["1532.16","1276.8","1787.52","1021.44"],
    ["B"],
    "V = n×22.4 = 57×22.4 = 1276.8 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00177', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 0.8 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-44","-88.01","-58.67","-73.34"],
    ["D"],
    "ΔG° = −nFE° = −1×96500×0.8 J mol⁻¹ = -73.34 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00178', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 43.0% element X (atomic mass 12) and 57.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["3.01","1.01","2.01","5.85e-03"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (43.0/12)/(57.0/16) = 1.01.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00179', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.3 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["9.29","13.94","16.26","11.62"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (1.3)²/0.2 = 11.62.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00180', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "140 mL of a 57 mol L⁻¹ solution is diluted to a final volume of 860 mL. Find the final concentration.",
    ["11.13","12.99","7.42","9.28"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 57×140/860 = 9.28 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00181', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 76 mL Fe²⁺ sample has concentration 0.61 mol L⁻¹. What volume of 0.076 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["170.8","146.4","122","97.6"],
    ["C"],
    "n(Fe²⁺) = 0.61×76/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.076) = 122 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00182', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 12.200000000000001. Calculate its pH.",
    ["0.8","3.8","1.8","2.8"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 12.200000000000001 = 1.799999999999999.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00183', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 68.3 g of product when the theoretical yield is 122 g. Calculate the percentage yield.",
    ["56","67.2","78.4","44.8"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (68.3/122)×100 = 56%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00184', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 124 g of a substance with molar mass 54 g mol⁻¹. How many moles are present?",
    ["3.3","2.3","1.3","4.3"],
    ["B"],
    "n = m/M = 124/54 = 2.3 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00185', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 3.1 L and concentration 0.4 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.22","3.22","2.22","0.22"],
    ["A"],
    "n = M×V = 0.4×3.1 = 1.22 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00186', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 6.7. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.20e-06","-8.00e-07","1.20e-06","2.00e-07"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻6.7 = 2.00e-07 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00187', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.12 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.47","7.82","5.59","6.71"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.12 = 5.59 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00188', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 58 mol of an ideal gas?",
    ["1818.88","1559.04","1039.36","1299.2"],
    ["D"],
    "V = n×22.4 = 58×22.4 = 1299.2 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00189', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 0.8 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-89.17","-178.33","-148.61","-118.89"],
    ["C"],
    "ΔG° = −nFE° = −2×96500×0.8 J mol⁻¹ = -148.61 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00190', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 43.5% element X (atomic mass 12) and 56.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["3.03","1.03","0.03","2.03"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (43.5/12)/(56.5/16) = 1.03.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00191', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.3 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["12.57","8.98","10.77","7.18"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (1.3)²/0.2 = 8.98.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00192', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "160 mL of a 58 mol L⁻¹ solution is diluted to a final volume of 870 mL. Find the final concentration.",
    ["8.53","10.67","12.8","14.93"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 58×160/870 = 10.67 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00193', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 77 mL Fe²⁺ sample has concentration 0.62 mol L⁻¹. What volume of 0.077 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["148.8","173.6","124","99.2"],
    ["C"],
    "n(Fe²⁺) = 0.62×77/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.077) = 124 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00194', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 12.4. Calculate its pH.",
    ["1.6","3.6","0.6","2.6"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 12.4 = 1.5999999999999996.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00195', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 70.7 g of product when the theoretical yield is 124 g. Calculate the percentage yield.",
    ["57","68.4","79.8","45.6"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (70.7/124)×100 = 57%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00196', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 126 g of a substance with molar mass 56 g mol⁻¹. How many moles are present?",
    ["4.25","2.25","3.25","1.25"],
    ["B"],
    "n = m/M = 126/56 = 2.25 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00197', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 3.1 L and concentration 0.5 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.55","1.55","2.55","3.55"],
    ["B"],
    "n = M×V = 0.5×3.1 = 1.55 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00198', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 6.800000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["-8.42e-07","1.58e-07","2.16e-06","1.16e-06"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻6.800000000000001 = 1.58e-07 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00199', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.13 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["5.5","6.6","4.4","7.7"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.13 = 5.5 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00200', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 59 mol of an ideal gas?",
    ["1850.24","1057.28","1585.92","1321.6"],
    ["D"],
    "V = n×22.4 = 59×22.4 = 1321.6 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00201', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 0.8 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-180.65","-270.97","-225.81","-135.49"],
    ["C"],
    "ΔG° = −nFE° = −3×96500×0.8 J mol⁻¹ = -225.81 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00202', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 44.0% element X (atomic mass 12) and 56.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.05","3.05","0.05","2.05"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (44.0/12)/(56.0/16) = 1.05.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00203', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.4 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["5.92","8.88","7.4","10.36"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (1.4)²/0.2 = 7.4.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00204', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "180 mL of a 59 mol L⁻¹ solution is diluted to a final volume of 880 mL. Find the final concentration.",
    ["12.07","16.9","14.48","9.65"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 59×180/880 = 12.07 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00205', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 78 mL Fe²⁺ sample has concentration 0.63 mol L⁻¹. What volume of 0.078 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["176.4","126","151.2","100.8"],
    ["B"],
    "n(Fe²⁺) = 0.63×78/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.078) = 126 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00206', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 12.600000000000001. Calculate its pH.",
    ["0.4","2.4","1.4","3.4"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 12.600000000000001 = 1.3999999999999986.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00207', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 73.1 g of product when the theoretical yield is 126 g. Calculate the percentage yield.",
    ["46.4","58","69.6","81.2"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (73.1/126)×100 = 58%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00208', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 128 g of a substance with molar mass 58 g mol⁻¹. How many moles are present?",
    ["2.21","1.21","3.21","4.21"],
    ["A"],
    "n = m/M = 128/58 = 2.21 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00209', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 3.2 L and concentration 0.6 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.89","3.89","1.89","2.89"],
    ["C"],
    "n = M×V = 0.6×3.2 = 1.89 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00210', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 6.9. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.13e-06","-8.74e-07","2.13e-06","1.26e-07"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻6.9 = 1.26e-07 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00211', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.13 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["5.41","7.58","6.5","4.33"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.13 = 5.41 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00212', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 60 mol of an ideal gas?",
    ["1881.6","1344","1612.8","1075.2"],
    ["B"],
    "V = n×22.4 = 60×22.4 = 1344 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00213', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 0.8 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-182.96","-243.95","-365.93","-304.94"],
    ["D"],
    "ΔG° = −nFE° = −4×96500×0.8 J mol⁻¹ = -304.94 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00214', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 44.5% element X (atomic mass 12) and 55.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["3.07","1.07","2.07","0.07"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (44.5/12)/(55.5/16) = 1.07.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00215', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.4 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["8.89","5.08","7.62","6.35"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (1.4)²/0.3 = 6.35.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00216', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "200 mL of a 60 mol L⁻¹ solution is diluted to a final volume of 890 mL. Find the final concentration.",
    ["13.48","10.79","16.18","18.88"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 60×200/890 = 13.48 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00217', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 79 mL Fe²⁺ sample has concentration 0.64 mol L⁻¹. What volume of 0.079 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["179.2","153.6","102.4","128"],
    ["D"],
    "n(Fe²⁺) = 0.64×79/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.079) = 128 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00218', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 12.8. Calculate its pH.",
    ["3.2","1.2","0.2","2.2"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 12.8 = 1.1999999999999993.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00219', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 75.5 g of product when the theoretical yield is 128 g. Calculate the percentage yield.",
    ["82.6","47.2","70.8","59"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (75.5/128)×100 = 59%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00220', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 130 g of a substance with molar mass 20 g mol⁻¹. How many moles are present?",
    ["9.1","7.8","5.2","6.5"],
    ["D"],
    "n = m/M = 130/20 = 6.5 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00221', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 3.2 L and concentration 0.7 mol L⁻¹. Calculate the amount of solute in moles.",
    ["3.24","4.24","2.24","1.24"],
    ["C"],
    "n = M×V = 0.7×3.2 = 2.24 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00222', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 7.0. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.10e-06","-9.00e-07","1.00e-07","1.10e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻7.0 = 1.00e-07 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00223', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.13 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["6.4","5.33","4.26","7.46"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.13 = 5.33 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00224', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 61 mol of an ideal gas?",
    ["1366.4","1912.96","1093.12","1639.68"],
    ["A"],
    "V = n×22.4 = 61×22.4 = 1366.4 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00225', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 0.8 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-46.32","-77.2","-61.76","-92.64"],
    ["B"],
    "ΔG° = −nFE° = −1×96500×0.8 J mol⁻¹ = -77.2 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00226', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 45.0% element X (atomic mass 12) and 55.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.09","3.09","0.09","2.09"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (45.0/12)/(55.0/16) = 1.09.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00227', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.4 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["19.6","15.68","23.52","27.44"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (1.4)²/0.1 = 19.6.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00228', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "100 mL of a 61 mol L⁻¹ solution is diluted to a final volume of 900 mL. Find the final concentration.",
    ["9.49","5.42","8.13","6.78"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 61×100/900 = 6.78 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00229', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 80 mL Fe²⁺ sample has concentration 0.65 mol L⁻¹. What volume of 0.080 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["104","156","130","182"],
    ["C"],
    "n(Fe²⁺) = 0.65×80/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.080) = 130 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00230', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 13.0. Calculate its pH.",
    ["0","1","3","2"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 13.0 = 1.0.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00231', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 78.0 g of product when the theoretical yield is 130 g. Calculate the percentage yield.",
    ["48","84","72","60"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (78.0/130)×100 = 60%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00232', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 132 g of a substance with molar mass 22 g mol⁻¹. How many moles are present?",
    ["8.4","6","4.8","7.2"],
    ["B"],
    "n = m/M = 132/22 = 6 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00233', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 3.3 L and concentration 0.8 mol L⁻¹. Calculate the amount of solute in moles.",
    ["4.6","3.6","1.6","2.6"],
    ["D"],
    "n = M×V = 0.8×3.3 = 2.6 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00234', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 7.1000000000000005. What is its hydrogen ion concentration in mol L⁻¹?",
    ["7.94e-08","2.08e-06","-9.21e-07","1.08e-06"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻7.1000000000000005 = 7.94e-08 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00235', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.13 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["7.35","6.3","4.2","5.25"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.13 = 5.25 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00236', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 62 mol of an ideal gas?",
    ["1111.04","1388.8","1666.56","1944.32"],
    ["B"],
    "V = n×22.4 = 62×22.4 = 1388.8 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00237', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 0.8 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-125.06","-156.33","-187.6","-93.8"],
    ["B"],
    "ΔG° = −nFE° = −2×96500×0.8 J mol⁻¹ = -156.33 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00238', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 45.5% element X (atomic mass 12) and 54.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["2.11","0.11","3.11","1.11"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (45.5/12)/(54.5/16) = 1.11.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00239', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.4 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["10.75","16.13","18.82","13.44"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (1.4)²/0.2 = 13.44.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00240', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "120 mL of a 62 mol L⁻¹ solution is diluted to a final volume of 910 mL. Find the final concentration.",
    ["11.45","8.18","6.54","9.81"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 62×120/910 = 8.18 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00241', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 81 mL Fe²⁺ sample has concentration 0.66 mol L⁻¹. What volume of 0.081 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["158.4","132","105.6","184.8"],
    ["B"],
    "n(Fe²⁺) = 0.66×81/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.081) = 132 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00242', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 13.200000000000001. Calculate its pH.",
    ["2.8","-0.2","1.8","0.8"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 13.200000000000001 = 0.7999999999999989.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00243', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 80.5 g of product when the theoretical yield is 132 g. Calculate the percentage yield.",
    ["85.4","61","48.8","73.2"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (80.5/132)×100 = 61%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00244', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 134 g of a substance with molar mass 24 g mol⁻¹. How many moles are present?",
    ["7.82","6.7","4.47","5.58"],
    ["D"],
    "n = m/M = 134/24 = 5.58 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00245', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 3.3 L and concentration 0.9 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.97","4.97","1.97","3.97"],
    ["A"],
    "n = M×V = 0.9×3.3 = 2.97 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00246', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 7.2. What is its hydrogen ion concentration in mol L⁻¹?",
    ["6.31e-08","-9.37e-07","1.06e-06","2.06e-06"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻7.2 = 6.31e-08 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00247', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.13 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.14","6.21","7.24","5.17"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.13 = 5.17 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00248', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 63 mol of an ideal gas?",
    ["1411.2","1128.96","1975.68","1693.44"],
    ["A"],
    "V = n×22.4 = 63×22.4 = 1411.2 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00249', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 0.8 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-142.43","-189.91","-284.87","-237.39"],
    ["D"],
    "ΔG° = −nFE° = −3×96500×0.8 J mol⁻¹ = -237.39 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00250', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 46.0% element X (atomic mass 12) and 54.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.14","3.14","2.14","0.14"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (46.0/12)/(54.0/16) = 1.14.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00251', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.4 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["12.44","8.29","10.37","14.52"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (1.4)²/0.2 = 10.37.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00252', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "140 mL of a 63 mol L⁻¹ solution is diluted to a final volume of 920 mL. Find the final concentration.",
    ["7.67","9.59","13.42","11.5"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 63×140/920 = 9.59 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00253', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 82 mL Fe²⁺ sample has concentration 0.67 mol L⁻¹. What volume of 0.082 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["187.6","134","107.2","160.8"],
    ["B"],
    "n(Fe²⁺) = 0.67×82/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.082) = 134 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00254', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 13.4. Calculate its pH.",
    ["2.6","1.6","-0.4","0.6"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 13.4 = 0.5999999999999996.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00255', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 83.1 g of product when the theoretical yield is 134 g. Calculate the percentage yield.",
    ["49.6","74.4","62","86.8"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (83.1/134)×100 = 62%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00256', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 136 g of a substance with molar mass 26 g mol⁻¹. How many moles are present?",
    ["4.18","6.28","7.32","5.23"],
    ["D"],
    "n = m/M = 136/26 = 5.23 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00257', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 3.4 L and concentration 0.1 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.34","2.33","-0.66","1.33"],
    ["A"],
    "n = M×V = 0.1×3.4 = 0.34 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00258', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 7.300000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.05e-06","-9.50e-07","1.05e-06","5.01e-08"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻7.300000000000001 = 5.01e-08 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00259', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.14 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["5.1","6.11","7.13","4.08"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.14 = 5.1 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00260', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 64 mol of an ideal gas?",
    ["2007.04","1433.6","1146.88","1720.32"],
    ["B"],
    "V = n×22.4 = 64×22.4 = 1433.6 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00261', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 0.8 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-192.23","-320.38","-256.3","-384.46"],
    ["B"],
    "ΔG° = −nFE° = −4×96500×0.8 J mol⁻¹ = -320.38 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00262', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 46.5% element X (atomic mass 12) and 53.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.16","1.16","2.16","3.16"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (46.5/12)/(53.5/16) = 1.16.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00263', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.5 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["8.53","10.23","11.94","6.82"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (1.5)²/0.2 = 8.53.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00264', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "160 mL of a 64 mol L⁻¹ solution is diluted to a final volume of 930 mL. Find the final concentration.",
    ["13.21","11.01","8.81","15.42"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 64×160/930 = 11.01 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00265', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 83 mL Fe²⁺ sample has concentration 0.68 mol L⁻¹. What volume of 0.083 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["163.2","108.8","136","190.4"],
    ["C"],
    "n(Fe²⁺) = 0.68×83/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.083) = 136 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00266', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 13.600000000000001. Calculate its pH.",
    ["0.4","2.4","1.4","-0.6"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 13.600000000000001 = 0.3999999999999986.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00267', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 85.7 g of product when the theoretical yield is 136 g. Calculate the percentage yield.",
    ["75.6","50.4","63","88.2"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (85.7/136)×100 = 63%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00268', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 138 g of a substance with molar mass 28 g mol⁻¹. How many moles are present?",
    ["3.93","6.93","5.93","4.93"],
    ["D"],
    "n = m/M = 138/28 = 4.93 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00269', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 3.4 L and concentration 0.2 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.68","-0.32","1.68","0.68"],
    ["D"],
    "n = M×V = 0.2×3.4 = 0.68 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00270', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 7.4. What is its hydrogen ion concentration in mol L⁻¹?",
    ["-9.60e-07","2.04e-06","1.04e-06","3.98e-08"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻7.4 = 3.98e-08 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00271', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.14 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["5.02","6.03","7.03","4.02"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.14 = 5.02 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00272', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 65 mol of an ideal gas?",
    ["2038.4","1747.2","1456","1164.8"],
    ["C"],
    "V = n×22.4 = 65×22.4 = 1456 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00273', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 0.8 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-64.85","-48.64","-97.27","-81.06"],
    ["D"],
    "ΔG° = −nFE° = −1×96500×0.8 J mol⁻¹ = -81.06 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00274', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 47.0% element X (atomic mass 12) and 53.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.18","3.18","2.18","0.18"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (47.0/12)/(53.0/16) = 1.18.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00275', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.5 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["7.3","8.76","10.22","5.84"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (1.5)²/0.3 = 7.3.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00276', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "180 mL of a 65 mol L⁻¹ solution is diluted to a final volume of 940 mL. Find the final concentration.",
    ["17.43","9.96","14.94","12.45"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 65×180/940 = 12.45 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00277', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 84 mL Fe²⁺ sample has concentration 0.69 mol L⁻¹. What volume of 0.084 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["110.4","193.2","138","165.6"],
    ["C"],
    "n(Fe²⁺) = 0.69×84/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.084) = 138 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00278', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 13.8. Calculate its pH.",
    ["-0.8","0.2","1.2","2.2"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 13.8 = 0.1999999999999993.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00279', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 88.3 g of product when the theoretical yield is 138 g. Calculate the percentage yield.",
    ["51.2","76.8","64","89.6"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (88.3/138)×100 = 64%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00280', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 140 g of a substance with molar mass 30 g mol⁻¹. How many moles are present?",
    ["4.67","3.67","6.67","5.67"],
    ["A"],
    "n = m/M = 140/30 = 4.67 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00281', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 3.5 L and concentration 0.3 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.04","2.04","3.04","0.04"],
    ["A"],
    "n = M×V = 0.3×3.5 = 1.04 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00282', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 7.5. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.03e-06","3.16e-08","2.03e-06","-9.68e-07"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻7.5 = 3.16e-08 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00283', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.14 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["5.95","6.95","3.95","4.95"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.14 = 4.95 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00284', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 66 mol of an ideal gas?",
    ["1182.72","2069.76","1478.4","1774.08"],
    ["C"],
    "V = n×22.4 = 66×22.4 = 1478.4 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00285', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 0.9 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-131.24","-164.05","-98.43","-196.86"],
    ["B"],
    "ΔG° = −nFE° = −2×96500×0.9 J mol⁻¹ = -164.05 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00286', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 47.5% element X (atomic mass 12) and 52.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.21","3.21","2.21","0.21"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (47.5/12)/(52.5/16) = 1.21.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00287', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.5 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["18","31.5","22.5","27"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (1.5)²/0.1 = 22.5.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00288', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "200 mL of a 66 mol L⁻¹ solution is diluted to a final volume of 950 mL. Find the final concentration.",
    ["16.67","11.12","13.89","19.45"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 66×200/950 = 13.89 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00289', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 85 mL Fe²⁺ sample has concentration 0.70 mol L⁻¹. What volume of 0.085 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["168","196","112","140"],
    ["D"],
    "n(Fe²⁺) = 0.70×85/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.085) = 140 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00290', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 14.0. Calculate its pH.",
    ["0","-1.00e-06","2.00e-06","1.00e-06"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 14.0 = 0.0.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00291', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 91.0 g of product when the theoretical yield is 140 g. Calculate the percentage yield.",
    ["65","52","91","78"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (91.0/140)×100 = 65%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00292', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 142 g of a substance with molar mass 32 g mol⁻¹. How many moles are present?",
    ["3.44","6.44","5.44","4.44"],
    ["D"],
    "n = m/M = 142/32 = 4.44 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00293', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 3.5 L and concentration 0.4 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.4","3.4","2.4","1.4"],
    ["D"],
    "n = M×V = 0.4×3.5 = 1.4 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00294', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 7.6000000000000005. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.03e-06","2.51e-08","1.03e-06","-9.75e-07"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻7.6000000000000005 = 2.51e-08 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00295', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.14 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.88","5.88","6.88","3.88"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.14 = 4.88 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00296', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 67 mol of an ideal gas?",
    ["1800.96","2101.12","1200.64","1500.8"],
    ["D"],
    "V = n×22.4 = 67×22.4 = 1500.8 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00297', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 0.9 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-298.76","-199.18","-149.38","-248.97"],
    ["D"],
    "ΔG° = −nFE° = −3×96500×0.9 J mol⁻¹ = -248.97 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00298', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 48.0% element X (atomic mass 12) and 52.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["3.23","2.23","0.23","1.23"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (48.0/12)/(52.0/16) = 1.23.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00299', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.5 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["12.32","18.48","15.4","21.56"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (1.5)²/0.2 = 15.4.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00300', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "100 mL of a 67 mol L⁻¹ solution is diluted to a final volume of 960 mL. Find the final concentration.",
    ["8.38","5.58","6.98","9.77"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 67×100/960 = 6.98 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00301', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 86 mL Fe²⁺ sample has concentration 0.71 mol L⁻¹. What volume of 0.086 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["198.8","113.6","170.4","142"],
    ["D"],
    "n(Fe²⁺) = 0.71×86/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.086) = 142 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00302', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 14.200000000000001. Calculate its pH.",
    ["0.8","-0.2","1.8","-1.2"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 14.200000000000001 = -0.20000000000000107.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00303', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 93.7 g of product when the theoretical yield is 142 g. Calculate the percentage yield.",
    ["52.8","66","92.4","79.2"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (93.7/142)×100 = 66%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00304', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 144 g of a substance with molar mass 34 g mol⁻¹. How many moles are present?",
    ["4.24","6.24","3.24","5.24"],
    ["A"],
    "n = m/M = 144/34 = 4.24 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00305', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 3.6 L and concentration 0.5 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.78","2.78","3.78","0.78"],
    ["A"],
    "n = M×V = 0.5×3.6 = 1.78 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00306', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 7.7. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-08","-9.80e-07","2.02e-06","1.02e-06"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻7.7 = 2.00e-08 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00307', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.14 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["3.81","6.81","5.81","4.81"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.14 = 4.81 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00308', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 68 mol of an ideal gas?",
    ["1827.84","2132.48","1218.56","1523.2"],
    ["D"],
    "V = n×22.4 = 68×22.4 = 1523.2 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00309', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 0.9 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-402.98","-201.49","-268.66","-335.82"],
    ["D"],
    "ΔG° = −nFE° = −4×96500×0.9 J mol⁻¹ = -335.82 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00310', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 48.5% element X (atomic mass 12) and 51.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.26","3.26","2.26","0.26"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (48.5/12)/(51.5/16) = 1.26.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00311', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.5 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["9.49","16.6","14.23","11.86"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (1.5)²/0.2 = 11.86.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00312', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "120 mL of a 68 mol L⁻¹ solution is diluted to a final volume of 970 mL. Find the final concentration.",
    ["11.78","8.41","6.73","10.09"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 68×120/970 = 8.41 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00313', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 87 mL Fe²⁺ sample has concentration 0.72 mol L⁻¹. What volume of 0.087 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["115.2","201.6","144","172.8"],
    ["C"],
    "n(Fe²⁺) = 0.72×87/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.087) = 144 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00314', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 14.4. Calculate its pH.",
    ["-0.4","-1.4","0.6","1.6"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 14.4 = -0.40000000000000036.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00315', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 96.5 g of product when the theoretical yield is 144 g. Calculate the percentage yield.",
    ["67","93.8","53.6","80.4"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (96.5/144)×100 = 67%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00316', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 146 g of a substance with molar mass 36 g mol⁻¹. How many moles are present?",
    ["5.06","4.06","3.06","6.06"],
    ["B"],
    "n = m/M = 146/36 = 4.06 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00317', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 3.6 L and concentration 0.6 mol L⁻¹. Calculate the amount of solute in moles.",
    ["4.16","3.16","1.16","2.16"],
    ["D"],
    "n = M×V = 0.6×3.6 = 2.16 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00318', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 7.800000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.02e-06","-9.84e-07","2.02e-06","1.58e-08"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻7.800000000000001 = 1.58e-08 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00319', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.15 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["6.75","3.75","5.75","4.75"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.15 = 4.75 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00320', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 69 mol of an ideal gas?",
    ["1236.48","1854.72","1545.6","2163.84"],
    ["C"],
    "V = n×22.4 = 69×22.4 = 1545.6 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00321', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 0.9 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-84.92","-67.94","-101.9","-50.95"],
    ["A"],
    "ΔG° = −nFE° = −1×96500×0.9 J mol⁻¹ = -84.92 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00322', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Medium', 'single_correct',
    "A binary compound contains 49.0% element X (atomic mass 12) and 51.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.28","0.28","2.28","3.28"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (49.0/12)/(51.0/16) = 1.28.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00323', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Medium', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.6 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["11.68","9.73","7.79","13.63"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (1.6)²/0.2 = 9.73.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00324', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "140 mL of a 69 mol L⁻¹ solution is diluted to a final volume of 980 mL. Find the final concentration.",
    ["7.89","11.83","9.86","13.8"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 69×140/980 = 9.86 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00325', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Medium', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 88 mL Fe²⁺ sample has concentration 0.73 mol L⁻¹. What volume of 0.088 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["175.2","204.4","146","116.8"],
    ["C"],
    "n(Fe²⁺) = 0.73×88/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.088) = 146 mL.",
    ["exam:neet_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00326', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Medium', 'single_correct',
    "At 25 °C, a solution has pOH = 14.600000000000001. Calculate its pH.",
    ["-0.6","-1.6","1.4","0.4"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 14.600000000000001 = -0.6000000000000014.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00327', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 99.3 g of product when the theoretical yield is 146 g. Calculate the percentage yield.",
    ["68","54.4","81.6","95.2"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (99.3/146)×100 = 68%.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00328', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Medium', 'single_correct',
    "A sample contains 148 g of a substance with molar mass 38 g mol⁻¹. How many moles are present?",
    ["4.89","5.89","3.89","2.89"],
    ["C"],
    "n = m/M = 148/38 = 3.89 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00329', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Medium', 'single_correct',
    "A solution has volume 3.7 L and concentration 0.7 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.56","2.56","4.56","3.56"],
    ["B"],
    "n = M×V = 0.7×3.7 = 2.56 mol.",
    ["exam:neet_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00330', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 7.9. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.01e-06","2.01e-06","-9.87e-07","1.26e-08"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻7.9 = 1.26e-08 mol L⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00331', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Medium', 'single_correct',
    "A first-order reaction has rate constant 0.15 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.68","6.68","3.68","5.68"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.15 = 4.68 min.",
    ["exam:neet_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00332', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Medium', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 70 mol of an ideal gas?",
    ["1568","2195.2","1254.4","1881.6"],
    ["A"],
    "V = n×22.4 = 70×22.4 = 1568 L.",
    ["exam:neet_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-CHE-00333', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 0.9 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-137.42","-206.12","-171.77","-103.06"],
    ["C"],
    "ΔG° = −nFE° = −2×96500×0.9 J mol⁻¹ = -171.77 kJ mol⁻¹.",
    ["exam:neet_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00001', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 1.0 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-477.1","-318.06","-397.58","-238.55"],
    ["C"],
    "ΔG° = −nFE° = −4×96500×1.0 J mol⁻¹ = -397.58 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00002', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 56.5% element X (atomic mass 12) and 43.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["2.73","1.73","3.73","0.73"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (56.5/12)/(43.5/16) = 1.73.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00003', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.9 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["11.07","16.61","13.84","19.37"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (1.9)²/0.2 = 13.84.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00004', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "200 mL of a 84 mol L⁻¹ solution is diluted to a final volume of 1130 mL. Find the final concentration.",
    ["20.81","14.87","11.89","17.84"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 84×200/1130 = 14.87 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00005', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 103 mL Fe²⁺ sample has concentration 0.88 mol L⁻¹. What volume of 0.103 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["246.4","176","140.8","211.2"],
    ["B"],
    "n(Fe²⁺) = 0.88×103/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.103) = 176 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00006', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 17.6. Calculate its pH.",
    ["-4.6","-2.6","-1.6","-3.6"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 17.6 = -3.6000000000000014.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00007', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 146.1 g of product when the theoretical yield is 176 g. Calculate the percentage yield.",
    ["116.2","66.4","83","99.6"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (146.1/176)×100 = 83%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00008', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 178 g of a substance with molar mass 28 g mol⁻¹. How many moles are present?",
    ["8.9","6.36","5.09","7.63"],
    ["B"],
    "n = m/M = 178/28 = 6.36 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00009', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 4.4 L and concentration 0.4 mol L⁻¹. Calculate the amount of solute in moles.",
    ["3.76","0.76","1.76","2.76"],
    ["C"],
    "n = M×V = 0.4×4.4 = 1.76 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00010', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 9.4. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-06","2.00e-06","-1.00e-06","3.98e-10"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻9.4 = 3.98e-10 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00011', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.18 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["5.89","4.89","3.89","2.89"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.18 = 3.89 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00012', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 85 mol of an ideal gas?",
    ["1523.2","2665.6","1904","2284.8"],
    ["C"],
    "V = n×22.4 = 85×22.4 = 1904 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00013', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 1.0 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-120.43","-100.36","-60.22","-80.29"],
    ["B"],
    "ΔG° = −nFE° = −1×96500×1.0 J mol⁻¹ = -100.36 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00014', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 57.0% element X (atomic mass 12) and 43.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.77","1.77","2.77","3.77"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (57.0/12)/(43.0/16) = 1.77.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00015', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.9 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["11.78","9.43","16.49","14.14"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (1.9)²/0.3 = 11.78.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00016', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "100 mL of a 85 mol L⁻¹ solution is diluted to a final volume of 1140 mL. Find the final concentration.",
    ["10.44","8.95","7.46","5.96"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 85×100/1140 = 7.46 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00017', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 104 mL Fe²⁺ sample has concentration 0.89 mol L⁻¹. What volume of 0.104 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["249.2","178","213.6","142.4"],
    ["B"],
    "n(Fe²⁺) = 0.89×104/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.104) = 178 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00018', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 17.8. Calculate its pH.",
    ["-4.8","-1.8","-2.8","-3.8"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 17.8 = -3.8000000000000007.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00019', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 149.5 g of product when the theoretical yield is 178 g. Calculate the percentage yield.",
    ["117.6","100.8","84","67.2"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (149.5/178)×100 = 84%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00020', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 180 g of a substance with molar mass 30 g mol⁻¹. How many moles are present?",
    ["8.4","4.8","7.2","6"],
    ["D"],
    "n = m/M = 180/30 = 6 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00021', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 4.5 L and concentration 0.5 mol L⁻¹. Calculate the amount of solute in moles.",
    ["3.23","2.23","1.23","4.22"],
    ["B"],
    "n = M×V = 0.5×4.5 = 2.23 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00022', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 9.5. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-06","3.16e-10","-1.00e-06","2.00e-06"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻9.5 = 3.16e-10 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00023', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.18 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.85","2.85","5.85","3.85"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.18 = 3.85 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00024', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 86 mol of an ideal gas?",
    ["1541.12","2311.68","2696.96","1926.4"],
    ["D"],
    "V = n×22.4 = 86×22.4 = 1926.4 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00025', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 1.1 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-121.59","-162.12","-202.65","-243.18"],
    ["C"],
    "ΔG° = −nFE° = −2×96500×1.1 J mol⁻¹ = -202.65 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00026', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 57.5% element X (atomic mass 12) and 42.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["2.8","1.8","3.8","0.8"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (57.5/12)/(42.5/16) = 1.8.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00027', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.9 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["50.54","43.32","28.88","36.1"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (1.9)²/0.1 = 36.1.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00028', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "120 mL of a 86 mol L⁻¹ solution is diluted to a final volume of 1150 mL. Find the final concentration.",
    ["8.97","12.56","7.18","10.77"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 86×120/1150 = 8.97 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00029', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 105 mL Fe²⁺ sample has concentration 0.90 mol L⁻¹. What volume of 0.105 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["144","180","216","252"],
    ["B"],
    "n(Fe²⁺) = 0.90×105/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.105) = 180 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00030', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 18.0. Calculate its pH.",
    ["-5","-3","-2","-4"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 18.0 = -4.0.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00031', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 153.0 g of product when the theoretical yield is 180 g. Calculate the percentage yield.",
    ["119","68","102","85"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (153.0/180)×100 = 85%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00032', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 182 g of a substance with molar mass 32 g mol⁻¹. How many moles are present?",
    ["4.55","6.83","7.96","5.69"],
    ["D"],
    "n = m/M = 182/32 = 5.69 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00033', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 4.5 L and concentration 0.6 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.7","1.7","3.7","4.7"],
    ["A"],
    "n = M×V = 0.6×4.5 = 2.7 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00034', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 9.6. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-06","2.51e-10","2.00e-06","-1.00e-06"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻9.6 = 2.51e-10 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00035', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.18 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["5.81","3.81","4.81","2.81"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.18 = 3.81 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00036', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 87 mol of an ideal gas?",
    ["2338.56","2728.32","1559.04","1948.8"],
    ["D"],
    "V = n×22.4 = 87×22.4 = 1948.8 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00037', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 1.1 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-245.5","-184.12","-306.87","-368.24"],
    ["C"],
    "ΔG° = −nFE° = −3×96500×1.1 J mol⁻¹ = -306.87 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00038', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 58.0% element X (atomic mass 12) and 42.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.84","0.84","3.84","2.84"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (58.0/12)/(42.0/16) = 1.84.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00039', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.9 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["34.41","29.49","24.58","19.66"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (1.9)²/0.2 = 24.58.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00040', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "140 mL of a 87 mol L⁻¹ solution is diluted to a final volume of 1160 mL. Find the final concentration.",
    ["10.5","8.4","14.7","12.6"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 87×140/1160 = 10.5 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00041', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 106 mL Fe²⁺ sample has concentration 0.91 mol L⁻¹. What volume of 0.106 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["182","218.4","254.8","145.6"],
    ["A"],
    "n(Fe²⁺) = 0.91×106/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.106) = 182 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00042', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 18.2. Calculate its pH.",
    ["-3.2","-4.2","-2.2","-5.2"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 18.2 = -4.199999999999999.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00043', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 156.5 g of product when the theoretical yield is 182 g. Calculate the percentage yield.",
    ["103.2","86","120.4","68.8"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (156.5/182)×100 = 86%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00044', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 184 g of a substance with molar mass 34 g mol⁻¹. How many moles are present?",
    ["5.41","6.49","7.58","4.33"],
    ["A"],
    "n = m/M = 184/34 = 5.41 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00045', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 4.6 L and concentration 0.7 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.19","3.19","4.19","5.19"],
    ["B"],
    "n = M×V = 0.7×4.6 = 3.19 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00046', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 9.700000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-06","2.00e-06","-1.00e-06","2.00e-10"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻9.700000000000001 = 2.00e-10 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00047', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.18 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["5.77","2.77","3.77","4.77"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.18 = 3.77 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00048', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 88 mol of an ideal gas?",
    ["1576.96","2365.44","2759.68","1971.2"],
    ["D"],
    "V = n×22.4 = 88×22.4 = 1971.2 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00049', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 1.1 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-495.62","-247.81","-413.02","-330.42"],
    ["C"],
    "ΔG° = −nFE° = −4×96500×1.1 J mol⁻¹ = -413.02 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00050', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 58.5% element X (atomic mass 12) and 41.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.88","2.88","0.88","3.88"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (58.5/12)/(41.5/16) = 1.88.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00051', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 1.9 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["18.82","26.35","22.58","15.05"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (1.9)²/0.2 = 18.82.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00052', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "160 mL of a 88 mol L⁻¹ solution is diluted to a final volume of 1170 mL. Find the final concentration.",
    ["16.85","14.44","9.63","12.03"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 88×160/1170 = 12.03 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00053', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 107 mL Fe²⁺ sample has concentration 0.92 mol L⁻¹. What volume of 0.107 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["257.6","220.8","184","147.2"],
    ["C"],
    "n(Fe²⁺) = 0.92×107/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.107) = 184 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00054', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 18.400000000000002. Calculate its pH.",
    ["-4.4","-5.4","-3.4","-2.4"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 18.400000000000002 = -4.400000000000002.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00055', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 160.1 g of product when the theoretical yield is 184 g. Calculate the percentage yield.",
    ["104.4","121.8","69.6","87"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (160.1/184)×100 = 87%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00056', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 186 g of a substance with molar mass 36 g mol⁻¹. How many moles are present?",
    ["4.13","5.17","6.2","7.23"],
    ["B"],
    "n = m/M = 186/36 = 5.17 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00057', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 4.6 L and concentration 0.8 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.68","4.68","3.68","5.68"],
    ["C"],
    "n = M×V = 0.8×4.6 = 3.68 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00058', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 9.8. What is its hydrogen ion concentration in mol L⁻¹?",
    ["-1.00e-06","1.00e-06","2.00e-06","1.58e-10"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻9.8 = 1.58e-10 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00059', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.19 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["2.73","4.73","5.73","3.73"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.19 = 3.73 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00060', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 89 mol of an ideal gas?",
    ["2791.04","1594.88","1993.6","2392.32"],
    ["C"],
    "V = n×22.4 = 89×22.4 = 1993.6 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00061', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 1.1 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-83.38","-104.22","-62.53","-125.06"],
    ["B"],
    "ΔG° = −nFE° = −1×96500×1.1 J mol⁻¹ = -104.22 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00062', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 59.0% element X (atomic mass 12) and 41.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.92","2.92","0.92","3.92"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (59.0/12)/(41.0/16) = 1.92.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00063', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.0 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["15.37","12.29","21.51","18.44"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (2.0)²/0.2 = 15.37.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00064', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "180 mL of a 89 mol L⁻¹ solution is diluted to a final volume of 1180 mL. Find the final concentration.",
    ["13.58","10.86","16.29","19.01"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 89×180/1180 = 13.58 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00065', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 108 mL Fe²⁺ sample has concentration 0.93 mol L⁻¹. What volume of 0.108 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["186","223.2","260.4","148.8"],
    ["A"],
    "n(Fe²⁺) = 0.93×108/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.108) = 186 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00066', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 18.6. Calculate its pH.",
    ["-5.6","-4.6","-2.6","-3.6"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 18.6 = -4.600000000000001.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00067', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 163.7 g of product when the theoretical yield is 186 g. Calculate the percentage yield.",
    ["70.4","105.6","88","123.2"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (163.7/186)×100 = 88%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00068', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 188 g of a substance with molar mass 38 g mol⁻¹. How many moles are present?",
    ["4.95","6.95","5.95","3.95"],
    ["A"],
    "n = m/M = 188/38 = 4.95 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00069', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 4.7 L and concentration 0.9 mol L⁻¹. Calculate the amount of solute in moles.",
    ["5.19","4.19","3.19","6.19"],
    ["B"],
    "n = M×V = 0.9×4.7 = 4.19 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00070', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 9.9. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-06","1.00e-06","1.26e-10","-1.00e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻9.9 = 1.26e-10 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00071', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.19 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.69","5.69","3.69","2.69"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.19 = 3.69 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00072', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 90 mol of an ideal gas?",
    ["2419.2","1612.8","2822.4","2016"],
    ["D"],
    "V = n×22.4 = 90×22.4 = 2016 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00073', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 1.1 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-126.22","-210.37","-252.44","-168.3"],
    ["B"],
    "ΔG° = −nFE° = −2×96500×1.1 J mol⁻¹ = -210.37 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00074', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 59.5% element X (atomic mass 12) and 40.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["0.96","2.96","1.96","3.96"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (59.5/12)/(40.5/16) = 1.96.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00075', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.0 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["13.07","18.3","15.68","10.45"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (2.0)²/0.3 = 13.07.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00076', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "200 mL of a 90 mol L⁻¹ solution is diluted to a final volume of 1190 mL. Find the final concentration.",
    ["15.13","12.1","18.15","21.18"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 90×200/1190 = 15.13 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00077', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 109 mL Fe²⁺ sample has concentration 0.94 mol L⁻¹. What volume of 0.109 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["225.6","263.2","150.4","188"],
    ["D"],
    "n(Fe²⁺) = 0.94×109/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.109) = 188 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00078', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 18.8. Calculate its pH.",
    ["-3.8","-4.8","-5.8","-2.8"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 18.8 = -4.800000000000001.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00079', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 167.3 g of product when the theoretical yield is 188 g. Calculate the percentage yield.",
    ["71.2","89","106.8","124.6"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (167.3/188)×100 = 89%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00080', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 190 g of a substance with molar mass 40 g mol⁻¹. How many moles are present?",
    ["4.75","6.75","5.75","3.75"],
    ["A"],
    "n = m/M = 190/40 = 4.75 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00081', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 4.7 L and concentration 0.1 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.47","-0.53","1.47","2.47"],
    ["A"],
    "n = M×V = 0.1×4.7 = 0.47 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00082', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 10.0. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-10","1.00e-06","-1.00e-06","2.00e-06"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻10.0 = 1.00e-10 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00083', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.19 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.65","3.65","5.65","2.65"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.19 = 3.65 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00084', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 91 mol of an ideal gas?",
    ["2853.76","1630.72","2038.4","2446.08"],
    ["C"],
    "V = n×22.4 = 91×22.4 = 2038.4 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00085', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 1.1 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-191.07","-382.14","-254.76","-318.45"],
    ["D"],
    "ΔG° = −nFE° = −3×96500×1.1 J mol⁻¹ = -318.45 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00086', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 60.0% element X (atomic mass 12) and 40.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["4","2","1","3"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (60.0/12)/(40.0/16) = 2.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00087', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.0 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["48","32","56","40"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (2.0)²/0.1 = 40.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00088', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "100 mL of a 91 mol L⁻¹ solution is diluted to a final volume of 1200 mL. Find the final concentration.",
    ["7.58","6.07","9.1","10.62"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 91×100/1200 = 7.58 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00089', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 110 mL Fe²⁺ sample has concentration 0.95 mol L⁻¹. What volume of 0.110 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["190","152","228","266"],
    ["A"],
    "n(Fe²⁺) = 0.95×110/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.110) = 190 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00090', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 19.0. Calculate its pH.",
    ["-3","-4","-6","-5"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 19.0 = -5.0.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00091', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 85.5 g of product when the theoretical yield is 190 g. Calculate the percentage yield.",
    ["54","63","45","36"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (85.5/190)×100 = 45%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00092', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 192 g of a substance with molar mass 42 g mol⁻¹. How many moles are present?",
    ["6.57","3.57","4.57","5.57"],
    ["C"],
    "n = m/M = 192/42 = 4.57 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00093', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 4.8 L and concentration 0.2 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.95","2.95","1.95","-0.05"],
    ["A"],
    "n = M×V = 0.2×4.8 = 0.95 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00094', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 10.1. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-06","-1.00e-06","7.94e-11","1.00e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻10.1 = 7.94e-11 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00095', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.19 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.61","5.61","2.61","3.61"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.19 = 3.61 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00096', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 92 mol of an ideal gas?",
    ["2060.8","2885.12","1648.64","2472.96"],
    ["A"],
    "V = n×22.4 = 92×22.4 = 2060.8 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00097', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 1.1 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-342.77","-257.08","-514.15","-428.46"],
    ["D"],
    "ΔG° = −nFE° = −4×96500×1.1 J mol⁻¹ = -428.46 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00098', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 60.5% element X (atomic mass 12) and 39.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["3.04","2.04","4.04","1.04"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (60.5/12)/(39.5/16) = 2.04.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00099', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.0 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["32.64","38.08","21.76","27.2"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (2.0)²/0.2 = 27.2.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00100', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "120 mL of a 92 mol L⁻¹ solution is diluted to a final volume of 1210 mL. Find the final concentration.",
    ["10.95","12.77","9.12","7.3"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 92×120/1210 = 9.12 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00101', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 111 mL Fe²⁺ sample has concentration 0.96 mol L⁻¹. What volume of 0.111 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["192","268.8","153.6","230.4"],
    ["A"],
    "n(Fe²⁺) = 0.96×111/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.111) = 192 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00102', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 19.2. Calculate its pH.",
    ["-3.12","-4.16","-5.2","-6.24"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 19.2 = -5.199999999999999.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00103', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 88.3 g of product when the theoretical yield is 192 g. Calculate the percentage yield.",
    ["36.8","55.2","46","64.4"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (88.3/192)×100 = 46%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00104', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 194 g of a substance with molar mass 44 g mol⁻¹. How many moles are present?",
    ["4.41","3.41","5.41","6.41"],
    ["A"],
    "n = m/M = 194/44 = 4.41 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00105', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 4.8 L and concentration 0.3 mol L⁻¹. Calculate the amount of solute in moles.",
    ["3.44","2.44","1.44","0.44"],
    ["C"],
    "n = M×V = 0.3×4.8 = 1.44 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00106', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 10.200000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-06","6.31e-11","1.00e-06","-1.00e-06"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻10.200000000000001 = 6.31e-11 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00107', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.19 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.57","2.57","5.57","3.57"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.19 = 3.57 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00108', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 93 mol of an ideal gas?",
    ["2499.84","2083.2","2916.48","1666.56"],
    ["B"],
    "V = n×22.4 = 93×22.4 = 2083.2 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00109', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 1.1 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-129.7","-108.08","-64.85","-86.46"],
    ["B"],
    "ΔG° = −nFE° = −1×96500×1.1 J mol⁻¹ = -108.08 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00110', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 61.0% element X (atomic mass 12) and 39.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["3.09","4.09","2.09","1.09"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (61.0/12)/(39.0/16) = 2.09.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00111', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.0 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["20.81","29.13","24.97","16.65"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (2.0)²/0.2 = 20.81.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00112', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "140 mL of a 93 mol L⁻¹ solution is diluted to a final volume of 1220 mL. Find the final concentration.",
    ["12.81","14.94","10.67","8.54"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 93×140/1220 = 10.67 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00113', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 112 mL Fe²⁺ sample has concentration 0.97 mol L⁻¹. What volume of 0.112 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["271.6","232.8","194","155.2"],
    ["C"],
    "n(Fe²⁺) = 0.97×112/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.112) = 194 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00114', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 19.400000000000002. Calculate its pH.",
    ["-5.4","-6.48","-3.24","-4.32"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 19.400000000000002 = -5.400000000000002.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00115', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 91.2 g of product when the theoretical yield is 194 g. Calculate the percentage yield.",
    ["37.6","65.8","56.4","47"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (91.2/194)×100 = 47%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00116', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 196 g of a substance with molar mass 46 g mol⁻¹. How many moles are present?",
    ["3.26","6.26","4.26","5.26"],
    ["C"],
    "n = m/M = 196/46 = 4.26 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00117', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 4.9 L and concentration 0.4 mol L⁻¹. Calculate the amount of solute in moles.",
    ["3.94","2.94","1.94","0.94"],
    ["C"],
    "n = M×V = 0.4×4.9 = 1.94 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00118', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 10.3. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-06","1.00e-06","5.01e-11","-1.00e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻10.3 = 5.01e-11 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00119', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.20 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["3.54","4.54","5.54","2.54"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.20 = 3.54 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00120', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 94 mol of an ideal gas?",
    ["2526.72","2947.84","2105.6","1684.48"],
    ["C"],
    "V = n×22.4 = 94×22.4 = 2105.6 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00121', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 1.1 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-174.47","-261.71","-218.09","-130.85"],
    ["C"],
    "ΔG° = −nFE° = −2×96500×1.1 J mol⁻¹ = -218.09 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00122', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 61.5% element X (atomic mass 12) and 38.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["4.13","3.13","1.13","2.13"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (61.5/12)/(38.5/16) = 2.13.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00123', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.1 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["23.76","20.37","13.58","16.97"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (2.1)²/0.2 = 16.97.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00124', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "160 mL of a 94 mol L⁻¹ solution is diluted to a final volume of 1230 mL. Find the final concentration.",
    ["17.12","9.78","12.23","14.67"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 94×160/1230 = 12.23 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00125', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 113 mL Fe²⁺ sample has concentration 0.98 mol L⁻¹. What volume of 0.113 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["235.2","274.4","156.8","196"],
    ["D"],
    "n(Fe²⁺) = 0.98×113/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.113) = 196 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00126', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 19.6. Calculate its pH.",
    ["-5.6","-6.72","-3.36","-4.48"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 19.6 = -5.600000000000001.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00127', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 94.1 g of product when the theoretical yield is 196 g. Calculate the percentage yield.",
    ["57.6","67.2","48","38.4"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (94.1/196)×100 = 48%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00128', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 198 g of a substance with molar mass 48 g mol⁻¹. How many moles are present?",
    ["6.12","5.12","4.12","3.12"],
    ["C"],
    "n = m/M = 198/48 = 4.12 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00129', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 4.9 L and concentration 0.5 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.45","3.45","2.45","4.45"],
    ["C"],
    "n = M×V = 0.5×4.9 = 2.45 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00130', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 10.4. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-06","2.00e-06","-1.00e-06","3.98e-11"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻10.4 = 3.98e-11 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00131', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.20 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["2.5","5.5","4.5","3.5"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.20 = 3.5 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00132', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 95 mol of an ideal gas?",
    ["1702.4","2128","2553.6","2979.2"],
    ["B"],
    "V = n×22.4 = 95×22.4 = 2128 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00133', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 1.1 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-264.02","-330.03","-198.02","-396.04"],
    ["B"],
    "ΔG° = −nFE° = −3×96500×1.1 J mol⁻¹ = -330.03 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00134', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 62.0% element X (atomic mass 12) and 38.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["3.18","4.18","2.18","1.18"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (62.0/12)/(38.0/16) = 2.18.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00135', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.1 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["14.42","17.31","11.54","20.19"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (2.1)²/0.3 = 14.42.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00136', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "180 mL of a 95 mol L⁻¹ solution is diluted to a final volume of 1240 mL. Find the final concentration.",
    ["11.03","16.55","19.31","13.79"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 95×180/1240 = 13.79 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00137', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 114 mL Fe²⁺ sample has concentration 0.99 mol L⁻¹. What volume of 0.114 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["277.2","198","158.4","237.6"],
    ["B"],
    "n(Fe²⁺) = 0.99×114/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.114) = 198 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00138', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 19.8. Calculate its pH.",
    ["-5.8","-6.96","-3.48","-4.64"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 19.8 = -5.800000000000001.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00139', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 97.0 g of product when the theoretical yield is 198 g. Calculate the percentage yield.",
    ["68.6","58.8","49","39.2"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (97.0/198)×100 = 49%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00140', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 200 g of a substance with molar mass 50 g mol⁻¹. How many moles are present?",
    ["5","3","6","4"],
    ["D"],
    "n = m/M = 200/50 = 4 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00141', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.0 L and concentration 0.6 mol L⁻¹. Calculate the amount of solute in moles.",
    ["4.97","3.97","1.97","2.97"],
    ["D"],
    "n = M×V = 0.6×5.0 = 2.97 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00142', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 10.5. What is its hydrogen ion concentration in mol L⁻¹?",
    ["3.16e-11","2.00e-06","1.00e-06","-1.00e-06"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻10.5 = 3.16e-11 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00143', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.20 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["5.46","2.46","3.46","4.46"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.20 = 3.46 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00144', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 96 mol of an ideal gas?",
    ["2150.4","1720.32","3010.56","2580.48"],
    ["A"],
    "V = n×22.4 = 96×22.4 = 2150.4 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00145', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 1.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-443.9","-266.34","-532.68","-355.12"],
    ["A"],
    "ΔG° = −nFE° = −4×96500×1.2 J mol⁻¹ = -443.9 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00146', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 62.5% element X (atomic mass 12) and 37.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.22","2.22","4.22","3.22"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (62.5/12)/(37.5/16) = 2.22.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00147', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.1 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["61.74","44.1","52.92","35.28"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (2.1)²/0.1 = 44.1.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00148', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "200 mL of a 96 mol L⁻¹ solution is diluted to a final volume of 1250 mL. Find the final concentration.",
    ["12.29","15.36","18.43","21.5"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 96×200/1250 = 15.36 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00149', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 115 mL Fe²⁺ sample has concentration 1.00 mol L⁻¹. What volume of 0.115 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["280","200","160","240"],
    ["B"],
    "n(Fe²⁺) = 1.00×115/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.115) = 200 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00150', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 20.0. Calculate its pH.",
    ["-6","-4.8","-3.6","-7.2"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 20.0 = -6.0.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00151', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 100.0 g of product when the theoretical yield is 200 g. Calculate the percentage yield.",
    ["60","50","40","70"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (100.0/200)×100 = 50%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00152', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 202 g of a substance with molar mass 52 g mol⁻¹. How many moles are present?",
    ["4.88","2.88","3.88","5.88"],
    ["C"],
    "n = m/M = 202/52 = 3.88 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00153', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.0 L and concentration 0.7 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.5","5.5","4.5","3.5"],
    ["D"],
    "n = M×V = 0.7×5.0 = 3.5 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00154', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 10.600000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["-1.00e-06","2.51e-11","1.00e-06","2.00e-06"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻10.600000000000001 = 2.51e-11 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00155', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.20 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["2.43","4.43","3.43","5.43"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.20 = 3.43 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00156', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 97 mol of an ideal gas?",
    ["2607.36","3041.92","2172.8","1738.24"],
    ["C"],
    "V = n×22.4 = 97×22.4 = 2172.8 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00157', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 1.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-134.33","-89.55","-111.94","-67.16"],
    ["C"],
    "ΔG° = −nFE° = −1×96500×1.2 J mol⁻¹ = -111.94 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00158', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 63.0% element X (atomic mass 12) and 37.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["3.27","2.27","1.27","4.27"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (63.0/12)/(37.0/16) = 2.27.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00159', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.1 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["23.97","41.95","29.96","35.96"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (2.1)²/0.2 = 29.96.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00160', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "100 mL of a 97 mol L⁻¹ solution is diluted to a final volume of 1260 mL. Find the final concentration.",
    ["7.7","6.16","10.78","9.24"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 97×100/1260 = 7.7 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00161', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 116 mL Fe²⁺ sample has concentration 1.01 mol L⁻¹. What volume of 0.116 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["242.4","161.6","202","282.8"],
    ["C"],
    "n(Fe²⁺) = 1.01×116/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.116) = 202 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00162', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 20.200000000000003. Calculate its pH.",
    ["-3.72","-6.2","-4.96","-7.44"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 20.200000000000003 = -6.200000000000003.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00163', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 103.0 g of product when the theoretical yield is 202 g. Calculate the percentage yield.",
    ["71.4","51","40.8","61.2"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (103.0/202)×100 = 51%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00164', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 204 g of a substance with molar mass 54 g mol⁻¹. How many moles are present?",
    ["2.78","3.78","4.78","5.78"],
    ["B"],
    "n = m/M = 204/54 = 3.78 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00165', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.1 L and concentration 0.8 mol L⁻¹. Calculate the amount of solute in moles.",
    ["3.04","6.04","5.04","4.04"],
    ["D"],
    "n = M×V = 0.8×5.1 = 4.04 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00166', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 10.700000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-06","2.00e-11","-1.00e-06","2.00e-06"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻10.700000000000001 = 2.00e-11 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00167', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.20 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.4","2.4","3.4","5.4"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.20 = 3.4 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00168', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 98 mol of an ideal gas?",
    ["3073.28","2634.24","1756.16","2195.2"],
    ["D"],
    "V = n×22.4 = 98×22.4 = 2195.2 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00169', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 1.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-225.81","-135.49","-270.97","-180.65"],
    ["A"],
    "ΔG° = −nFE° = −2×96500×1.2 J mol⁻¹ = -225.81 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00170', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 63.5% element X (atomic mass 12) and 36.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["2.32","1.32","4.32","3.32"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (63.5/12)/(36.5/16) = 2.32.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00171', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.1 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["32.06","27.48","18.32","22.9"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (2.1)²/0.2 = 22.9.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00172', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "120 mL of a 98 mol L⁻¹ solution is diluted to a final volume of 1270 mL. Find the final concentration.",
    ["11.11","7.41","9.26","12.96"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 98×120/1270 = 9.26 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00173', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 117 mL Fe²⁺ sample has concentration 1.02 mol L⁻¹. What volume of 0.117 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["285.6","163.2","244.8","204"],
    ["D"],
    "n(Fe²⁺) = 1.02×117/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.117) = 204 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00174', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 20.400000000000002. Calculate its pH.",
    ["-3.84","-6.4","-7.68","-5.12"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 20.400000000000002 = -6.400000000000002.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00175', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 106.1 g of product when the theoretical yield is 204 g. Calculate the percentage yield.",
    ["62.4","72.8","41.6","52"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (106.1/204)×100 = 52%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00176', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 206 g of a substance with molar mass 56 g mol⁻¹. How many moles are present?",
    ["4.68","5.68","2.68","3.68"],
    ["D"],
    "n = m/M = 206/56 = 3.68 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00177', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.1 L and concentration 0.9 mol L⁻¹. Calculate the amount of solute in moles.",
    ["3.59","5.59","4.59","6.59"],
    ["C"],
    "n = M×V = 0.9×5.1 = 4.59 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00178', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 10.8. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-06","-1.00e-06","1.58e-11","2.00e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻10.8 = 1.58e-11 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00179', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.21 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["2.36","4.36","5.36","3.36"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.21 = 3.36 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00180', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 99 mol of an ideal gas?",
    ["1774.08","2661.12","3104.64","2217.6"],
    ["D"],
    "V = n×22.4 = 99×22.4 = 2217.6 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00181', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 1.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-341.61","-409.93","-273.29","-204.97"],
    ["A"],
    "ΔG° = −nFE° = −3×96500×1.2 J mol⁻¹ = -341.61 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00182', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 64.0% element X (atomic mass 12) and 36.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["4.37","1.37","3.37","2.37"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (64.0/12)/(36.0/16) = 2.37.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00183', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.2 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["22.39","18.66","26.13","14.93"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (2.2)²/0.2 = 18.66.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00184', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "140 mL of a 99 mol L⁻¹ solution is diluted to a final volume of 1280 mL. Find the final concentration.",
    ["12.99","10.83","15.16","8.66"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 99×140/1280 = 10.83 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00185', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 118 mL Fe²⁺ sample has concentration 1.03 mol L⁻¹. What volume of 0.118 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["288.4","206","164.8","247.2"],
    ["B"],
    "n(Fe²⁺) = 1.03×118/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.118) = 206 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00186', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 20.6. Calculate its pH.",
    ["-5.28","-6.6","-3.96","-7.92"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 20.6 = -6.600000000000001.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00187', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 109.2 g of product when the theoretical yield is 206 g. Calculate the percentage yield.",
    ["63.6","42.4","53","74.2"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (109.2/206)×100 = 53%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00188', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 208 g of a substance with molar mass 58 g mol⁻¹. How many moles are present?",
    ["5.59","3.59","2.59","4.59"],
    ["B"],
    "n = m/M = 208/58 = 3.59 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00189', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.2 L and concentration 0.1 mol L⁻¹. Calculate the amount of solute in moles.",
    ["-0.48","1.52","2.52","0.52"],
    ["D"],
    "n = M×V = 0.1×5.2 = 0.52 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00190', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 10.9. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-06","2.00e-06","1.26e-11","-1.00e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻10.9 = 1.26e-11 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00191', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.21 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["2.33","4.33","3.33","5.33"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.21 = 3.33 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00192', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 100 mol of an ideal gas?",
    ["2688","1792","2240","3136"],
    ["C"],
    "V = n×22.4 = 100×22.4 = 2240 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00193', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 1.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-367.47","-275.6","-459.34","-551.21"],
    ["C"],
    "ΔG° = −nFE° = −4×96500×1.2 J mol⁻¹ = -459.34 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00194', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 64.5% element X (atomic mass 12) and 35.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["2.42","3.42","1.42","4.42"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (64.5/12)/(35.5/16) = 2.42.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00195', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.2 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["12.67","15.84","22.18","19.01"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (2.2)²/0.3 = 15.84.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00196', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "160 mL of a 100 mol L⁻¹ solution is diluted to a final volume of 1290 mL. Find the final concentration.",
    ["9.92","12.4","14.88","17.36"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 100×160/1290 = 12.4 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00197', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 119 mL Fe²⁺ sample has concentration 1.04 mol L⁻¹. What volume of 0.119 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["291.2","249.6","208","166.4"],
    ["C"],
    "n(Fe²⁺) = 1.04×119/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.119) = 208 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00198', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 20.8. Calculate its pH.",
    ["-5.44","-8.16","-6.8","-4.08"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 20.8 = -6.800000000000001.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00199', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 112.3 g of product when the theoretical yield is 208 g. Calculate the percentage yield.",
    ["64.8","43.2","75.6","54"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (112.3/208)×100 = 54%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00200', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 210 g of a substance with molar mass 20 g mol⁻¹. How many moles are present?",
    ["8.4","14.7","12.6","10.5"],
    ["D"],
    "n = m/M = 210/20 = 10.5 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00201', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.2 L and concentration 0.2 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.04","3.04","2.04","0.04"],
    ["A"],
    "n = M×V = 0.2×5.2 = 1.04 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00202', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 11.0. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-11","-1.00e-06","1.00e-06","2.00e-06"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻11.0 = 1.00e-11 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00203', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.21 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.3","5.3","2.3","3.3"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.21 = 3.3 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00204', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 101 mol of an ideal gas?",
    ["2714.88","3167.36","1809.92","2262.4"],
    ["D"],
    "V = n×22.4 = 101×22.4 = 2262.4 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00205', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 1.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-69.48","-115.8","-138.96","-92.64"],
    ["B"],
    "ΔG° = −nFE° = −1×96500×1.2 J mol⁻¹ = -115.8 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00206', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 65.0% element X (atomic mass 12) and 35.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["4.48","2.48","1.48","3.48"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (65.0/12)/(35.0/16) = 2.48.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00207', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.2 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["48.4","67.76","58.08","38.72"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (2.2)²/0.1 = 48.4.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00208', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "180 mL of a 101 mol L⁻¹ solution is diluted to a final volume of 1300 mL. Find the final concentration.",
    ["13.98","11.19","16.78","19.58"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 101×180/1300 = 13.98 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00209', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 120 mL Fe²⁺ sample has concentration 1.05 mol L⁻¹. What volume of 0.120 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["294","252","168","210"],
    ["D"],
    "n(Fe²⁺) = 1.05×120/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.120) = 210 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00210', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 21.0. Calculate its pH.",
    ["-4.2","-7","-8.4","-5.6"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 21.0 = -7.0.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00211', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 115.5 g of product when the theoretical yield is 210 g. Calculate the percentage yield.",
    ["44","66","77","55"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (115.5/210)×100 = 55%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00212', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 212 g of a substance with molar mass 22 g mol⁻¹. How many moles are present?",
    ["13.49","7.71","9.64","11.56"],
    ["C"],
    "n = m/M = 212/22 = 9.64 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00213', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.3 L and concentration 0.3 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.58","1.58","3.58","2.58"],
    ["B"],
    "n = M×V = 0.3×5.3 = 1.58 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00214', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 11.100000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["-1.00e-06","1.00e-06","7.94e-12","2.00e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻11.100000000000001 = 7.94e-12 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00215', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.21 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["5.27","2.27","3.27","4.27"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.21 = 3.27 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00216', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 102 mol of an ideal gas?",
    ["1827.84","2741.76","2284.8","3198.72"],
    ["C"],
    "V = n×22.4 = 102×22.4 = 2284.8 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00217', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 1.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-233.53","-140.12","-280.24","-186.82"],
    ["A"],
    "ΔG° = −nFE° = −2×96500×1.2 J mol⁻¹ = -233.53 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00218', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 65.5% element X (atomic mass 12) and 34.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["3.53","2.53","4.53","1.53"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (65.5/12)/(34.5/16) = 2.53.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00219', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.2 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["26.28","39.43","32.86","46"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (2.2)²/0.2 = 32.86.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00220', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "200 mL of a 102 mol L⁻¹ solution is diluted to a final volume of 1310 mL. Find the final concentration.",
    ["15.57","18.69","12.46","21.8"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 102×200/1310 = 15.57 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00221', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 121 mL Fe²⁺ sample has concentration 1.06 mol L⁻¹. What volume of 0.121 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["296.8","254.4","212","169.6"],
    ["C"],
    "n(Fe²⁺) = 1.06×121/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.121) = 212 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00222', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 21.200000000000003. Calculate its pH.",
    ["-4.32","-8.64","-7.2","-5.76"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 21.200000000000003 = -7.200000000000003.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00223', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 118.7 g of product when the theoretical yield is 212 g. Calculate the percentage yield.",
    ["67.2","44.8","56","78.4"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (118.7/212)×100 = 56%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00224', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 214 g of a substance with molar mass 24 g mol⁻¹. How many moles are present?",
    ["10.7","7.13","12.48","8.92"],
    ["D"],
    "n = m/M = 214/24 = 8.92 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00225', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.3 L and concentration 0.4 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.12","2.12","4.12","3.12"],
    ["B"],
    "n = M×V = 0.4×5.3 = 2.12 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00226', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 11.200000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-06","2.00e-06","-1.00e-06","6.31e-12"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻11.200000000000001 = 6.31e-12 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00227', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.21 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["2.24","4.24","3.24","5.24"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.21 = 3.24 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00228', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 103 mol of an ideal gas?",
    ["1845.76","2768.64","3230.08","2307.2"],
    ["D"],
    "V = n×22.4 = 103×22.4 = 2307.2 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00229', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 1.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-353.19","-423.83","-282.55","-211.91"],
    ["A"],
    "ΔG° = −nFE° = −3×96500×1.2 J mol⁻¹ = -353.19 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00230', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 66.0% element X (atomic mass 12) and 34.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["3.59","4.59","1.59","2.59"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (66.0/12)/(34.0/16) = 2.59.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00231', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.2 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["20.07","30.11","25.09","35.12"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (2.2)²/0.2 = 25.09.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00232', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "100 mL of a 103 mol L⁻¹ solution is diluted to a final volume of 1320 mL. Find the final concentration.",
    ["9.36","7.8","10.92","6.24"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 103×100/1320 = 7.8 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00233', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 122 mL Fe²⁺ sample has concentration 1.07 mol L⁻¹. What volume of 0.122 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["256.8","171.2","214","299.6"],
    ["C"],
    "n(Fe²⁺) = 1.07×122/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.122) = 214 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00234', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 21.400000000000002. Calculate its pH.",
    ["-5.92","-8.88","-7.4","-4.44"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 21.400000000000002 = -7.400000000000002.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00235', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 122.0 g of product when the theoretical yield is 214 g. Calculate the percentage yield.",
    ["68.4","45.6","79.8","57"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (122.0/214)×100 = 57%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00236', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 216 g of a substance with molar mass 26 g mol⁻¹. How many moles are present?",
    ["9.97","8.31","11.63","6.65"],
    ["B"],
    "n = m/M = 216/26 = 8.31 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00237', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.4 L and concentration 0.5 mol L⁻¹. Calculate the amount of solute in moles.",
    ["4.68","2.68","1.68","3.68"],
    ["B"],
    "n = M×V = 0.5×5.4 = 2.68 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00238', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 11.3. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-06","5.01e-12","-1.00e-06","2.00e-06"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻11.3 = 5.01e-12 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00239', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.22 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["2.21","3.21","5.21","4.21"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.22 = 3.21 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00240', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 104 mol of an ideal gas?",
    ["3261.44","2795.52","2329.6","1863.68"],
    ["C"],
    "V = n×22.4 = 104×22.4 = 2329.6 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00241', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 1.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-284.87","-569.74","-379.82","-474.78"],
    ["D"],
    "ΔG° = −nFE° = −4×96500×1.2 J mol⁻¹ = -474.78 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00242', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 66.5% element X (atomic mass 12) and 33.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["3.65","1.65","4.65","2.65"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (66.5/12)/(33.5/16) = 2.65.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00243', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.3 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["28.6","24.52","16.34","20.43"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (2.3)²/0.2 = 20.43.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00244', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "120 mL of a 104 mol L⁻¹ solution is diluted to a final volume of 1330 mL. Find the final concentration.",
    ["13.14","11.26","9.38","7.51"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 104×120/1330 = 9.38 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00245', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 123 mL Fe²⁺ sample has concentration 1.08 mol L⁻¹. What volume of 0.123 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["302.4","172.8","259.2","216"],
    ["D"],
    "n(Fe²⁺) = 1.08×123/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.123) = 216 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00246', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 21.6. Calculate its pH.",
    ["-7.6","-6.08","-9.12","-4.56"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 21.6 = -7.600000000000001.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00247', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 125.3 g of product when the theoretical yield is 216 g. Calculate the percentage yield.",
    ["46.4","81.2","69.6","58"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (125.3/216)×100 = 58%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00248', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 218 g of a substance with molar mass 28 g mol⁻¹. How many moles are present?",
    ["9.34","10.9","6.23","7.79"],
    ["D"],
    "n = m/M = 218/28 = 7.79 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00249', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.4 L and concentration 0.6 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.24","5.24","3.24","4.24"],
    ["C"],
    "n = M×V = 0.6×5.4 = 3.24 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00250', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 11.4. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-06","3.98e-12","-1.00e-06","1.00e-06"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻11.4 = 3.98e-12 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00251', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.22 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.18","2.18","5.18","3.18"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.22 = 3.18 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00252', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 105 mol of an ideal gas?",
    ["2822.4","1881.6","3292.8","2352"],
    ["D"],
    "V = n×22.4 = 105×22.4 = 2352 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00253', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 1.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-71.8","-143.59","-119.66","-95.73"],
    ["C"],
    "ΔG° = −nFE° = −1×96500×1.2 J mol⁻¹ = -119.66 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00254', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 67.0% element X (atomic mass 12) and 33.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.71","3.71","4.71","2.71"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (67.0/12)/(33.0/16) = 2.71.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00255', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.3 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["24.26","13.86","17.33","20.79"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (2.3)²/0.3 = 17.33.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00256', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "140 mL of a 105 mol L⁻¹ solution is diluted to a final volume of 1340 mL. Find the final concentration.",
    ["15.36","13.16","8.78","10.97"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 105×140/1340 = 10.97 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00257', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 124 mL Fe²⁺ sample has concentration 1.09 mol L⁻¹. What volume of 0.124 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["305.2","261.6","218","174.4"],
    ["C"],
    "n(Fe²⁺) = 1.09×124/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.124) = 218 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00258', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 21.8. Calculate its pH.",
    ["-4.68","-9.36","-6.24","-7.8"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 21.8 = -7.800000000000001.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00259', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 128.6 g of product when the theoretical yield is 218 g. Calculate the percentage yield.",
    ["70.8","47.2","59","82.6"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (128.6/218)×100 = 59%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00260', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 220 g of a substance with molar mass 30 g mol⁻¹. How many moles are present?",
    ["8.8","7.33","5.87","10.27"],
    ["B"],
    "n = m/M = 220/30 = 7.33 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00261', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.5 L and concentration 0.7 mol L⁻¹. Calculate the amount of solute in moles.",
    ["4.82","3.82","5.82","2.82"],
    ["B"],
    "n = M×V = 0.7×5.5 = 3.82 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00262', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 11.5. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-06","-1.00e-06","3.16e-12","2.00e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻11.5 = 3.16e-12 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00263', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.22 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["2.15","4.15","5.15","3.15"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.22 = 3.15 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00264', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 106 mol of an ideal gas?",
    ["3324.16","2374.4","1899.52","2849.28"],
    ["B"],
    "V = n×22.4 = 106×22.4 = 2374.4 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00265', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 1.2 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-241.25","-289.5","-193","-144.75"],
    ["A"],
    "ΔG° = −nFE° = −2×96500×1.2 J mol⁻¹ = -241.25 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00266', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 67.5% element X (atomic mass 12) and 32.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["1.77","3.77","4.77","2.77"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (67.5/12)/(32.5/16) = 2.77.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00267', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.3 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["52.9","42.32","63.48","74.06"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (2.3)²/0.1 = 52.9.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00268', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "160 mL of a 106 mol L⁻¹ solution is diluted to a final volume of 1350 mL. Find the final concentration.",
    ["12.56","10.05","17.59","15.08"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 106×160/1350 = 12.56 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00269', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 125 mL Fe²⁺ sample has concentration 1.10 mol L⁻¹. What volume of 0.125 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["308","176","264","220"],
    ["D"],
    "n(Fe²⁺) = 1.10×125/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.125) = 220 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00270', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 22.0. Calculate its pH.",
    ["-8","-4.8","-9.6","-6.4"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 22.0 = -8.0.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00271', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 132.0 g of product when the theoretical yield is 220 g. Calculate the percentage yield.",
    ["72","60","48","84"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (132.0/220)×100 = 60%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00272', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 222 g of a substance with molar mass 32 g mol⁻¹. How many moles are present?",
    ["6.94","9.71","8.32","5.55"],
    ["A"],
    "n = m/M = 222/32 = 6.94 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00273', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.5 L and concentration 0.8 mol L⁻¹. Calculate the amount of solute in moles.",
    ["5.4","6.4","4.4","3.4"],
    ["C"],
    "n = M×V = 0.8×5.5 = 4.4 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00274', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 11.600000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["-1.00e-06","1.00e-06","2.51e-12","2.00e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻11.600000000000001 = 2.51e-12 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00275', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.22 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["3.12","4.12","5.12","2.12"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.22 = 3.12 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00276', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 107 mol of an ideal gas?",
    ["2396.8","2876.16","3355.52","1917.44"],
    ["A"],
    "V = n×22.4 = 107×22.4 = 2396.8 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00277', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 1.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-218.86","-364.77","-437.72","-291.82"],
    ["B"],
    "ΔG° = −nFE° = −3×96500×1.3 J mol⁻¹ = -364.77 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00278', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 68.0% element X (atomic mass 12) and 32.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["2.83","1.83","4.83","3.83"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (68.0/12)/(32.0/16) = 2.83.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00279', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.3 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["28.71","35.88","43.06","50.24"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (2.3)²/0.2 = 35.88.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00280', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "180 mL of a 107 mol L⁻¹ solution is diluted to a final volume of 1360 mL. Find the final concentration.",
    ["19.83","11.33","14.16","16.99"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 107×180/1360 = 14.16 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00281', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 126 mL Fe²⁺ sample has concentration 1.11 mol L⁻¹. What volume of 0.126 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["177.6","222","310.8","266.4"],
    ["B"],
    "n(Fe²⁺) = 1.11×126/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.126) = 222 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00282', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 22.200000000000003. Calculate its pH.",
    ["-4.92","-6.56","-9.84","-8.2"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 22.200000000000003 = -8.200000000000003.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00283', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 135.4 g of product when the theoretical yield is 222 g. Calculate the percentage yield.",
    ["61","85.4","73.2","48.8"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (135.4/222)×100 = 61%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00284', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 224 g of a substance with molar mass 34 g mol⁻¹. How many moles are present?",
    ["7.91","9.22","5.27","6.59"],
    ["D"],
    "n = m/M = 224/34 = 6.59 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00285', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.6 L and concentration 0.9 mol L⁻¹. Calculate the amount of solute in moles.",
    ["6","7","5","4"],
    ["C"],
    "n = M×V = 0.9×5.6 = 5 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00286', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 11.700000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-06","2.00e-12","1.00e-06","-1.00e-06"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻11.700000000000001 = 2.00e-12 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00287', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.22 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["5.09","2.09","4.09","3.09"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.22 = 3.09 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00288', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 108 mol of an ideal gas?",
    ["2903.04","2419.2","1935.36","3386.88"],
    ["B"],
    "V = n×22.4 = 108×22.4 = 2419.2 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00289', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 1.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-490.22","-588.26","-392.18","-294.13"],
    ["A"],
    "ΔG° = −nFE° = −4×96500×1.3 J mol⁻¹ = -490.22 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00290', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 68.5% element X (atomic mass 12) and 31.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["3.9","1.9","2.9","4.9"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (68.5/12)/(31.5/16) = 2.9.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00291', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.3 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["32.85","27.38","38.33","21.9"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (2.3)²/0.2 = 27.38.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00292', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "200 mL of a 108 mol L⁻¹ solution is diluted to a final volume of 1370 mL. Find the final concentration.",
    ["22.07","15.77","18.92","12.61"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 108×200/1370 = 15.77 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00293', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 127 mL Fe²⁺ sample has concentration 1.12 mol L⁻¹. What volume of 0.127 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["268.8","179.2","313.6","224"],
    ["D"],
    "n(Fe²⁺) = 1.12×127/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.127) = 224 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00294', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 22.400000000000002. Calculate its pH.",
    ["-10.08","-6.72","-8.4","-5.04"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 22.400000000000002 = -8.400000000000002.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00295', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 138.9 g of product when the theoretical yield is 224 g. Calculate the percentage yield.",
    ["49.6","86.8","62","74.4"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (138.9/224)×100 = 62%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00296', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 226 g of a substance with molar mass 36 g mol⁻¹. How many moles are present?",
    ["7.53","5.02","8.79","6.28"],
    ["D"],
    "n = m/M = 226/36 = 6.28 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00297', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.6 L and concentration 0.1 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.56","-0.44","2.56","1.56"],
    ["A"],
    "n = M×V = 0.1×5.6 = 0.56 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00298', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 11.8. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.58e-12","1.00e-06","2.00e-06","-1.00e-06"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻11.8 = 1.58e-12 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00299', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.23 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["3.07","2.07","5.07","4.07"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.23 = 3.07 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00300', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 109 mol of an ideal gas?",
    ["3418.24","1953.28","2929.92","2441.6"],
    ["D"],
    "V = n×22.4 = 109×22.4 = 2441.6 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00301', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 1.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-148.22","-74.11","-123.52","-98.82"],
    ["C"],
    "ΔG° = −nFE° = −1×96500×1.3 J mol⁻¹ = -123.52 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00302', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 69.0% element X (atomic mass 12) and 31.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["2.97","1.97","3.97","4.97"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (69.0/12)/(31.0/16) = 2.97.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00303', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.4 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["31.19","26.73","22.28","17.82"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (2.4)²/0.2 = 22.28.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00304', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "100 mL of a 109 mol L⁻¹ solution is diluted to a final volume of 1380 mL. Find the final concentration.",
    ["11.06","7.9","6.32","9.48"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 109×100/1380 = 7.9 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00305', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 128 mL Fe²⁺ sample has concentration 1.13 mol L⁻¹. What volume of 0.128 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["180.8","316.4","271.2","226"],
    ["D"],
    "n(Fe²⁺) = 1.13×128/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.128) = 226 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00306', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 22.6. Calculate its pH.",
    ["-10.32","-6.88","-8.6","-5.16"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 22.6 = -8.600000000000001.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00307', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 142.4 g of product when the theoretical yield is 226 g. Calculate the percentage yield.",
    ["63","75.6","50.4","88.2"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (142.4/226)×100 = 63%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00308', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 228 g of a substance with molar mass 38 g mol⁻¹. How many moles are present?",
    ["6","4.8","8.4","7.2"],
    ["A"],
    "n = m/M = 228/38 = 6 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00309', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.7 L and concentration 0.2 mol L⁻¹. Calculate the amount of solute in moles.",
    ["3.13","0.13","1.13","2.13"],
    ["C"],
    "n = M×V = 0.2×5.7 = 1.13 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00310', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 11.9. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-06","-1.00e-06","1.26e-12","2.00e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻11.9 = 1.26e-12 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00311', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.23 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["3.04","4.04","5.04","2.04"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.23 = 3.04 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00312', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 110 mol of an ideal gas?",
    ["3449.6","2956.8","2464","1971.2"],
    ["C"],
    "V = n×22.4 = 110×22.4 = 2464 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00313', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 1.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-149.38","-199.18","-248.97","-298.76"],
    ["C"],
    "ΔG° = −nFE° = −2×96500×1.3 J mol⁻¹ = -248.97 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00314', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 69.5% element X (atomic mass 12) and 30.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["4.04","2.04","3.04","5.04"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (69.5/12)/(30.5/16) = 3.04.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00315', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.4 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["18.88","15.11","26.43","22.66"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (2.4)²/0.3 = 18.88.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00316', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "120 mL of a 110 mol L⁻¹ solution is diluted to a final volume of 1390 mL. Find the final concentration.",
    ["7.6","11.4","9.5","13.29"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 110×120/1390 = 9.5 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00317', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 129 mL Fe²⁺ sample has concentration 1.14 mol L⁻¹. What volume of 0.129 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["319.2","182.4","228","273.6"],
    ["C"],
    "n(Fe²⁺) = 1.14×129/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.129) = 228 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00318', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 22.8. Calculate its pH.",
    ["-8.8","-5.28","-7.04","-10.56"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 22.8 = -8.8.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00319', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 145.9 g of product when the theoretical yield is 228 g. Calculate the percentage yield.",
    ["89.6","76.8","64","51.2"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (145.9/228)×100 = 64%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00320', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 230 g of a substance with molar mass 40 g mol⁻¹. How many moles are present?",
    ["4.6","6.9","8.05","5.75"],
    ["D"],
    "n = m/M = 230/40 = 5.75 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00321', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.7 L and concentration 0.3 mol L⁻¹. Calculate the amount of solute in moles.",
    ["3.71","0.71","2.71","1.71"],
    ["D"],
    "n = M×V = 0.3×5.7 = 1.71 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00322', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 12.0. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-06","-1.00e-06","1.00e-12","1.00e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻12.0 = 1.00e-12 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00323', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.23 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["3.01","2.01","4.01","5.01"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.23 = 3.01 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00324', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 111 mol of an ideal gas?",
    ["3480.96","2983.68","2486.4","1989.12"],
    ["C"],
    "V = n×22.4 = 111×22.4 = 2486.4 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00325', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 1.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-301.08","-376.35","-225.81","-451.62"],
    ["B"],
    "ΔG° = −nFE° = −3×96500×1.3 J mol⁻¹ = -376.35 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00326', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 70.0% element X (atomic mass 12) and 30.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["5.11","2.11","4.11","3.11"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (70.0/12)/(30.0/16) = 3.11.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00327', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.4 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["69.12","80.64","46.08","57.6"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (2.4)²/0.1 = 57.6.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00328', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "140 mL of a 111 mol L⁻¹ solution is diluted to a final volume of 1400 mL. Find the final concentration.",
    ["15.54","8.88","13.32","11.1"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 111×140/1400 = 11.1 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00329', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 130 mL Fe²⁺ sample has concentration 1.15 mol L⁻¹. What volume of 0.130 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["184","230","276","322"],
    ["B"],
    "n(Fe²⁺) = 1.15×130/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.130) = 230 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00330', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 23.0. Calculate its pH.",
    ["-10.8","-5.4","-7.2","-9"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 23.0 = -9.0.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00331', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 149.5 g of product when the theoretical yield is 230 g. Calculate the percentage yield.",
    ["78","52","65","91"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (149.5/230)×100 = 65%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00332', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 232 g of a substance with molar mass 42 g mol⁻¹. How many moles are present?",
    ["5.52","6.63","4.42","7.73"],
    ["A"],
    "n = m/M = 232/42 = 5.52 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00333', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.8 L and concentration 0.4 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.3","3.3","1.3","4.3"],
    ["A"],
    "n = M×V = 0.4×5.8 = 2.3 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00334', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 12.100000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-06","7.94e-13","-1.00e-06","1.00e-06"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻12.100000000000001 = 7.94e-13 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00335', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.23 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["1.99","3.99","2.99","4.99"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.23 = 2.99 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00336', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 112 mol of an ideal gas?",
    ["2007.04","3512.32","3010.56","2508.8"],
    ["D"],
    "V = n×22.4 = 112×22.4 = 2508.8 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00337', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 1.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-404.53","-303.4","-505.66","-606.79"],
    ["C"],
    "ΔG° = −nFE° = −4×96500×1.3 J mol⁻¹ = -505.66 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00338', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 70.5% element X (atomic mass 12) and 29.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["4.19","5.19","3.19","2.19"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (70.5/12)/(29.5/16) = 3.19.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00339', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.4 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["54.66","31.23","46.85","39.04"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (2.4)²/0.2 = 39.04.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00340', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "160 mL of a 112 mol L⁻¹ solution is diluted to a final volume of 1410 mL. Find the final concentration.",
    ["17.79","12.71","10.17","15.25"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 112×160/1410 = 12.71 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00341', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 131 mL Fe²⁺ sample has concentration 1.16 mol L⁻¹. What volume of 0.131 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["185.6","324.8","278.4","232"],
    ["D"],
    "n(Fe²⁺) = 1.16×131/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.131) = 232 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00342', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 23.200000000000003. Calculate its pH.",
    ["-5.52","-7.36","-11.04","-9.2"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 23.200000000000003 = -9.200000000000003.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00343', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 153.1 g of product when the theoretical yield is 232 g. Calculate the percentage yield.",
    ["66","92.4","52.8","79.2"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (153.1/232)×100 = 66%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00344', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 234 g of a substance with molar mass 44 g mol⁻¹. How many moles are present?",
    ["4.25","7.45","6.38","5.32"],
    ["D"],
    "n = m/M = 234/44 = 5.32 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00345', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.8 L and concentration 0.5 mol L⁻¹. Calculate the amount of solute in moles.",
    ["3.9","1.9","2.9","4.9"],
    ["C"],
    "n = M×V = 0.5×5.8 = 2.9 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00346', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 12.200000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-06","6.31e-13","-1.00e-06","1.00e-06"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻12.200000000000001 = 6.31e-13 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00347', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.23 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["3.96","4.96","2.96","1.96"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.23 = 2.96 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00348', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 113 mol of an ideal gas?",
    ["2024.96","3543.68","2531.2","3037.44"],
    ["C"],
    "V = n×22.4 = 113×22.4 = 2531.2 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00349', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 1.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-76.43","-127.38","-152.86","-101.9"],
    ["B"],
    "ΔG° = −nFE° = −1×96500×1.3 J mol⁻¹ = -127.38 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00350', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 71.0% element X (atomic mass 12) and 29.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["5.26","3.26","2.26","4.26"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (71.0/12)/(29.0/16) = 3.26.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00351', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.4 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["41.68","29.77","35.72","23.81"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (2.4)²/0.2 = 29.77.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00352', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "180 mL of a 113 mol L⁻¹ solution is diluted to a final volume of 1420 mL. Find the final concentration.",
    ["20.05","17.19","14.32","11.46"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 113×180/1420 = 14.32 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00353', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 132 mL Fe²⁺ sample has concentration 1.17 mol L⁻¹. What volume of 0.132 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["327.6","187.2","234","280.8"],
    ["C"],
    "n(Fe²⁺) = 1.17×132/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.132) = 234 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00354', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 23.400000000000002. Calculate its pH.",
    ["-11.28","-5.64","-7.52","-9.4"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 23.400000000000002 = -9.400000000000002.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00355', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 156.8 g of product when the theoretical yield is 234 g. Calculate the percentage yield.",
    ["80.4","67","93.8","53.6"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (156.8/234)×100 = 67%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00356', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 236 g of a substance with molar mass 46 g mol⁻¹. How many moles are present?",
    ["7.18","6.16","4.1","5.13"],
    ["D"],
    "n = m/M = 236/46 = 5.13 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00357', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.9 L and concentration 0.6 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.51","4.51","5.51","3.51"],
    ["D"],
    "n = M×V = 0.6×5.9 = 3.51 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00358', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 12.3. What is its hydrogen ion concentration in mol L⁻¹?",
    ["5.01e-13","2.00e-06","1.00e-06","-1.00e-06"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻12.3 = 5.01e-13 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00359', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.24 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["2.94","4.94","1.94","3.94"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.24 = 2.94 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00360', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 114 mol of an ideal gas?",
    ["2553.6","2042.88","3575.04","3064.32"],
    ["A"],
    "V = n×22.4 = 114×22.4 = 2553.6 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00361', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 1.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-154.01","-308.03","-205.35","-256.69"],
    ["D"],
    "ΔG° = −nFE° = −2×96500×1.3 J mol⁻¹ = -256.69 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00362', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 71.5% element X (atomic mass 12) and 28.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["3.35","5.35","2.35","4.35"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (71.5/12)/(28.5/16) = 3.35.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00363', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.5 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["19.37","33.89","29.05","24.21"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (2.5)²/0.2 = 24.21.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00364', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "200 mL of a 114 mol L⁻¹ solution is diluted to a final volume of 1430 mL. Find the final concentration.",
    ["22.32","12.76","15.94","19.13"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 114×200/1430 = 15.94 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00365', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 133 mL Fe²⁺ sample has concentration 1.18 mol L⁻¹. What volume of 0.133 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["283.2","188.8","236","330.4"],
    ["C"],
    "n(Fe²⁺) = 1.18×133/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.133) = 236 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00366', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 23.6. Calculate its pH.",
    ["-7.68","-5.76","-9.6","-11.52"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 23.6 = -9.600000000000001.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00367', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 160.5 g of product when the theoretical yield is 236 g. Calculate the percentage yield.",
    ["95.2","81.6","68","54.4"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (160.5/236)×100 = 68%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00368', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 238 g of a substance with molar mass 48 g mol⁻¹. How many moles are present?",
    ["5.96","6.96","4.96","3.96"],
    ["C"],
    "n = m/M = 238/48 = 4.96 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00369', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 5.9 L and concentration 0.7 mol L⁻¹. Calculate the amount of solute in moles.",
    ["6.13","3.13","5.13","4.13"],
    ["D"],
    "n = M×V = 0.7×5.9 = 4.13 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00370', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 12.4. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-06","-1.00e-06","1.00e-06","3.98e-13"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻12.4 = 3.98e-13 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00371', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.24 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["3.91","2.91","4.91","1.91"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.24 = 2.91 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00372', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 115 mol of an ideal gas?",
    ["2060.8","3606.4","3091.2","2576"],
    ["D"],
    "V = n×22.4 = 115×22.4 = 2576 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00373', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 1.3 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-232.76","-465.52","-310.34","-387.93"],
    ["D"],
    "ΔG° = −nFE° = −3×96500×1.3 J mol⁻¹ = -387.93 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00374', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 72.0% element X (atomic mass 12) and 28.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["3.43","4.43","2.43","5.43"],
    ["A"],
    "n(X)/n(Y) = (x/12)/(y/16) = (72.0/12)/(28.0/16) = 3.43.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00375', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.5 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["16.4","20.5","28.7","24.6"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (2.5)²/0.3 = 20.5.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00376', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "100 mL of a 115 mol L⁻¹ solution is diluted to a final volume of 1440 mL. Find the final concentration.",
    ["7.99","9.58","11.18","6.39"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 115×100/1440 = 7.99 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00377', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 134 mL Fe²⁺ sample has concentration 1.19 mol L⁻¹. What volume of 0.134 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["190.4","285.6","333.2","238"],
    ["D"],
    "n(Fe²⁺) = 1.19×134/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.134) = 238 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00378', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 23.8. Calculate its pH.",
    ["-9.8","-11.76","-7.84","-5.88"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 23.8 = -9.8.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00379', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 164.2 g of product when the theoretical yield is 238 g. Calculate the percentage yield.",
    ["69","55.2","82.8","96.6"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (164.2/238)×100 = 69%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00380', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 240 g of a substance with molar mass 50 g mol⁻¹. How many moles are present?",
    ["6.8","4.8","5.8","3.8"],
    ["B"],
    "n = m/M = 240/50 = 4.8 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00381', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 6.0 L and concentration 0.8 mol L⁻¹. Calculate the amount of solute in moles.",
    ["3.76","6.76","5.76","4.76"],
    ["D"],
    "n = M×V = 0.8×6.0 = 4.76 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00382', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 12.5. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-06","3.16e-13","-1.00e-06","2.00e-06"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻12.5 = 3.16e-13 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00383', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.24 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["2.89","3.89","1.89","4.89"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.24 = 2.89 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00384', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 116 mol of an ideal gas?",
    ["3637.76","2598.4","2078.72","3118.08"],
    ["B"],
    "V = n×22.4 = 116×22.4 = 2598.4 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00385', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 1.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-625.32","-521.1","-416.88","-312.66"],
    ["B"],
    "ΔG° = −nFE° = −4×96500×1.4 J mol⁻¹ = -521.1 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00386', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 72.5% element X (atomic mass 12) and 27.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["4.52","2.52","3.52","5.52"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (72.5/12)/(27.5/16) = 3.52.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00387', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.5 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["62.5","75","50","87.5"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (2.5)²/0.1 = 62.5.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00388', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "120 mL of a 116 mol L⁻¹ solution is diluted to a final volume of 1450 mL. Find the final concentration.",
    ["13.44","7.68","11.52","9.6"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 116×120/1450 = 9.6 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00389', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 135 mL Fe²⁺ sample has concentration 1.20 mol L⁻¹. What volume of 0.135 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["336","240","288","192"],
    ["B"],
    "n(Fe²⁺) = 1.20×135/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.135) = 240 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00390', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 24.0. Calculate its pH.",
    ["-6","-12","-10","-8"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 24.0 = -10.0.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00391', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 168.0 g of product when the theoretical yield is 240 g. Calculate the percentage yield.",
    ["56","84","98","70"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (168.0/240)×100 = 70%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00392', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 242 g of a substance with molar mass 52 g mol⁻¹. How many moles are present?",
    ["4.65","5.65","6.65","3.65"],
    ["A"],
    "n = m/M = 242/52 = 4.65 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00393', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 6.0 L and concentration 0.9 mol L⁻¹. Calculate the amount of solute in moles.",
    ["6.48","7.56","4.32","5.4"],
    ["D"],
    "n = M×V = 0.9×6.0 = 5.4 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00394', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 12.600000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-06","2.51e-13","1.00e-06","-1.00e-06"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻12.600000000000001 = 2.51e-13 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00395', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.24 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.86","1.86","2.86","3.86"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.24 = 2.86 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00396', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 117 mol of an ideal gas?",
    ["3144.96","2096.64","3669.12","2620.8"],
    ["D"],
    "V = n×22.4 = 117×22.4 = 2620.8 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00397', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 1.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-104.99","-78.74","-131.24","-157.49"],
    ["C"],
    "ΔG° = −nFE° = −1×96500×1.4 J mol⁻¹ = -131.24 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00398', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 73.0% element X (atomic mass 12) and 27.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["4.6","5.6","3.6","2.6"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (73.0/12)/(27.0/16) = 3.6.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00399', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.5 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["50.8","33.87","59.27","42.34"],
    ["D"],
    "Kc = [NO₂]²/[N₂O₄] = (2.5)²/0.2 = 42.34.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00400', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "140 mL of a 117 mol L⁻¹ solution is diluted to a final volume of 1460 mL. Find the final concentration.",
    ["8.98","15.71","11.22","13.46"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 117×140/1460 = 11.22 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00401', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 136 mL Fe²⁺ sample has concentration 1.21 mol L⁻¹. What volume of 0.136 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["242","338.8","193.6","290.4"],
    ["A"],
    "n(Fe²⁺) = 1.21×136/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.136) = 242 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00402', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 24.200000000000003. Calculate its pH.",
    ["-6.12","-10.2","-12.24","-8.16"],
    ["B"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 24.200000000000003 = -10.200000000000003.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00403', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 171.8 g of product when the theoretical yield is 242 g. Calculate the percentage yield.",
    ["85.2","99.4","71","56.8"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (171.8/242)×100 = 71%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00404', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 244 g of a substance with molar mass 54 g mol⁻¹. How many moles are present?",
    ["3.52","6.52","4.52","5.52"],
    ["C"],
    "n = m/M = 244/54 = 4.52 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00405', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 6.1 L and concentration 0.1 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.6","0.61","-0.39","2.6"],
    ["B"],
    "n = M×V = 0.1×6.1 = 0.61 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00406', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 12.700000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["-1.00e-06","2.00e-06","1.00e-06","2.00e-13"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻12.700000000000001 = 2.00e-13 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00407', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.24 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["2.84","3.84","4.84","1.84"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.24 = 2.84 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00408', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 118 mol of an ideal gas?",
    ["2643.2","3700.48","3171.84","2114.56"],
    ["A"],
    "V = n×22.4 = 118×22.4 = 2643.2 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00409', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 1.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-158.65","-211.53","-317.29","-264.41"],
    ["D"],
    "ΔG° = −nFE° = −2×96500×1.4 J mol⁻¹ = -264.41 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00410', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 73.5% element X (atomic mass 12) and 26.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["4.7","3.7","5.7","2.7"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (73.5/12)/(26.5/16) = 3.7.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00411', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.5 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["38.71","32.26","25.81","45.16"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (2.5)²/0.2 = 32.26.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00412', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "160 mL of a 118 mol L⁻¹ solution is diluted to a final volume of 1470 mL. Find the final concentration.",
    ["17.98","10.27","12.84","15.41"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 118×160/1470 = 12.84 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00413', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 137 mL Fe²⁺ sample has concentration 1.22 mol L⁻¹. What volume of 0.137 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["292.8","341.6","195.2","244"],
    ["D"],
    "n(Fe²⁺) = 1.22×137/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.137) = 244 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00414', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 24.400000000000002. Calculate its pH.",
    ["-8.32","-6.24","-12.48","-10.4"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 24.400000000000002 = -10.400000000000002.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00415', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 175.7 g of product when the theoretical yield is 244 g. Calculate the percentage yield.",
    ["100.8","86.4","57.6","72"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (175.7/244)×100 = 72%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00416', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 246 g of a substance with molar mass 56 g mol⁻¹. How many moles are present?",
    ["5.39","4.39","3.39","6.39"],
    ["B"],
    "n = m/M = 246/56 = 4.39 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00417', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 6.1 L and concentration 0.2 mol L⁻¹. Calculate the amount of solute in moles.",
    ["0.22","1.22","3.22","2.22"],
    ["B"],
    "n = M×V = 0.2×6.1 = 1.22 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00418', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 12.8. What is its hydrogen ion concentration in mol L⁻¹?",
    ["-1.00e-06","2.00e-06","1.00e-06","1.58e-13"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻12.8 = 1.58e-13 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00419', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.25 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["2.82","3.82","1.82","4.82"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.25 = 2.82 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00420', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 119 mol of an ideal gas?",
    ["2665.6","3731.84","2132.48","3198.72"],
    ["A"],
    "V = n×22.4 = 119×22.4 = 2665.6 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00421', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 1.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-319.61","-479.41","-239.71","-399.51"],
    ["D"],
    "ΔG° = −nFE° = −3×96500×1.4 J mol⁻¹ = -399.51 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00422', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 74.0% element X (atomic mass 12) and 26.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["4.79","3.79","2.79","5.79"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (74.0/12)/(26.0/16) = 3.79.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00423', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.6 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["26.21","20.97","36.7","31.46"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (2.6)²/0.2 = 26.21.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00424', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "180 mL of a 119 mol L⁻¹ solution is diluted to a final volume of 1480 mL. Find the final concentration.",
    ["20.26","17.37","14.47","11.58"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 119×180/1480 = 14.47 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00425', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 138 mL Fe²⁺ sample has concentration 1.23 mol L⁻¹. What volume of 0.138 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["196.8","246","295.2","344.4"],
    ["B"],
    "n(Fe²⁺) = 1.23×138/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.138) = 246 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00426', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 24.6. Calculate its pH.",
    ["-12.72","-6.36","-10.6","-8.48"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 24.6 = -10.600000000000001.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00427', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 179.6 g of product when the theoretical yield is 246 g. Calculate the percentage yield.",
    ["73","87.6","102.2","58.4"],
    ["A"],
    "% yield = (actual/theoretical)×100 = (179.6/246)×100 = 73%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00428', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 248 g of a substance with molar mass 58 g mol⁻¹. How many moles are present?",
    ["6.28","5.28","3.28","4.28"],
    ["D"],
    "n = m/M = 248/58 = 4.28 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00429', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 6.2 L and concentration 0.3 mol L⁻¹. Calculate the amount of solute in moles.",
    ["2.85","0.85","3.85","1.85"],
    ["D"],
    "n = M×V = 0.3×6.2 = 1.85 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00430', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 12.9. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-06","1.26e-13","-1.00e-06","1.00e-06"],
    ["B"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻12.9 = 1.26e-13 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00431', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.25 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["3.79","1.79","4.79","2.79"],
    ["D"],
    "t₁/₂ = 0.693/k = 0.693/0.25 = 2.79 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00432', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 120 mol of an ideal gas?",
    ["3225.6","2150.4","2688","3763.2"],
    ["C"],
    "V = n×22.4 = 120×22.4 = 2688 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00433', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 1.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-643.85","-429.23","-536.54","-321.92"],
    ["C"],
    "ΔG° = −nFE° = −4×96500×1.4 J mol⁻¹ = -536.54 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00434', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 74.5% element X (atomic mass 12) and 25.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["5.9","2.9","4.9","3.9"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (74.5/12)/(25.5/16) = 3.9.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00435', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.6 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["22.19","31.06","17.75","26.63"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (2.6)²/0.3 = 22.19.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00436', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "200 mL of a 120 mol L⁻¹ solution is diluted to a final volume of 1490 mL. Find the final concentration.",
    ["16.11","19.33","22.55","12.89"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 120×200/1490 = 16.11 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00437', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 139 mL Fe²⁺ sample has concentration 1.24 mol L⁻¹. What volume of 0.139 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["198.4","297.6","347.2","248"],
    ["D"],
    "n(Fe²⁺) = 1.24×139/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.139) = 248 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00438', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 24.8. Calculate its pH.",
    ["-10.8","-8.64","-12.96","-6.48"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 24.8 = -10.8.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00439', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 183.5 g of product when the theoretical yield is 248 g. Calculate the percentage yield.",
    ["88.8","59.2","103.6","74"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (183.5/248)×100 = 74%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00440', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 250 g of a substance with molar mass 20 g mol⁻¹. How many moles are present?",
    ["10","12.5","15","17.5"],
    ["B"],
    "n = m/M = 250/20 = 12.5 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00441', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 6.2 L and concentration 0.4 mol L⁻¹. Calculate the amount of solute in moles.",
    ["1.48","2.48","3.48","4.48"],
    ["B"],
    "n = M×V = 0.4×6.2 = 2.48 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00442', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 13.0. What is its hydrogen ion concentration in mol L⁻¹?",
    ["-1.00e-06","1.00e-06","2.00e-06","1.00e-13"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻13.0 = 1.00e-13 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00443', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.25 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["1.77","3.77","2.77","4.77"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.25 = 2.77 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00444', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 121 mol of an ideal gas?",
    ["3794.56","2710.4","3252.48","2168.32"],
    ["B"],
    "V = n×22.4 = 121×22.4 = 2710.4 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00445', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 1.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-108.08","-162.12","-81.06","-135.1"],
    ["D"],
    "ΔG° = −nFE° = −1×96500×1.4 J mol⁻¹ = -135.1 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00446', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 75.0% element X (atomic mass 12) and 25.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["6","3","4","5"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (75.0/12)/(25.0/16) = 4.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00447', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.6 M and [N₂O₄] = 0.1 M. Find Kc.",
    ["54.08","67.6","94.64","81.12"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (2.6)²/0.1 = 67.6.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00448', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "100 mL of a 121 mol L⁻¹ solution is diluted to a final volume of 1500 mL. Find the final concentration.",
    ["11.29","9.68","8.07","6.45"],
    ["C"],
    "Use M₁V₁ = M₂V₂. M₂ = 121×100/1500 = 8.07 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00449', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 140 mL Fe²⁺ sample has concentration 1.25 mol L⁻¹. What volume of 0.140 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["350","250","200","300"],
    ["B"],
    "n(Fe²⁺) = 1.25×140/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.140) = 250 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00450', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 25.0. Calculate its pH.",
    ["-6.6","-8.8","-13.2","-11"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 25.0 = -11.0.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00451', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 187.5 g of product when the theoretical yield is 250 g. Calculate the percentage yield.",
    ["90","75","60","105"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (187.5/250)×100 = 75%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00452', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 252 g of a substance with molar mass 22 g mol⁻¹. How many moles are present?",
    ["11.45","16.04","9.16","13.75"],
    ["A"],
    "n = m/M = 252/22 = 11.45 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00453', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 6.3 L and concentration 0.5 mol L⁻¹. Calculate the amount of solute in moles.",
    ["4.12","3.13","5.12","2.13"],
    ["B"],
    "n = M×V = 0.5×6.3 = 3.13 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00454', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 13.100000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["7.94e-14","1.00e-06","2.00e-06","-1.00e-06"],
    ["A"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻13.100000000000001 = 7.94e-14 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00455', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.25 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["1.75","4.75","2.75","3.75"],
    ["C"],
    "t₁/₂ = 0.693/k = 0.693/0.25 = 2.75 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00456', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 122 mol of an ideal gas?",
    ["3825.92","2186.24","2732.8","3279.36"],
    ["C"],
    "V = n×22.4 = 122×22.4 = 2732.8 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00457', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 2 mol of electrons, E°cell = 1.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-326.56","-272.13","-217.7","-163.28"],
    ["B"],
    "ΔG° = −nFE° = −2×96500×1.4 J mol⁻¹ = -272.13 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00458', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 75.5% element X (atomic mass 12) and 24.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["6.11","4.11","5.11","3.11"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (75.5/12)/(24.5/16) = 4.11.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00459', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.6 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["64.07","54.92","45.76","36.61"],
    ["C"],
    "Kc = [NO₂]²/[N₂O₄] = (2.6)²/0.2 = 45.76.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00460', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "120 mL of a 122 mol L⁻¹ solution is diluted to a final volume of 1510 mL. Find the final concentration.",
    ["9.7","7.76","13.57","11.63"],
    ["A"],
    "Use M₁V₁ = M₂V₂. M₂ = 122×120/1510 = 9.7 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00461', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 141 mL Fe²⁺ sample has concentration 1.26 mol L⁻¹. What volume of 0.141 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["352.8","302.4","201.6","252"],
    ["D"],
    "n(Fe²⁺) = 1.26×141/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.141) = 252 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00462', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 25.200000000000003. Calculate its pH.",
    ["-6.72","-13.44","-8.96","-11.2"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 25.200000000000003 = -11.200000000000003.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00463', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 191.5 g of product when the theoretical yield is 252 g. Calculate the percentage yield.",
    ["60.8","91.2","76","106.4"],
    ["C"],
    "% yield = (actual/theoretical)×100 = (191.5/252)×100 = 76%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00464', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 254 g of a substance with molar mass 24 g mol⁻¹. How many moles are present?",
    ["12.7","10.58","14.82","8.47"],
    ["B"],
    "n = m/M = 254/24 = 10.58 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00465', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 6.3 L and concentration 0.6 mol L⁻¹. Calculate the amount of solute in moles.",
    ["4.78","5.78","3.78","2.78"],
    ["C"],
    "n = M×V = 0.6×6.3 = 3.78 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00466', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 13.200000000000001. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-06","1.00e-06","6.31e-14","-1.00e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻13.200000000000001 = 6.31e-14 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00467', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.25 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["2.73","1.73","3.73","4.73"],
    ["A"],
    "t₁/₂ = 0.693/k = 0.693/0.25 = 2.73 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00468', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 123 mol of an ideal gas?",
    ["3857.28","2755.2","2204.16","3306.24"],
    ["B"],
    "V = n×22.4 = 123×22.4 = 2755.2 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00469', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 3 mol of electrons, E°cell = 1.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-328.87","-246.65","-411.09","-493.31"],
    ["C"],
    "ΔG° = −nFE° = −3×96500×1.4 J mol⁻¹ = -411.09 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00470', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 76.0% element X (atomic mass 12) and 24.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["6.22","5.22","3.22","4.22"],
    ["D"],
    "n(X)/n(Y) = (x/12)/(y/16) = (76.0/12)/(24.0/16) = 4.22.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00471', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.6 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["34.85","27.88","48.79","41.82"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (2.6)²/0.2 = 34.85.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00472', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "140 mL of a 123 mol L⁻¹ solution is diluted to a final volume of 1520 mL. Find the final concentration.",
    ["9.06","11.33","13.59","15.86"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 123×140/1520 = 11.33 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00473', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 142 mL Fe²⁺ sample has concentration 1.27 mol L⁻¹. What volume of 0.142 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["203.2","304.8","355.6","254"],
    ["D"],
    "n(Fe²⁺) = 1.27×142/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.142) = 254 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00474', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 25.400000000000002. Calculate its pH.",
    ["-11.4","-6.84","-9.12","-13.68"],
    ["A"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 25.400000000000002 = -11.400000000000002.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00475', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 195.6 g of product when the theoretical yield is 254 g. Calculate the percentage yield.",
    ["107.8","61.6","92.4","77"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (195.6/254)×100 = 77%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00476', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 256 g of a substance with molar mass 26 g mol⁻¹. How many moles are present?",
    ["7.88","11.82","13.78","9.85"],
    ["D"],
    "n = m/M = 256/26 = 9.85 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00477', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 6.4 L and concentration 0.7 mol L⁻¹. Calculate the amount of solute in moles.",
    ["3.45","4.45","5.45","6.45"],
    ["B"],
    "n = M×V = 0.7×6.4 = 4.45 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00478', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 13.3. What is its hydrogen ion concentration in mol L⁻¹?",
    ["1.00e-06","2.00e-06","5.01e-14","-1.00e-06"],
    ["C"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻13.3 = 5.01e-14 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00479', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.26 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["4.71","2.71","1.71","3.71"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.26 = 2.71 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00480', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 124 mol of an ideal gas?",
    ["2222.08","3888.64","2777.6","3333.12"],
    ["C"],
    "V = n×22.4 = 124×22.4 = 2777.6 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00481', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 4 mol of electrons, E°cell = 1.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-551.98","-662.38","-331.19","-441.58"],
    ["A"],
    "ΔG° = −nFE° = −4×96500×1.4 J mol⁻¹ = -551.98 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00482', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 76.5% element X (atomic mass 12) and 23.5% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["6.34","4.34","3.34","5.34"],
    ["B"],
    "n(X)/n(Y) = (x/12)/(y/16) = (76.5/12)/(23.5/16) = 4.34.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00483', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.7 M and [N₂O₄] = 0.2 M. Find Kc.",
    ["28.3","33.96","22.64","39.62"],
    ["A"],
    "Kc = [NO₂]²/[N₂O₄] = (2.7)²/0.2 = 28.3.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00484', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "160 mL of a 124 mol L⁻¹ solution is diluted to a final volume of 1530 mL. Find the final concentration.",
    ["15.56","12.97","10.37","18.15"],
    ["B"],
    "Use M₁V₁ = M₂V₂. M₂ = 124×160/1530 = 12.97 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00485', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 143 mL Fe²⁺ sample has concentration 1.28 mol L⁻¹. What volume of 0.143 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["358.4","204.8","307.2","256"],
    ["D"],
    "n(Fe²⁺) = 1.28×143/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.143) = 256 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00486', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 25.6. Calculate its pH.",
    ["-13.92","-6.96","-9.28","-11.6"],
    ["D"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 25.6 = -11.600000000000001.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00487', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 199.7 g of product when the theoretical yield is 256 g. Calculate the percentage yield.",
    ["109.2","78","62.4","93.6"],
    ["B"],
    "% yield = (actual/theoretical)×100 = (199.7/256)×100 = 78%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00488', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 258 g of a substance with molar mass 28 g mol⁻¹. How many moles are present?",
    ["9.21","11.06","7.37","12.9"],
    ["A"],
    "n = m/M = 258/28 = 9.21 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00489', 'Chemistry', 'Class 11', 'Solutions', 'Molarity', 'Hard', 'single_correct',
    "A solution has volume 6.4 L and concentration 0.8 mol L⁻¹. Calculate the amount of solute in moles.",
    ["5.12","6.14","7.17","4.1"],
    ["A"],
    "n = M×V = 0.8×6.4 = 5.12 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:molarity","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00490', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and hydrogen ion concentration', 'Hard', 'single_correct',
    "A strong monoprotic acid solution has pH 13.4. What is its hydrogen ion concentration in mol L⁻¹?",
    ["2.00e-06","-1.00e-06","1.00e-06","3.98e-14"],
    ["D"],
    "[H⁺] = 10⁻ᵖᴴ = 10⁻13.4 = 3.98e-14 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_hydrogen_ion_concentration","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00491', 'Chemistry', 'Class 11', 'Chemical Kinetics', 'First-order half-life', 'Hard', 'single_correct',
    "A first-order reaction has rate constant 0.26 min⁻¹. Calculate its half-life in minutes. Use ln 2 = 0.693.",
    ["1.69","2.69","4.69","3.69"],
    ["B"],
    "t₁/₂ = 0.693/k = 0.693/0.26 = 2.69 min.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:chemical_kinetics","topic:first-order_half-life","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00492', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Molar volume at STP', 'Hard', 'single_correct',
    "Assuming the textbook molar volume of 22.4 L mol⁻¹ at STP, what volume is occupied by 125 mol of an ideal gas?",
    ["2240","2800","3920","3360"],
    ["B"],
    "V = n×22.4 = 125×22.4 = 2800 L.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:molar_volume_at_stp","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00493', 'Chemistry', 'Class 11', 'Electrochemistry', 'Gibbs energy and cell potential', 'Hard', 'single_correct',
    "For a cell reaction involving 1 mol of electrons, E°cell = 1.4 V. Using F = 96500 C mol⁻¹, calculate ΔG° in kJ mol⁻¹.",
    ["-138.96","-83.38","-111.17","-166.75"],
    ["A"],
    "ΔG° = −nFE° = −1×96500×1.4 J mol⁻¹ = -138.96 kJ mol⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:electrochemistry","topic:gibbs_energy_and_cell_potential","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00494', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Empirical composition', 'Hard', 'single_correct',
    "A binary compound contains 77.0% element X (atomic mass 12) and 23.0% element Y (atomic mass 16) by mass. What is the mole ratio n(X)/n(Y) in a 100 g sample?",
    ["5.46","6.46","4.46","3.46"],
    ["C"],
    "n(X)/n(Y) = (x/12)/(y/16) = (77.0/12)/(23.0/16) = 4.46.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:empirical_composition","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00495', 'Chemistry', 'Class 11', 'Equilibrium', 'Equilibrium constant Kc', 'Hard', 'single_correct',
    "For N₂O₄(g) ⇌ 2NO₂(g), equilibrium concentrations are [NO₂] = 2.7 M and [N₂O₄] = 0.3 M. Find Kc.",
    ["33.52","23.94","28.73","19.15"],
    ["B"],
    "Kc = [NO₂]²/[N₂O₄] = (2.7)²/0.3 = 23.94.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:equilibrium_constant_kc","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00496', 'Chemistry', 'Class 11', 'Solutions', 'Dilution', 'Hard', 'single_correct',
    "180 mL of a 125 mol L⁻¹ solution is diluted to a final volume of 1540 mL. Find the final concentration.",
    ["11.69","17.53","20.45","14.61"],
    ["D"],
    "Use M₁V₁ = M₂V₂. M₂ = 125×180/1540 = 14.61 mol L⁻¹.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:solutions","topic:dilution","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00497', 'Chemistry', 'Class 11', 'Redox Reactions', 'Redox titration stoichiometry', 'Hard', 'single_correct',
    "In acidic medium, MnO₄⁻ oxidises Fe²⁺ according to the 1:5 mole ratio. A 144 mL Fe²⁺ sample has concentration 1.29 mol L⁻¹. What volume of 0.144 mol L⁻¹ KMnO₄ is required for complete reaction?",
    ["361.2","206.4","258","309.6"],
    ["C"],
    "n(Fe²⁺) = 1.29×144/1000 mol. Since 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺, V(KMnO₄) = n(Fe²⁺)/(5×0.144) = 258 mL.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:redox_reactions","topic:redox_titration_stoichiometry","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00498', 'Chemistry', 'Class 11', 'Equilibrium', 'pH and pOH', 'Hard', 'single_correct',
    "At 25 °C, a solution has pOH = 25.8. Calculate its pH.",
    ["-14.16","-9.44","-11.8","-7.08"],
    ["C"],
    "At 25 °C, pH + pOH = 14, so pH = 14 − 25.8 = -11.8.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:equilibrium","topic:ph_and_poh","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00499', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Percentage yield', 'Hard', 'single_correct',
    "A reaction produces 203.8 g of product when the theoretical yield is 258 g. Calculate the percentage yield.",
    ["63.2","110.6","94.8","79"],
    ["D"],
    "% yield = (actual/theoretical)×100 = (203.8/258)×100 = 79%.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:percentage_yield","difficulty:hard","format:single_correct"]
  );

  q('HARD-CHE-00500', 'Chemistry', 'Class 11', 'Some Basic Concepts of Chemistry', 'Mole concept', 'Hard', 'single_correct',
    "A sample contains 260 g of a substance with molar mass 30 g mol⁻¹. How many moles are present?",
    ["6.93","8.67","12.13","10.4"],
    ["B"],
    "n = m/M = 260/30 = 8.67 mol.",
    ["exam:jee_advanced_pattern","subject:chemistry","chapter:some_basic_concepts_of_chemistry","topic:mole_concept","difficulty:hard","format:single_correct"]
  );

  window.__JEE_CLASS11_ADDITIONAL_CHEMISTRY__ = QS;
  console.log('Chemistry questions loaded:', QS.length);
})();

  q('GEN-CHE-SOLUTIONS-0001', 'Chemistry', 'Class 11', 'solutions', 'Henry\'s law', 'Easy', 'single_correct',
    [],
    ["71.07","123.67","128.02","116.65"],
    ["B"],
    "Using ΔTb = iKbm: Apply the formula ΔTb = iKbm with the given values.",
    ["Henry\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0002', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Easy', 'single_correct',
    [],
    ["22.56","19.68","41.68","43.80"],
    ["A"],
    "Using π = iCRT: Apply the formula π = iCRT with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0003', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Medium', 'single_correct',
    [],
    ["28.51","21.13","38.41","51.23"],
    ["A"],
    "Using ΔTb = iKbm: Apply the formula ΔTb = iKbm with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0004', 'Chemistry', 'Class 11', 'solutions', 'Colligative properties', 'Easy', 'single_correct',
    [],
    ["34.21","30.98","52.35","20.81"],
    ["D"],
    "Using π = iCRT: Apply the formula π = iCRT with the given values.",
    ["Colligative properties","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0005', 'Chemistry', 'Class 11', 'solutions', 'Raoult\'s law', 'Hard', 'single_correct',
    [],
    ["11.54","22.89","11.47","18.11"],
    ["C"],
    "Using π = iCRT: Apply the formula π = iCRT with the given values.",
    ["Raoult\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0006', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Medium', 'single_correct',
    [],
    ["46.10","54.72","71.49","72.82"],
    ["A"],
    "Using ΔTf = iKfm: Apply the formula ΔTf = iKfm with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0007', 'Chemistry', 'Class 11', 'solutions', 'Henry\'s law', 'Easy', 'single_correct',
    [],
    ["62.64","85.25","90.00","60.32"],
    ["C"],
    "Using ΔTf = iKfm: Apply the formula ΔTf = iKfm with the given values.",
    ["Henry\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0008', 'Chemistry', 'Class 11', 'solutions', 'Henry\'s law', 'Hard', 'single_correct',
    [],
    ["71.28","39.44","106.24","67.95"],
    ["B"],
    "Using ΔTb = iKbm: Apply the formula ΔTb = iKbm with the given values.",
    ["Henry\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0009', 'Chemistry', 'Class 11', 'solutions', 'Colligative properties', 'Medium', 'single_correct',
    [],
    ["13.86","18.10","22.25","11.37"],
    ["A"],
    "Using ΔTb = iKbm: Apply the formula ΔTb = iKbm with the given values.",
    ["Colligative properties","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0010', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Hard', 'single_correct',
    [],
    ["83.98","43.45","152.74","166.27"],
    ["A"],
    "Using ΔTb = iKbm: Apply the formula ΔTb = iKbm with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0011', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Medium', 'single_correct',
    [],
    ["86.81","79.56","139.06","166.17"],
    ["C"],
    "Using ΔTf = iKfm: Apply the formula ΔTf = iKfm with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0012', 'Chemistry', 'Class 11', 'solutions', 'Colligative properties', 'Hard', 'single_correct',
    [],
    ["33.32","53.67","55.58","46.92"],
    ["D"],
    "Using ΔTb = iKbm: Apply the formula ΔTb = iKbm with the given values.",
    ["Colligative properties","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0013', 'Chemistry', 'Class 11', 'solutions', 'Colligative properties', 'Hard', 'single_correct',
    [],
    ["84.46","49.06","123.46","79.50"],
    ["B"],
    "Using ΔTb = iKbm: Apply the formula ΔTb = iKbm with the given values.",
    ["Colligative properties","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0014', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Medium', 'single_correct',
    [],
    ["57.03","31.29","64.14","50.53"],
    ["B"],
    "Using π = iCRT: Apply the formula π = iCRT with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0015', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Medium', 'single_correct',
    [],
    ["49.33","79.06","32.58","31.92"],
    ["C"],
    "Using ΔTb = iKbm: Apply the formula ΔTb = iKbm with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0016', 'Chemistry', 'Class 11', 'solutions', 'Colligative properties', 'Medium', 'single_correct',
    [],
    ["79.17","119.07","90.69","153.92"],
    ["C"],
    "Using p = p°x: Apply the formula p = p°x with the given values.",
    ["Colligative properties","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0017', 'Chemistry', 'Class 11', 'solutions', 'Colligative properties', 'Medium', 'single_correct',
    [],
    ["67.40","52.83","100.36","118.07"],
    ["C"],
    "Using ΔTf = iKfm: Apply the formula ΔTf = iKfm with the given values.",
    ["Colligative properties","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0018', 'Chemistry', 'Class 11', 'solutions', 'Colligative properties', 'Medium', 'single_correct',
    [],
    ["20.91","32.72","34.74","13.16"],
    ["B"],
    "Using π = iCRT: Apply the formula π = iCRT with the given values.",
    ["Colligative properties","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0019', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Easy', 'single_correct',
    [],
    ["75.65","58.39","55.11","74.45"],
    ["C"],
    "Using π = iCRT: Apply the formula π = iCRT with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0020', 'Chemistry', 'Class 11', 'solutions', 'Raoult\'s law', 'Hard', 'single_correct',
    [],
    ["53.64","27.88","33.99","62.12"],
    ["D"],
    "Using ΔTb = iKbm: Apply the formula ΔTb = iKbm with the given values.",
    ["Raoult\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0021', 'Chemistry', 'Class 11', 'solutions', 'Henry\'s law', 'Easy', 'single_correct',
    [],
    ["78.91","122.87","145.49","144.67"],
    ["D"],
    "Using p = p°x: Apply the formula p = p°x with the given values.",
    ["Henry\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0022', 'Chemistry', 'Class 11', 'solutions', 'Colligative properties', 'Medium', 'single_correct',
    [],
    ["62.58","55.14","85.15","117.75"],
    ["D"],
    "Using π = iCRT: Apply the formula π = iCRT with the given values.",
    ["Colligative properties","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0023', 'Chemistry', 'Class 11', 'solutions', 'Colligative properties', 'Easy', 'single_correct',
    [],
    ["69.49","35.50","68.81","120.21"],
    ["D"],
    "Using ΔTf = iKfm: Apply the formula ΔTf = iKfm with the given values.",
    ["Colligative properties","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0024', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Easy', 'single_correct',
    [],
    ["42.76","71.94","71.71","43.74"],
    ["D"],
    "Using π = iCRT: Apply the formula π = iCRT with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0025', 'Chemistry', 'Class 11', 'solutions', 'Raoult\'s law', 'Medium', 'single_correct',
    [],
    ["32.03","52.20","35.60","55.83"],
    ["B"],
    "Using ΔTf = iKfm: Apply the formula ΔTf = iKfm with the given values.",
    ["Raoult\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0026', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Hard', 'single_correct',
    [],
    ["52.18","59.88","88.42","50.76"],
    ["D"],
    "Using ΔTf = iKfm: Apply the formula ΔTf = iKfm with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0027', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Easy', 'single_correct',
    [],
    ["6.25","9.32","8.45","7.58"],
    ["D"],
    "Using ΔTb = iKbm: Apply the formula ΔTb = iKbm with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0028', 'Chemistry', 'Class 11', 'solutions', 'Henry\'s law', 'Hard', 'single_correct',
    [],
    ["79.73","140.77","100.44","56.99"],
    ["D"],
    "Using p = p°x: Apply the formula p = p°x with the given values.",
    ["Henry\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0029', 'Chemistry', 'Class 11', 'solutions', 'Colligative properties', 'Medium', 'single_correct',
    [],
    ["57.69","114.38","54.16","55.71"],
    ["A"],
    "Using ΔTf = iKfm: Apply the formula ΔTf = iKfm with the given values.",
    ["Colligative properties","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0030', 'Chemistry', 'Class 11', 'solutions', 'Raoult\'s law', 'Easy', 'single_correct',
    [],
    ["48.05","68.92","65.68","47.99"],
    ["C"],
    "Using ΔTb = iKbm: Apply the formula ΔTb = iKbm with the given values.",
    ["Raoult\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0031', 'Chemistry', 'Class 11', 'solutions', 'Henry\'s law', 'Medium', 'single_correct',
    [],
    ["73.93","60.17","123.41","73.92"],
    ["A"],
    "Using p = p°x: Apply the formula p = p°x with the given values.",
    ["Henry\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0032', 'Chemistry', 'Class 11', 'solutions', 'Raoult\'s law', 'Medium', 'single_correct',
    [],
    ["83.91","164.47","117.41","160.34"],
    ["A"],
    "Using π = iCRT: Apply the formula π = iCRT with the given values.",
    ["Raoult\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0033', 'Chemistry', 'Class 11', 'solutions', 'Raoult\'s law', 'Medium', 'single_correct',
    [],
    ["65.77","118.27","105.75","48.10"],
    ["D"],
    "Using ΔTb = iKbm: Apply the formula ΔTb = iKbm with the given values.",
    ["Raoult\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0034', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Easy', 'single_correct',
    [],
    ["37.03","51.11","57.13","35.11"],
    ["C"],
    "Using ΔTb = iKbm: Apply the formula ΔTb = iKbm with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0035', 'Chemistry', 'Class 11', 'solutions', 'Colligative properties', 'Hard', 'single_correct',
    [],
    ["92.24","135.58","137.21","145.86"],
    ["B"],
    "Using ΔTf = iKfm: Apply the formula ΔTf = iKfm with the given values.",
    ["Colligative properties","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0036', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Medium', 'single_correct',
    [],
    ["34.50","57.53","42.33","46.47"],
    ["A"],
    "Using ΔTb = iKbm: Apply the formula ΔTb = iKbm with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0037', 'Chemistry', 'Class 11', 'solutions', 'Henry\'s law', 'Hard', 'single_correct',
    [],
    ["40.72","72.89","45.56","30.53"],
    ["C"],
    "Using p = p°x: Apply the formula p = p°x with the given values.",
    ["Henry\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0038', 'Chemistry', 'Class 11', 'solutions', 'Henry\'s law', 'Hard', 'single_correct',
    [],
    ["65.15","36.15","72.14","60.83"],
    ["C"],
    "Using p = p°x: Apply the formula p = p°x with the given values.",
    ["Henry\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0039', 'Chemistry', 'Class 11', 'solutions', 'Raoult\'s law', 'Easy', 'single_correct',
    [],
    ["69.72","55.50","88.61","72.67"],
    ["D"],
    "Using p = p°x: Apply the formula p = p°x with the given values.",
    ["Raoult\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0040', 'Chemistry', 'Class 11', 'solutions', 'Henry\'s law', 'Hard', 'single_correct',
    [],
    ["23.47","19.27","13.30","33.20"],
    ["C"],
    "Using π = iCRT: Apply the formula π = iCRT with the given values.",
    ["Henry\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0041', 'Chemistry', 'Class 11', 'solutions', 'Raoult\'s law', 'Easy', 'single_correct',
    [],
    ["9.71","15.05","17.54","8.70"],
    ["B"],
    "Using π = iCRT: Apply the formula π = iCRT with the given values.",
    ["Raoult\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0042', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Medium', 'single_correct',
    [],
    ["48.78","46.43","46.47","35.16"],
    ["C"],
    "Using p = p°x: Apply the formula p = p°x with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0043', 'Chemistry', 'Class 11', 'solutions', 'Henry\'s law', 'Medium', 'single_correct',
    [],
    ["23.90","26.09","30.00","27.80"],
    ["B"],
    "Using π = iCRT: Apply the formula π = iCRT with the given values.",
    ["Henry\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0044', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Medium', 'single_correct',
    [],
    ["16.48","19.52","25.56","27.41"],
    ["B"],
    "Using ΔTb = iKbm: Apply the formula ΔTb = iKbm with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0045', 'Chemistry', 'Class 11', 'solutions', 'Raoult\'s law', 'Hard', 'single_correct',
    [],
    ["25.03","24.86","37.87","44.81"],
    ["D"],
    "Using ΔTf = iKfm: Apply the formula ΔTf = iKfm with the given values.",
    ["Raoult\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0046', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Hard', 'single_correct',
    [],
    ["36.45","52.90","62.81","53.06"],
    ["C"],
    "Using p = p°x: Apply the formula p = p°x with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0047', 'Chemistry', 'Class 11', 'solutions', 'Van\'t Hoff factor', 'Easy', 'single_correct',
    [],
    ["47.28","51.03","77.00","85.94"],
    ["D"],
    "Using ΔTf = iKfm: Apply the formula ΔTf = iKfm with the given values.",
    ["Van\'t Hoff factor","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0048', 'Chemistry', 'Class 11', 'solutions', 'Colligative properties', 'Medium', 'single_correct',
    [],
    ["13.09","8.85","18.20","25.78"],
    ["C"],
    "Using ΔTf = iKfm: Apply the formula ΔTf = iKfm with the given values.",
    ["Colligative properties","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0049', 'Chemistry', 'Class 11', 'solutions', 'Raoult\'s law', 'Medium', 'single_correct',
    [],
    ["45.66","23.43","57.22","79.92"],
    ["B"],
    "Using ΔTf = iKfm: Apply the formula ΔTf = iKfm with the given values.",
    ["Raoult\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-SOLUTIONS-0050', 'Chemistry', 'Class 11', 'solutions', 'Henry\'s law', 'Hard', 'single_correct',
    [],
    ["24.00","38.45","44.21","45.76"],
    ["D"],
    "Using π = iCRT: Apply the formula π = iCRT with the given values.",
    ["Henry\'s law","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0051', 'Chemistry', 'Class 11', 'equilibrium', 'Le Chatelier', 'Easy', 'single_correct',
    ["For the reaction A ⇌ B, at equilibrium [A] = {A} M, [B] = {B} M. Find Kc.","If Kc = {K} for A ⇌ 2B and [A] = {A} M at equilibrium, find [B]."],
    ["1.23","1.49","2.24","0.68"],
    ["A"],
    "Using Kc = [Products]/[Reactants]: Apply the formula Kc = [Products]/[Reactants] with the given values.",
    ["Le Chatelier","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0052', 'Chemistry', 'Class 11', 'equilibrium', 'Kc, Kp', 'Medium', 'single_correct',
    [],
    ["91.80","133.98","114.45","72.41"],
    ["D"],
    "Using Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ: Apply the formula Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ with the given values.",
    ["Kc, Kp","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0053', 'Chemistry', 'Class 11', 'equilibrium', 'Solubility product', 'Hard', 'single_correct',
    [],
    ["39.59","75.92","72.98","32.68"],
    ["C"],
    "Using Kp = Kc(RT)^(Δn): Apply the formula Kp = Kc(RT)^(Δn) with the given values.",
    ["Solubility product","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0054', 'Chemistry', 'Class 11', 'equilibrium', 'Kc, Kp', 'Easy', 'single_correct',
    ["Find the pH of a solution with [H⁺] = {H} M.","A solution has pH = {pH}. Find [H⁺]."],
    ["68.98","125.07","65.32","133.52"],
    ["B"],
    "Using pH = -log[H⁺]: Apply the formula pH = -log[H⁺] with the given values.",
    ["Kc, Kp","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0055', 'Chemistry', 'Class 11', 'equilibrium', 'Ionic equilibrium', 'Hard', 'single_correct',
    ["Find the pH of a solution with [H⁺] = {H} M.","A solution has pH = {pH}. Find [H⁺]."],
    ["66.62","71.08","40.54","35.33"],
    ["A"],
    "Using pH = -log[H⁺]: Apply the formula pH = -log[H⁺] with the given values.",
    ["Ionic equilibrium","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0056', 'Chemistry', 'Class 11', 'equilibrium', 'Ionic equilibrium', 'Easy', 'single_correct',
    ["Find the pH of a solution with [H⁺] = {H} M.","A solution has pH = {pH}. Find [H⁺]."],
    ["69.51","98.60","70.12","48.43"],
    ["D"],
    "Using pH = -log[H⁺]: Apply the formula pH = -log[H⁺] with the given values.",
    ["Ionic equilibrium","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0057', 'Chemistry', 'Class 11', 'equilibrium', 'Buffer solutions', 'Medium', 'single_correct',
    [],
    ["89.63","146.72","148.29","174.86"],
    ["D"],
    "Using Buffer: pH = pKa + log([salt]/[acid]): Apply the formula Buffer: pH = pKa + log([salt]/[acid]) with the given values.",
    ["Buffer solutions","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0058', 'Chemistry', 'Class 11', 'equilibrium', 'Buffer solutions', 'Medium', 'single_correct',
    [],
    ["1.38","1.41","2.00","1.86"],
    ["D"],
    "Using Buffer: pH = pKa + log([salt]/[acid]): Apply the formula Buffer: pH = pKa + log([salt]/[acid]) with the given values.",
    ["Buffer solutions","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0059', 'Chemistry', 'Class 11', 'equilibrium', 'pH', 'Easy', 'single_correct',
    [],
    ["13.36","7.37","14.36","24.36"],
    ["B"],
    "Using Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ: Apply the formula Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ with the given values.",
    ["pH","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0060', 'Chemistry', 'Class 11', 'equilibrium', 'Solubility product', 'Hard', 'single_correct',
    [],
    ["82.76","109.65","62.56","69.46"],
    ["D"],
    "Using Buffer: pH = pKa + log([salt]/[acid]): Apply the formula Buffer: pH = pKa + log([salt]/[acid]) with the given values.",
    ["Solubility product","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0061', 'Chemistry', 'Class 11', 'equilibrium', 'pH', 'Medium', 'single_correct',
    [],
    ["90.55","126.06","155.70","52.42"],
    ["C"],
    "Using Kp = Kc(RT)^(Δn): Apply the formula Kp = Kc(RT)^(Δn) with the given values.",
    ["pH","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0062', 'Chemistry', 'Class 11', 'equilibrium', 'Le Chatelier', 'Medium', 'single_correct',
    ["Find the pH of a solution with [H⁺] = {H} M.","A solution has pH = {pH}. Find [H⁺]."],
    ["46.73","40.04","26.09","73.76"],
    ["B"],
    "Using pH = -log[H⁺]: Apply the formula pH = -log[H⁺] with the given values.",
    ["Le Chatelier","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0063', 'Chemistry', 'Class 11', 'equilibrium', 'pH', 'Easy', 'single_correct',
    ["Find the pH of a solution with [H⁺] = {H} M.","A solution has pH = {pH}. Find [H⁺]."],
    ["5.52","7.44","5.26","5.08"],
    ["C"],
    "Using pH = -log[H⁺]: Apply the formula pH = -log[H⁺] with the given values.",
    ["pH","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0064', 'Chemistry', 'Class 11', 'equilibrium', 'Kc, Kp', 'Easy', 'single_correct',
    [],
    ["36.96","45.45","46.27","65.29"],
    ["A"],
    "Using Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ: Apply the formula Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ with the given values.",
    ["Kc, Kp","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0065', 'Chemistry', 'Class 11', 'equilibrium', 'Le Chatelier', 'Medium', 'single_correct',
    [],
    ["73.35","46.95","54.41","99.03"],
    ["A"],
    "Using Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ: Apply the formula Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ with the given values.",
    ["Le Chatelier","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0066', 'Chemistry', 'Class 11', 'equilibrium', 'Buffer solutions', 'Hard', 'single_correct',
    ["For the reaction A ⇌ B, at equilibrium [A] = {A} M, [B] = {B} M. Find Kc.","If Kc = {K} for A ⇌ 2B and [A] = {A} M at equilibrium, find [B]."],
    ["4.03","4.78","7.76","6.18"],
    ["A"],
    "Using Kc = [Products]/[Reactants]: Apply the formula Kc = [Products]/[Reactants] with the given values.",
    ["Buffer solutions","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0067', 'Chemistry', 'Class 11', 'equilibrium', 'Solubility product', 'Medium', 'single_correct',
    ["Find the pH of a solution with [H⁺] = {H} M.","A solution has pH = {pH}. Find [H⁺]."],
    ["16.84","12.15","33.08","9.08"],
    ["A"],
    "Using pH = -log[H⁺]: Apply the formula pH = -log[H⁺] with the given values.",
    ["Solubility product","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0068', 'Chemistry', 'Class 11', 'equilibrium', 'Ionic equilibrium', 'Hard', 'single_correct',
    ["Find the pH of a solution with [H⁺] = {H} M.","A solution has pH = {pH}. Find [H⁺]."],
    ["46.46","74.81","46.19","77.26"],
    ["C"],
    "Using pH = -log[H⁺]: Apply the formula pH = -log[H⁺] with the given values.",
    ["Ionic equilibrium","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0069', 'Chemistry', 'Class 11', 'equilibrium', 'Solubility product', 'Hard', 'single_correct',
    [],
    ["90.49","101.93","156.30","70.81"],
    ["C"],
    "Using Buffer: pH = pKa + log([salt]/[acid]): Apply the formula Buffer: pH = pKa + log([salt]/[acid]) with the given values.",
    ["Solubility product","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0070', 'Chemistry', 'Class 11', 'equilibrium', 'Le Chatelier', 'Hard', 'single_correct',
    [],
    ["69.20","120.72","94.82","83.17"],
    ["C"],
    "Using Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ: Apply the formula Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ with the given values.",
    ["Le Chatelier","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0071', 'Chemistry', 'Class 11', 'equilibrium', 'pH', 'Hard', 'single_correct',
    [],
    ["8.07","11.84","13.86","12.59"],
    ["C"],
    "Using Kp = Kc(RT)^(Δn): Apply the formula Kp = Kc(RT)^(Δn) with the given values.",
    ["pH","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0072', 'Chemistry', 'Class 11', 'equilibrium', 'Le Chatelier', 'Easy', 'single_correct',
    [],
    ["71.65","134.31","63.11","65.54"],
    ["C"],
    "Using Kp = Kc(RT)^(Δn): Apply the formula Kp = Kc(RT)^(Δn) with the given values.",
    ["Le Chatelier","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0073', 'Chemistry', 'Class 11', 'equilibrium', 'Buffer solutions', 'Hard', 'single_correct',
    [],
    ["77.79","48.14","49.68","132.70"],
    ["B"],
    "Using Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ: Apply the formula Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ with the given values.",
    ["Buffer solutions","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0074', 'Chemistry', 'Class 11', 'equilibrium', 'Solubility product', 'Easy', 'single_correct',
    [],
    ["33.58","50.51","33.59","25.43"],
    ["C"],
    "Using Kp = Kc(RT)^(Δn): Apply the formula Kp = Kc(RT)^(Δn) with the given values.",
    ["Solubility product","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0075', 'Chemistry', 'Class 11', 'equilibrium', 'Solubility product', 'Hard', 'single_correct',
    [],
    ["18.13","19.02","17.44","33.37"],
    ["B"],
    "Using Kp = Kc(RT)^(Δn): Apply the formula Kp = Kc(RT)^(Δn) with the given values.",
    ["Solubility product","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0076', 'Chemistry', 'Class 11', 'equilibrium', 'Le Chatelier', 'Hard', 'single_correct',
    ["Find the pH of a solution with [H⁺] = {H} M.","A solution has pH = {pH}. Find [H⁺]."],
    ["53.20","86.76","28.89","29.75"],
    ["D"],
    "Using pH = -log[H⁺]: Apply the formula pH = -log[H⁺] with the given values.",
    ["Le Chatelier","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0077', 'Chemistry', 'Class 11', 'equilibrium', 'Buffer solutions', 'Easy', 'single_correct',
    [],
    ["13.32","11.79","8.75","21.71"],
    ["A"],
    "Using Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ: Apply the formula Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ with the given values.",
    ["Buffer solutions","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0078', 'Chemistry', 'Class 11', 'equilibrium', 'Solubility product', 'Easy', 'single_correct',
    ["For the reaction A ⇌ B, at equilibrium [A] = {A} M, [B] = {B} M. Find Kc.","If Kc = {K} for A ⇌ 2B and [A] = {A} M at equilibrium, find [B]."],
    ["86.93","63.03","170.02","130.73"],
    ["A"],
    "Using Kc = [Products]/[Reactants]: Apply the formula Kc = [Products]/[Reactants] with the given values.",
    ["Solubility product","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0079', 'Chemistry', 'Class 11', 'equilibrium', 'Le Chatelier', 'Hard', 'single_correct',
    [],
    ["10.62","15.87","6.36","18.32"],
    ["C"],
    "Using Kp = Kc(RT)^(Δn): Apply the formula Kp = Kc(RT)^(Δn) with the given values.",
    ["Le Chatelier","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0080', 'Chemistry', 'Class 11', 'equilibrium', 'Buffer solutions', 'Medium', 'single_correct',
    [],
    ["92.73","127.28","141.65","174.44"],
    ["D"],
    "Using pH + pOH = 14: Apply the formula pH + pOH = 14 with the given values.",
    ["Buffer solutions","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0081', 'Chemistry', 'Class 11', 'equilibrium', 'pH', 'Hard', 'single_correct',
    [],
    ["50.84","62.14","86.74","51.47"],
    ["A"],
    "Using Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ: Apply the formula Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ with the given values.",
    ["pH","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0082', 'Chemistry', 'Class 11', 'equilibrium', 'Le Chatelier', 'Hard', 'single_correct',
    [],
    ["37.27","38.58","54.92","58.59"],
    ["B"],
    "Using Kp = Kc(RT)^(Δn): Apply the formula Kp = Kc(RT)^(Δn) with the given values.",
    ["Le Chatelier","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0083', 'Chemistry', 'Class 11', 'equilibrium', 'Ionic equilibrium', 'Medium', 'single_correct',
    [],
    ["6.56","6.69","11.46","8.47"],
    ["D"],
    "Using Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ: Apply the formula Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ with the given values.",
    ["Ionic equilibrium","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0084', 'Chemistry', 'Class 11', 'equilibrium', 'Ionic equilibrium', 'Hard', 'single_correct',
    [],
    ["86.38","153.87","136.23","97.39"],
    ["B"],
    "Using Kp = Kc(RT)^(Δn): Apply the formula Kp = Kc(RT)^(Δn) with the given values.",
    ["Ionic equilibrium","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0085', 'Chemistry', 'Class 11', 'equilibrium', 'Solubility product', 'Medium', 'single_correct',
    [],
    ["85.13","147.68","123.60","166.29"],
    ["A"],
    "Using Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ: Apply the formula Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ with the given values.",
    ["Solubility product","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0086', 'Chemistry', 'Class 11', 'equilibrium', 'Solubility product', 'Easy', 'single_correct',
    ["Find the pH of a solution with [H⁺] = {H} M.","A solution has pH = {pH}. Find [H⁺]."],
    ["21.77","22.67","37.88","36.18"],
    ["C"],
    "Using pH = -log[H⁺]: Apply the formula pH = -log[H⁺] with the given values.",
    ["Solubility product","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0087', 'Chemistry', 'Class 11', 'equilibrium', 'pH', 'Easy', 'single_correct',
    [],
    ["55.75","63.92","57.43","45.46"],
    ["C"],
    "Using Buffer: pH = pKa + log([salt]/[acid]): Apply the formula Buffer: pH = pKa + log([salt]/[acid]) with the given values.",
    ["pH","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0088', 'Chemistry', 'Class 11', 'equilibrium', 'Ionic equilibrium', 'Medium', 'single_correct',
    [],
    ["74.19","121.48","143.94","129.90"],
    ["D"],
    "Using pH + pOH = 14: Apply the formula pH + pOH = 14 with the given values.",
    ["Ionic equilibrium","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0089', 'Chemistry', 'Class 11', 'equilibrium', 'Buffer solutions', 'Easy', 'single_correct',
    [],
    ["62.16","122.95","59.26","122.19"],
    ["C"],
    "Using pH + pOH = 14: Apply the formula pH + pOH = 14 with the given values.",
    ["Buffer solutions","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0090', 'Chemistry', 'Class 11', 'equilibrium', 'pH', 'Easy', 'single_correct',
    [],
    ["100.80","110.80","112.71","93.20"],
    ["D"],
    "Using Kp = Kc(RT)^(Δn): Apply the formula Kp = Kc(RT)^(Δn) with the given values.",
    ["pH","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0091', 'Chemistry', 'Class 11', 'equilibrium', 'pH', 'Hard', 'single_correct',
    [],
    ["58.16","100.31","107.76","75.19"],
    ["D"],
    "Using pH + pOH = 14: Apply the formula pH + pOH = 14 with the given values.",
    ["pH","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0092', 'Chemistry', 'Class 11', 'equilibrium', 'Kc, Kp', 'Medium', 'single_correct',
    [],
    ["57.11","36.60","46.40","67.68"],
    ["A"],
    "Using Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ: Apply the formula Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ with the given values.",
    ["Kc, Kp","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0093', 'Chemistry', 'Class 11', 'equilibrium', 'Buffer solutions', 'Hard', 'single_correct',
    [],
    ["14.23","17.61","8.90","13.63"],
    ["A"],
    "Using Buffer: pH = pKa + log([salt]/[acid]): Apply the formula Buffer: pH = pKa + log([salt]/[acid]) with the given values.",
    ["Buffer solutions","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0094', 'Chemistry', 'Class 11', 'equilibrium', 'Ionic equilibrium', 'Easy', 'single_correct',
    [],
    ["68.33","70.98","101.88","39.38"],
    ["D"],
    "Using Kp = Kc(RT)^(Δn): Apply the formula Kp = Kc(RT)^(Δn) with the given values.",
    ["Ionic equilibrium","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0095', 'Chemistry', 'Class 11', 'equilibrium', 'Solubility product', 'Easy', 'single_correct',
    [],
    ["100.72","62.78","114.04","189.81"],
    ["D"],
    "Using Kp = Kc(RT)^(Δn): Apply the formula Kp = Kc(RT)^(Δn) with the given values.",
    ["Solubility product","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0096', 'Chemistry', 'Class 11', 'equilibrium', 'pH', 'Easy', 'single_correct',
    [],
    ["84.32","138.15","77.07","82.36"],
    ["C"],
    "Using Kp = Kc(RT)^(Δn): Apply the formula Kp = Kc(RT)^(Δn) with the given values.",
    ["pH","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0097', 'Chemistry', 'Class 11', 'equilibrium', 'Solubility product', 'Medium', 'single_correct',
    [],
    ["5.99","7.33","10.83","4.34"],
    ["A"],
    "Using pH + pOH = 14: Apply the formula pH + pOH = 14 with the given values.",
    ["Solubility product","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0098', 'Chemistry', 'Class 11', 'equilibrium', 'pH', 'Medium', 'single_correct',
    [],
    ["95.82","84.85","141.15","62.55"],
    ["C"],
    "Using Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ: Apply the formula Ksp = [Aˣ⁺]ˣ[Bʸ⁻]ʸ with the given values.",
    ["pH","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0099', 'Chemistry', 'Class 11', 'equilibrium', 'Solubility product', 'Hard', 'single_correct',
    [],
    ["84.02","108.32","66.28","86.75"],
    ["B"],
    "Using pH + pOH = 14: Apply the formula pH + pOH = 14 with the given values.",
    ["Solubility product","class 11","chemistry"]
  );

  q('GEN-CHE-EQUILIBRIUM-0100', 'Chemistry', 'Class 11', 'equilibrium', 'Solubility product', 'Easy', 'single_correct',
    [],
    ["18.58","29.85","14.17","35.94"],
    ["B"],
    "Using Kp = Kc(RT)^(Δn): Apply the formula Kp = Kc(RT)^(Δn) with the given values.",
    ["Solubility product","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0101', 'Chemistry', 'Class 11', 'chemical kinetics', 'Integrated rate equations', 'Hard', 'single_correct',
    [],
    ["37.13","55.48","63.60","33.47"],
    ["C"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0102', 'Chemistry', 'Class 11', 'chemical kinetics', 'Rate law', 'Easy', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["17.72","15.12","28.70","29.64"],
    ["B"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0103', 'Chemistry', 'Class 11', 'chemical kinetics', 'Arrhenius equation', 'Medium', 'single_correct',
    [],
    ["10.96","6.09","6.21","21.85"],
    ["D"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0104', 'Chemistry', 'Class 11', 'chemical kinetics', 'Half-life', 'Easy', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["75.27","137.93","123.72","90.23"],
    ["B"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Half-life","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0105', 'Chemistry', 'Class 11', 'chemical kinetics', 'Arrhenius equation', 'Easy', 'single_correct',
    [],
    ["85.60","124.53","51.11","132.25"],
    ["B"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0106', 'Chemistry', 'Class 11', 'chemical kinetics', 'Arrhenius equation', 'Easy', 'single_correct',
    [],
    ["93.78","55.95","172.72","145.91"],
    ["A"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0107', 'Chemistry', 'Class 11', 'chemical kinetics', 'Arrhenius equation', 'Easy', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["71.63","63.96","103.14","58.40"],
    ["D"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0108', 'Chemistry', 'Class 11', 'chemical kinetics', 'Arrhenius equation', 'Easy', 'single_correct',
    [],
    ["67.69","132.55","89.73","105.14"],
    ["C"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0109', 'Chemistry', 'Class 11', 'chemical kinetics', 'Order/molecularity', 'Hard', 'single_correct',
    [],
    ["14.79","13.97","18.22","29.01"],
    ["B"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0110', 'Chemistry', 'Class 11', 'chemical kinetics', 'Order/molecularity', 'Easy', 'single_correct',
    [],
    ["52.65","61.36","97.95","66.51"],
    ["A"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0111', 'Chemistry', 'Class 11', 'chemical kinetics', 'Integrated rate equations', 'Hard', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["11.45","16.95","18.25","18.63"],
    ["A"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0112', 'Chemistry', 'Class 11', 'chemical kinetics', 'Order/molecularity', 'Hard', 'single_correct',
    [],
    ["52.82","89.72","31.01","60.29"],
    ["D"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0113', 'Chemistry', 'Class 11', 'chemical kinetics', 'Rate law', 'Hard', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["95.61","117.02","122.05","56.25"],
    ["C"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0114', 'Chemistry', 'Class 11', 'chemical kinetics', 'Arrhenius equation', 'Easy', 'single_correct',
    [],
    ["35.36","35.88","65.96","43.32"],
    ["D"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0115', 'Chemistry', 'Class 11', 'chemical kinetics', 'Half-life', 'Medium', 'single_correct',
    [],
    ["98.12","74.20","84.39","177.36"],
    ["B"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Half-life","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0116', 'Chemistry', 'Class 11', 'chemical kinetics', 'Order/molecularity', 'Easy', 'single_correct',
    [],
    ["10.63","12.54","17.71","14.17"],
    ["B"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0117', 'Chemistry', 'Class 11', 'chemical kinetics', 'Order/molecularity', 'Hard', 'single_correct',
    [],
    ["21.50","39.76","31.01","37.45"],
    ["D"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0118', 'Chemistry', 'Class 11', 'chemical kinetics', 'Integrated rate equations', 'Easy', 'single_correct',
    [],
    ["49.16","69.15","40.90","89.33"],
    ["B"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0119', 'Chemistry', 'Class 11', 'chemical kinetics', 'Order/molecularity', 'Medium', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["69.93","100.76","96.01","90.20"],
    ["C"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0120', 'Chemistry', 'Class 11', 'chemical kinetics', 'Order/molecularity', 'Medium', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["45.25","45.83","39.88","26.27"],
    ["D"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0121', 'Chemistry', 'Class 11', 'chemical kinetics', 'Rate law', 'Medium', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["64.05","58.76","40.45","40.90"],
    ["B"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0122', 'Chemistry', 'Class 11', 'chemical kinetics', 'Rate law', 'Easy', 'single_correct',
    [],
    ["11.19","6.32","14.80","20.38"],
    ["A"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0123', 'Chemistry', 'Class 11', 'chemical kinetics', 'Rate law', 'Hard', 'single_correct',
    [],
    ["91.81","80.81","97.46","53.51"],
    ["B"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0124', 'Chemistry', 'Class 11', 'chemical kinetics', 'Rate law', 'Hard', 'single_correct',
    [],
    ["98.93","170.87","53.17","119.74"],
    ["D"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0125', 'Chemistry', 'Class 11', 'chemical kinetics', 'Rate law', 'Hard', 'single_correct',
    [],
    ["12.13","21.48","20.01","15.95"],
    ["D"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0126', 'Chemistry', 'Class 11', 'chemical kinetics', 'Arrhenius equation', 'Medium', 'single_correct',
    [],
    ["93.65","121.41","136.79","142.49"],
    ["B"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0127', 'Chemistry', 'Class 11', 'chemical kinetics', 'Integrated rate equations', 'Hard', 'single_correct',
    [],
    ["32.82","26.63","28.07","50.50"],
    ["B"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0128', 'Chemistry', 'Class 11', 'chemical kinetics', 'Half-life', 'Hard', 'single_correct',
    [],
    ["34.91","57.70","25.01","32.56"],
    ["B"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Half-life","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0129', 'Chemistry', 'Class 11', 'chemical kinetics', 'Half-life', 'Medium', 'single_correct',
    [],
    ["58.56","93.93","36.63","89.06"],
    ["B"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Half-life","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0130', 'Chemistry', 'Class 11', 'chemical kinetics', 'Order/molecularity', 'Easy', 'single_correct',
    [],
    ["35.93","34.72","55.83","19.90"],
    ["A"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0131', 'Chemistry', 'Class 11', 'chemical kinetics', 'Integrated rate equations', 'Easy', 'single_correct',
    [],
    ["53.04","50.85","59.11","27.62"],
    ["D"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0132', 'Chemistry', 'Class 11', 'chemical kinetics', 'Order/molecularity', 'Easy', 'single_correct',
    [],
    ["91.26","95.87","52.50","182.14"],
    ["D"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0133', 'Chemistry', 'Class 11', 'chemical kinetics', 'Integrated rate equations', 'Medium', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["24.17","17.20","17.98","34.93"],
    ["D"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0134', 'Chemistry', 'Class 11', 'chemical kinetics', 'Order/molecularity', 'Easy', 'single_correct',
    [],
    ["45.49","66.00","50.17","29.85"],
    ["D"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0135', 'Chemistry', 'Class 11', 'chemical kinetics', 'Order/molecularity', 'Hard', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["50.89","69.67","84.87","89.63"],
    ["D"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0136', 'Chemistry', 'Class 11', 'chemical kinetics', 'Arrhenius equation', 'Medium', 'single_correct',
    [],
    ["57.34","48.90","80.37","102.65"],
    ["A"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0137', 'Chemistry', 'Class 11', 'chemical kinetics', 'Order/molecularity', 'Easy', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["67.99","135.46","102.32","125.10"],
    ["B"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0138', 'Chemistry', 'Class 11', 'chemical kinetics', 'Arrhenius equation', 'Medium', 'single_correct',
    [],
    ["68.89","85.28","81.66","35.64"],
    ["C"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0139', 'Chemistry', 'Class 11', 'chemical kinetics', 'Arrhenius equation', 'Medium', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["78.54","46.41","131.84","139.43"],
    ["D"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0140', 'Chemistry', 'Class 11', 'chemical kinetics', 'Half-life', 'Medium', 'single_correct',
    [],
    ["77.89","145.31","47.52","95.99"],
    ["C"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Half-life","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0141', 'Chemistry', 'Class 11', 'chemical kinetics', 'Arrhenius equation', 'Easy', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["59.12","91.14","72.91","96.17"],
    ["A"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0142', 'Chemistry', 'Class 11', 'chemical kinetics', 'Half-life', 'Hard', 'single_correct',
    [],
    ["1.53","1.02","0.80","2.51"],
    ["B"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Half-life","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0143', 'Chemistry', 'Class 11', 'chemical kinetics', 'Arrhenius equation', 'Easy', 'single_correct',
    [],
    ["11.10","21.43","13.24","17.78"],
    ["C"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0144', 'Chemistry', 'Class 11', 'chemical kinetics', 'Integrated rate equations', 'Hard', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["87.02","160.81","105.66","84.03"],
    ["C"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0145', 'Chemistry', 'Class 11', 'chemical kinetics', 'Half-life', 'Hard', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["43.49","56.57","63.36","85.57"],
    ["C"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Half-life","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0146', 'Chemistry', 'Class 11', 'chemical kinetics', 'Arrhenius equation', 'Hard', 'single_correct',
    [],
    ["25.43","19.32","37.17","36.68"],
    ["B"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0147', 'Chemistry', 'Class 11', 'chemical kinetics', 'Half-life', 'Hard', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["78.87","139.94","141.28","89.98"],
    ["D"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Half-life","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0148', 'Chemistry', 'Class 11', 'chemical kinetics', 'Integrated rate equations', 'Medium', 'single_correct',
    [],
    ["70.26","36.72","68.35","109.65"],
    ["D"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0149', 'Chemistry', 'Class 11', 'chemical kinetics', 'Half-life', 'Hard', 'single_correct',
    [],
    ["23.44","20.46","19.91","33.17"],
    ["C"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Half-life","class 11","chemistry"]
  );

  q('GEN-CHE-CHEMICALKINETICS-0150', 'Chemistry', 'Class 11', 'chemical kinetics', 'Half-life', 'Easy', 'single_correct',
    [],
    ["62.59","71.01","92.80","49.59"],
    ["B"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Half-life","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0151', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Mole concept', 'Medium', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["50.80","80.92","35.66","28.08"],
    ["A"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Mole concept","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0152', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Empirical/molecular formula', 'Hard', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["36.02","56.66","34.73","59.71"],
    ["A"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Empirical/molecular formula","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0153', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Stoichiometry', 'Easy', 'single_correct',
    ["Find the molarity of a solution containing {moles} mol solute in {V} L.","How many moles of solute in {V} L of {M} M solution?"],
    ["63.77","90.49","111.48","99.37"],
    ["D"],
    "Using Molarity = moles/Volume(L): Apply the formula Molarity = moles/Volume(L) with the given values.",
    ["Stoichiometry","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0154', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Concentration terms', 'Medium', 'single_correct',
    [],
    ["27.96","19.86","44.46","26.34"],
    ["C"],
    "Using Normality = equivalents/Volume(L): Apply the formula Normality = equivalents/Volume(L) with the given values.",
    ["Concentration terms","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0155', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Mole concept', 'Hard', 'single_correct',
    [],
    ["92.05","82.15","105.39","173.79"],
    ["D"],
    "Using Molality = moles/kg solvent: Apply the formula Molality = moles/kg solvent with the given values.",
    ["Mole concept","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0156', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Empirical/molecular formula', 'Hard', 'single_correct',
    [],
    ["70.02","42.38","104.81","48.82"],
    ["D"],
    "Using M₁V₁ = M₂V₂: Apply the formula M₁V₁ = M₂V₂ with the given values.",
    ["Empirical/molecular formula","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0157', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Stoichiometry', 'Medium', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["67.61","86.70","98.99","97.39"],
    ["D"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Stoichiometry","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0158', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Concentration terms', 'Medium', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["62.94","70.01","66.02","118.22"],
    ["B"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Concentration terms","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0159', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Empirical/molecular formula', 'Hard', 'single_correct',
    [],
    ["37.53","39.93","28.09","36.04"],
    ["D"],
    "Using M₁V₁ = M₂V₂: Apply the formula M₁V₁ = M₂V₂ with the given values.",
    ["Empirical/molecular formula","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0160', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Mole concept', 'Easy', 'single_correct',
    [],
    ["4.64","3.21","6.28","3.71"],
    ["C"],
    "Using M₁V₁ = M₂V₂: Apply the formula M₁V₁ = M₂V₂ with the given values.",
    ["Mole concept","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0161', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Stoichiometry', 'Easy', 'single_correct',
    ["Find the molarity of a solution containing {moles} mol solute in {V} L.","How many moles of solute in {V} L of {M} M solution?"],
    ["67.29","69.37","49.16","77.64"],
    ["C"],
    "Using Molarity = moles/Volume(L): Apply the formula Molarity = moles/Volume(L) with the given values.",
    ["Stoichiometry","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0162', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Stoichiometry', 'Hard', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["54.23","29.62","67.12","32.15"],
    ["C"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Stoichiometry","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0163', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Concentration terms', 'Easy', 'single_correct',
    [],
    ["52.44","94.80","104.67","95.42"],
    ["C"],
    "Using M₁V₁ = M₂V₂: Apply the formula M₁V₁ = M₂V₂ with the given values.",
    ["Concentration terms","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0164', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Mole concept', 'Easy', 'single_correct',
    [],
    ["71.05","73.56","131.68","105.90"],
    ["D"],
    "Using M₁V₁ = M₂V₂: Apply the formula M₁V₁ = M₂V₂ with the given values.",
    ["Mole concept","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0165', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Concentration terms', 'Easy', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["53.59","85.82","105.93","103.62"],
    ["C"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Concentration terms","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0166', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Limiting reagent', 'Easy', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["42.81","45.71","28.66","26.26"],
    ["D"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Limiting reagent","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0167', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Concentration terms', 'Hard', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["75.49","87.86","64.98","99.20"],
    ["C"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Concentration terms","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0168', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Concentration terms', 'Medium', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["59.17","50.02","100.11","44.17"],
    ["C"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Concentration terms","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0169', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Limiting reagent', 'Hard', 'single_correct',
    [],
    ["8.32","11.92","6.42","16.39"],
    ["B"],
    "Using M₁V₁ = M₂V₂: Apply the formula M₁V₁ = M₂V₂ with the given values.",
    ["Limiting reagent","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0170', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Limiting reagent', 'Hard', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["3.98","7.82","3.40","5.35"],
    ["C"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Limiting reagent","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0171', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Empirical/molecular formula', 'Easy', 'single_correct',
    [],
    ["27.13","23.13","28.63","24.56"],
    ["C"],
    "Using Normality = equivalents/Volume(L): Apply the formula Normality = equivalents/Volume(L) with the given values.",
    ["Empirical/molecular formula","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0172', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Concentration terms', 'Easy', 'single_correct',
    [],
    ["90.13","152.07","112.81","66.92"],
    ["C"],
    "Using M₁V₁ = M₂V₂: Apply the formula M₁V₁ = M₂V₂ with the given values.",
    ["Concentration terms","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0173', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Mole concept', 'Easy', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["31.95","19.28","45.58","57.79"],
    ["D"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Mole concept","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0174', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Concentration terms', 'Medium', 'single_correct',
    [],
    ["60.74","85.71","75.62","99.22"],
    ["C"],
    "Using M₁V₁ = M₂V₂: Apply the formula M₁V₁ = M₂V₂ with the given values.",
    ["Concentration terms","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0175', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Concentration terms', 'Hard', 'single_correct',
    [],
    ["42.50","40.93","29.18","82.75"],
    ["D"],
    "Using M₁V₁ = M₂V₂: Apply the formula M₁V₁ = M₂V₂ with the given values.",
    ["Concentration terms","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0176', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Stoichiometry', 'Medium', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["63.66","79.71","121.94","126.56"],
    ["B"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Stoichiometry","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0177', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Limiting reagent', 'Medium', 'single_correct',
    ["Find the molarity of a solution containing {moles} mol solute in {V} L.","How many moles of solute in {V} L of {M} M solution?"],
    ["6.51","9.59","9.74","9.29"],
    ["B"],
    "Using Molarity = moles/Volume(L): Apply the formula Molarity = moles/Volume(L) with the given values.",
    ["Limiting reagent","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0178', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Empirical/molecular formula', 'Medium', 'single_correct',
    [],
    ["78.35","134.97","128.81","130.94"],
    ["A"],
    "Using Normality = equivalents/Volume(L): Apply the formula Normality = equivalents/Volume(L) with the given values.",
    ["Empirical/molecular formula","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0179', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Empirical/molecular formula', 'Easy', 'single_correct',
    [],
    ["51.78","63.56","102.14","68.20"],
    ["A"],
    "Using M₁V₁ = M₂V₂: Apply the formula M₁V₁ = M₂V₂ with the given values.",
    ["Empirical/molecular formula","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0180', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Limiting reagent', 'Hard', 'single_correct',
    ["Find the molarity of a solution containing {moles} mol solute in {V} L.","How many moles of solute in {V} L of {M} M solution?"],
    ["92.16","158.37","90.08","69.36"],
    ["C"],
    "Using Molarity = moles/Volume(L): Apply the formula Molarity = moles/Volume(L) with the given values.",
    ["Limiting reagent","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0181', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Stoichiometry', 'Hard', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["49.35","86.78","32.66","28.82"],
    ["B"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Stoichiometry","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0182', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Stoichiometry', 'Hard', 'single_correct',
    [],
    ["100.74","145.89","94.53","175.59"],
    ["D"],
    "Using Molality = moles/kg solvent: Apply the formula Molality = moles/kg solvent with the given values.",
    ["Stoichiometry","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0183', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Concentration terms', 'Medium', 'single_correct',
    [],
    ["71.65","114.09","62.91","66.54"],
    ["C"],
    "Using M₁V₁ = M₂V₂: Apply the formula M₁V₁ = M₂V₂ with the given values.",
    ["Concentration terms","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0184', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Mole concept', 'Hard', 'single_correct',
    [],
    ["38.85","71.40","54.83","45.42"],
    ["B"],
    "Using Normality = equivalents/Volume(L): Apply the formula Normality = equivalents/Volume(L) with the given values.",
    ["Mole concept","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0185', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Concentration terms', 'Hard', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["47.16","75.76","39.33","91.09"],
    ["A"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Concentration terms","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0186', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Concentration terms', 'Medium', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["69.69","133.22","57.73","128.44"],
    ["B"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Concentration terms","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0187', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Mole concept', 'Easy', 'single_correct',
    ["Find the molarity of a solution containing {moles} mol solute in {V} L.","How many moles of solute in {V} L of {M} M solution?"],
    ["46.36","36.42","24.17","29.14"],
    ["D"],
    "Using Molarity = moles/Volume(L): Apply the formula Molarity = moles/Volume(L) with the given values.",
    ["Mole concept","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0188', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Mole concept', 'Medium', 'single_correct',
    [],
    ["98.06","117.79","97.97","124.46"],
    ["A"],
    "Using Molality = moles/kg solvent: Apply the formula Molality = moles/kg solvent with the given values.",
    ["Mole concept","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0189', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Mole concept', 'Hard', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["23.00","16.78","36.71","17.68"],
    ["C"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Mole concept","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0190', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Empirical/molecular formula', 'Hard', 'single_correct',
    ["Find the molarity of a solution containing {moles} mol solute in {V} L.","How many moles of solute in {V} L of {M} M solution?"],
    ["73.94","93.21","62.95","137.34"],
    ["A"],
    "Using Molarity = moles/Volume(L): Apply the formula Molarity = moles/Volume(L) with the given values.",
    ["Empirical/molecular formula","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0191', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Stoichiometry', 'Hard', 'single_correct',
    [],
    ["17.33","13.04","13.11","32.16"],
    ["D"],
    "Using Molality = moles/kg solvent: Apply the formula Molality = moles/kg solvent with the given values.",
    ["Stoichiometry","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0192', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Concentration terms', 'Medium', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["7.91","9.75","14.86","14.61"],
    ["B"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Concentration terms","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0193', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Empirical/molecular formula', 'Medium', 'single_correct',
    ["Find the molarity of a solution containing {moles} mol solute in {V} L.","How many moles of solute in {V} L of {M} M solution?"],
    ["27.29","44.93","23.01","26.82"],
    ["B"],
    "Using Molarity = moles/Volume(L): Apply the formula Molarity = moles/Volume(L) with the given values.",
    ["Empirical/molecular formula","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0194', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Limiting reagent', 'Easy', 'single_correct',
    [],
    ["19.57","16.26","10.77","25.26"],
    ["D"],
    "Using Normality = equivalents/Volume(L): Apply the formula Normality = equivalents/Volume(L) with the given values.",
    ["Limiting reagent","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0195', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Mole concept', 'Medium', 'single_correct',
    [],
    ["17.93","23.62","30.78","30.58"],
    ["D"],
    "Using Normality = equivalents/Volume(L): Apply the formula Normality = equivalents/Volume(L) with the given values.",
    ["Mole concept","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0196', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Limiting reagent', 'Easy', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["18.21","20.57","21.81","22.68"],
    ["B"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Limiting reagent","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0197', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Limiting reagent', 'Medium', 'single_correct',
    [],
    ["69.28","39.65","48.27","47.53"],
    ["D"],
    "Using Molality = moles/kg solvent: Apply the formula Molality = moles/kg solvent with the given values.",
    ["Limiting reagent","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0198', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Mole concept', 'Hard', 'single_correct',
    ["Find the number of moles in {mass} g of substance with molar mass {M} g/mol.","{n} moles of a substance has mass {mass} g. Find its molar mass."],
    ["67.64","117.08","45.80","112.72"],
    ["A"],
    "Using n = mass/Molar mass: Apply the formula n = mass/Molar mass with the given values.",
    ["Mole concept","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0199', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Concentration terms', 'Medium', 'single_correct',
    [],
    ["45.13","72.52","24.43","39.42"],
    ["C"],
    "Using Molality = moles/kg solvent: Apply the formula Molality = moles/kg solvent with the given values.",
    ["Concentration terms","class 11","chemistry"]
  );

  q('GEN-CHE-SOMEBASICCONCEPTSOFC-0200', 'Chemistry', 'Class 11', 'some basic concepts of chemistry', 'Mole concept', 'Medium', 'single_correct',
    [],
    ["45.04","75.57","71.08","38.74"],
    ["B"],
    "Using M₁V₁ = M₂V₂: Apply the formula M₁V₁ = M₂V₂ with the given values.",
    ["Mole concept","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0201', 'Chemistry', 'Class 11', 'electrochemistry', 'Corrosion', 'Hard', 'single_correct',
    ["For a cell with E° = {E0} V, calculate E at 298 K when Q = {Q}. (n = {n})","Calculate the emf of a cell with standard emf {E0} V and reaction quotient {Q}."],
    ["27.11","50.64","30.67","37.24"],
    ["D"],
    "Using E = E° - (RT/nF)lnQ: Apply the formula E = E° - (RT/nF)lnQ with the given values.",
    ["Corrosion","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0202', 'Chemistry', 'Class 11', 'electrochemistry', 'Galvanic cells', 'Medium', 'single_correct',
    [],
    ["43.46","53.82","66.22","38.53"],
    ["A"],
    "Using E°cell = E°cathode - E°anode: Apply the formula E°cell = E°cathode - E°anode with the given values.",
    ["Galvanic cells","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0203', 'Chemistry', 'Class 11', 'electrochemistry', 'Electrolysis', 'Medium', 'single_correct',
    [],
    ["86.57","155.44","151.00","116.58"],
    ["D"],
    "Using Faraday: m = ZIt: Apply the formula Faraday: m = ZIt with the given values.",
    ["Electrolysis","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0204', 'Chemistry', 'Class 11', 'electrochemistry', 'Conductivity', 'Easy', 'single_correct',
    ["For a cell with E° = {E0} V, calculate E at 298 K when Q = {Q}. (n = {n})","Calculate the emf of a cell with standard emf {E0} V and reaction quotient {Q}."],
    ["54.14","74.32","73.17","105.42"],
    ["A"],
    "Using E = E° - (RT/nF)lnQ: Apply the formula E = E° - (RT/nF)lnQ with the given values.",
    ["Conductivity","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0205', 'Chemistry', 'Class 11', 'electrochemistry', 'Electrolysis', 'Medium', 'single_correct',
    [],
    ["100.37","168.20","200.05","83.70"],
    ["A"],
    "Using E°cell = E°cathode - E°anode: Apply the formula E°cell = E°cathode - E°anode with the given values.",
    ["Electrolysis","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0206', 'Chemistry', 'Class 11', 'electrochemistry', 'Corrosion', 'Easy', 'single_correct',
    [],
    ["46.49","86.54","88.81","34.27"],
    ["C"],
    "Using Faraday: m = ZIt: Apply the formula Faraday: m = ZIt with the given values.",
    ["Corrosion","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0207', 'Chemistry', 'Class 11', 'electrochemistry', 'Conductivity', 'Easy', 'single_correct',
    [],
    ["98.88","51.71","186.76","186.08"],
    ["B"],
    "Using Faraday: m = ZIt: Apply the formula Faraday: m = ZIt with the given values.",
    ["Conductivity","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0208', 'Chemistry', 'Class 11', 'electrochemistry', 'Nernst equation', 'Easy', 'single_correct',
    [],
    ["37.81","52.69","72.43","52.07"],
    ["A"],
    "Using Λ = κ/c: Apply the formula Λ = κ/c with the given values.",
    ["Nernst equation","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0209', 'Chemistry', 'Class 11', 'electrochemistry', 'Corrosion', 'Easy', 'single_correct',
    [],
    ["85.94","112.33","118.28","87.94"],
    ["D"],
    "Using ΔG = -nFE: Apply the formula ΔG = -nFE with the given values.",
    ["Corrosion","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0210', 'Chemistry', 'Class 11', 'electrochemistry', 'Electrolysis', 'Easy', 'single_correct',
    [],
    ["15.12","24.54","8.09","28.67"],
    ["B"],
    "Using Λ = κ/c: Apply the formula Λ = κ/c with the given values.",
    ["Electrolysis","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0211', 'Chemistry', 'Class 11', 'electrochemistry', 'Nernst equation', 'Hard', 'single_correct',
    [],
    ["14.57","14.08","8.60","14.88"],
    ["C"],
    "Using Faraday: m = ZIt: Apply the formula Faraday: m = ZIt with the given values.",
    ["Nernst equation","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0212', 'Chemistry', 'Class 11', 'electrochemistry', 'Galvanic cells', 'Medium', 'single_correct',
    [],
    ["10.00","17.21","14.33","16.86"],
    ["D"],
    "Using E°cell = E°cathode - E°anode: Apply the formula E°cell = E°cathode - E°anode with the given values.",
    ["Galvanic cells","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0213', 'Chemistry', 'Class 11', 'electrochemistry', 'Galvanic cells', 'Medium', 'single_correct',
    ["For a cell with E° = {E0} V, calculate E at 298 K when Q = {Q}. (n = {n})","Calculate the emf of a cell with standard emf {E0} V and reaction quotient {Q}."],
    ["57.67","70.90","44.22","68.32"],
    ["C"],
    "Using E = E° - (RT/nF)lnQ: Apply the formula E = E° - (RT/nF)lnQ with the given values.",
    ["Galvanic cells","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0214', 'Chemistry', 'Class 11', 'electrochemistry', 'Nernst equation', 'Medium', 'single_correct',
    [],
    ["46.00","89.54","50.09","51.84"],
    ["C"],
    "Using Λ = κ/c: Apply the formula Λ = κ/c with the given values.",
    ["Nernst equation","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0215', 'Chemistry', 'Class 11', 'electrochemistry', 'Electrolysis', 'Hard', 'single_correct',
    [],
    ["52.76","69.76","32.37","80.77"],
    ["D"],
    "Using ΔG = -nFE: Apply the formula ΔG = -nFE with the given values.",
    ["Electrolysis","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0216', 'Chemistry', 'Class 11', 'electrochemistry', 'Electrolysis', 'Hard', 'single_correct',
    [],
    ["2.57","3.60","1.76","3.43"],
    ["D"],
    "Using E°cell = E°cathode - E°anode: Apply the formula E°cell = E°cathode - E°anode with the given values.",
    ["Electrolysis","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0217', 'Chemistry', 'Class 11', 'electrochemistry', 'Conductivity', 'Easy', 'single_correct',
    ["For a cell with E° = {E0} V, calculate E at 298 K when Q = {Q}. (n = {n})","Calculate the emf of a cell with standard emf {E0} V and reaction quotient {Q}."],
    ["88.18","174.83","51.88","127.35"],
    ["B"],
    "Using E = E° - (RT/nF)lnQ: Apply the formula E = E° - (RT/nF)lnQ with the given values.",
    ["Conductivity","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0218', 'Chemistry', 'Class 11', 'electrochemistry', 'Electrolysis', 'Hard', 'single_correct',
    [],
    ["70.25","126.55","116.18","101.71"],
    ["C"],
    "Using ΔG = -nFE: Apply the formula ΔG = -nFE with the given values.",
    ["Electrolysis","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0219', 'Chemistry', 'Class 11', 'electrochemistry', 'Conductivity', 'Hard', 'single_correct',
    ["For a cell with E° = {E0} V, calculate E at 298 K when Q = {Q}. (n = {n})","Calculate the emf of a cell with standard emf {E0} V and reaction quotient {Q}."],
    ["63.77","45.31","94.73","51.17"],
    ["D"],
    "Using E = E° - (RT/nF)lnQ: Apply the formula E = E° - (RT/nF)lnQ with the given values.",
    ["Conductivity","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0220', 'Chemistry', 'Class 11', 'electrochemistry', 'Galvanic cells', 'Hard', 'single_correct',
    [],
    ["95.07","94.06","112.77","120.54"],
    ["C"],
    "Using Λ = κ/c: Apply the formula Λ = κ/c with the given values.",
    ["Galvanic cells","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0221', 'Chemistry', 'Class 11', 'electrochemistry', 'Nernst equation', 'Hard', 'single_correct',
    [],
    ["80.28","54.44","152.96","159.40"],
    ["D"],
    "Using ΔG = -nFE: Apply the formula ΔG = -nFE with the given values.",
    ["Nernst equation","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0222', 'Chemistry', 'Class 11', 'electrochemistry', 'Nernst equation', 'Easy', 'single_correct',
    ["For a cell with E° = {E0} V, calculate E at 298 K when Q = {Q}. (n = {n})","Calculate the emf of a cell with standard emf {E0} V and reaction quotient {Q}."],
    ["21.01","31.62","40.31","12.79"],
    ["A"],
    "Using E = E° - (RT/nF)lnQ: Apply the formula E = E° - (RT/nF)lnQ with the given values.",
    ["Nernst equation","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0223', 'Chemistry', 'Class 11', 'electrochemistry', 'Galvanic cells', 'Medium', 'single_correct',
    [],
    ["58.43","89.18","52.20","39.72"],
    ["C"],
    "Using E°cell = E°cathode - E°anode: Apply the formula E°cell = E°cathode - E°anode with the given values.",
    ["Galvanic cells","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0224', 'Chemistry', 'Class 11', 'electrochemistry', 'Nernst equation', 'Hard', 'single_correct',
    ["For a cell with E° = {E0} V, calculate E at 298 K when Q = {Q}. (n = {n})","Calculate the emf of a cell with standard emf {E0} V and reaction quotient {Q}."],
    ["7.78","9.78","14.57","9.25"],
    ["D"],
    "Using E = E° - (RT/nF)lnQ: Apply the formula E = E° - (RT/nF)lnQ with the given values.",
    ["Nernst equation","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0225', 'Chemistry', 'Class 11', 'electrochemistry', 'Electrolysis', 'Medium', 'single_correct',
    [],
    ["91.73","144.17","124.70","155.00"],
    ["A"],
    "Using Λ = κ/c: Apply the formula Λ = κ/c with the given values.",
    ["Electrolysis","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0226', 'Chemistry', 'Class 11', 'electrochemistry', 'Conductivity', 'Easy', 'single_correct',
    [],
    ["64.12","39.34","58.18","85.99"],
    ["D"],
    "Using ΔG = -nFE: Apply the formula ΔG = -nFE with the given values.",
    ["Conductivity","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0227', 'Chemistry', 'Class 11', 'electrochemistry', 'Corrosion', 'Hard', 'single_correct',
    [],
    ["23.52","34.22","41.58","45.79"],
    ["D"],
    "Using E°cell = E°cathode - E°anode: Apply the formula E°cell = E°cathode - E°anode with the given values.",
    ["Corrosion","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0228', 'Chemistry', 'Class 11', 'electrochemistry', 'Galvanic cells', 'Medium', 'single_correct',
    [],
    ["16.01","11.82","10.85","8.44"],
    ["D"],
    "Using Faraday: m = ZIt: Apply the formula Faraday: m = ZIt with the given values.",
    ["Galvanic cells","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0229', 'Chemistry', 'Class 11', 'electrochemistry', 'Galvanic cells', 'Medium', 'single_correct',
    [],
    ["5.59","7.84","5.80","7.47"],
    ["A"],
    "Using Faraday: m = ZIt: Apply the formula Faraday: m = ZIt with the given values.",
    ["Galvanic cells","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0230', 'Chemistry', 'Class 11', 'electrochemistry', 'Conductivity', 'Easy', 'single_correct',
    [],
    ["61.56","90.97","59.70","37.44"],
    ["A"],
    "Using Λ = κ/c: Apply the formula Λ = κ/c with the given values.",
    ["Conductivity","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0231', 'Chemistry', 'Class 11', 'electrochemistry', 'Nernst equation', 'Easy', 'single_correct',
    [],
    ["9.22","10.03","15.65","11.78"],
    ["C"],
    "Using E°cell = E°cathode - E°anode: Apply the formula E°cell = E°cathode - E°anode with the given values.",
    ["Nernst equation","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0232', 'Chemistry', 'Class 11', 'electrochemistry', 'Conductivity', 'Easy', 'single_correct',
    [],
    ["12.07","14.73","11.64","10.57"],
    ["D"],
    "Using Λ = κ/c: Apply the formula Λ = κ/c with the given values.",
    ["Conductivity","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0233', 'Chemistry', 'Class 11', 'electrochemistry', 'Galvanic cells', 'Medium', 'single_correct',
    [],
    ["91.20","74.57","135.14","178.66"],
    ["A"],
    "Using Λ = κ/c: Apply the formula Λ = κ/c with the given values.",
    ["Galvanic cells","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0234', 'Chemistry', 'Class 11', 'electrochemistry', 'Galvanic cells', 'Easy', 'single_correct',
    [],
    ["16.49","20.21","16.57","11.77"],
    ["C"],
    "Using Faraday: m = ZIt: Apply the formula Faraday: m = ZIt with the given values.",
    ["Galvanic cells","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0235', 'Chemistry', 'Class 11', 'electrochemistry', 'Conductivity', 'Hard', 'single_correct',
    ["For a cell with E° = {E0} V, calculate E at 298 K when Q = {Q}. (n = {n})","Calculate the emf of a cell with standard emf {E0} V and reaction quotient {Q}."],
    ["65.12","105.34","46.19","116.19"],
    ["D"],
    "Using E = E° - (RT/nF)lnQ: Apply the formula E = E° - (RT/nF)lnQ with the given values.",
    ["Conductivity","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0236', 'Chemistry', 'Class 11', 'electrochemistry', 'Electrolysis', 'Easy', 'single_correct',
    [],
    ["44.34","35.22","33.21","83.89"],
    ["A"],
    "Using E°cell = E°cathode - E°anode: Apply the formula E°cell = E°cathode - E°anode with the given values.",
    ["Electrolysis","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0237', 'Chemistry', 'Class 11', 'electrochemistry', 'Electrolysis', 'Medium', 'single_correct',
    [],
    ["7.61","8.95","11.87","8.74"],
    ["D"],
    "Using E°cell = E°cathode - E°anode: Apply the formula E°cell = E°cathode - E°anode with the given values.",
    ["Electrolysis","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0238', 'Chemistry', 'Class 11', 'electrochemistry', 'Electrolysis', 'Hard', 'single_correct',
    [],
    ["54.35","105.12","49.80","106.31"],
    ["C"],
    "Using ΔG = -nFE: Apply the formula ΔG = -nFE with the given values.",
    ["Electrolysis","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0239', 'Chemistry', 'Class 11', 'electrochemistry', 'Galvanic cells', 'Medium', 'single_correct',
    ["For a cell with E° = {E0} V, calculate E at 298 K when Q = {Q}. (n = {n})","Calculate the emf of a cell with standard emf {E0} V and reaction quotient {Q}."],
    ["76.96","137.07","95.85","65.98"],
    ["A"],
    "Using E = E° - (RT/nF)lnQ: Apply the formula E = E° - (RT/nF)lnQ with the given values.",
    ["Galvanic cells","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0240', 'Chemistry', 'Class 11', 'electrochemistry', 'Nernst equation', 'Hard', 'single_correct',
    [],
    ["22.76","13.96","41.09","15.36"],
    ["C"],
    "Using Λ = κ/c: Apply the formula Λ = κ/c with the given values.",
    ["Nernst equation","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0241', 'Chemistry', 'Class 11', 'electrochemistry', 'Nernst equation', 'Easy', 'single_correct',
    ["For a cell with E° = {E0} V, calculate E at 298 K when Q = {Q}. (n = {n})","Calculate the emf of a cell with standard emf {E0} V and reaction quotient {Q}."],
    ["83.27","88.62","73.15","143.49"],
    ["C"],
    "Using E = E° - (RT/nF)lnQ: Apply the formula E = E° - (RT/nF)lnQ with the given values.",
    ["Nernst equation","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0242', 'Chemistry', 'Class 11', 'electrochemistry', 'Nernst equation', 'Easy', 'single_correct',
    [],
    ["8.83","15.70","12.19","10.61"],
    ["A"],
    "Using Faraday: m = ZIt: Apply the formula Faraday: m = ZIt with the given values.",
    ["Nernst equation","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0243', 'Chemistry', 'Class 11', 'electrochemistry', 'Corrosion', 'Hard', 'single_correct',
    [],
    ["32.21","55.45","29.74","30.48"],
    ["A"],
    "Using Faraday: m = ZIt: Apply the formula Faraday: m = ZIt with the given values.",
    ["Corrosion","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0244', 'Chemistry', 'Class 11', 'electrochemistry', 'Conductivity', 'Easy', 'single_correct',
    [],
    ["16.17","22.61","9.28","24.51"],
    ["B"],
    "Using ΔG = -nFE: Apply the formula ΔG = -nFE with the given values.",
    ["Conductivity","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0245', 'Chemistry', 'Class 11', 'electrochemistry', 'Galvanic cells', 'Hard', 'single_correct',
    ["For a cell with E° = {E0} V, calculate E at 298 K when Q = {Q}. (n = {n})","Calculate the emf of a cell with standard emf {E0} V and reaction quotient {Q}."],
    ["25.66","48.99","19.44","37.06"],
    ["C"],
    "Using E = E° - (RT/nF)lnQ: Apply the formula E = E° - (RT/nF)lnQ with the given values.",
    ["Galvanic cells","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0246', 'Chemistry', 'Class 11', 'electrochemistry', 'Electrolysis', 'Easy', 'single_correct',
    [],
    ["99.86","102.34","139.08","155.47"],
    ["C"],
    "Using Λ = κ/c: Apply the formula Λ = κ/c with the given values.",
    ["Electrolysis","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0247', 'Chemistry', 'Class 11', 'electrochemistry', 'Corrosion', 'Hard', 'single_correct',
    [],
    ["90.50","162.27","120.98","97.54"],
    ["A"],
    "Using ΔG = -nFE: Apply the formula ΔG = -nFE with the given values.",
    ["Corrosion","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0248', 'Chemistry', 'Class 11', 'electrochemistry', 'Corrosion', 'Easy', 'single_correct',
    [],
    ["38.65","68.48","61.39","27.53"],
    ["C"],
    "Using Λ = κ/c: Apply the formula Λ = κ/c with the given values.",
    ["Corrosion","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0249', 'Chemistry', 'Class 11', 'electrochemistry', 'Conductivity', 'Medium', 'single_correct',
    [],
    ["11.14","5.71","21.60","17.33"],
    ["A"],
    "Using Faraday: m = ZIt: Apply the formula Faraday: m = ZIt with the given values.",
    ["Conductivity","class 11","chemistry"]
  );

  q('GEN-CHE-ELECTROCHEMISTRY-0250', 'Chemistry', 'Class 11', 'electrochemistry', 'Corrosion', 'Medium', 'single_correct',
    [],
    ["32.54","42.22","22.63","53.67"],
    ["C"],
    "Using Faraday: m = ZIt: Apply the formula Faraday: m = ZIt with the given values.",
    ["Corrosion","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0251', 'Chemistry', 'Class 11', 'redox reactions', 'Rate law', 'Medium', 'single_correct',
    [],
    ["93.53","160.04","184.36","146.77"],
    ["A"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0252', 'Chemistry', 'Class 11', 'redox reactions', 'Arrhenius equation', 'Medium', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["7.05","13.91","5.48","6.90"],
    ["C"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0253', 'Chemistry', 'Class 11', 'redox reactions', 'Rate law', 'Easy', 'single_correct',
    [],
    ["92.55","149.22","133.45","171.74"],
    ["A"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0254', 'Chemistry', 'Class 11', 'redox reactions', 'Order/molecularity', 'Easy', 'single_correct',
    [],
    ["77.60","63.69","112.20","41.57"],
    ["A"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0255', 'Chemistry', 'Class 11', 'redox reactions', 'Arrhenius equation', 'Hard', 'single_correct',
    [],
    ["32.15","50.26","21.89","26.52"],
    ["C"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0256', 'Chemistry', 'Class 11', 'redox reactions', 'Order/molecularity', 'Medium', 'single_correct',
    [],
    ["53.21","58.87","93.95","47.43"],
    ["B"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0257', 'Chemistry', 'Class 11', 'redox reactions', 'Arrhenius equation', 'Medium', 'single_correct',
    [],
    ["9.97","7.01","12.37","17.17"],
    ["B"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0258', 'Chemistry', 'Class 11', 'redox reactions', 'Arrhenius equation', 'Medium', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["76.76","89.94","95.60","39.84"],
    ["A"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0259', 'Chemistry', 'Class 11', 'redox reactions', 'Arrhenius equation', 'Easy', 'single_correct',
    [],
    ["38.11","75.51","36.98","72.49"],
    ["B"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0260', 'Chemistry', 'Class 11', 'redox reactions', 'Arrhenius equation', 'Medium', 'single_correct',
    [],
    ["94.22","71.11","118.34","117.31"],
    ["A"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0261', 'Chemistry', 'Class 11', 'redox reactions', 'Order/molecularity', 'Hard', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["16.90","30.03","13.66","10.93"],
    ["D"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0262', 'Chemistry', 'Class 11', 'redox reactions', 'Integrated rate equations', 'Medium', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["1.78","1.35","2.73","2.49"],
    ["C"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0263', 'Chemistry', 'Class 11', 'redox reactions', 'Arrhenius equation', 'Medium', 'single_correct',
    [],
    ["49.67","48.52","65.92","67.29"],
    ["D"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0264', 'Chemistry', 'Class 11', 'redox reactions', 'Integrated rate equations', 'Medium', 'single_correct',
    [],
    ["82.59","134.53","153.88","70.49"],
    ["D"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0265', 'Chemistry', 'Class 11', 'redox reactions', 'Rate law', 'Hard', 'single_correct',
    [],
    ["93.53","50.99","70.07","159.28"],
    ["A"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0266', 'Chemistry', 'Class 11', 'redox reactions', 'Rate law', 'Easy', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["57.20","48.50","109.54","37.92"],
    ["D"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0267', 'Chemistry', 'Class 11', 'redox reactions', 'Order/molecularity', 'Easy', 'single_correct',
    [],
    ["40.45","63.15","78.82","59.70"],
    ["D"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0268', 'Chemistry', 'Class 11', 'redox reactions', 'Arrhenius equation', 'Hard', 'single_correct',
    [],
    ["65.47","78.40","67.43","37.43"],
    ["A"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0269', 'Chemistry', 'Class 11', 'redox reactions', 'Half-life', 'Hard', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["3.84","2.83","2.97","6.31"],
    ["D"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Half-life","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0270', 'Chemistry', 'Class 11', 'redox reactions', 'Rate law', 'Medium', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["95.62","71.18","171.56","169.30"],
    ["A"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0271', 'Chemistry', 'Class 11', 'redox reactions', 'Rate law', 'Medium', 'single_correct',
    [],
    ["42.44","28.52","45.86","82.83"],
    ["C"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0272', 'Chemistry', 'Class 11', 'redox reactions', 'Rate law', 'Easy', 'single_correct',
    [],
    ["17.38","34.65","21.07","26.05"],
    ["A"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0273', 'Chemistry', 'Class 11', 'redox reactions', 'Half-life', 'Medium', 'single_correct',
    [],
    ["1.96","2.87","3.32","2.13"],
    ["D"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Half-life","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0274', 'Chemistry', 'Class 11', 'redox reactions', 'Order/molecularity', 'Hard', 'single_correct',
    [],
    ["49.63","43.77","78.00","72.62"],
    ["C"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0275', 'Chemistry', 'Class 11', 'redox reactions', 'Half-life', 'Easy', 'single_correct',
    [],
    ["63.03","101.21","116.95","71.25"],
    ["A"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Half-life","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0276', 'Chemistry', 'Class 11', 'redox reactions', 'Integrated rate equations', 'Easy', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["1.87","3.38","1.70","3.48"],
    ["B"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0277', 'Chemistry', 'Class 11', 'redox reactions', 'Order/molecularity', 'Hard', 'single_correct',
    [],
    ["49.68","79.79","70.80","97.32"],
    ["D"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0278', 'Chemistry', 'Class 11', 'redox reactions', 'Rate law', 'Medium', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["61.85","55.03","69.28","50.91"],
    ["C"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0279', 'Chemistry', 'Class 11', 'redox reactions', 'Arrhenius equation', 'Hard', 'single_correct',
    [],
    ["21.75","42.12","42.36","22.79"],
    ["D"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0280', 'Chemistry', 'Class 11', 'redox reactions', 'Integrated rate equations', 'Easy', 'single_correct',
    [],
    ["84.75","163.36","164.86","145.60"],
    ["B"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0281', 'Chemistry', 'Class 11', 'redox reactions', 'Integrated rate equations', 'Hard', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["15.64","30.24","17.32","28.44"],
    ["A"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0282', 'Chemistry', 'Class 11', 'redox reactions', 'Integrated rate equations', 'Easy', 'single_correct',
    [],
    ["61.11","49.66","82.92","43.94"],
    ["B"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0283', 'Chemistry', 'Class 11', 'redox reactions', 'Integrated rate equations', 'Easy', 'single_correct',
    [],
    ["95.98","130.51","133.00","144.94"],
    ["B"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0284', 'Chemistry', 'Class 11', 'redox reactions', 'Integrated rate equations', 'Hard', 'single_correct',
    [],
    ["100.77","79.96","52.38","163.03"],
    ["D"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0285', 'Chemistry', 'Class 11', 'redox reactions', 'Arrhenius equation', 'Easy', 'single_correct',
    [],
    ["64.33","81.09","119.51","40.72"],
    ["B"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0286', 'Chemistry', 'Class 11', 'redox reactions', 'Integrated rate equations', 'Easy', 'single_correct',
    [],
    ["78.69","61.46","120.99","57.52"],
    ["B"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0287', 'Chemistry', 'Class 11', 'redox reactions', 'Half-life', 'Medium', 'single_correct',
    [],
    ["14.78","25.83","8.34","23.03"],
    ["C"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Half-life","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0288', 'Chemistry', 'Class 11', 'redox reactions', 'Integrated rate equations', 'Hard', 'single_correct',
    [],
    ["60.28","55.28","118.63","113.87"],
    ["D"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0289', 'Chemistry', 'Class 11', 'redox reactions', 'Rate law', 'Hard', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["92.27","67.91","149.31","155.84"],
    ["A"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0290', 'Chemistry', 'Class 11', 'redox reactions', 'Arrhenius equation', 'Medium', 'single_correct',
    [],
    ["15.93","16.49","18.79","19.29"],
    ["C"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0291', 'Chemistry', 'Class 11', 'redox reactions', 'Arrhenius equation', 'Easy', 'single_correct',
    [],
    ["4.78","6.65","4.91","3.11"],
    ["C"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0292', 'Chemistry', 'Class 11', 'redox reactions', 'Integrated rate equations', 'Hard', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["59.32","51.07","87.79","54.57"],
    ["A"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0293', 'Chemistry', 'Class 11', 'redox reactions', 'Order/molecularity', 'Hard', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["48.75","92.41","76.82","79.39"],
    ["B"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0294', 'Chemistry', 'Class 11', 'redox reactions', 'Rate law', 'Medium', 'single_correct',
    [],
    ["67.77","89.00","72.88","47.24"],
    ["D"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Rate law","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0295', 'Chemistry', 'Class 11', 'redox reactions', 'Order/molecularity', 'Medium', 'single_correct',
    [],
    ["17.41","19.94","33.71","12.52"],
    ["C"],
    "Using First order: t½ = ln2/k: Apply the formula First order: t½ = ln2/k with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0296', 'Chemistry', 'Class 11', 'redox reactions', 'Arrhenius equation', 'Medium', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["88.77","103.78","51.80","58.83"],
    ["A"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Arrhenius equation","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0297', 'Chemistry', 'Class 11', 'redox reactions', 'Half-life', 'Easy', 'single_correct',
    [],
    ["26.65","38.13","52.17","35.32"],
    ["A"],
    "Using Arrhenius: k = Ae^(-Ea/RT): Apply the formula Arrhenius: k = Ae^(-Ea/RT) with the given values.",
    ["Half-life","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0298', 'Chemistry', 'Class 11', 'redox reactions', 'Order/molecularity', 'Medium', 'single_correct',
    [],
    ["18.70","26.97","15.66","25.76"],
    ["C"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0299', 'Chemistry', 'Class 11', 'redox reactions', 'Order/molecularity', 'Medium', 'single_correct',
    [],
    ["55.52","59.31","108.13","51.12"],
    ["D"],
    "Using First order: ln[A] = -kt + ln[A]₀: Apply the formula First order: ln[A] = -kt + ln[A]₀ with the given values.",
    ["Order/molecularity","class 11","chemistry"]
  );

  q('GEN-CHE-REDOXREACTIONS-0300', 'Chemistry', 'Class 11', 'redox reactions', 'Integrated rate equations', 'Medium', 'single_correct',
    ["For reaction A + B → products, rate = k[A][B]². If [A] = {A} M and [B] = {B} M, rate = {rate} M/s. Find k.","When [A] is doubled, rate doubles. When [B] is doubled, rate quadruples. What is the order w.r.t. A and B?"],
    ["76.32","78.44","69.40","81.18"],
    ["D"],
    "Using Rate = k[A]ˣ[B]ʸ: Apply the formula Rate = k[A]ˣ[B]ʸ with the given values.",
    ["Integrated rate equations","class 11","chemistry"]
  );

  });
window.__JEE_CLASS11_ADDITIONAL_CHEMISTRY__ = QS;
