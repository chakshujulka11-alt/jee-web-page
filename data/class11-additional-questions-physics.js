// JEE Practice Lab — Physics Questions (1168 questions)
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

  q('JEE-STYLE-PHY-00001', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 10 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["0","2","1","3"],
    ["C"],
    "T = 2u sinθ/g = 2×10×sin(30°)/10 = 1 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00002', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 2 kg body initially at rest receives a net work of 18 J. What speed does it attain?",
    ["3.24","6.24","4.24","5.24"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×18/2) = 4.24 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00003', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 1 kg is attached to a spring of force constant 25 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.26","1.26","3.26","2.26"],
    ["B"],
    "T = 2π√(m/k) = 2π√(1/25) = 1.26 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00004', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 2 Ω and 3 Ω are connected in parallel. Find their equivalent resistance.",
    ["2.2","3.2","1.2","0.2"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 2×3/(2+3) = 1.2 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00005', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 2 μF is connected across a potential difference of 3 V. What charge is stored, in μC?",
    ["4.8","7.2","6","8.4"],
    ["C"],
    "Q = CV = 2×3 = 6 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00006', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 11 cm from a converging lens of focal length 5 cm. Using magnitudes, find the image distance.",
    ["12.83","11","9.17","7.33"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 11×5/(11−5) = 9.17 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00007', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 2 μC moves at 3×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons.",
    ["4","2","3","5"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 2×3×0.5 N = 3 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00008', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "1 mol of an ideal gas is at 250 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["290990","166280","207850","249420"],
    ["C"],
    "PV = nRT, so P = nRT/V = 1×8.314×250/0.01 = 207850 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00009', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 50 N m⁻¹ is compressed by 0.1 m. How much elastic potential energy is stored?",
    ["1.25","2.25","-0.75","0.25"],
    ["D"],
    "U = ½kx² = ½×50×0.1² = 0.25 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00010', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 1 A flows through a resistor of 2 Ω. What is the potential difference across it?",
    ["2","1","4","3"],
    ["A"],
    "V = IR = 1×2 = 2 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00011', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 2 N m. Find the force.",
    ["14","10","8","12"],
    ["B"],
    "τ = rF, so F = τ/r = 2/0.2 = 10 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00012', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 2 kg object slows from 3 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["11.2","8","9.6","6.4"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×2×(3²−1²) = 8 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00013', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 2 N acts normally on an area of 0.5 m². What pressure is exerted?",
    ["3","4","6","5"],
    ["B"],
    "P = F/A = 2/0.5 = 4 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00014', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 4 m s⁻¹ and moves with constant acceleration 3 m s⁻² for 3 s. What distance does it cover?",
    ["20.4","25.5","35.7","30.6"],
    ["B"],
    "Use s = ut + ½at² = 4×3 + ½×3×3² = 25.5 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00015', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 11 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["3.56","1.56","2.56","0.56"],
    ["B"],
    "T = 2u sinθ/g = 2×11×sin(45°)/10 = 1.56 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00016', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 3 kg body initially at rest receives a net work of 24 J. What speed does it attain?",
    ["3","6","5","4"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×24/3) = 4 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00017', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 2 kg is attached to a spring of force constant 35 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.5","3.5","2.5","0.5"],
    ["A"],
    "T = 2π√(m/k) = 2π√(2/35) = 1.5 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00018', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 3 Ω and 5 Ω are connected in parallel. Find their equivalent resistance.",
    ["1.88","3.88","2.88","0.88"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 3×5/(3+5) = 1.88 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00019', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 3 μF is connected across a potential difference of 4 V. What charge is stored, in μC?",
    ["9.6","14.4","12","16.8"],
    ["C"],
    "Q = CV = 3×4 = 12 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00020', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 14 cm from a converging lens of focal length 6 cm. Using magnitudes, find the image distance.",
    ["14.7","12.6","10.5","8.4"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 14×6/(14−6) = 10.5 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00021', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 3 μC moves at 4×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons.",
    ["9","7.2","10.8","12.6"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 3×4×0.75 N = 9 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00022', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "2 mol of an ideal gas is at 260 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["216164","302629.6","172931.2","259396.8"],
    ["A"],
    "PV = nRT, so P = nRT/V = 2×8.314×260/0.02 = 216164 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00023', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 60 N m⁻¹ is compressed by 0.2 m. How much elastic potential energy is stored?",
    ["2.2","3.2","1.2","0.2"],
    ["C"],
    "U = ½kx² = ½×60×0.2² = 1.2 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00024', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 2 A flows through a resistor of 3 Ω. What is the potential difference across it?",
    ["8.4","7.2","6","4.8"],
    ["C"],
    "V = IR = 2×3 = 6 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00025', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 3 N m. Find the force.",
    ["6","9","10.5","7.5"],
    ["D"],
    "τ = rF, so F = τ/r = 3/0.4 = 7.5 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00026', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 3 kg object slows from 4 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["25.2","14.4","21.6","18"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×3×(4²−2²) = 18 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00027', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 3 N acts normally on an area of 1.0 m². What pressure is exerted?",
    ["4","5","2","3"],
    ["D"],
    "P = F/A = 3/1.0 = 3 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00028', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 5 m s⁻¹ and moves with constant acceleration 4 m s⁻² for 4 s. What distance does it cover?",
    ["72.8","52","62.4","41.6"],
    ["B"],
    "Use s = ut + ½at² = 5×4 + ½×4×4² = 52 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00029', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 12 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["2.08","3.08","4.08","1.08"],
    ["A"],
    "T = 2u sinθ/g = 2×12×sin(60°)/10 = 2.08 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00030', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 4 kg body initially at rest receives a net work of 30 J. What speed does it attain?",
    ["5.87","4.87","2.87","3.87"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×30/4) = 3.87 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00031', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 3 kg is attached to a spring of force constant 45 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.62","3.62","2.62","1.62"],
    ["D"],
    "T = 2π√(m/k) = 2π√(3/45) = 1.62 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00032', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 4 Ω and 7 Ω are connected in parallel. Find their equivalent resistance.",
    ["3.55","4.55","1.55","2.55"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 4×7/(4+7) = 2.55 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00033', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 4 μF is connected across a potential difference of 5 V. What charge is stored, in μC?",
    ["24","28","16","20"],
    ["D"],
    "Q = CV = 4×5 = 20 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00034', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 17 cm from a converging lens of focal length 7 cm. Using magnitudes, find the image distance.",
    ["9.52","14.28","16.66","11.9"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 17×7/(17−7) = 11.9 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00035', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 4 μC moves at 5×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons.",
    ["20","28","24","16"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 4×5×1.0 N = 20 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00036', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "3 mol of an ideal gas is at 270 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["179582.4","224478","314269.2","269373.6"],
    ["B"],
    "PV = nRT, so P = nRT/V = 3×8.314×270/0.03 = 224478 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00037', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 70 N m⁻¹ is compressed by 0.3 m. How much elastic potential energy is stored?",
    ["5.15","2.15","4.15","3.15"],
    ["D"],
    "U = ½kx² = ½×70×0.3² = 3.15 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00038', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 3 A flows through a resistor of 4 Ω. What is the potential difference across it?",
    ["16.8","9.6","14.4","12"],
    ["D"],
    "V = IR = 3×4 = 12 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00039', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 4 N m. Find the force.",
    ["8","5.33","6.67","9.33"],
    ["C"],
    "τ = rF, so F = τ/r = 4/0.6 = 6.67 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00040', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 4 kg object slows from 5 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["44.8","32","25.6","38.4"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×4×(5²−3²) = 32 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00041', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 4 N acts normally on an area of 1.5 m². What pressure is exerted?",
    ["2.67","3.67","1.67","4.67"],
    ["A"],
    "P = F/A = 4/1.5 = 2.67 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00042', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 6 m s⁻¹ and moves with constant acceleration 5 m s⁻² for 5 s. What distance does it cover?",
    ["129.5","74","92.5","111"],
    ["C"],
    "Use s = ut + ½at² = 6×5 + ½×5×5² = 92.5 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00043', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 13 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["3.3","1.3","0.3","2.3"],
    ["B"],
    "T = 2u sinθ/g = 2×13×sin(30°)/10 = 1.3 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00044', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 5 kg body initially at rest receives a net work of 36 J. What speed does it attain?",
    ["3.79","2.79","5.79","4.79"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×36/5) = 3.79 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00045', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 4 kg is attached to a spring of force constant 55 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.69","0.69","1.69","3.69"],
    ["C"],
    "T = 2π√(m/k) = 2π√(4/55) = 1.69 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00046', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 5 Ω and 9 Ω are connected in parallel. Find their equivalent resistance.",
    ["5.21","2.21","3.21","4.21"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 5×9/(5+9) = 3.21 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00047', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 5 μF is connected across a potential difference of 6 V. What charge is stored, in μC?",
    ["42","24","36","30"],
    ["D"],
    "Q = CV = 5×6 = 30 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00048', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 20 cm from a converging lens of focal length 8 cm. Using magnitudes, find the image distance.",
    ["13.33","10.67","16","18.67"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 20×8/(20−8) = 13.33 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00049', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 5 μC moves at 6×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons.",
    ["30","45","52.5","37.5"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 5×6×1.25 N = 37.5 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00050', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "4 mol of an ideal gas is at 280 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["186233.6","279350.4","325908.8","232792"],
    ["D"],
    "PV = nRT, so P = nRT/V = 4×8.314×280/0.04 = 232792 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00051', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 80 N m⁻¹ is compressed by 0.4 m. How much elastic potential energy is stored?",
    ["6.4","8.96","7.68","5.12"],
    ["A"],
    "U = ½kx² = ½×80×0.4² = 6.4 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00052', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 4 A flows through a resistor of 5 Ω. What is the potential difference across it?",
    ["24","16","20","28"],
    ["C"],
    "V = IR = 4×5 = 20 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00053', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 5 N m. Find the force.",
    ["7.5","5","6.25","8.75"],
    ["C"],
    "τ = rF, so F = τ/r = 5/0.8 = 6.25 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00054', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 5 kg object slows from 6 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["70","40","50","60"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×5×(6²−4²) = 50 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00055', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 5 N acts normally on an area of 2.0 m². What pressure is exerted?",
    ["4.5","2.5","3.5","1.5"],
    ["B"],
    "P = F/A = 5/2.0 = 2.5 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00056', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 7 m s⁻¹ and moves with constant acceleration 6 m s⁻² for 6 s. What distance does it cover?",
    ["120","150","180","210"],
    ["B"],
    "Use s = ut + ½at² = 7×6 + ½×6×6² = 150 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00057', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 14 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["2.98","0.98","1.98","3.98"],
    ["C"],
    "T = 2u sinθ/g = 2×14×sin(45°)/10 = 1.98 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00058', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 6 kg body initially at rest receives a net work of 42 J. What speed does it attain?",
    ["3.74","4.74","2.74","5.74"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×42/6) = 3.74 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00059', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 5 kg is attached to a spring of force constant 65 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.74","2.74","3.74","1.74"],
    ["D"],
    "T = 2π√(m/k) = 2π√(5/65) = 1.74 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00060', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 6 Ω and 11 Ω are connected in parallel. Find their equivalent resistance.",
    ["4.88","2.88","3.88","5.88"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 6×11/(6+11) = 3.88 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00061', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 6 μF is connected across a potential difference of 7 V. What charge is stored, in μC?",
    ["58.8","50.4","42","33.6"],
    ["C"],
    "Q = CV = 6×7 = 42 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00062', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 23 cm from a converging lens of focal length 9 cm. Using magnitudes, find the image distance.",
    ["20.7","11.83","17.74","14.79"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 23×9/(23−9) = 14.79 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00063', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 6 μC moves at 7×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons.",
    ["50.4","75.6","63","88.2"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 6×7×1.5 N = 63 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00064', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "5 mol of an ideal gas is at 290 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["241106","289327.2","192884.8","337548.4"],
    ["A"],
    "PV = nRT, so P = nRT/V = 5×8.314×290/0.05 = 241106 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00065', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 90 N m⁻¹ is compressed by 0.5 m. How much elastic potential energy is stored?",
    ["15.75","11.25","9","13.5"],
    ["B"],
    "U = ½kx² = ½×90×0.5² = 11.25 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00066', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 5 A flows through a resistor of 6 Ω. What is the potential difference across it?",
    ["30","42","24","36"],
    ["A"],
    "V = IR = 5×6 = 30 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00067', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 1.0 m from an axis and produces a torque of 6 N m. Find the force.",
    ["8.4","7.2","6","4.8"],
    ["C"],
    "τ = rF, so F = τ/r = 6/1.0 = 6 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00068', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 6 kg object slows from 7 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["201.6","144","115.2","172.8"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×6×(7²−1²) = 144 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00069', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 6 N acts normally on an area of 2.5 m². What pressure is exerted?",
    ["3.4","4.4","1.4","2.4"],
    ["D"],
    "P = F/A = 6/2.5 = 2.4 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00070', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 8 m s⁻¹ and moves with constant acceleration 7 m s⁻² for 7 s. What distance does it cover?",
    ["273","227.5","318.5","182"],
    ["B"],
    "Use s = ut + ½at² = 8×7 + ½×7×7² = 227.5 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00071', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 15 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["2.6","3.6","4.6","1.6"],
    ["A"],
    "T = 2u sinθ/g = 2×15×sin(60°)/10 = 2.6 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00072', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 7 kg body initially at rest receives a net work of 48 J. What speed does it attain?",
    ["2.7","5.7","4.7","3.7"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×48/7) = 3.7 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00073', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 6 kg is attached to a spring of force constant 75 N m⁻¹. What is the time period? Give the value in seconds.",
    ["3.78","0.78","1.78","2.78"],
    ["C"],
    "T = 2π√(m/k) = 2π√(6/75) = 1.78 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00074', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 7 Ω and 13 Ω are connected in parallel. Find their equivalent resistance.",
    ["3.55","4.55","6.55","5.55"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 7×13/(7+13) = 4.55 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00075', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 7 μF is connected across a potential difference of 8 V. What charge is stored, in μC?",
    ["44.8","67.2","56","78.4"],
    ["C"],
    "Q = CV = 7×8 = 56 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00076', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 21 cm from a converging lens of focal length 10 cm. Using magnitudes, find the image distance.",
    ["22.91","15.27","26.73","19.09"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 21×10/(21−10) = 19.09 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00077', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 7 μC moves at 8×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons.",
    ["33.6","39.2","22.4","28"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 7×8×0.5 N = 28 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00078', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "1 mol of an ideal gas is at 300 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["249420","299304","199536","349188"],
    ["A"],
    "PV = nRT, so P = nRT/V = 1×8.314×300/0.01 = 249420 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00079', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 100 N m⁻¹ is compressed by 0.6 m. How much elastic potential energy is stored?",
    ["25.2","18","21.6","14.4"],
    ["B"],
    "U = ½kx² = ½×100×0.6² = 18 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00080', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 6 A flows through a resistor of 7 Ω. What is the potential difference across it?",
    ["33.6","42","58.8","50.4"],
    ["B"],
    "V = IR = 6×7 = 42 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00081', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 7 N m. Find the force.",
    ["49","35","42","28"],
    ["B"],
    "τ = rF, so F = τ/r = 7/0.2 = 35 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00082', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 7 kg object slows from 8 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["168","294","252","210"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×7×(8²−2²) = 210 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00083', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 7 N acts normally on an area of 3.0 m². What pressure is exerted?",
    ["2.33","4.33","1.33","3.33"],
    ["A"],
    "P = F/A = 7/3.0 = 2.33 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00084', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 9 m s⁻¹ and moves with constant acceleration 8 m s⁻² for 2 s. What distance does it cover?",
    ["47.6","40.8","27.2","34"],
    ["D"],
    "Use s = ut + ½at² = 9×2 + ½×8×2² = 34 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00085', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 16 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["3.6","0.6","1.6","2.6"],
    ["C"],
    "T = 2u sinθ/g = 2×16×sin(30°)/10 = 1.6 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00086', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 8 kg body initially at rest receives a net work of 54 J. What speed does it attain?",
    ["4.67","5.67","2.67","3.67"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×54/8) = 3.67 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00087', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 7 kg is attached to a spring of force constant 85 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.8","1.8","3.8","0.8"],
    ["B"],
    "T = 2π√(m/k) = 2π√(7/85) = 1.8 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00088', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 8 Ω and 15 Ω are connected in parallel. Find their equivalent resistance.",
    ["5.22","6.26","7.3","4.17"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 8×15/(8+15) = 5.22 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00089', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 8 μF is connected across a potential difference of 9 V. What charge is stored, in μC?",
    ["57.6","86.4","72","100.8"],
    ["C"],
    "Q = CV = 8×9 = 72 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00090', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 24 cm from a converging lens of focal length 11 cm. Using magnitudes, find the image distance.",
    ["28.43","20.31","24.37","16.25"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 24×11/(24−11) = 20.31 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00091', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 8 μC moves at 3×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons.",
    ["25.2","18","14.4","21.6"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 8×3×0.75 N = 18 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00092', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "2 mol of an ideal gas is at 310 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["360827.6","257734","206187.2","309280.8"],
    ["B"],
    "PV = nRT, so P = nRT/V = 2×8.314×310/0.02 = 257734 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00093', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 110 N m⁻¹ is compressed by 0.1 m. How much elastic potential energy is stored?",
    ["0.55","1.55","-0.45","2.55"],
    ["A"],
    "U = ½kx² = ½×110×0.1² = 0.55 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00094', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 7 A flows through a resistor of 8 Ω. What is the potential difference across it?",
    ["78.4","67.2","44.8","56"],
    ["D"],
    "V = IR = 7×8 = 56 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00095', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 8 N m. Find the force.",
    ["24","28","20","16"],
    ["C"],
    "τ = rF, so F = τ/r = 8/0.4 = 20 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00096', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 8 kg object slows from 9 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["403.2","288","230.4","345.6"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×8×(9²−3²) = 288 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00097', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 8 N acts normally on an area of 0.5 m². What pressure is exerted?",
    ["12.8","19.2","16","22.4"],
    ["C"],
    "P = F/A = 8/0.5 = 16 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00098', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 10 m s⁻¹ and moves with constant acceleration 2 m s⁻² for 3 s. What distance does it cover?",
    ["54.6","39","46.8","31.2"],
    ["B"],
    "Use s = ut + ½at² = 10×3 + ½×2×3² = 39 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00099', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 17 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["4.4","2.4","3.4","1.4"],
    ["B"],
    "T = 2u sinθ/g = 2×17×sin(45°)/10 = 2.4 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00100', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 9 kg body initially at rest receives a net work of 60 J. What speed does it attain?",
    ["4.65","5.65","2.65","3.65"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×60/9) = 3.65 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00101', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 8 kg is attached to a spring of force constant 95 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.82","2.82","0.82","3.82"],
    ["A"],
    "T = 2π√(m/k) = 2π√(8/95) = 1.82 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00102', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 9 Ω and 17 Ω are connected in parallel. Find their equivalent resistance.",
    ["8.24","5.88","4.71","7.06"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 9×17/(9+17) = 5.88 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00103', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 9 μF is connected across a potential difference of 3 V. What charge is stored, in μC?",
    ["37.8","32.4","21.6","27"],
    ["D"],
    "Q = CV = 9×3 = 27 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00104', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 27 cm from a converging lens of focal length 12 cm. Using magnitudes, find the image distance.",
    ["30.24","25.92","17.28","21.6"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 27×12/(27−12) = 21.6 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00105', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 9 μC moves at 4×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons.",
    ["36","28.8","50.4","43.2"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 9×4×1.0 N = 36 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00106', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "3 mol of an ideal gas is at 320 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["266048","212838.4","372467.2","319257.6"],
    ["A"],
    "PV = nRT, so P = nRT/V = 3×8.314×320/0.03 = 266048 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00107', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 120 N m⁻¹ is compressed by 0.2 m. How much elastic potential energy is stored?",
    ["4.4","3.4","2.4","1.4"],
    ["C"],
    "U = ½kx² = ½×120×0.2² = 2.4 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00108', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 8 A flows through a resistor of 9 Ω. What is the potential difference across it?",
    ["72","57.6","100.8","86.4"],
    ["A"],
    "V = IR = 8×9 = 72 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00109', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 9 N m. Find the force.",
    ["18","15","12","21"],
    ["B"],
    "τ = rF, so F = τ/r = 9/0.6 = 15 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00110', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 2 kg object slows from 10 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["117.6","84","100.8","67.2"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×2×(10²−4²) = 84 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00111', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 9 N acts normally on an area of 1.0 m². What pressure is exerted?",
    ["10.8","12.6","9","7.2"],
    ["C"],
    "P = F/A = 9/1.0 = 9 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00112', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 11 m s⁻¹ and moves with constant acceleration 3 m s⁻² for 4 s. What distance does it cover?",
    ["81.6","54.4","68","95.2"],
    ["C"],
    "Use s = ut + ½at² = 11×4 + ½×3×4² = 68 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00113', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 18 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["5.12","2.12","4.12","3.12"],
    ["D"],
    "T = 2u sinθ/g = 2×18×sin(60°)/10 = 3.12 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00114', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 10 kg body initially at rest receives a net work of 66 J. What speed does it attain?",
    ["5.63","2.63","3.63","4.63"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×66/10) = 3.63 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00115', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 9 kg is attached to a spring of force constant 105 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.84","1.84","0.84","3.84"],
    ["B"],
    "T = 2π√(m/k) = 2π√(9/105) = 1.84 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00116', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 10 Ω and 19 Ω are connected in parallel. Find their equivalent resistance.",
    ["9.17","7.86","6.55","5.24"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 10×19/(10+19) = 6.55 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00117', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 10 μF is connected across a potential difference of 4 V. What charge is stored, in μC?",
    ["48","40","56","32"],
    ["B"],
    "Q = CV = 10×4 = 40 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00118', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 30 cm from a converging lens of focal length 13 cm. Using magnitudes, find the image distance.",
    ["22.94","18.35","32.12","27.53"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 30×13/(30−13) = 22.94 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00119', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 10 μC moves at 5×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons.",
    ["50","62.5","75","87.5"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 10×5×1.25 N = 62.5 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00120', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "4 mol of an ideal gas is at 330 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["329234.4","274362","219489.6","384106.8"],
    ["B"],
    "PV = nRT, so P = nRT/V = 4×8.314×330/0.04 = 274362 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00121', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 130 N m⁻¹ is compressed by 0.3 m. How much elastic potential energy is stored?",
    ["7.02","4.68","8.19","5.85"],
    ["D"],
    "U = ½kx² = ½×130×0.3² = 5.85 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00122', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 1 A flows through a resistor of 10 Ω. What is the potential difference across it?",
    ["12","14","8","10"],
    ["D"],
    "V = IR = 1×10 = 10 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00123', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 10 N m. Find the force.",
    ["17.5","10","15","12.5"],
    ["D"],
    "τ = rF, so F = τ/r = 10/0.8 = 12.5 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00124', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 3 kg object slows from 11 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["180","252","144","216"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×3×(11²−1²) = 180 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00125', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 10 N acts normally on an area of 1.5 m². What pressure is exerted?",
    ["9.33","8","6.67","5.33"],
    ["C"],
    "P = F/A = 10/1.5 = 6.67 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00126', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 12 m s⁻¹ and moves with constant acceleration 4 m s⁻² for 5 s. What distance does it cover?",
    ["154","110","132","88"],
    ["B"],
    "Use s = ut + ½at² = 12×5 + ½×4×5² = 110 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00127', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 19 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["0.9","3.9","2.9","1.9"],
    ["D"],
    "T = 2u sinθ/g = 2×19×sin(30°)/10 = 1.9 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00128', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 11 kg body initially at rest receives a net work of 72 J. What speed does it attain?",
    ["3.62","4.62","5.62","2.62"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×72/11) = 3.62 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00129', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 10 kg is attached to a spring of force constant 115 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.85","3.85","1.85","2.85"],
    ["C"],
    "T = 2π√(m/k) = 2π√(10/115) = 1.85 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00130', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 11 Ω and 21 Ω are connected in parallel. Find their equivalent resistance.",
    ["8.66","10.11","5.78","7.22"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 11×21/(11+21) = 7.22 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00131', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 11 μF is connected across a potential difference of 5 V. What charge is stored, in μC?",
    ["44","77","66","55"],
    ["D"],
    "Q = CV = 11×5 = 55 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00132', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 33 cm from a converging lens of focal length 14 cm. Using magnitudes, find the image distance.",
    ["19.45","29.18","24.32","34.04"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 33×14/(33−14) = 24.32 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00133', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 11 μC moves at 6×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons.",
    ["138.6","118.8","79.2","99"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 11×6×1.5 N = 99 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00134', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "5 mol of an ideal gas is at 340 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["282676","339211.2","226140.8","395746.4"],
    ["A"],
    "PV = nRT, so P = nRT/V = 5×8.314×340/0.05 = 282676 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00135', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 140 N m⁻¹ is compressed by 0.4 m. How much elastic potential energy is stored?",
    ["11.2","15.68","8.96","13.44"],
    ["A"],
    "U = ½kx² = ½×140×0.4² = 11.2 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00136', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 2 A flows through a resistor of 11 Ω. What is the potential difference across it?",
    ["17.6","30.8","22","26.4"],
    ["C"],
    "V = IR = 2×11 = 22 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00137', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 1.0 m from an axis and produces a torque of 11 N m. Find the force.",
    ["8.8","11","15.4","13.2"],
    ["B"],
    "τ = rF, so F = τ/r = 11/1.0 = 11 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00138', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 4 kg object slows from 12 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["280","392","224","336"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×4×(12²−2²) = 280 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00139', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 11 N acts normally on an area of 2.0 m². What pressure is exerted?",
    ["6.6","4.4","7.7","5.5"],
    ["D"],
    "P = F/A = 11/2.0 = 5.5 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00140', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 13 m s⁻¹ and moves with constant acceleration 5 m s⁻² for 6 s. What distance does it cover?",
    ["134.4","235.2","201.6","168"],
    ["D"],
    "Use s = ut + ½at² = 13×6 + ½×5×6² = 168 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00141', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 20 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["4.83","2.83","3.83","1.83"],
    ["B"],
    "T = 2u sinθ/g = 2×20×sin(45°)/10 = 2.83 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00142', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 12 kg body initially at rest receives a net work of 78 J. What speed does it attain?",
    ["5.61","4.61","3.61","2.61"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×78/12) = 3.61 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00143', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 11 kg is attached to a spring of force constant 125 N m⁻¹. What is the time period? Give the value in seconds.",
    ["3.86","0.86","1.86","2.86"],
    ["C"],
    "T = 2π√(m/k) = 2π√(11/125) = 1.86 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00144', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 12 Ω and 23 Ω are connected in parallel. Find their equivalent resistance.",
    ["6.31","9.46","11.04","7.89"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 12×23/(12+23) = 7.89 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00145', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 12 μF is connected across a potential difference of 6 V. What charge is stored, in μC?",
    ["72","86.4","57.6","100.8"],
    ["A"],
    "Q = CV = 12×6 = 72 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00146', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 31 cm from a converging lens of focal length 15 cm. Using magnitudes, find the image distance.",
    ["23.25","34.88","40.69","29.06"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 31×15/(31−15) = 29.06 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00147', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 12 μC moves at 7×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons.",
    ["50.4","42","58.8","33.6"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 12×7×0.5 N = 42 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00148', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "1 mol of an ideal gas is at 350 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["290990","232792","349188","407386"],
    ["A"],
    "PV = nRT, so P = nRT/V = 1×8.314×350/0.01 = 290990 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00149', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 150 N m⁻¹ is compressed by 0.5 m. How much elastic potential energy is stored?",
    ["22.5","18.75","15","26.25"],
    ["B"],
    "U = ½kx² = ½×150×0.5² = 18.75 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00150', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 3 A flows through a resistor of 12 Ω. What is the potential difference across it?",
    ["36","43.2","50.4","28.8"],
    ["A"],
    "V = IR = 3×12 = 36 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00151', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 12 N m. Find the force.",
    ["60","48","72","84"],
    ["A"],
    "τ = rF, so F = τ/r = 12/0.2 = 60 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00152', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 5 kg object slows from 13 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["480","320","560","400"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×5×(13²−3²) = 400 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00153', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 12 N acts normally on an area of 2.5 m². What pressure is exerted?",
    ["6.8","4.8","3.8","5.8"],
    ["B"],
    "P = F/A = 12/2.5 = 4.8 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00154', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 14 m s⁻¹ and moves with constant acceleration 6 m s⁻² for 7 s. What distance does it cover?",
    ["343","245","294","196"],
    ["B"],
    "Use s = ut + ½at² = 14×7 + ½×6×7² = 245 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00155', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 21 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["4.64","2.64","5.64","3.64"],
    ["D"],
    "T = 2u sinθ/g = 2×21×sin(60°)/10 = 3.64 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00156', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 13 kg body initially at rest receives a net work of 84 J. What speed does it attain?",
    ["5.59","2.59","4.59","3.59"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×84/13) = 3.59 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00157', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 12 kg is attached to a spring of force constant 135 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.87","1.87","3.87","2.87"],
    ["B"],
    "T = 2π√(m/k) = 2π√(12/135) = 1.87 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00158', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 13 Ω and 25 Ω are connected in parallel. Find their equivalent resistance.",
    ["10.26","8.55","6.84","11.97"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 13×25/(13+25) = 8.55 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00159', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 13 μF is connected across a potential difference of 7 V. What charge is stored, in μC?",
    ["109.2","72.8","91","127.4"],
    ["C"],
    "Q = CV = 13×7 = 91 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00160', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 34 cm from a converging lens of focal length 16 cm. Using magnitudes, find the image distance.",
    ["30.22","36.27","42.31","24.18"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 34×16/(34−16) = 30.22 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00161', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 13 μC moves at 8×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons.",
    ["78","109.2","62.4","93.6"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 13×8×0.75 N = 78 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00162', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "2 mol of an ideal gas is at 360 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["419025.6","239443.2","299304","359164.8"],
    ["C"],
    "PV = nRT, so P = nRT/V = 2×8.314×360/0.02 = 299304 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00163', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 160 N m⁻¹ is compressed by 0.6 m. How much elastic potential energy is stored?",
    ["23.04","34.56","28.8","40.32"],
    ["C"],
    "U = ½kx² = ½×160×0.6² = 28.8 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00164', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 4 A flows through a resistor of 13 Ω. What is the potential difference across it?",
    ["62.4","72.8","52","41.6"],
    ["C"],
    "V = IR = 4×13 = 52 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00165', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 13 N m. Find the force.",
    ["32.5","45.5","26","39"],
    ["A"],
    "τ = rF, so F = τ/r = 13/0.4 = 32.5 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00166', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 6 kg object slows from 14 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["432","756","648","540"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×6×(14²−4²) = 540 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00167', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 13 N acts normally on an area of 3.0 m². What pressure is exerted?",
    ["3.33","4.33","6.33","5.33"],
    ["B"],
    "P = F/A = 13/3.0 = 4.33 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00168', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 15 m s⁻¹ and moves with constant acceleration 7 m s⁻² for 2 s. What distance does it cover?",
    ["52.8","61.6","44","35.2"],
    ["C"],
    "Use s = ut + ½at² = 15×2 + ½×7×2² = 44 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00169', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 22 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["1.2","2.2","3.2","4.2"],
    ["B"],
    "T = 2u sinθ/g = 2×22×sin(30°)/10 = 2.2 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00170', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 14 kg body initially at rest receives a net work of 90 J. What speed does it attain?",
    ["4.59","5.59","3.59","2.59"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×90/14) = 3.59 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00171', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 13 kg is attached to a spring of force constant 145 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.88","3.88","1.88","2.88"],
    ["C"],
    "T = 2π√(m/k) = 2π√(13/145) = 1.88 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00172', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 14 Ω and 27 Ω are connected in parallel. Find their equivalent resistance.",
    ["12.91","7.38","9.22","11.06"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 14×27/(14+27) = 9.22 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00173', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 14 μF is connected across a potential difference of 8 V. What charge is stored, in μC?",
    ["112","89.6","134.4","156.8"],
    ["A"],
    "Q = CV = 14×8 = 112 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00174', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 37 cm from a converging lens of focal length 17 cm. Using magnitudes, find the image distance.",
    ["25.16","37.74","31.45","44.03"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 37×17/(37−17) = 31.45 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00175', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 14 μC moves at 3×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons.",
    ["50.4","42","58.8","33.6"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 14×3×1.0 N = 42 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00176', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "3 mol of an ideal gas is at 370 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["369141.6","307618","430665.2","246094.4"],
    ["B"],
    "PV = nRT, so P = nRT/V = 3×8.314×370/0.03 = 307618 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00177', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 170 N m⁻¹ is compressed by 0.1 m. How much elastic potential energy is stored?",
    ["2.85","0.85","-0.15","1.85"],
    ["B"],
    "U = ½kx² = ½×170×0.1² = 0.85 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00178', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 5 A flows through a resistor of 14 Ω. What is the potential difference across it?",
    ["98","70","84","56"],
    ["B"],
    "V = IR = 5×14 = 70 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00179', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 14 N m. Find the force.",
    ["18.67","32.67","23.33","28"],
    ["C"],
    "τ = rF, so F = τ/r = 14/0.6 = 23.33 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00180', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 7 kg object slows from 15 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["940.8","627.2","784","1097.6"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×7×(15²−1²) = 784 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00181', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 14 N acts normally on an area of 0.5 m². What pressure is exerted?",
    ["28","33.6","22.4","39.2"],
    ["A"],
    "P = F/A = 14/0.5 = 28 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00182', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 16 m s⁻¹ and moves with constant acceleration 8 m s⁻² for 3 s. What distance does it cover?",
    ["117.6","84","67.2","100.8"],
    ["B"],
    "Use s = ut + ½at² = 16×3 + ½×8×3² = 84 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00183', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 23 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["5.25","3.25","2.25","4.25"],
    ["B"],
    "T = 2u sinθ/g = 2×23×sin(45°)/10 = 3.25 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00184', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 15 kg body initially at rest receives a net work of 96 J. What speed does it attain?",
    ["3.58","5.58","4.58","2.58"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×96/15) = 3.58 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00185', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 14 kg is attached to a spring of force constant 155 N m⁻¹. What is the time period? Give the value in seconds.",
    ["3.89","0.89","1.89","2.89"],
    ["C"],
    "T = 2π√(m/k) = 2π√(14/155) = 1.89 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00186', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 15 Ω and 29 Ω are connected in parallel. Find their equivalent resistance.",
    ["7.91","11.86","13.84","9.89"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 15×29/(15+29) = 9.89 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00187', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 15 μF is connected across a potential difference of 9 V. What charge is stored, in μC?",
    ["135","162","189","108"],
    ["A"],
    "Q = CV = 15×9 = 135 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00188', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 40 cm from a converging lens of focal length 18 cm. Using magnitudes, find the image distance.",
    ["39.27","26.18","32.73","45.82"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 40×18/(40−18) = 32.73 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00189', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 15 μC moves at 4×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons.",
    ["75","60","90","105"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 15×4×1.25 N = 75 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00190', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "4 mol of an ideal gas is at 380 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["252745.6","442304.8","315932","379118.4"],
    ["C"],
    "PV = nRT, so P = nRT/V = 4×8.314×380/0.04 = 315932 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00191', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 180 N m⁻¹ is compressed by 0.2 m. How much elastic potential energy is stored?",
    ["2.6","5.6","3.6","4.6"],
    ["C"],
    "U = ½kx² = ½×180×0.2² = 3.6 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00192', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 6 A flows through a resistor of 15 Ω. What is the potential difference across it?",
    ["72","108","126","90"],
    ["D"],
    "V = IR = 6×15 = 90 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00193', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 15 N m. Find the force.",
    ["22.5","15","18.75","26.25"],
    ["C"],
    "τ = rF, so F = τ/r = 15/0.8 = 18.75 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00194', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 8 kg object slows from 16 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["1411.2","1209.6","1008","806.4"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×8×(16²−2²) = 1008 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00195', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 15 N acts normally on an area of 1.0 m². What pressure is exerted?",
    ["21","15","12","18"],
    ["B"],
    "P = F/A = 15/1.0 = 15 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00196', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 17 m s⁻¹ and moves with constant acceleration 2 m s⁻² for 4 s. What distance does it cover?",
    ["117.6","67.2","84","100.8"],
    ["C"],
    "Use s = ut + ½at² = 17×4 + ½×2×4² = 84 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00197', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 24 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["4.16","5.16","6.16","3.16"],
    ["A"],
    "T = 2u sinθ/g = 2×24×sin(60°)/10 = 4.16 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00198', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 16 kg body initially at rest receives a net work of 102 J. What speed does it attain?",
    ["2.57","3.57","4.57","5.57"],
    ["B"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×102/16) = 3.57 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00199', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 15 kg is attached to a spring of force constant 165 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.89","3.89","1.89","0.89"],
    ["C"],
    "T = 2π√(m/k) = 2π√(15/165) = 1.89 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00200', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 16 Ω and 31 Ω are connected in parallel. Find their equivalent resistance.",
    ["8.44","12.66","14.77","10.55"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 16×31/(16+31) = 10.55 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00201', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 16 μF is connected across a potential difference of 3 V. What charge is stored, in μC?",
    ["38.4","57.6","48","67.2"],
    ["C"],
    "Q = CV = 16×3 = 48 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00202', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 43 cm from a converging lens of focal length 19 cm. Using magnitudes, find the image distance.",
    ["47.66","27.23","34.04","40.85"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 43×19/(43−19) = 34.04 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00203', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 16 μC moves at 5×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons.",
    ["96","168","144","120"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 16×5×1.5 N = 120 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00204', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "5 mol of an ideal gas is at 390 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["389095.2","324246","259396.8","453944.4"],
    ["B"],
    "PV = nRT, so P = nRT/V = 5×8.314×390/0.05 = 324246 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00205', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 190 N m⁻¹ is compressed by 0.3 m. How much elastic potential energy is stored?",
    ["8.55","11.97","10.26","6.84"],
    ["A"],
    "U = ½kx² = ½×190×0.3² = 8.55 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00206', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 7 A flows through a resistor of 16 Ω. What is the potential difference across it?",
    ["89.6","156.8","112","134.4"],
    ["C"],
    "V = IR = 7×16 = 112 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00207', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 1.0 m from an axis and produces a torque of 16 N m. Find the force.",
    ["22.4","16","19.2","12.8"],
    ["B"],
    "τ = rF, so F = τ/r = 16/1.0 = 16 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00208', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 2 kg object slows from 17 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["336","392","224","280"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×2×(17²−3²) = 280 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00209', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 16 N acts normally on an area of 1.5 m². What pressure is exerted?",
    ["8.53","14.93","10.67","12.8"],
    ["C"],
    "P = F/A = 16/1.5 = 10.67 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00210', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 18 m s⁻¹ and moves with constant acceleration 3 m s⁻² for 5 s. What distance does it cover?",
    ["127.5","153","102","178.5"],
    ["A"],
    "Use s = ut + ½at² = 18×5 + ½×3×5² = 127.5 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00211', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 25 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["3.5","4.5","2.5","1.5"],
    ["C"],
    "T = 2u sinθ/g = 2×25×sin(30°)/10 = 2.5 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00212', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 17 kg body initially at rest receives a net work of 108 J. What speed does it attain?",
    ["4.56","3.56","5.56","2.56"],
    ["B"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×108/17) = 3.56 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00213', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 16 kg is attached to a spring of force constant 175 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.9","2.9","1.9","3.9"],
    ["C"],
    "T = 2π√(m/k) = 2π√(16/175) = 1.9 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00214', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 17 Ω and 33 Ω are connected in parallel. Find their equivalent resistance.",
    ["15.71","11.22","13.46","8.98"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 17×33/(17+33) = 11.22 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00215', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 17 μF is connected across a potential difference of 4 V. What charge is stored, in μC?",
    ["68","95.2","81.6","54.4"],
    ["A"],
    "Q = CV = 17×4 = 68 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00216', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 41 cm from a converging lens of focal length 20 cm. Using magnitudes, find the image distance.",
    ["39.05","31.24","46.86","54.67"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 41×20/(41−20) = 39.05 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00217', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 17 μC moves at 6×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons.",
    ["71.4","51","40.8","61.2"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 17×6×0.5 N = 51 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00218', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "1 mol of an ideal gas is at 400 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["266048","465584","399072","332560"],
    ["D"],
    "PV = nRT, so P = nRT/V = 1×8.314×400/0.01 = 332560 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00219', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 200 N m⁻¹ is compressed by 0.4 m. How much elastic potential energy is stored?",
    ["12.8","19.2","22.4","16"],
    ["D"],
    "U = ½kx² = ½×200×0.4² = 16 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00220', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 8 A flows through a resistor of 17 Ω. What is the potential difference across it?",
    ["190.4","163.2","136","108.8"],
    ["C"],
    "V = IR = 8×17 = 136 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00221', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 17 N m. Find the force.",
    ["102","68","119","85"],
    ["D"],
    "τ = rF, so F = τ/r = 17/0.2 = 85 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00222', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 3 kg object slows from 18 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["369.6","462","646.8","554.4"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×3×(18²−4²) = 462 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00223', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 17 N acts normally on an area of 2.0 m². What pressure is exerted?",
    ["10.2","11.9","8.5","6.8"],
    ["C"],
    "P = F/A = 17/2.0 = 8.5 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00224', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 19 m s⁻¹ and moves with constant acceleration 4 m s⁻² for 6 s. What distance does it cover?",
    ["223.2","148.8","186","260.4"],
    ["C"],
    "Use s = ut + ½at² = 19×6 + ½×4×6² = 186 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00225', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 26 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["3.68","5.68","4.68","2.68"],
    ["A"],
    "T = 2u sinθ/g = 2×26×sin(45°)/10 = 3.68 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00226', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 18 kg body initially at rest receives a net work of 114 J. What speed does it attain?",
    ["5.56","3.56","2.56","4.56"],
    ["B"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×114/18) = 3.56 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00227', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 17 kg is attached to a spring of force constant 185 N m⁻¹. What is the time period? Give the value in seconds.",
    ["3.9","2.9","0.9","1.9"],
    ["D"],
    "T = 2π√(m/k) = 2π√(17/185) = 1.9 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00228', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 18 Ω and 35 Ω are connected in parallel. Find their equivalent resistance.",
    ["14.26","16.64","9.51","11.89"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 18×35/(18+35) = 11.89 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00229', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 18 μF is connected across a potential difference of 5 V. What charge is stored, in μC?",
    ["126","90","108","72"],
    ["B"],
    "Q = CV = 18×5 = 90 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00230', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 44 cm from a converging lens of focal length 21 cm. Using magnitudes, find the image distance.",
    ["32.14","40.17","48.21","56.24"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 44×21/(44−21) = 40.17 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00231', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 18 μC moves at 7×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons.",
    ["75.6","113.4","132.3","94.5"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 18×7×0.75 N = 94.5 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00232', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "2 mol of an ideal gas is at 410 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["340874","409048.8","477223.6","272699.2"],
    ["A"],
    "PV = nRT, so P = nRT/V = 2×8.314×410/0.02 = 340874 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00233', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 210 N m⁻¹ is compressed by 0.5 m. How much elastic potential energy is stored?",
    ["31.5","26.25","21","36.75"],
    ["B"],
    "U = ½kx² = ½×210×0.5² = 26.25 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00234', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 1 A flows through a resistor of 18 Ω. What is the potential difference across it?",
    ["21.6","18","25.2","14.4"],
    ["B"],
    "V = IR = 1×18 = 18 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00235', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 18 N m. Find the force.",
    ["36","63","45","54"],
    ["C"],
    "τ = rF, so F = τ/r = 18/0.4 = 45 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00236', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 4 kg object slows from 19 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["864","576","720","1008"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×4×(19²−1²) = 720 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00237', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 18 N acts normally on an area of 2.5 m². What pressure is exerted?",
    ["7.2","10.08","5.76","8.64"],
    ["A"],
    "P = F/A = 18/2.5 = 7.2 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00238', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 20 m s⁻¹ and moves with constant acceleration 5 m s⁻² for 7 s. What distance does it cover?",
    ["367.5","210","262.5","315"],
    ["C"],
    "Use s = ut + ½at² = 20×7 + ½×5×7² = 262.5 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00239', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 27 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["6.68","4.68","3.68","5.68"],
    ["B"],
    "T = 2u sinθ/g = 2×27×sin(60°)/10 = 4.68 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00240', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 2 kg body initially at rest receives a net work of 120 J. What speed does it attain?",
    ["13.15","10.95","15.34","8.76"],
    ["B"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×120/2) = 10.95 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00241', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 18 kg is attached to a spring of force constant 195 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.91","3.91","2.91","1.91"],
    ["D"],
    "T = 2π√(m/k) = 2π√(18/195) = 1.91 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00242', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 19 Ω and 37 Ω are connected in parallel. Find their equivalent resistance.",
    ["17.58","15.06","12.55","10.04"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 19×37/(19+37) = 12.55 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00243', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 19 μF is connected across a potential difference of 6 V. What charge is stored, in μC?",
    ["114","91.2","159.6","136.8"],
    ["A"],
    "Q = CV = 19×6 = 114 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00244', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 47 cm from a converging lens of focal length 22 cm. Using magnitudes, find the image distance.",
    ["41.36","49.63","33.09","57.9"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 47×22/(47−22) = 41.36 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00245', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 19 μC moves at 8×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons.",
    ["121.6","212.8","182.4","152"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 19×8×1.0 N = 152 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00246', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "3 mol of an ideal gas is at 420 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["419025.6","279350.4","349188","488863.2"],
    ["C"],
    "PV = nRT, so P = nRT/V = 3×8.314×420/0.03 = 349188 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00247', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 220 N m⁻¹ is compressed by 0.6 m. How much elastic potential energy is stored?",
    ["55.44","31.68","39.6","47.52"],
    ["C"],
    "U = ½kx² = ½×220×0.6² = 39.6 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00248', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 2 A flows through a resistor of 19 Ω. What is the potential difference across it?",
    ["45.6","30.4","53.2","38"],
    ["D"],
    "V = IR = 2×19 = 38 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00249', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 19 N m. Find the force.",
    ["31.67","25.33","38","44.33"],
    ["A"],
    "τ = rF, so F = τ/r = 19/0.6 = 31.67 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00250', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 5 kg object slows from 20 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["1386","990","1188","792"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×5×(20²−2²) = 990 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00251', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 19 N acts normally on an area of 3.0 m². What pressure is exerted?",
    ["6.33","8.87","5.07","7.6"],
    ["A"],
    "P = F/A = 19/3.0 = 6.33 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00252', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 21 m s⁻¹ and moves with constant acceleration 6 m s⁻² for 2 s. What distance does it cover?",
    ["54","64.8","75.6","43.2"],
    ["A"],
    "Use s = ut + ½at² = 21×2 + ½×6×2² = 54 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00253', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 28 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["4.8","3.8","2.8","1.8"],
    ["C"],
    "T = 2u sinθ/g = 2×28×sin(30°)/10 = 2.8 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00254', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 3 kg body initially at rest receives a net work of 126 J. What speed does it attain?",
    ["9.17","11","12.83","7.33"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×126/3) = 9.17 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00255', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 1 kg is attached to a spring of force constant 205 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.56","0.44","1.44","2.44"],
    ["B"],
    "T = 2π√(m/k) = 2π√(1/205) = 0.44 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00256', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 20 Ω and 39 Ω are connected in parallel. Find their equivalent resistance.",
    ["10.58","13.22","15.86","18.51"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 20×39/(20+39) = 13.22 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00257', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 20 μF is connected across a potential difference of 7 V. What charge is stored, in μC?",
    ["112","168","196","140"],
    ["D"],
    "Q = CV = 20×7 = 140 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00258', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 50 cm from a converging lens of focal length 23 cm. Using magnitudes, find the image distance.",
    ["59.63","42.59","51.11","34.07"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 50×23/(50−23) = 42.59 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00259', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 20 μC moves at 3×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons.",
    ["105","75","60","90"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 20×3×1.25 N = 75 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00260', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "4 mol of an ideal gas is at 430 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["500502.8","357502","429002.4","286001.6"],
    ["B"],
    "PV = nRT, so P = nRT/V = 4×8.314×430/0.04 = 357502 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00261', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 230 N m⁻¹ is compressed by 0.1 m. How much elastic potential energy is stored?",
    ["0.15","2.15","1.15","3.15"],
    ["C"],
    "U = ½kx² = ½×230×0.1² = 1.15 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00262', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 3 A flows through a resistor of 20 Ω. What is the potential difference across it?",
    ["60","48","72","84"],
    ["A"],
    "V = IR = 3×20 = 60 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00263', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 20 N m. Find the force.",
    ["20","35","25","30"],
    ["C"],
    "τ = rF, so F = τ/r = 20/0.8 = 25 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00264', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 6 kg object slows from 21 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["1814.4","1296","1555.2","1036.8"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×6×(21²−3²) = 1296 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00265', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 20 N acts normally on an area of 0.5 m². What pressure is exerted?",
    ["56","40","48","32"],
    ["B"],
    "P = F/A = 20/0.5 = 40 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00266', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 22 m s⁻¹ and moves with constant acceleration 7 m s⁻² for 3 s. What distance does it cover?",
    ["117","78","97.5","136.5"],
    ["C"],
    "Use s = ut + ½at² = 22×3 + ½×7×3² = 97.5 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00267', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 29 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["4.1","6.1","3.1","5.1"],
    ["A"],
    "T = 2u sinθ/g = 2×29×sin(45°)/10 = 4.1 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00268', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 4 kg body initially at rest receives a net work of 132 J. What speed does it attain?",
    ["8.12","6.5","9.75","11.37"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×132/4) = 8.12 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00269', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 2 kg is attached to a spring of force constant 215 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.61","2.61","0.61","-0.39"],
    ["C"],
    "T = 2π√(m/k) = 2π√(2/215) = 0.61 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00270', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 21 Ω and 41 Ω are connected in parallel. Find their equivalent resistance.",
    ["13.89","19.44","16.66","11.11"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 21×41/(21+41) = 13.89 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00271', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 21 μF is connected across a potential difference of 8 V. What charge is stored, in μC?",
    ["235.2","168","134.4","201.6"],
    ["B"],
    "Q = CV = 21×8 = 168 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00272', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 53 cm from a converging lens of focal length 24 cm. Using magnitudes, find the image distance.",
    ["43.86","52.63","61.41","35.09"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 53×24/(53−24) = 43.86 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00273', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 21 μC moves at 4×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons.",
    ["100.8","176.4","126","151.2"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 21×4×1.5 N = 126 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00274', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "5 mol of an ideal gas is at 440 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["512142.4","438979.2","365816","292652.8"],
    ["C"],
    "PV = nRT, so P = nRT/V = 5×8.314×440/0.05 = 365816 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00275', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 240 N m⁻¹ is compressed by 0.2 m. How much elastic potential energy is stored?",
    ["6.8","3.8","4.8","5.8"],
    ["C"],
    "U = ½kx² = ½×240×0.2² = 4.8 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00276', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 4 A flows through a resistor of 21 Ω. What is the potential difference across it?",
    ["100.8","84","67.2","117.6"],
    ["B"],
    "V = IR = 4×21 = 84 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00277', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 1.0 m from an axis and produces a torque of 21 N m. Find the force.",
    ["21","16.8","25.2","29.4"],
    ["A"],
    "τ = rF, so F = τ/r = 21/1.0 = 21 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00278', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 7 kg object slows from 22 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["1965.6","2293.2","1638","1310.4"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×7×(22²−4²) = 1638 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00279', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 21 N acts normally on an area of 1.0 m². What pressure is exerted?",
    ["29.4","21","16.8","25.2"],
    ["B"],
    "P = F/A = 21/1.0 = 21 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00280', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 23 m s⁻¹ and moves with constant acceleration 8 m s⁻² for 4 s. What distance does it cover?",
    ["156","187.2","218.4","124.8"],
    ["A"],
    "Use s = ut + ½at² = 23×4 + ½×8×4² = 156 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00281', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 30 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["5.2","7.27","4.16","6.24"],
    ["A"],
    "T = 2u sinθ/g = 2×30×sin(60°)/10 = 5.2 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00282', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 5 kg body initially at rest receives a net work of 138 J. What speed does it attain?",
    ["8.92","5.94","10.4","7.43"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×138/5) = 7.43 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00283', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 3 kg is attached to a spring of force constant 225 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.73","0.73","-0.27","2.73"],
    ["B"],
    "T = 2π√(m/k) = 2π√(3/225) = 0.73 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00284', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 22 Ω and 43 Ω are connected in parallel. Find their equivalent resistance.",
    ["20.38","17.46","11.64","14.55"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 22×43/(22+43) = 14.55 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00285', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 22 μF is connected across a potential difference of 9 V. What charge is stored, in μC?",
    ["198","277.2","158.4","237.6"],
    ["A"],
    "Q = CV = 22×9 = 198 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00286', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 51 cm from a converging lens of focal length 25 cm. Using magnitudes, find the image distance.",
    ["58.85","39.23","68.65","49.04"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 51×25/(51−25) = 49.04 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00287', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 22 μC moves at 5×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons.",
    ["66","55","77","44"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 22×5×0.5 N = 55 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00288', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "1 mol of an ideal gas is at 450 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["299304","523782","374130","448956"],
    ["C"],
    "PV = nRT, so P = nRT/V = 1×8.314×450/0.01 = 374130 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00289', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 250 N m⁻¹ is compressed by 0.3 m. How much elastic potential energy is stored?",
    ["11.25","13.5","9","15.75"],
    ["A"],
    "U = ½kx² = ½×250×0.3² = 11.25 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00290', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 5 A flows through a resistor of 22 Ω. What is the potential difference across it?",
    ["154","132","88","110"],
    ["D"],
    "V = IR = 5×22 = 110 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00291', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 22 N m. Find the force.",
    ["132","110","88","154"],
    ["B"],
    "τ = rF, so F = τ/r = 22/0.2 = 110 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00292', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 8 kg object slows from 23 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["2956.8","1689.6","2112","2534.4"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×8×(23²−1²) = 2112 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00293', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 22 N acts normally on an area of 1.5 m². What pressure is exerted?",
    ["14.67","20.53","17.6","11.73"],
    ["A"],
    "P = F/A = 22/1.5 = 14.67 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00294', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 24 m s⁻¹ and moves with constant acceleration 2 m s⁻² for 5 s. What distance does it cover?",
    ["145","174","203","116"],
    ["A"],
    "Use s = ut + ½at² = 24×5 + ½×2×5² = 145 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00295', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 31 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["3.1","5.1","2.1","4.1"],
    ["A"],
    "T = 2u sinθ/g = 2×31×sin(30°)/10 = 3.1 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00296', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 6 kg body initially at rest receives a net work of 144 J. What speed does it attain?",
    ["5.54","8.31","6.93","9.7"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×144/6) = 6.93 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00297', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 4 kg is attached to a spring of force constant 235 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.82","1.82","-0.18","2.82"],
    ["A"],
    "T = 2π√(m/k) = 2π√(4/235) = 0.82 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00298', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 23 Ω and 45 Ω are connected in parallel. Find their equivalent resistance.",
    ["12.18","15.22","18.26","21.31"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 23×45/(23+45) = 15.22 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00299', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 23 μF is connected across a potential difference of 3 V. What charge is stored, in μC?",
    ["69","96.6","82.8","55.2"],
    ["A"],
    "Q = CV = 23×3 = 69 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00300', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 54 cm from a converging lens of focal length 26 cm. Using magnitudes, find the image distance.",
    ["60.17","50.14","70.2","40.11"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 54×26/(54−26) = 50.14 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00301', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 23 μC moves at 6×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons.",
    ["144.9","82.8","124.2","103.5"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 23×6×0.75 N = 103.5 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00302', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "2 mol of an ideal gas is at 460 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["382444","458932.8","535421.6","305955.2"],
    ["A"],
    "PV = nRT, so P = nRT/V = 2×8.314×460/0.02 = 382444 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00303', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 260 N m⁻¹ is compressed by 0.4 m. How much elastic potential energy is stored?",
    ["20.8","29.12","24.96","16.64"],
    ["A"],
    "U = ½kx² = ½×260×0.4² = 20.8 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00304', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 6 A flows through a resistor of 23 Ω. What is the potential difference across it?",
    ["110.4","138","193.2","165.6"],
    ["B"],
    "V = IR = 6×23 = 138 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00305', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 23 N m. Find the force.",
    ["57.5","69","80.5","46"],
    ["A"],
    "τ = rF, so F = τ/r = 23/0.4 = 57.5 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00306', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 2 kg object slows from 24 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["800.8","457.6","572","686.4"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×2×(24²−2²) = 572 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00307', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 23 N acts normally on an area of 2.0 m². What pressure is exerted?",
    ["11.5","13.8","16.1","9.2"],
    ["A"],
    "P = F/A = 23/2.0 = 11.5 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00308', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 25 m s⁻¹ and moves with constant acceleration 3 m s⁻² for 6 s. What distance does it cover?",
    ["163.2","244.8","285.6","204"],
    ["D"],
    "Use s = ut + ½at² = 25×6 + ½×3×6² = 204 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00309', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 32 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["4.53","6.53","3.53","5.53"],
    ["A"],
    "T = 2u sinθ/g = 2×32×sin(45°)/10 = 4.53 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00310', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 7 kg body initially at rest receives a net work of 150 J. What speed does it attain?",
    ["9.17","5.24","7.86","6.55"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×150/7) = 6.55 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00311', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 5 kg is attached to a spring of force constant 245 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.9","-0.1","1.9","0.9"],
    ["D"],
    "T = 2π√(m/k) = 2π√(5/245) = 0.9 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00312', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 24 Ω and 47 Ω are connected in parallel. Find their equivalent resistance.",
    ["12.71","22.24","15.89","19.06"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 24×47/(24+47) = 15.89 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00313', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 24 μF is connected across a potential difference of 4 V. What charge is stored, in μC?",
    ["115.2","76.8","96","134.4"],
    ["C"],
    "Q = CV = 24×4 = 96 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00314', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 57 cm from a converging lens of focal length 27 cm. Using magnitudes, find the image distance.",
    ["61.56","71.82","41.04","51.3"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 57×27/(57−27) = 51.3 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00315', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 24 μC moves at 7×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons.",
    ["168","134.4","201.6","235.2"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 24×7×1.0 N = 168 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00316', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "3 mol of an ideal gas is at 470 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["547061.2","312606.4","468909.6","390758"],
    ["D"],
    "PV = nRT, so P = nRT/V = 3×8.314×470/0.03 = 390758 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00317', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 270 N m⁻¹ is compressed by 0.5 m. How much elastic potential energy is stored?",
    ["47.25","33.75","27","40.5"],
    ["B"],
    "U = ½kx² = ½×270×0.5² = 33.75 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00318', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 7 A flows through a resistor of 24 Ω. What is the potential difference across it?",
    ["168","134.4","235.2","201.6"],
    ["A"],
    "V = IR = 7×24 = 168 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00319', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 24 N m. Find the force.",
    ["32","40","48","56"],
    ["B"],
    "τ = rF, so F = τ/r = 24/0.6 = 40 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00320', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 3 kg object slows from 25 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["1108.8","1293.6","924","739.2"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×3×(25²−3²) = 924 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00321', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 24 N acts normally on an area of 2.5 m². What pressure is exerted?",
    ["7.68","9.6","13.44","11.52"],
    ["B"],
    "P = F/A = 24/2.5 = 9.6 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00322', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 26 m s⁻¹ and moves with constant acceleration 4 m s⁻² for 7 s. What distance does it cover?",
    ["336","280","392","224"],
    ["B"],
    "Use s = ut + ½at² = 26×7 + ½×4×7² = 280 m.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00323', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 33 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["8","6.86","5.72","4.57"],
    ["C"],
    "T = 2u sinθ/g = 2×33×sin(60°)/10 = 5.72 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00324', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 8 kg body initially at rest receives a net work of 156 J. What speed does it attain?",
    ["5","8.74","6.24","7.49"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×156/8) = 6.24 m s⁻¹.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00325', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 6 kg is attached to a spring of force constant 255 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.04","2.96","0.96","1.96"],
    ["C"],
    "T = 2π√(m/k) = 2π√(6/255) = 0.96 s.",
    ["exam:jee_main_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00326', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 25 Ω and 49 Ω are connected in parallel. Find their equivalent resistance.",
    ["23.18","13.24","19.86","16.55"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 25×49/(25+49) = 16.55 Ω.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00327', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 25 μF is connected across a potential difference of 5 V. What charge is stored, in μC?",
    ["125","150","175","100"],
    ["A"],
    "Q = CV = 25×5 = 125 μC.",
    ["exam:jee_main_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00328', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 60 cm from a converging lens of focal length 28 cm. Using magnitudes, find the image distance.",
    ["73.5","42","63","52.5"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 60×28/(60−28) = 52.5 cm.",
    ["exam:jee_main_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00329', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 25 μC moves at 8×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons.",
    ["300","350","250","200"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 25×8×1.25 N = 250 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00330', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "4 mol of an ideal gas is at 480 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["399072","558700.8","319257.6","478886.4"],
    ["A"],
    "PV = nRT, so P = nRT/V = 4×8.314×480/0.04 = 399072 Pa.",
    ["exam:jee_main_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00331', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 280 N m⁻¹ is compressed by 0.6 m. How much elastic potential energy is stored?",
    ["60.48","40.32","70.56","50.4"],
    ["D"],
    "U = ½kx² = ½×280×0.6² = 50.4 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00332', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 8 A flows through a resistor of 25 Ω. What is the potential difference across it?",
    ["240","160","200","280"],
    ["C"],
    "V = IR = 8×25 = 200 V.",
    ["exam:jee_main_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00333', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 25 N m. Find the force.",
    ["43.75","25","31.25","37.5"],
    ["C"],
    "τ = rF, so F = τ/r = 25/0.8 = 31.25 N.",
    ["exam:jee_main_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-PHY-00334', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 4 kg object slows from 26 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["1848","1584","1056","1320"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×4×(26²−4²) = 1320 J.",
    ["exam:jee_main_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00001', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 37 N m. Find the force.",
    ["185","259","222","148"],
    ["A"],
    "τ = rF, so F = τ/r = 37/0.2 = 185 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00002', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 2 kg object slows from 38 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["1428","1999.2","1713.6","1142.4"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×2×(38²−4²) = 1428 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00003', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 37 N acts normally on an area of 3.0 m². What pressure is exerted?",
    ["9.87","17.27","14.8","12.33"],
    ["D"],
    "P = F/A = 37/3.0 = 12.33 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00004', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 39 m s⁻¹ and moves with constant acceleration 3 m s⁻² for 2 s. What distance does it cover?",
    ["100.8","117.6","84","67.2"],
    ["C"],
    "Use s = ut + ½at² = 39×2 + ½×3×2² = 84 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00005', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 46 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["4.6","6.6","5.6","3.6"],
    ["A"],
    "T = 2u sinθ/g = 2×46×sin(30°)/10 = 4.6 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00006', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 4 kg body initially at rest receives a net work of 234 J. What speed does it attain?",
    ["15.14","10.82","12.98","8.65"],
    ["B"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×234/4) = 10.82 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00007', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 1 kg is attached to a spring of force constant 385 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.32","1.32","2.32","-0.68"],
    ["A"],
    "T = 2π√(m/k) = 2π√(1/385) = 0.32 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00008', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 38 Ω and 75 Ω are connected in parallel. Find their equivalent resistance.",
    ["35.31","25.22","20.18","30.27"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 38×75/(38+75) = 25.22 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00009', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 38 μF is connected across a potential difference of 4 V. What charge is stored, in μC?",
    ["121.6","152","182.4","212.8"],
    ["B"],
    "Q = CV = 38×4 = 152 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00010', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 84 cm from a converging lens of focal length 41 cm. Using magnitudes, find the image distance.",
    ["112.13","96.11","80.09","64.07"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 84×41/(84−41) = 80.09 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00011', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 38 μC moves at 3×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons.",
    ["102.6","68.4","119.7","85.5"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 38×3×0.75 N = 85.5 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00012', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "2 mol of an ideal gas is at 610 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["405723.2","710015.6","507154","608584.8"],
    ["C"],
    "PV = nRT, so P = nRT/V = 2×8.314×610/0.02 = 507154 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00013', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 410 N m⁻¹ is compressed by 0.1 m. How much elastic potential energy is stored?",
    ["2.05","3.05","1.05","4.05"],
    ["A"],
    "U = ½kx² = ½×410×0.1² = 2.05 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00014', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 5 A flows through a resistor of 38 Ω. What is the potential difference across it?",
    ["266","152","190","228"],
    ["C"],
    "V = IR = 5×38 = 190 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00015', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 38 N m. Find the force.",
    ["133","76","95","114"],
    ["C"],
    "τ = rF, so F = τ/r = 38/0.4 = 95 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00016', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 3 kg object slows from 39 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["2736","2280","1824","3192"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×3×(39²−1²) = 2280 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00017', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 38 N acts normally on an area of 0.5 m². What pressure is exerted?",
    ["91.2","76","60.8","106.4"],
    ["B"],
    "P = F/A = 38/0.5 = 76 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00018', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 40 m s⁻¹ and moves with constant acceleration 4 m s⁻² for 3 s. What distance does it cover?",
    ["110.4","165.6","138","193.2"],
    ["C"],
    "Use s = ut + ½at² = 40×3 + ½×4×3² = 138 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00019', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 47 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["7.98","9.31","5.32","6.65"],
    ["D"],
    "T = 2u sinθ/g = 2×47×sin(45°)/10 = 6.65 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00020', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 5 kg body initially at rest receives a net work of 240 J. What speed does it attain?",
    ["13.72","7.84","11.76","9.8"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×240/5) = 9.8 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00021', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 2 kg is attached to a spring of force constant 395 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.55","1.45","0.45","2.45"],
    ["C"],
    "T = 2π√(m/k) = 2π√(2/395) = 0.45 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00022', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 39 Ω and 77 Ω are connected in parallel. Find their equivalent resistance.",
    ["20.71","36.24","31.07","25.89"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 39×77/(39+77) = 25.89 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00023', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 39 μF is connected across a potential difference of 5 V. What charge is stored, in μC?",
    ["156","234","195","273"],
    ["C"],
    "Q = CV = 39×5 = 195 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00024', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 87 cm from a converging lens of focal length 42 cm. Using magnitudes, find the image distance.",
    ["97.44","64.96","81.2","113.68"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 87×42/(87−42) = 81.2 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00025', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 39 μC moves at 4×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons.",
    ["124.8","156","218.4","187.2"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 39×4×1.0 N = 156 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00026', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "3 mol of an ideal gas is at 620 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["618561.6","515468","412374.4","721655.2"],
    ["B"],
    "PV = nRT, so P = nRT/V = 3×8.314×620/0.03 = 515468 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00027', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 420 N m⁻¹ is compressed by 0.2 m. How much elastic potential energy is stored?",
    ["8.4","6.72","11.76","10.08"],
    ["A"],
    "U = ½kx² = ½×420×0.2² = 8.4 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00028', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 6 A flows through a resistor of 39 Ω. What is the potential difference across it?",
    ["327.6","187.2","234","280.8"],
    ["C"],
    "V = IR = 6×39 = 234 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00029', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 39 N m. Find the force.",
    ["65","91","52","78"],
    ["A"],
    "τ = rF, so F = τ/r = 39/0.6 = 65 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00030', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 4 kg object slows from 40 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["3830.4","2553.6","3192","4468.8"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×4×(40²−2²) = 3192 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00031', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 39 N acts normally on an area of 1.0 m². What pressure is exerted?",
    ["39","31.2","54.6","46.8"],
    ["A"],
    "P = F/A = 39/1.0 = 39 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00032', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 41 m s⁻¹ and moves with constant acceleration 5 m s⁻² for 4 s. What distance does it cover?",
    ["285.6","244.8","204","163.2"],
    ["C"],
    "Use s = ut + ½at² = 41×4 + ½×5×4² = 204 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00033', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 48 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["6.65","11.64","8.31","9.98"],
    ["C"],
    "T = 2u sinθ/g = 2×48×sin(60°)/10 = 8.31 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00034', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 6 kg body initially at rest receives a net work of 246 J. What speed does it attain?",
    ["12.68","7.24","9.06","10.87"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×246/6) = 9.06 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00035', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 3 kg is attached to a spring of force constant 405 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.54","1.54","0.54","-0.46"],
    ["C"],
    "T = 2π√(m/k) = 2π√(3/405) = 0.54 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00036', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 40 Ω and 79 Ω are connected in parallel. Find their equivalent resistance.",
    ["37.18","26.55","31.87","21.24"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 40×79/(40+79) = 26.55 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00037', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 40 μF is connected across a potential difference of 6 V. What charge is stored, in μC?",
    ["336","192","240","288"],
    ["C"],
    "Q = CV = 40×6 = 240 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00038', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 90 cm from a converging lens of focal length 43 cm. Using magnitudes, find the image distance.",
    ["82.34","98.81","115.28","65.87"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 90×43/(90−43) = 82.34 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00039', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 40 μC moves at 5×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons.",
    ["250","300","200","350"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 40×5×1.25 N = 250 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00040', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "4 mol of an ideal gas is at 630 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["628538.4","419025.6","523782","733294.8"],
    ["C"],
    "PV = nRT, so P = nRT/V = 4×8.314×630/0.04 = 523782 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00041', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 430 N m⁻¹ is compressed by 0.3 m. How much elastic potential energy is stored?",
    ["15.48","19.35","27.09","23.22"],
    ["B"],
    "U = ½kx² = ½×430×0.3² = 19.35 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00042', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 7 A flows through a resistor of 40 Ω. What is the potential difference across it?",
    ["224","392","280","336"],
    ["C"],
    "V = IR = 7×40 = 280 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00043', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 40 N m. Find the force.",
    ["70","60","50","40"],
    ["C"],
    "τ = rF, so F = τ/r = 40/0.8 = 50 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00044', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 5 kg object slows from 41 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["3344","5016","4180","5852"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×5×(41²−3²) = 4180 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00045', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 40 N acts normally on an area of 1.5 m². What pressure is exerted?",
    ["26.67","21.33","32","37.33"],
    ["A"],
    "P = F/A = 40/1.5 = 26.67 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00046', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 42 m s⁻¹ and moves with constant acceleration 6 m s⁻² for 5 s. What distance does it cover?",
    ["342","285","399","228"],
    ["B"],
    "Use s = ut + ½at² = 42×5 + ½×6×5² = 285 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00047', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 49 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["5.9","3.9","6.9","4.9"],
    ["D"],
    "T = 2u sinθ/g = 2×49×sin(30°)/10 = 4.9 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00048', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 7 kg body initially at rest receives a net work of 252 J. What speed does it attain?",
    ["6.79","10.18","8.49","11.88"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×252/7) = 8.49 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00049', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 4 kg is attached to a spring of force constant 415 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.38","1.62","0.62","2.62"],
    ["C"],
    "T = 2π√(m/k) = 2π√(4/415) = 0.62 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00050', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 41 Ω and 81 Ω are connected in parallel. Find their equivalent resistance.",
    ["38.11","32.67","27.22","21.78"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 41×81/(41+81) = 27.22 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00051', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 41 μF is connected across a potential difference of 7 V. What charge is stored, in μC?",
    ["229.6","344.4","401.8","287"],
    ["D"],
    "Q = CV = 41×7 = 287 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00052', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 93 cm from a converging lens of focal length 44 cm. Using magnitudes, find the image distance.",
    ["66.81","100.21","116.91","83.51"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 93×44/(93−44) = 83.51 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00053', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 41 μC moves at 6×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons.",
    ["369","516.6","442.8","295.2"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 41×6×1.5 N = 369 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00054', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "5 mol of an ideal gas is at 640 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["532096","638515.2","425676.8","744934.4"],
    ["A"],
    "PV = nRT, so P = nRT/V = 5×8.314×640/0.05 = 532096 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00055', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 440 N m⁻¹ is compressed by 0.4 m. How much elastic potential energy is stored?",
    ["35.2","49.28","42.24","28.16"],
    ["A"],
    "U = ½kx² = ½×440×0.4² = 35.2 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00056', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 8 A flows through a resistor of 41 Ω. What is the potential difference across it?",
    ["262.4","459.2","328","393.6"],
    ["C"],
    "V = IR = 8×41 = 328 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00057', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 1.0 m from an axis and produces a torque of 41 N m. Find the force.",
    ["57.4","49.2","41","32.8"],
    ["C"],
    "τ = rF, so F = τ/r = 41/1.0 = 41 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00058', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 6 kg object slows from 42 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["5244","7341.6","6292.8","4195.2"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×6×(42²−4²) = 5244 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00059', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 41 N acts normally on an area of 2.0 m². What pressure is exerted?",
    ["20.5","28.7","24.6","16.4"],
    ["A"],
    "P = F/A = 41/2.0 = 20.5 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00060', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 43 m s⁻¹ and moves with constant acceleration 7 m s⁻² for 6 s. What distance does it cover?",
    ["537.6","307.2","460.8","384"],
    ["D"],
    "Use s = ut + ½at² = 43×6 + ½×7×6² = 384 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00061', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 50 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["8.49","5.66","7.07","9.9"],
    ["C"],
    "T = 2u sinθ/g = 2×50×sin(45°)/10 = 7.07 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00062', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 8 kg body initially at rest receives a net work of 258 J. What speed does it attain?",
    ["8.03","11.24","9.64","6.42"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×258/8) = 8.03 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00063', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 5 kg is attached to a spring of force constant 425 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.68","2.68","-0.32","1.68"],
    ["A"],
    "T = 2π√(m/k) = 2π√(5/425) = 0.68 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00064', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 42 Ω and 83 Ω are connected in parallel. Find their equivalent resistance.",
    ["39.04","27.89","33.47","22.31"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 42×83/(42+83) = 27.89 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00065', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 42 μF is connected across a potential difference of 8 V. What charge is stored, in μC?",
    ["268.8","336","470.4","403.2"],
    ["B"],
    "Q = CV = 42×8 = 336 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00066', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 91 cm from a converging lens of focal length 45 cm. Using magnitudes, find the image distance.",
    ["106.83","124.63","89.02","71.22"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 91×45/(91−45) = 89.02 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00067', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 42 μC moves at 7×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons.",
    ["205.8","117.6","176.4","147"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 42×7×0.5 N = 147 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00068', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "1 mol of an ideal gas is at 650 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["432328","756574","540410","648492"],
    ["C"],
    "PV = nRT, so P = nRT/V = 1×8.314×650/0.01 = 540410 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00069', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 450 N m⁻¹ is compressed by 0.5 m. How much elastic potential energy is stored?",
    ["45","67.5","78.75","56.25"],
    ["D"],
    "U = ½kx² = ½×450×0.5² = 56.25 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00070', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 1 A flows through a resistor of 42 Ω. What is the potential difference across it?",
    ["50.4","42","33.6","58.8"],
    ["B"],
    "V = IR = 1×42 = 42 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00071', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 42 N m. Find the force.",
    ["168","294","210","252"],
    ["C"],
    "τ = rF, so F = τ/r = 42/0.2 = 210 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00072', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 7 kg object slows from 43 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["6468","5174.4","7761.6","9055.2"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×7×(43²−1²) = 6468 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00073', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 42 N acts normally on an area of 2.5 m². What pressure is exerted?",
    ["23.52","13.44","16.8","20.16"],
    ["C"],
    "P = F/A = 42/2.5 = 16.8 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00074', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 44 m s⁻¹ and moves with constant acceleration 8 m s⁻² for 7 s. What distance does it cover?",
    ["604.8","705.6","504","403.2"],
    ["C"],
    "Use s = ut + ½at² = 44×7 + ½×8×7² = 504 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00075', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 51 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["12.37","8.83","7.07","10.6"],
    ["B"],
    "T = 2u sinθ/g = 2×51×sin(60°)/10 = 8.83 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00076', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 9 kg body initially at rest receives a net work of 264 J. What speed does it attain?",
    ["9.19","6.13","7.66","10.72"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×264/9) = 7.66 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00077', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 6 kg is attached to a spring of force constant 435 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.74","0.74","1.74","-0.26"],
    ["B"],
    "T = 2π√(m/k) = 2π√(6/435) = 0.74 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00078', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 43 Ω and 85 Ω are connected in parallel. Find their equivalent resistance.",
    ["22.84","28.55","34.27","39.98"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 43×85/(43+85) = 28.55 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00079', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 43 μF is connected across a potential difference of 9 V. What charge is stored, in μC?",
    ["387","541.8","464.4","309.6"],
    ["A"],
    "Q = CV = 43×9 = 387 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00080', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 94 cm from a converging lens of focal length 46 cm. Using magnitudes, find the image distance.",
    ["126.12","72.07","90.08","108.1"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 94×46/(94−46) = 90.08 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00081', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 43 μC moves at 8×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons.",
    ["361.2","206.4","309.6","258"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 43×8×0.75 N = 258 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00082', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "2 mol of an ideal gas is at 660 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["548724","768213.6","438979.2","658468.8"],
    ["A"],
    "PV = nRT, so P = nRT/V = 2×8.314×660/0.02 = 548724 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00083', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 460 N m⁻¹ is compressed by 0.6 m. How much elastic potential energy is stored?",
    ["115.92","99.36","82.8","66.24"],
    ["C"],
    "U = ½kx² = ½×460×0.6² = 82.8 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00084', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 2 A flows through a resistor of 43 Ω. What is the potential difference across it?",
    ["103.2","86","120.4","68.8"],
    ["B"],
    "V = IR = 2×43 = 86 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00085', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 43 N m. Find the force.",
    ["129","107.5","86","150.5"],
    ["B"],
    "τ = rF, so F = τ/r = 43/0.4 = 107.5 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00086', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 8 kg object slows from 44 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["10819.2","9273.6","7728","6182.4"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×8×(44²−2²) = 7728 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00087', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 43 N acts normally on an area of 3.0 m². What pressure is exerted?",
    ["17.2","20.07","11.47","14.33"],
    ["D"],
    "P = F/A = 43/3.0 = 14.33 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00088', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 45 m s⁻¹ and moves with constant acceleration 2 m s⁻² for 2 s. What distance does it cover?",
    ["75.2","94","131.6","112.8"],
    ["B"],
    "Use s = ut + ½at² = 45×2 + ½×2×2² = 94 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00089', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 52 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["5.2","6.24","4.16","7.28"],
    ["A"],
    "T = 2u sinθ/g = 2×52×sin(30°)/10 = 5.2 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00090', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 10 kg body initially at rest receives a net work of 270 J. What speed does it attain?",
    ["7.35","8.82","10.29","5.88"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×270/10) = 7.35 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00091', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 7 kg is attached to a spring of force constant 445 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.79","2.79","-0.21","0.79"],
    ["D"],
    "T = 2π√(m/k) = 2π√(7/445) = 0.79 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00092', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 44 Ω and 87 Ω are connected in parallel. Find their equivalent resistance.",
    ["29.22","40.91","35.07","23.38"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 44×87/(44+87) = 29.22 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00093', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 44 μF is connected across a potential difference of 3 V. What charge is stored, in μC?",
    ["105.6","132","184.8","158.4"],
    ["B"],
    "Q = CV = 44×3 = 132 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00094', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 97 cm from a converging lens of focal length 47 cm. Using magnitudes, find the image distance.",
    ["72.94","91.18","109.42","127.65"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 97×47/(97−47) = 91.18 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00095', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 44 μC moves at 3×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons.",
    ["105.6","132","158.4","184.8"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 44×3×1.0 N = 132 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00096', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "3 mol of an ideal gas is at 670 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["668445.6","779853.2","557038","445630.4"],
    ["C"],
    "PV = nRT, so P = nRT/V = 3×8.314×670/0.03 = 557038 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00097', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 470 N m⁻¹ is compressed by 0.1 m. How much elastic potential energy is stored?",
    ["4.35","2.35","3.35","1.35"],
    ["B"],
    "U = ½kx² = ½×470×0.1² = 2.35 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00098', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 3 A flows through a resistor of 44 Ω. What is the potential difference across it?",
    ["105.6","132","184.8","158.4"],
    ["B"],
    "V = IR = 3×44 = 132 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00099', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 44 N m. Find the force.",
    ["88","102.67","73.33","58.67"],
    ["C"],
    "τ = rF, so F = τ/r = 44/0.6 = 73.33 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00100', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 2 kg object slows from 45 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["2016","2419.2","2822.4","1612.8"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×2×(45²−3²) = 2016 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00101', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 44 N acts normally on an area of 0.5 m². What pressure is exerted?",
    ["123.2","88","105.6","70.4"],
    ["B"],
    "P = F/A = 44/0.5 = 88 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00102', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 46 m s⁻¹ and moves with constant acceleration 3 m s⁻² for 3 s. What distance does it cover?",
    ["121.2","181.8","212.1","151.5"],
    ["D"],
    "Use s = ut + ½at² = 46×3 + ½×3×3² = 151.5 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00103', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 53 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["6","7.5","8.99","10.49"],
    ["B"],
    "T = 2u sinθ/g = 2×53×sin(45°)/10 = 7.5 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00104', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 11 kg body initially at rest receives a net work of 276 J. What speed does it attain?",
    ["5.67","9.92","7.08","8.5"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×276/11) = 7.08 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00105', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 8 kg is attached to a spring of force constant 455 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.83","-0.17","2.83","1.83"],
    ["A"],
    "T = 2π√(m/k) = 2π√(8/455) = 0.83 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00106', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 45 Ω and 89 Ω are connected in parallel. Find their equivalent resistance.",
    ["41.84","29.89","23.91","35.87"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 45×89/(45+89) = 29.89 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00107', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 45 μF is connected across a potential difference of 4 V. What charge is stored, in μC?",
    ["180","144","252","216"],
    ["A"],
    "Q = CV = 45×4 = 180 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00108', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 100 cm from a converging lens of focal length 48 cm. Using magnitudes, find the image distance.",
    ["92.31","110.77","73.85","129.23"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 100×48/(100−48) = 92.31 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00109', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 45 μC moves at 4×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons.",
    ["180","225","270","315"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 45×4×1.25 N = 225 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00110', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "4 mol of an ideal gas is at 680 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["452281.6","565352","791492.8","678422.4"],
    ["B"],
    "PV = nRT, so P = nRT/V = 4×8.314×680/0.04 = 565352 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00111', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 480 N m⁻¹ is compressed by 0.2 m. How much elastic potential energy is stored?",
    ["13.44","11.52","7.68","9.6"],
    ["D"],
    "U = ½kx² = ½×480×0.2² = 9.6 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00112', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 4 A flows through a resistor of 45 Ω. What is the potential difference across it?",
    ["180","216","252","144"],
    ["A"],
    "V = IR = 4×45 = 180 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00113', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 45 N m. Find the force.",
    ["78.75","45","56.25","67.5"],
    ["C"],
    "τ = rF, so F = τ/r = 45/0.8 = 56.25 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00114', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 3 kg object slows from 46 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["4410","3150","3780","2520"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×3×(46²−4²) = 3150 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00115', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 45 N acts normally on an area of 1.0 m². What pressure is exerted?",
    ["36","45","63","54"],
    ["B"],
    "P = F/A = 45/1.0 = 45 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00116', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 47 m s⁻¹ and moves with constant acceleration 4 m s⁻² for 4 s. What distance does it cover?",
    ["176","264","308","220"],
    ["D"],
    "Use s = ut + ½at² = 47×4 + ½×4×4² = 220 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00117', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 54 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["13.09","9.35","7.48","11.22"],
    ["B"],
    "T = 2u sinθ/g = 2×54×sin(60°)/10 = 9.35 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00118', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 12 kg body initially at rest receives a net work of 282 J. What speed does it attain?",
    ["8.23","6.86","9.6","5.48"],
    ["B"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×282/12) = 6.86 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00119', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 9 kg is attached to a spring of force constant 465 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.87","2.87","-0.13","0.87"],
    ["D"],
    "T = 2π√(m/k) = 2π√(9/465) = 0.87 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00120', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 46 Ω and 91 Ω are connected in parallel. Find their equivalent resistance.",
    ["24.44","36.67","30.55","42.78"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 46×91/(46+91) = 30.55 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00121', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 46 μF is connected across a potential difference of 5 V. What charge is stored, in μC?",
    ["322","276","230","184"],
    ["C"],
    "Q = CV = 46×5 = 230 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00122', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 103 cm from a converging lens of focal length 49 cm. Using magnitudes, find the image distance.",
    ["74.77","130.85","93.46","112.16"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 103×49/(103−49) = 93.46 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00123', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 46 μC moves at 5×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons.",
    ["414","483","276","345"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 46×5×1.5 N = 345 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00124', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "5 mol of an ideal gas is at 690 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["688399.2","803132.4","573666","458932.8"],
    ["C"],
    "PV = nRT, so P = nRT/V = 5×8.314×690/0.05 = 573666 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00125', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 490 N m⁻¹ is compressed by 0.3 m. How much elastic potential energy is stored?",
    ["22.05","26.46","17.64","30.87"],
    ["A"],
    "U = ½kx² = ½×490×0.3² = 22.05 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00126', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 5 A flows through a resistor of 46 Ω. What is the potential difference across it?",
    ["276","230","322","184"],
    ["B"],
    "V = IR = 5×46 = 230 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00127', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 1.0 m from an axis and produces a torque of 46 N m. Find the force.",
    ["55.2","46","64.4","36.8"],
    ["B"],
    "τ = rF, so F = τ/r = 46/1.0 = 46 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00128', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 4 kg object slows from 47 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["3532.8","5299.2","4416","6182.4"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×4×(47²−1²) = 4416 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00129', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 46 N acts normally on an area of 1.5 m². What pressure is exerted?",
    ["30.67","42.93","36.8","24.53"],
    ["A"],
    "P = F/A = 46/1.5 = 30.67 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00130', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 48 m s⁻¹ and moves with constant acceleration 5 m s⁻² for 5 s. What distance does it cover?",
    ["363","302.5","423.5","242"],
    ["B"],
    "Use s = ut + ½at² = 48×5 + ½×5×5² = 302.5 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00131', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 55 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["7.7","5.5","6.6","4.4"],
    ["B"],
    "T = 2u sinθ/g = 2×55×sin(30°)/10 = 5.5 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00132', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 13 kg body initially at rest receives a net work of 288 J. What speed does it attain?",
    ["7.99","9.32","5.33","6.66"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×288/13) = 6.66 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00133', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 10 kg is attached to a spring of force constant 475 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.91","0.91","1.91","-0.09"],
    ["B"],
    "T = 2π√(m/k) = 2π√(10/475) = 0.91 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00134', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 47 Ω and 93 Ω are connected in parallel. Find their equivalent resistance.",
    ["31.22","37.47","24.98","43.71"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 47×93/(47+93) = 31.22 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00135', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 47 μF is connected across a potential difference of 6 V. What charge is stored, in μC?",
    ["225.6","282","394.8","338.4"],
    ["B"],
    "Q = CV = 47×6 = 282 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00136', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 101 cm from a converging lens of focal length 50 cm. Using magnitudes, find the image distance.",
    ["118.82","138.63","99.02","79.22"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 101×50/(101−50) = 99.02 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00137', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 47 μC moves at 6×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons.",
    ["112.8","169.2","141","197.4"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 47×6×0.5 N = 141 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00138', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "1 mol of an ideal gas is at 700 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["698376","581980","465584","814772"],
    ["B"],
    "PV = nRT, so P = nRT/V = 1×8.314×700/0.01 = 581980 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00139', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 500 N m⁻¹ is compressed by 0.4 m. How much elastic potential energy is stored?",
    ["56","32","40","48"],
    ["C"],
    "U = ½kx² = ½×500×0.4² = 40 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00140', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 6 A flows through a resistor of 47 Ω. What is the potential difference across it?",
    ["394.8","282","338.4","225.6"],
    ["B"],
    "V = IR = 6×47 = 282 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00141', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 47 N m. Find the force.",
    ["188","329","235","282"],
    ["C"],
    "τ = rF, so F = τ/r = 47/0.2 = 235 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00142', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 5 kg object slows from 48 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["4600","6900","8050","5750"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×5×(48²−2²) = 5750 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00143', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 47 N acts normally on an area of 2.0 m². What pressure is exerted?",
    ["32.9","28.2","23.5","18.8"],
    ["C"],
    "P = F/A = 47/2.0 = 23.5 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00144', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 49 m s⁻¹ and moves with constant acceleration 6 m s⁻² for 6 s. What distance does it cover?",
    ["562.8","482.4","402","321.6"],
    ["C"],
    "Use s = ut + ½at² = 49×6 + ½×6×6² = 402 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00145', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 56 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["11.09","9.5","6.34","7.92"],
    ["D"],
    "T = 2u sinθ/g = 2×56×sin(45°)/10 = 7.92 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00146', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 14 kg body initially at rest receives a net work of 294 J. What speed does it attain?",
    ["7.78","5.18","9.07","6.48"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×294/14) = 6.48 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00147', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 11 kg is attached to a spring of force constant 485 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.95","-0.05","1.95","0.95"],
    ["D"],
    "T = 2π√(m/k) = 2π√(11/485) = 0.95 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00148', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 48 Ω and 95 Ω are connected in parallel. Find their equivalent resistance.",
    ["38.27","31.89","44.64","25.51"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 48×95/(48+95) = 31.89 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00149', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 48 μF is connected across a potential difference of 7 V. What charge is stored, in μC?",
    ["336","268.8","470.4","403.2"],
    ["A"],
    "Q = CV = 48×7 = 336 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00150', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 104 cm from a converging lens of focal length 51 cm. Using magnitudes, find the image distance.",
    ["80.06","120.09","140.11","100.08"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 104×51/(104−51) = 100.08 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00151', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 48 μC moves at 7×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons.",
    ["352.8","252","302.4","201.6"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 48×7×0.75 N = 252 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00152', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "2 mol of an ideal gas is at 710 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["590294","472235.2","826411.6","708352.8"],
    ["A"],
    "PV = nRT, so P = nRT/V = 2×8.314×710/0.02 = 590294 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00153', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 510 N m⁻¹ is compressed by 0.5 m. How much elastic potential energy is stored?",
    ["89.25","63.75","51","76.5"],
    ["B"],
    "U = ½kx² = ½×510×0.5² = 63.75 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00154', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 7 A flows through a resistor of 48 Ω. What is the potential difference across it?",
    ["470.4","336","403.2","268.8"],
    ["B"],
    "V = IR = 7×48 = 336 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00155', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 48 N m. Find the force.",
    ["144","168","96","120"],
    ["D"],
    "τ = rF, so F = τ/r = 48/0.4 = 120 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00156', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 6 kg object slows from 49 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["5740.8","7176","10046.4","8611.2"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×6×(49²−3²) = 7176 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00157', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 48 N acts normally on an area of 2.5 m². What pressure is exerted?",
    ["23.04","26.88","19.2","15.36"],
    ["C"],
    "P = F/A = 48/2.5 = 19.2 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00158', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 50 m s⁻¹ and moves with constant acceleration 7 m s⁻² for 7 s. What distance does it cover?",
    ["521.5","417.2","625.8","730.1"],
    ["A"],
    "Use s = ut + ½at² = 50×7 + ½×7×7² = 521.5 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00159', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 57 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["11.85","9.87","7.9","13.82"],
    ["B"],
    "T = 2u sinθ/g = 2×57×sin(60°)/10 = 9.87 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00160', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 15 kg body initially at rest receives a net work of 300 J. What speed does it attain?",
    ["6.32","5.06","7.59","8.85"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×300/15) = 6.32 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00161', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 12 kg is attached to a spring of force constant 495 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.98","-0.02","0.98","2.98"],
    ["C"],
    "T = 2π√(m/k) = 2π√(12/495) = 0.98 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00162', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 49 Ω and 97 Ω are connected in parallel. Find their equivalent resistance.",
    ["45.58","39.07","32.55","26.04"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 49×97/(49+97) = 32.55 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00163', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 49 μF is connected across a potential difference of 8 V. What charge is stored, in μC?",
    ["548.8","313.6","392","470.4"],
    ["C"],
    "Q = CV = 49×8 = 392 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00164', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 107 cm from a converging lens of focal length 52 cm. Using magnitudes, find the image distance.",
    ["141.63","121.4","101.16","80.93"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 107×52/(107−52) = 101.16 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00165', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 49 μC moves at 8×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons.",
    ["313.6","392","470.4","548.8"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 49×8×1.0 N = 392 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00166', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "3 mol of an ideal gas is at 720 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["478886.4","598608","838051.2","718329.6"],
    ["B"],
    "PV = nRT, so P = nRT/V = 3×8.314×720/0.03 = 598608 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00167', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 520 N m⁻¹ is compressed by 0.6 m. How much elastic potential energy is stored?",
    ["74.88","131.04","112.32","93.6"],
    ["D"],
    "U = ½kx² = ½×520×0.6² = 93.6 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00168', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 8 A flows through a resistor of 49 Ω. What is the potential difference across it?",
    ["392","470.4","313.6","548.8"],
    ["A"],
    "V = IR = 8×49 = 392 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00169', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 49 N m. Find the force.",
    ["65.33","114.33","98","81.67"],
    ["D"],
    "τ = rF, so F = τ/r = 49/0.6 = 81.67 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00170', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 7 kg object slows from 50 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["12171.6","10432.8","6955.2","8694"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×7×(50²−4²) = 8694 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00171', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 49 N acts normally on an area of 3.0 m². What pressure is exerted?",
    ["19.6","13.07","16.33","22.87"],
    ["C"],
    "P = F/A = 49/3.0 = 16.33 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00172', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 51 m s⁻¹ and moves with constant acceleration 8 m s⁻² for 2 s. What distance does it cover?",
    ["118","165.2","141.6","94.4"],
    ["A"],
    "Use s = ut + ½at² = 51×2 + ½×8×2² = 118 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00173', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 58 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["4.64","6.96","5.8","8.12"],
    ["C"],
    "T = 2u sinθ/g = 2×58×sin(30°)/10 = 5.8 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00174', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 16 kg body initially at rest receives a net work of 306 J. What speed does it attain?",
    ["8.66","6.18","7.42","4.95"],
    ["B"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×306/16) = 6.18 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00175', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 13 kg is attached to a spring of force constant 505 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.01","3.01","8.11e-03","2.01"],
    ["A"],
    "T = 2π√(m/k) = 2π√(13/505) = 1.01 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00176', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 50 Ω and 99 Ω are connected in parallel. Find their equivalent resistance.",
    ["33.22","26.58","46.51","39.87"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 50×99/(50+99) = 33.22 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00177', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 50 μF is connected across a potential difference of 9 V. What charge is stored, in μC?",
    ["540","450","360","630"],
    ["B"],
    "Q = CV = 50×9 = 450 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00178', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 110 cm from a converging lens of focal length 53 cm. Using magnitudes, find the image distance.",
    ["143.19","102.28","81.82","122.74"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 110×53/(110−53) = 102.28 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00179', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 50 μC moves at 3×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons.",
    ["262.5","225","150","187.5"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 50×3×1.25 N = 187.5 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00180', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "4 mol of an ideal gas is at 730 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["606922","728306.4","849690.8","485537.6"],
    ["A"],
    "PV = nRT, so P = nRT/V = 4×8.314×730/0.04 = 606922 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00181', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 530 N m⁻¹ is compressed by 0.1 m. How much elastic potential energy is stored?",
    ["4.65","1.65","3.65","2.65"],
    ["D"],
    "U = ½kx² = ½×530×0.1² = 2.65 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00182', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 1 A flows through a resistor of 50 Ω. What is the potential difference across it?",
    ["70","40","60","50"],
    ["D"],
    "V = IR = 1×50 = 50 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00183', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 50 N m. Find the force.",
    ["75","50","62.5","87.5"],
    ["C"],
    "τ = rF, so F = τ/r = 50/0.8 = 62.5 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00184', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 8 kg object slows from 51 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["10400","12480","14560","8320"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×8×(51²−1²) = 10400 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00185', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 50 N acts normally on an area of 0.5 m². What pressure is exerted?",
    ["120","80","140","100"],
    ["D"],
    "P = F/A = 50/0.5 = 100 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00186', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 52 m s⁻¹ and moves with constant acceleration 2 m s⁻² for 3 s. What distance does it cover?",
    ["198","132","231","165"],
    ["D"],
    "Use s = ut + ½at² = 52×3 + ½×2×3² = 165 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00187', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 59 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["8.34","6.68","11.68","10.01"],
    ["A"],
    "T = 2u sinθ/g = 2×59×sin(45°)/10 = 8.34 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00188', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 17 kg body initially at rest receives a net work of 312 J. What speed does it attain?",
    ["8.48","7.27","4.85","6.06"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×312/17) = 6.06 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00189', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 14 kg is attached to a spring of force constant 515 N m⁻¹. What is the time period? Give the value in seconds.",
    ["3.04","2.04","1.04","0.04"],
    ["C"],
    "T = 2π√(m/k) = 2π√(14/515) = 1.04 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00190', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 51 Ω and 101 Ω are connected in parallel. Find their equivalent resistance.",
    ["40.67","47.44","27.11","33.89"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 51×101/(51+101) = 33.89 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00191', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 51 μF is connected across a potential difference of 3 V. What charge is stored, in μC?",
    ["153","183.6","214.2","122.4"],
    ["A"],
    "Q = CV = 51×3 = 153 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00192', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 113 cm from a converging lens of focal length 54 cm. Using magnitudes, find the image distance.",
    ["124.11","82.74","103.42","144.79"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 113×54/(113−54) = 103.42 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00193', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 51 μC moves at 4×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons.",
    ["428.4","367.2","244.8","306"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 51×4×1.5 N = 306 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00194', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "5 mol of an ideal gas is at 740 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["492188.8","738283.2","615236","861330.4"],
    ["C"],
    "PV = nRT, so P = nRT/V = 5×8.314×740/0.05 = 615236 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00195', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 540 N m⁻¹ is compressed by 0.2 m. How much elastic potential energy is stored?",
    ["8.64","12.96","10.8","15.12"],
    ["C"],
    "U = ½kx² = ½×540×0.2² = 10.8 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00196', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 2 A flows through a resistor of 51 Ω. What is the potential difference across it?",
    ["81.6","142.8","102","122.4"],
    ["C"],
    "V = IR = 2×51 = 102 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00197', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 1.0 m from an axis and produces a torque of 51 N m. Find the force.",
    ["61.2","40.8","71.4","51"],
    ["D"],
    "τ = rF, so F = τ/r = 51/1.0 = 51 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00198', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 2 kg object slows from 52 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["3240","2700","3780","2160"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×2×(52²−2²) = 2700 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00199', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 51 N acts normally on an area of 1.0 m². What pressure is exerted?",
    ["51","71.4","40.8","61.2"],
    ["A"],
    "P = F/A = 51/1.0 = 51 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00200', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 53 m s⁻¹ and moves with constant acceleration 3 m s⁻² for 4 s. What distance does it cover?",
    ["188.8","330.4","283.2","236"],
    ["D"],
    "Use s = ut + ½at² = 53×4 + ½×3×4² = 236 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00201', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 60 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["14.55","12.47","8.31","10.39"],
    ["D"],
    "T = 2u sinθ/g = 2×60×sin(60°)/10 = 10.39 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00202', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 18 kg body initially at rest receives a net work of 318 J. What speed does it attain?",
    ["7.13","8.32","4.76","5.94"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×318/18) = 5.94 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00203', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 15 kg is attached to a spring of force constant 525 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.06","2.06","1.06","3.06"],
    ["C"],
    "T = 2π√(m/k) = 2π√(15/525) = 1.06 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00204', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 52 Ω and 103 Ω are connected in parallel. Find their equivalent resistance.",
    ["27.64","34.55","41.47","48.38"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 52×103/(52+103) = 34.55 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00205', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 52 μF is connected across a potential difference of 4 V. What charge is stored, in μC?",
    ["249.6","291.2","208","166.4"],
    ["C"],
    "Q = CV = 52×4 = 208 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00206', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 111 cm from a converging lens of focal length 55 cm. Using magnitudes, find the image distance.",
    ["109.02","130.82","87.21","152.62"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 111×55/(111−55) = 109.02 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00207', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 52 μC moves at 5×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons.",
    ["156","130","182","104"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 52×5×0.5 N = 130 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00208', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "1 mol of an ideal gas is at 750 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["748260","498840","623550","872970"],
    ["C"],
    "PV = nRT, so P = nRT/V = 1×8.314×750/0.01 = 623550 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00209', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 550 N m⁻¹ is compressed by 0.3 m. How much elastic potential energy is stored?",
    ["29.7","19.8","34.65","24.75"],
    ["D"],
    "U = ½kx² = ½×550×0.3² = 24.75 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00210', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 3 A flows through a resistor of 52 Ω. What is the potential difference across it?",
    ["218.4","156","124.8","187.2"],
    ["B"],
    "V = IR = 3×52 = 156 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00211', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 52 N m. Find the force.",
    ["364","260","312","208"],
    ["B"],
    "τ = rF, so F = τ/r = 52/0.2 = 260 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00212', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 3 kg object slows from 53 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["5040","4200","3360","5880"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×3×(53²−3²) = 4200 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00213', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 52 N acts normally on an area of 1.5 m². What pressure is exerted?",
    ["48.53","41.6","34.67","27.73"],
    ["C"],
    "P = F/A = 52/1.5 = 34.67 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00214', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 54 m s⁻¹ and moves with constant acceleration 4 m s⁻² for 5 s. What distance does it cover?",
    ["384","256","320","448"],
    ["C"],
    "Use s = ut + ½at² = 54×5 + ½×4×5² = 320 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00215', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 61 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["8.54","7.32","4.88","6.1"],
    ["D"],
    "T = 2u sinθ/g = 2×61×sin(30°)/10 = 6.1 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00216', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 2 kg body initially at rest receives a net work of 324 J. What speed does it attain?",
    ["18","14.4","25.2","21.6"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×324/2) = 18 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00217', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 16 kg is attached to a spring of force constant 535 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.09","1.09","3.09","0.09"],
    ["B"],
    "T = 2π√(m/k) = 2π√(16/535) = 1.09 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00218', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 53 Ω and 105 Ω are connected in parallel. Find their equivalent resistance.",
    ["49.31","42.27","35.22","28.18"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 53×105/(53+105) = 35.22 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00219', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 53 μF is connected across a potential difference of 5 V. What charge is stored, in μC?",
    ["318","265","371","212"],
    ["B"],
    "Q = CV = 53×5 = 265 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00220', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 114 cm from a converging lens of focal length 56 cm. Using magnitudes, find the image distance.",
    ["154.1","132.08","88.06","110.07"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 114×56/(114−56) = 110.07 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00221', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 53 μC moves at 6×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons.",
    ["190.8","333.9","286.2","238.5"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 53×6×0.75 N = 238.5 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00222', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "2 mol of an ideal gas is at 760 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["884609.6","758236.8","631864","505491.2"],
    ["C"],
    "PV = nRT, so P = nRT/V = 2×8.314×760/0.02 = 631864 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00223', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 560 N m⁻¹ is compressed by 0.4 m. How much elastic potential energy is stored?",
    ["53.76","44.8","35.84","62.72"],
    ["B"],
    "U = ½kx² = ½×560×0.4² = 44.8 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00224', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 4 A flows through a resistor of 53 Ω. What is the potential difference across it?",
    ["212","169.6","254.4","296.8"],
    ["A"],
    "V = IR = 4×53 = 212 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00225', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 53 N m. Find the force.",
    ["132.5","185.5","159","106"],
    ["A"],
    "τ = rF, so F = τ/r = 53/0.4 = 132.5 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00226', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 4 kg object slows from 54 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["8120","6960","5800","4640"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×4×(54²−4²) = 5800 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00227', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 53 N acts normally on an area of 2.0 m². What pressure is exerted?",
    ["31.8","21.2","37.1","26.5"],
    ["D"],
    "P = F/A = 53/2.0 = 26.5 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00228', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 55 m s⁻¹ and moves with constant acceleration 5 m s⁻² for 6 s. What distance does it cover?",
    ["420","336","588","504"],
    ["A"],
    "Use s = ut + ½at² = 55×6 + ½×5×6² = 420 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00229', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 62 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["10.52","12.28","8.77","7.01"],
    ["C"],
    "T = 2u sinθ/g = 2×62×sin(45°)/10 = 8.77 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00230', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 3 kg body initially at rest receives a net work of 330 J. What speed does it attain?",
    ["20.77","17.8","11.87","14.83"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×330/3) = 14.83 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00231', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 17 kg is attached to a spring of force constant 545 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.11","0.11","2.11","3.11"],
    ["A"],
    "T = 2π√(m/k) = 2π√(17/545) = 1.11 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00232', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 54 Ω and 107 Ω are connected in parallel. Find their equivalent resistance.",
    ["35.89","28.71","43.07","50.24"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 54×107/(54+107) = 35.89 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00233', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 54 μF is connected across a potential difference of 6 V. What charge is stored, in μC?",
    ["324","388.8","259.2","453.6"],
    ["A"],
    "Q = CV = 54×6 = 324 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00234', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 117 cm from a converging lens of focal length 57 cm. Using magnitudes, find the image distance.",
    ["133.38","155.61","88.92","111.15"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 117×57/(117−57) = 111.15 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00235', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 54 μC moves at 7×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons.",
    ["378","453.6","529.2","302.4"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 54×7×1.0 N = 378 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00236', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "3 mol of an ideal gas is at 770 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["512142.4","640178","896249.2","768213.6"],
    ["B"],
    "PV = nRT, so P = nRT/V = 3×8.314×770/0.03 = 640178 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00237', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 570 N m⁻¹ is compressed by 0.5 m. How much elastic potential energy is stored?",
    ["99.75","71.25","57","85.5"],
    ["B"],
    "U = ½kx² = ½×570×0.5² = 71.25 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00238', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 5 A flows through a resistor of 54 Ω. What is the potential difference across it?",
    ["216","324","378","270"],
    ["D"],
    "V = IR = 5×54 = 270 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00239', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 54 N m. Find the force.",
    ["126","108","90","72"],
    ["C"],
    "τ = rF, so F = τ/r = 54/0.6 = 90 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00240', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 5 kg object slows from 55 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["6048","10584","9072","7560"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×5×(55²−1²) = 7560 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00241', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 54 N acts normally on an area of 2.5 m². What pressure is exerted?",
    ["17.28","25.92","30.24","21.6"],
    ["D"],
    "P = F/A = 54/2.5 = 21.6 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00242', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 56 m s⁻¹ and moves with constant acceleration 6 m s⁻² for 7 s. What distance does it cover?",
    ["431.2","754.6","539","646.8"],
    ["C"],
    "Use s = ut + ½at² = 56×7 + ½×6×7² = 539 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00243', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 63 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["13.09","8.73","15.28","10.91"],
    ["D"],
    "T = 2u sinθ/g = 2×63×sin(60°)/10 = 10.91 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00244', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 4 kg body initially at rest receives a net work of 336 J. What speed does it attain?",
    ["12.96","10.37","18.15","15.55"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×336/4) = 12.96 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00245', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 18 kg is attached to a spring of force constant 555 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.13","3.13","2.13","0.13"],
    ["A"],
    "T = 2π√(m/k) = 2π√(18/555) = 1.13 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00246', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 55 Ω and 109 Ω are connected in parallel. Find their equivalent resistance.",
    ["36.55","43.87","29.24","51.18"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 55×109/(55+109) = 36.55 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00247', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 55 μF is connected across a potential difference of 7 V. What charge is stored, in μC?",
    ["539","308","462","385"],
    ["D"],
    "Q = CV = 55×7 = 385 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00248', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 120 cm from a converging lens of focal length 58 cm. Using magnitudes, find the image distance.",
    ["89.81","157.16","134.71","112.26"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 120×58/(120−58) = 112.26 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00249', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 55 μC moves at 8×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons.",
    ["660","440","550","770"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 55×8×1.25 N = 550 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00250', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "4 mol of an ideal gas is at 780 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["778190.4","907888.8","518793.6","648492"],
    ["D"],
    "PV = nRT, so P = nRT/V = 4×8.314×780/0.04 = 648492 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00251', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 580 N m⁻¹ is compressed by 0.6 m. How much elastic potential energy is stored?",
    ["104.4","146.16","83.52","125.28"],
    ["A"],
    "U = ½kx² = ½×580×0.6² = 104.4 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00252', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 6 A flows through a resistor of 55 Ω. What is the potential difference across it?",
    ["462","264","330","396"],
    ["C"],
    "V = IR = 6×55 = 330 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00253', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 55 N m. Find the force.",
    ["55","96.25","82.5","68.75"],
    ["D"],
    "τ = rF, so F = τ/r = 55/0.8 = 68.75 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00254', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 6 kg object slows from 56 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["9396","11275.2","13154.4","7516.8"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×6×(56²−2²) = 9396 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00255', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 55 N acts normally on an area of 3.0 m². What pressure is exerted?",
    ["18.33","14.67","25.67","22"],
    ["A"],
    "P = F/A = 55/3.0 = 18.33 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00256', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 57 m s⁻¹ and moves with constant acceleration 7 m s⁻² for 2 s. What distance does it cover?",
    ["179.2","102.4","153.6","128"],
    ["D"],
    "Use s = ut + ½at² = 57×2 + ½×7×2² = 128 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00257', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 64 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["7.68","5.12","8.96","6.4"],
    ["D"],
    "T = 2u sinθ/g = 2×64×sin(30°)/10 = 6.4 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00258', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 5 kg body initially at rest receives a net work of 342 J. What speed does it attain?",
    ["11.7","14.04","16.37","9.36"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×342/5) = 11.7 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00259', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 1 kg is attached to a spring of force constant 565 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.26","-0.74","2.26","0.26"],
    ["D"],
    "T = 2π√(m/k) = 2π√(1/565) = 0.26 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00260', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 56 Ω and 111 Ω are connected in parallel. Find their equivalent resistance.",
    ["52.11","29.78","37.22","44.67"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 56×111/(56+111) = 37.22 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00261', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 56 μF is connected across a potential difference of 8 V. What charge is stored, in μC?",
    ["448","358.4","627.2","537.6"],
    ["A"],
    "Q = CV = 56×8 = 448 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00262', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 123 cm from a converging lens of focal length 59 cm. Using magnitudes, find the image distance.",
    ["158.75","90.71","113.39","136.07"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 123×59/(123−59) = 113.39 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00263', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 56 μC moves at 3×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons.",
    ["302.4","252","201.6","352.8"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 56×3×1.5 N = 252 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00264', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "5 mol of an ideal gas is at 790 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["919528.4","788167.2","656806","525444.8"],
    ["C"],
    "PV = nRT, so P = nRT/V = 5×8.314×790/0.05 = 656806 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00265', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 590 N m⁻¹ is compressed by 0.1 m. How much elastic potential energy is stored?",
    ["2.95","3.95","4.95","1.95"],
    ["A"],
    "U = ½kx² = ½×590×0.1² = 2.95 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00266', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 7 A flows through a resistor of 56 Ω. What is the potential difference across it?",
    ["313.6","392","470.4","548.8"],
    ["B"],
    "V = IR = 7×56 = 392 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00267', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 1.0 m from an axis and produces a torque of 56 N m. Find the force.",
    ["56","44.8","67.2","78.4"],
    ["A"],
    "τ = rF, so F = τ/r = 56/1.0 = 56 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00268', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 7 kg object slows from 57 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["11340","9072","13608","15876"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×7×(57²−3²) = 11340 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00269', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 56 N acts normally on an area of 0.5 m². What pressure is exerted?",
    ["112","134.4","156.8","89.6"],
    ["A"],
    "P = F/A = 56/0.5 = 112 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00270', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 58 m s⁻¹ and moves with constant acceleration 8 m s⁻² for 3 s. What distance does it cover?",
    ["210","252","168","294"],
    ["A"],
    "Use s = ut + ½at² = 58×3 + ½×8×3² = 210 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00271', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 65 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["11.03","9.19","12.87","7.35"],
    ["B"],
    "T = 2u sinθ/g = 2×65×sin(45°)/10 = 9.19 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00272', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 6 kg body initially at rest receives a net work of 348 J. What speed does it attain?",
    ["10.77","15.08","8.62","12.92"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×348/6) = 10.77 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00273', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 2 kg is attached to a spring of force constant 575 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.37","-0.63","0.37","2.37"],
    ["C"],
    "T = 2π√(m/k) = 2π√(2/575) = 0.37 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00274', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 57 Ω and 113 Ω are connected in parallel. Find their equivalent resistance.",
    ["37.89","30.31","45.47","53.04"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 57×113/(57+113) = 37.89 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00275', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 57 μF is connected across a potential difference of 9 V. What charge is stored, in μC?",
    ["718.2","513","615.6","410.4"],
    ["B"],
    "Q = CV = 57×9 = 513 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00276', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 121 cm from a converging lens of focal length 60 cm. Using magnitudes, find the image distance.",
    ["142.82","95.21","166.62","119.02"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 121×60/(121−60) = 119.02 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00277', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 57 μC moves at 4×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons.",
    ["91.2","136.8","114","159.6"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 57×4×0.5 N = 114 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00278', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "1 mol of an ideal gas is at 800 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["931168","798144","532096","665120"],
    ["D"],
    "PV = nRT, so P = nRT/V = 1×8.314×800/0.01 = 665120 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00279', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 600 N m⁻¹ is compressed by 0.2 m. How much elastic potential energy is stored?",
    ["14.4","12","9.6","16.8"],
    ["B"],
    "U = ½kx² = ½×600×0.2² = 12 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00280', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 8 A flows through a resistor of 57 Ω. What is the potential difference across it?",
    ["456","547.2","364.8","638.4"],
    ["A"],
    "V = IR = 8×57 = 456 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00281', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 57 N m. Find the force.",
    ["399","228","285","342"],
    ["C"],
    "τ = rF, so F = τ/r = 57/0.2 = 285 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00282', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 8 kg object slows from 58 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["16070.4","18748.8","10713.6","13392"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×8×(58²−4²) = 13392 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00283', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 57 N acts normally on an area of 1.0 m². What pressure is exerted?",
    ["57","79.8","45.6","68.4"],
    ["A"],
    "P = F/A = 57/1.0 = 57 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00284', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 59 m s⁻¹ and moves with constant acceleration 2 m s⁻² for 4 s. What distance does it cover?",
    ["302.4","252","201.6","352.8"],
    ["B"],
    "Use s = ut + ½at² = 59×4 + ½×2×4² = 252 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00285', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 66 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["11.43","16","13.72","9.15"],
    ["A"],
    "T = 2u sinθ/g = 2×66×sin(60°)/10 = 11.43 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00286', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 7 kg body initially at rest receives a net work of 354 J. What speed does it attain?",
    ["10.06","14.08","12.07","8.05"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×354/7) = 10.06 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00287', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 3 kg is attached to a spring of force constant 585 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.55","2.45","1.45","0.45"],
    ["D"],
    "T = 2π√(m/k) = 2π√(3/585) = 0.45 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00288', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 58 Ω and 115 Ω are connected in parallel. Find their equivalent resistance.",
    ["38.55","53.98","30.84","46.27"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 58×115/(58+115) = 38.55 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00289', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 58 μF is connected across a potential difference of 3 V. What charge is stored, in μC?",
    ["174","139.2","243.6","208.8"],
    ["A"],
    "Q = CV = 58×3 = 174 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00290', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 124 cm from a converging lens of focal length 61 cm. Using magnitudes, find the image distance.",
    ["120.06","168.09","144.08","96.05"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 124×61/(124−61) = 120.06 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00291', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 58 μC moves at 5×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons.",
    ["261","217.5","174","304.5"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 58×5×0.75 N = 217.5 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00292', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "2 mol of an ideal gas is at 810 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["673434","538747.2","808120.8","942807.6"],
    ["A"],
    "PV = nRT, so P = nRT/V = 2×8.314×810/0.02 = 673434 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00293', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 610 N m⁻¹ is compressed by 0.3 m. How much elastic potential energy is stored?",
    ["32.94","38.43","27.45","21.96"],
    ["C"],
    "U = ½kx² = ½×610×0.3² = 27.45 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00294', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 1 A flows through a resistor of 58 Ω. What is the potential difference across it?",
    ["81.2","46.4","69.6","58"],
    ["D"],
    "V = IR = 1×58 = 58 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00295', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 58 N m. Find the force.",
    ["203","145","116","174"],
    ["B"],
    "τ = rF, so F = τ/r = 58/0.4 = 145 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00296', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 2 kg object slows from 59 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["4176","2784","3480","4872"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×2×(59²−1²) = 3480 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00297', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 58 N acts normally on an area of 1.5 m². What pressure is exerted?",
    ["46.4","38.67","54.13","30.93"],
    ["B"],
    "P = F/A = 58/1.5 = 38.67 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00298', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 60 m s⁻¹ and moves with constant acceleration 3 m s⁻² for 5 s. What distance does it cover?",
    ["337.5","270","472.5","405"],
    ["A"],
    "Use s = ut + ½at² = 60×5 + ½×3×5² = 337.5 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00299', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 67 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["9.38","5.36","8.04","6.7"],
    ["D"],
    "T = 2u sinθ/g = 2×67×sin(30°)/10 = 6.7 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00300', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 8 kg body initially at rest receives a net work of 360 J. What speed does it attain?",
    ["11.38","7.59","13.28","9.49"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×360/8) = 9.49 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00301', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 4 kg is attached to a spring of force constant 595 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.52","0.52","2.52","-0.48"],
    ["B"],
    "T = 2π√(m/k) = 2π√(4/595) = 0.52 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00302', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 59 Ω and 117 Ω are connected in parallel. Find their equivalent resistance.",
    ["31.38","54.91","39.22","47.07"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 59×117/(59+117) = 39.22 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00303', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 59 μF is connected across a potential difference of 4 V. What charge is stored, in μC?",
    ["188.8","236","283.2","330.4"],
    ["B"],
    "Q = CV = 59×4 = 236 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00304', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 127 cm from a converging lens of focal length 62 cm. Using magnitudes, find the image distance.",
    ["145.37","96.91","121.14","169.59"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 127×62/(127−62) = 121.14 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00305', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 59 μC moves at 6×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons.",
    ["283.2","354","424.8","495.6"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 59×6×1.0 N = 354 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00306', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "3 mol of an ideal gas is at 820 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["545398.4","954447.2","681748","818097.6"],
    ["C"],
    "PV = nRT, so P = nRT/V = 3×8.314×820/0.03 = 681748 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00307', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Medium', 'single_correct',
    "A spring of force constant 620 N m⁻¹ is compressed by 0.4 m. How much elastic potential energy is stored?",
    ["39.68","69.44","49.6","59.52"],
    ["C"],
    "U = ½kx² = ½×620×0.4² = 49.6 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00308', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 2 A flows through a resistor of 59 Ω. What is the potential difference across it?",
    ["118","94.4","165.2","141.6"],
    ["A"],
    "V = IR = 2×59 = 118 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00309', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 59 N m. Find the force.",
    ["137.67","78.67","118","98.33"],
    ["D"],
    "τ = rF, so F = τ/r = 59/0.6 = 98.33 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00310', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Medium', 'single_correct',
    "A 3 kg object slows from 60 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["7551.6","4315.2","5394","6472.8"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×3×(60²−2²) = 5394 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00311', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 59 N acts normally on an area of 2.0 m². What pressure is exerted?",
    ["29.5","35.4","41.3","23.6"],
    ["A"],
    "P = F/A = 59/2.0 = 29.5 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00312', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 61 m s⁻¹ and moves with constant acceleration 4 m s⁻² for 6 s. What distance does it cover?",
    ["525.6","438","350.4","613.2"],
    ["B"],
    "Use s = ut + ½at² = 61×6 + ½×4×6² = 438 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00313', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    "A projectile is launched at 68 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["13.46","9.62","7.69","11.54"],
    ["B"],
    "T = 2u sinθ/g = 2×68×sin(45°)/10 = 9.62 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00314', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 9 kg body initially at rest receives a net work of 366 J. What speed does it attain?",
    ["12.63","9.02","7.21","10.82"],
    ["B"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×366/9) = 9.02 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00315', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 5 kg is attached to a spring of force constant 605 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.43","0.57","2.57","1.57"],
    ["B"],
    "T = 2π√(m/k) = 2π√(5/605) = 0.57 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00316', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Medium', 'single_correct',
    "Two resistors of 60 Ω and 119 Ω are connected in parallel. Find their equivalent resistance.",
    ["47.87","55.84","31.91","39.89"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 60×119/(60+119) = 39.89 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00317', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 60 μF is connected across a potential difference of 5 V. What charge is stored, in μC?",
    ["240","300","420","360"],
    ["B"],
    "Q = CV = 60×5 = 300 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00318', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 130 cm from a converging lens of focal length 63 cm. Using magnitudes, find the image distance.",
    ["122.24","97.79","146.69","171.13"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 130×63/(130−63) = 122.24 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00319', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Medium', 'single_correct',
    "A charge of 60 μC moves at 7×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons.",
    ["525","735","420","630"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 60×7×1.25 N = 525 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00320', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "4 mol of an ideal gas is at 830 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["966086.8","552049.6","690062","828074.4"],
    ["C"],
    "PV = nRT, so P = nRT/V = 4×8.314×830/0.04 = 690062 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00321', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 630 N m⁻¹ is compressed by 0.5 m. How much elastic potential energy is stored?",
    ["110.25","63","94.5","78.75"],
    ["D"],
    "U = ½kx² = ½×630×0.5² = 78.75 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00322', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Medium', 'single_correct',
    "A current of 3 A flows through a resistor of 60 Ω. What is the potential difference across it?",
    ["252","180","144","216"],
    ["B"],
    "V = IR = 3×60 = 180 V.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00323', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 60 N m. Find the force.",
    ["90","60","75","105"],
    ["C"],
    "τ = rF, so F = τ/r = 60/0.8 = 75 N.",
    ["exam:neet_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00324', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 4 kg object slows from 61 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["7424","8908.8","5939.2","10393.6"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×4×(61²−3²) = 7424 J.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00325', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    "A force of 60 N acts normally on an area of 2.5 m². What pressure is exerted?",
    ["33.6","24","28.8","19.2"],
    ["B"],
    "P = F/A = 60/2.5 = 24 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00326', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    "A particle starts with speed 62 m s⁻¹ and moves with constant acceleration 5 m s⁻² for 7 s. What distance does it cover?",
    ["779.1","556.5","445.2","667.8"],
    ["B"],
    "Use s = ut + ½at² = 62×7 + ½×5×7² = 556.5 m.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00327', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 69 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["14.34","9.56","16.73","11.95"],
    ["D"],
    "T = 2u sinθ/g = 2×69×sin(60°)/10 = 11.95 s.",
    ["exam:neet_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00328', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Medium', 'single_correct',
    "A 10 kg body initially at rest receives a net work of 372 J. What speed does it attain?",
    ["6.9","12.08","8.63","10.35"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×372/10) = 8.63 m s⁻¹.",
    ["exam:neet_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00329', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Medium', 'single_correct',
    "A mass of 6 kg is attached to a spring of force constant 615 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.62","-0.38","1.62","2.62"],
    ["A"],
    "T = 2π√(m/k) = 2π√(6/615) = 0.62 s.",
    ["exam:neet_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00330', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 61 Ω and 121 Ω are connected in parallel. Find their equivalent resistance.",
    ["32.44","56.78","40.55","48.67"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 61×121/(61+121) = 40.55 Ω.",
    ["exam:neet_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00331', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    "A capacitor of capacitance 61 μF is connected across a potential difference of 6 V. What charge is stored, in μC?",
    ["512.4","439.2","366","292.8"],
    ["C"],
    "Q = CV = 61×6 = 366 μC.",
    ["exam:neet_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00332', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Medium', 'single_correct',
    "An object is placed 133 cm from a converging lens of focal length 64 cm. Using magnitudes, find the image distance.",
    ["123.36","148.03","172.71","98.69"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 133×64/(133−64) = 123.36 cm.",
    ["exam:neet_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:moderate","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00333', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 61 μC moves at 8×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons.",
    ["878.4","732","1024.8","585.6"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 61×8×1.5 N = 732 N.",
    ["exam:neet_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:hard","format:single_correct"]
  );

  q('NEET-STYLE-PHY-00334', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Medium', 'single_correct',
    "5 mol of an ideal gas is at 840 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["558700.8","698376","838051.2","977726.4"],
    ["B"],
    "PV = nRT, so P = nRT/V = 5×8.314×840/0.05 = 698376 Pa.",
    ["exam:neet_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:moderate","format:single_correct"]
  );

  q('HARD-PHY-00001', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 73 μC moves at 8×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["438","613.2","350.4","525.6"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 73×8×0.75 N = 438 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00002', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "2 mol of an ideal gas is at 960 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["638515.2","957772.8","1117401.6","798144"],
    ["D"],
    "PV = nRT, so P = nRT/V = 2×8.314×960/0.02 = 798144 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00003', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 760 N m⁻¹ is compressed by 0.6 m. How much elastic potential energy is stored?",
    ["191.52","136.8","164.16","109.44"],
    ["B"],
    "U = ½kx² = ½×760×0.6² = 136.8 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00004', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 8 A flows through a resistor of 73 Ω. What is the potential difference across it?",
    ["467.2","584","817.6","700.8"],
    ["B"],
    "V = IR = 8×73 = 584 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00005', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 73 N m. Find the force.",
    ["182.5","255.5","146","219"],
    ["A"],
    "τ = rF, so F = τ/r = 73/0.4 = 182.5 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00006', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 3 kg object slows from 74 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["9828","8190","11466","6552"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×3×(74²−4²) = 8190 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00007', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 73 N acts normally on an area of 3.0 m². What pressure is exerted?",
    ["34.07","29.2","19.47","24.33"],
    ["D"],
    "P = F/A = 73/3.0 = 24.33 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00008', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 75 m s⁻¹ and moves with constant acceleration 4 m s⁻² for 2 s. What distance does it cover?",
    ["189.6","158","126.4","221.2"],
    ["B"],
    "Use s = ut + ½at² = 75×2 + ½×4×2² = 158 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00009', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 82 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["9.84","11.48","8.2","6.56"],
    ["C"],
    "T = 2u sinθ/g = 2×82×sin(30°)/10 = 8.2 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00010', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 6 kg body initially at rest receives a net work of 450 J. What speed does it attain? Refer to the accompanying schematic.",
    ["12.25","14.7","9.8","17.15"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×450/6) = 12.25 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00011', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 1 kg is attached to a spring of force constant 745 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.77","0.23","2.23","1.23"],
    ["B"],
    "T = 2π√(m/k) = 2π√(1/745) = 0.23 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00012', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 74 Ω and 147 Ω are connected in parallel. Find their equivalent resistance.",
    ["59.07","39.38","68.91","49.22"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 74×147/(74+147) = 49.22 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00013', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 74 μF is connected across a potential difference of 5 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["296","370","444","518"],
    ["B"],
    "Q = CV = 74×5 = 370 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00014', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 157 cm from a converging lens of focal length 77 cm. Using magnitudes, find the image distance.",
    ["211.56","181.34","151.11","120.89"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 157×77/(157−77) = 151.11 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00015', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 74 μC moves at 3×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["266.4","310.8","177.6","222"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 74×3×1.0 N = 222 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00016', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "3 mol of an ideal gas is at 970 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["806458","967749.6","645166.4","1129041.2"],
    ["A"],
    "PV = nRT, so P = nRT/V = 3×8.314×970/0.03 = 806458 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00017', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 770 N m⁻¹ is compressed by 0.1 m. How much elastic potential energy is stored?",
    ["5.85","2.85","4.85","3.85"],
    ["D"],
    "U = ½kx² = ½×770×0.1² = 3.85 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00018', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 1 A flows through a resistor of 74 Ω. What is the potential difference across it?",
    ["59.2","74","88.8","103.6"],
    ["B"],
    "V = IR = 1×74 = 74 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00019', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 74 N m. Find the force.",
    ["98.67","123.33","148","172.67"],
    ["B"],
    "τ = rF, so F = τ/r = 74/0.6 = 123.33 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00020', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 4 kg object slows from 75 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["15747.2","11248","8998.4","13497.6"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×4×(75²−1²) = 11248 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00021', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 74 N acts normally on an area of 0.5 m². What pressure is exerted?",
    ["207.2","118.4","148","177.6"],
    ["C"],
    "P = F/A = 74/0.5 = 148 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00022', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 76 m s⁻¹ and moves with constant acceleration 5 m s⁻² for 3 s. What distance does it cover?",
    ["350.7","250.5","300.6","200.4"],
    ["B"],
    "Use s = ut + ½at² = 76×3 + ½×5×3² = 250.5 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00023', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 83 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["11.74","16.43","14.09","9.39"],
    ["A"],
    "T = 2u sinθ/g = 2×83×sin(45°)/10 = 11.74 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00024', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 7 kg body initially at rest receives a net work of 456 J. What speed does it attain? Refer to the accompanying schematic.",
    ["9.13","13.7","15.98","11.41"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×456/7) = 11.41 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00025', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 2 kg is attached to a spring of force constant 755 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.32","1.32","0.32","-0.68"],
    ["C"],
    "T = 2π√(m/k) = 2π√(2/755) = 0.32 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00026', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 75 Ω and 149 Ω are connected in parallel. Find their equivalent resistance.",
    ["39.91","59.87","69.84","49.89"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 75×149/(75+149) = 49.89 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00027', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 75 μF is connected across a potential difference of 6 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["630","540","450","360"],
    ["C"],
    "Q = CV = 75×6 = 450 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00028', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 160 cm from a converging lens of focal length 78 cm. Using magnitudes, find the image distance.",
    ["152.2","213.07","182.63","121.76"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 160×78/(160−78) = 152.2 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00029', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 75 μC moves at 4×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["525","375","300","450"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 75×4×1.25 N = 375 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00030', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "4 mol of an ideal gas is at 980 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["814772","977726.4","1140680.8","651817.6"],
    ["A"],
    "PV = nRT, so P = nRT/V = 4×8.314×980/0.04 = 814772 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00031', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 780 N m⁻¹ is compressed by 0.2 m. How much elastic potential energy is stored?",
    ["18.72","12.48","15.6","21.84"],
    ["C"],
    "U = ½kx² = ½×780×0.2² = 15.6 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00032', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 2 A flows through a resistor of 75 Ω. What is the potential difference across it?",
    ["210","120","180","150"],
    ["D"],
    "V = IR = 2×75 = 150 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00033', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 75 N m. Find the force.",
    ["131.25","75","93.75","112.5"],
    ["C"],
    "τ = rF, so F = τ/r = 75/0.8 = 93.75 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00034', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 5 kg object slows from 76 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["17316","20202","14430","11544"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×5×(76²−2²) = 14430 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00035', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 75 N acts normally on an area of 1.0 m². What pressure is exerted?",
    ["90","105","75","60"],
    ["C"],
    "P = F/A = 75/1.0 = 75 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00036', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 77 m s⁻¹ and moves with constant acceleration 6 m s⁻² for 4 s. What distance does it cover?",
    ["427.2","284.8","498.4","356"],
    ["D"],
    "Use s = ut + ½at² = 77×4 + ½×6×4² = 356 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00037', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 84 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["17.46","14.55","11.64","20.37"],
    ["B"],
    "T = 2u sinθ/g = 2×84×sin(60°)/10 = 14.55 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00038', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 8 kg body initially at rest receives a net work of 462 J. What speed does it attain? Refer to the accompanying schematic.",
    ["8.6","12.9","15.05","10.75"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×462/8) = 10.75 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00039', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 3 kg is attached to a spring of force constant 765 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.61","2.39","0.39","1.39"],
    ["C"],
    "T = 2π√(m/k) = 2π√(3/765) = 0.39 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00040', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 76 Ω and 151 Ω are connected in parallel. Find their equivalent resistance.",
    ["60.67","70.78","40.44","50.56"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 76×151/(76+151) = 50.56 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00041', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 76 μF is connected across a potential difference of 7 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["532","744.8","425.6","638.4"],
    ["A"],
    "Q = CV = 76×7 = 532 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00042', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 163 cm from a converging lens of focal length 79 cm. Using magnitudes, find the image distance.",
    ["122.64","183.96","153.3","214.62"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 163×79/(163−79) = 153.3 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00043', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 76 μC moves at 5×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["684","570","798","456"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 76×5×1.5 N = 570 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00044', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "5 mol of an ideal gas is at 990 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["987703.2","823086","658468.8","1152320.4"],
    ["B"],
    "PV = nRT, so P = nRT/V = 5×8.314×990/0.05 = 823086 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00045', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 790 N m⁻¹ is compressed by 0.3 m. How much elastic potential energy is stored?",
    ["49.77","28.44","35.55","42.66"],
    ["C"],
    "U = ½kx² = ½×790×0.3² = 35.55 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00046', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 3 A flows through a resistor of 76 Ω. What is the potential difference across it?",
    ["273.6","319.2","228","182.4"],
    ["C"],
    "V = IR = 3×76 = 228 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00047', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 1.0 m from an axis and produces a torque of 76 N m. Find the force.",
    ["106.4","60.8","91.2","76"],
    ["D"],
    "τ = rF, so F = τ/r = 76/1.0 = 76 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00048', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 6 kg object slows from 77 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["24864","17760","14208","21312"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×6×(77²−3²) = 17760 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00049', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 76 N acts normally on an area of 1.5 m². What pressure is exerted?",
    ["70.93","40.53","60.8","50.67"],
    ["D"],
    "P = F/A = 76/1.5 = 50.67 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00050', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 78 m s⁻¹ and moves with constant acceleration 7 m s⁻² for 5 s. What distance does it cover?",
    ["382","573","477.5","668.5"],
    ["C"],
    "Use s = ut + ½at² = 78×5 + ½×7×5² = 477.5 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00051', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 85 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["6.8","10.2","11.9","8.5"],
    ["D"],
    "T = 2u sinθ/g = 2×85×sin(30°)/10 = 8.5 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00052', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 9 kg body initially at rest receives a net work of 468 J. What speed does it attain? Refer to the accompanying schematic.",
    ["10.2","14.28","12.24","8.16"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×468/9) = 10.2 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00053', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 4 kg is attached to a spring of force constant 775 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.45","2.45","-0.55","0.45"],
    ["D"],
    "T = 2π√(m/k) = 2π√(4/775) = 0.45 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00054', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 77 Ω and 153 Ω are connected in parallel. Find their equivalent resistance.",
    ["40.98","71.71","51.22","61.47"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 77×153/(77+153) = 51.22 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00055', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 77 μF is connected across a potential difference of 8 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["492.8","862.4","739.2","616"],
    ["D"],
    "Q = CV = 77×8 = 616 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00056', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 161 cm from a converging lens of focal length 80 cm. Using magnitudes, find the image distance.",
    ["127.21","190.81","222.62","159.01"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 161×80/(161−80) = 159.01 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00057', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 77 μC moves at 6×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["231","184.8","323.4","277.2"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 77×6×0.5 N = 231 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00058', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "1 mol of an ideal gas is at 1000 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["997680","831400","665120","1163960"],
    ["B"],
    "PV = nRT, so P = nRT/V = 1×8.314×1000/0.01 = 831400 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00059', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 800 N m⁻¹ is compressed by 0.4 m. How much elastic potential energy is stored?",
    ["89.6","64","76.8","51.2"],
    ["B"],
    "U = ½kx² = ½×800×0.4² = 64 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00060', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 4 A flows through a resistor of 77 Ω. What is the potential difference across it?",
    ["369.6","308","246.4","431.2"],
    ["B"],
    "V = IR = 4×77 = 308 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00061', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 77 N m. Find the force.",
    ["308","385","462","539"],
    ["B"],
    "τ = rF, so F = τ/r = 77/0.2 = 385 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00062', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 7 kg object slows from 78 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["25485.6","29733.2","21238","16990.4"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×7×(78²−4²) = 21238 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00063', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 77 N acts normally on an area of 2.0 m². What pressure is exerted?",
    ["46.2","53.9","38.5","30.8"],
    ["C"],
    "P = F/A = 77/2.0 = 38.5 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00064', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 79 m s⁻¹ and moves with constant acceleration 8 m s⁻² for 6 s. What distance does it cover?",
    ["741.6","865.2","618","494.4"],
    ["C"],
    "Use s = ut + ½at² = 79×6 + ½×8×6² = 618 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00065', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 86 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["12.16","17.03","9.73","14.59"],
    ["A"],
    "T = 2u sinθ/g = 2×86×sin(45°)/10 = 12.16 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00066', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 10 kg body initially at rest receives a net work of 474 J. What speed does it attain? Refer to the accompanying schematic.",
    ["9.74","7.79","11.68","13.63"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×474/10) = 9.74 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00067', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 5 kg is attached to a spring of force constant 785 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.5","2.5","0.5","1.5"],
    ["C"],
    "T = 2π√(m/k) = 2π√(5/785) = 0.5 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00068', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 78 Ω and 155 Ω are connected in parallel. Find their equivalent resistance.",
    ["62.27","72.64","51.89","41.51"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 78×155/(78+155) = 51.89 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00069', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 78 μF is connected across a potential difference of 9 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["842.4","982.8","702","561.6"],
    ["C"],
    "Q = CV = 78×9 = 702 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00070', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 164 cm from a converging lens of focal length 81 cm. Using magnitudes, find the image distance.",
    ["192.06","160.05","128.04","224.07"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 164×81/(164−81) = 160.05 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00071', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 78 μC moves at 7×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["491.4","409.5","327.6","573.3"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 78×7×0.75 N = 409.5 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00072', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "2 mol of an ideal gas is at 1010 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["671771.2","1175599.6","839714","1007656.8"],
    ["C"],
    "PV = nRT, so P = nRT/V = 2×8.314×1010/0.02 = 839714 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00073', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 810 N m⁻¹ is compressed by 0.5 m. How much elastic potential energy is stored?",
    ["101.25","81","121.5","141.75"],
    ["A"],
    "U = ½kx² = ½×810×0.5² = 101.25 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00074', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 5 A flows through a resistor of 78 Ω. What is the potential difference across it?",
    ["312","468","546","390"],
    ["D"],
    "V = IR = 5×78 = 390 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00075', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 78 N m. Find the force.",
    ["195","273","156","234"],
    ["A"],
    "τ = rF, so F = τ/r = 78/0.4 = 195 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00076', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 8 kg object slows from 79 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["34944","24960","19968","29952"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×8×(79²−1²) = 24960 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00077', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 78 N acts normally on an area of 2.5 m². What pressure is exerted?",
    ["43.68","37.44","24.96","31.2"],
    ["D"],
    "P = F/A = 78/2.5 = 31.2 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00078', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 80 m s⁻¹ and moves with constant acceleration 2 m s⁻² for 7 s. What distance does it cover?",
    ["852.6","609","730.8","487.2"],
    ["B"],
    "Use s = ut + ½at² = 80×7 + ½×2×7² = 609 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00079', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 87 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["18.08","12.06","15.07","21.1"],
    ["C"],
    "T = 2u sinθ/g = 2×87×sin(60°)/10 = 15.07 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00080', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 11 kg body initially at rest receives a net work of 480 J. What speed does it attain? Refer to the accompanying schematic.",
    ["11.21","13.08","9.34","7.47"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×480/11) = 9.34 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00081', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 6 kg is attached to a spring of force constant 795 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.55","-0.45","1.55","0.55"],
    ["D"],
    "T = 2π√(m/k) = 2π√(6/795) = 0.55 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00082', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 79 Ω and 157 Ω are connected in parallel. Find their equivalent resistance.",
    ["52.56","42.04","73.58","63.07"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 79×157/(79+157) = 52.56 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00083', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 79 μF is connected across a potential difference of 3 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["284.4","189.6","331.8","237"],
    ["D"],
    "Q = CV = 79×3 = 237 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00084', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 167 cm from a converging lens of focal length 82 cm. Using magnitudes, find the image distance.",
    ["225.55","161.11","193.33","128.88"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 167×82/(167−82) = 161.11 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00085', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 79 μC moves at 8×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["632","884.8","505.6","758.4"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 79×8×1.0 N = 632 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00086', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "3 mol of an ideal gas is at 1020 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1187239.2","1017633.6","848028","678422.4"],
    ["C"],
    "PV = nRT, so P = nRT/V = 3×8.314×1020/0.03 = 848028 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00087', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 820 N m⁻¹ is compressed by 0.6 m. How much elastic potential energy is stored?",
    ["206.64","118.08","177.12","147.6"],
    ["D"],
    "U = ½kx² = ½×820×0.6² = 147.6 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00088', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 6 A flows through a resistor of 79 Ω. What is the potential difference across it?",
    ["379.2","568.8","663.6","474"],
    ["D"],
    "V = IR = 6×79 = 474 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00089', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 79 N m. Find the force.",
    ["184.33","131.67","105.33","158"],
    ["B"],
    "τ = rF, so F = τ/r = 79/0.6 = 131.67 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00090', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 2 kg object slows from 80 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["5116.8","6396","7675.2","8954.4"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×2×(80²−2²) = 6396 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00091', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 79 N acts normally on an area of 3.0 m². What pressure is exerted?",
    ["36.87","26.33","31.6","21.07"],
    ["B"],
    "P = F/A = 79/3.0 = 26.33 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00092', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 81 m s⁻¹ and moves with constant acceleration 3 m s⁻² for 2 s. What distance does it cover?",
    ["134.4","168","235.2","201.6"],
    ["B"],
    "Use s = ut + ½at² = 81×2 + ½×3×2² = 168 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00093', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 88 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["7.04","12.32","8.8","10.56"],
    ["C"],
    "T = 2u sinθ/g = 2×88×sin(30°)/10 = 8.8 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00094', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 12 kg body initially at rest receives a net work of 486 J. What speed does it attain? Refer to the accompanying schematic.",
    ["9","10.8","12.6","7.2"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×486/12) = 9 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00095', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 7 kg is attached to a spring of force constant 805 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.59","2.59","-0.41","0.59"],
    ["D"],
    "T = 2π√(m/k) = 2π√(7/805) = 0.59 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00096', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 80 Ω and 159 Ω are connected in parallel. Find their equivalent resistance.",
    ["74.51","53.22","42.58","63.87"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 80×159/(80+159) = 53.22 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00097', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 80 μF is connected across a potential difference of 4 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["256","384","448","320"],
    ["D"],
    "Q = CV = 80×4 = 320 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00098', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 170 cm from a converging lens of focal length 83 cm. Using magnitudes, find the image distance.",
    ["129.75","194.62","162.18","227.06"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 170×83/(170−83) = 162.18 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00099', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 80 μC moves at 3×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["360","300","240","420"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 80×3×1.25 N = 300 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00100', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "4 mol of an ideal gas is at 1030 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1027610.4","1198878.8","856342","685073.6"],
    ["C"],
    "PV = nRT, so P = nRT/V = 4×8.314×1030/0.04 = 856342 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00101', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 830 N m⁻¹ is compressed by 0.1 m. How much elastic potential energy is stored?",
    ["5.15","3.15","4.15","6.15"],
    ["C"],
    "U = ½kx² = ½×830×0.1² = 4.15 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00102', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 7 A flows through a resistor of 80 Ω. What is the potential difference across it?",
    ["672","560","448","784"],
    ["B"],
    "V = IR = 7×80 = 560 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00103', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 80 N m. Find the force.",
    ["140","100","120","80"],
    ["B"],
    "τ = rF, so F = τ/r = 80/0.8 = 100 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00104', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 3 kg object slows from 81 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["13759.2","11793.6","7862.4","9828"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×3×(81²−3²) = 9828 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00105', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 80 N acts normally on an area of 0.5 m². What pressure is exerted?",
    ["224","128","192","160"],
    ["D"],
    "P = F/A = 80/0.5 = 160 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00106', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 82 m s⁻¹ and moves with constant acceleration 4 m s⁻² for 3 s. What distance does it cover?",
    ["369.6","211.2","316.8","264"],
    ["D"],
    "Use s = ut + ½at² = 82×3 + ½×4×3² = 264 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00107', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 89 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["10.07","15.1","12.59","17.62"],
    ["C"],
    "T = 2u sinθ/g = 2×89×sin(45°)/10 = 12.59 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00108', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 13 kg body initially at rest receives a net work of 492 J. What speed does it attain? Refer to the accompanying schematic.",
    ["8.7","10.44","12.18","6.96"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×492/13) = 8.7 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00109', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 8 kg is attached to a spring of force constant 815 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.62","1.62","0.62","-0.38"],
    ["C"],
    "T = 2π√(m/k) = 2π√(8/815) = 0.62 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00110', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 81 Ω and 161 Ω are connected in parallel. Find their equivalent resistance.",
    ["64.67","75.44","53.89","43.11"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 81×161/(81+161) = 53.89 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00111', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 81 μF is connected across a potential difference of 5 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["324","405","486","567"],
    ["B"],
    "Q = CV = 81×5 = 405 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00112', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 173 cm from a converging lens of focal length 84 cm. Using magnitudes, find the image distance.",
    ["228.59","163.28","130.62","195.94"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 173×84/(173−84) = 163.28 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00113', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 81 μC moves at 4×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["388.8","680.4","583.2","486"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 81×4×1.5 N = 486 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00114', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "5 mol of an ideal gas is at 1040 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["691724.8","1210518.4","1037587.2","864656"],
    ["D"],
    "PV = nRT, so P = nRT/V = 5×8.314×1040/0.05 = 864656 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00115', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 840 N m⁻¹ is compressed by 0.2 m. How much elastic potential energy is stored?",
    ["20.16","16.8","23.52","13.44"],
    ["B"],
    "U = ½kx² = ½×840×0.2² = 16.8 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00116', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 8 A flows through a resistor of 81 Ω. What is the potential difference across it?",
    ["907.2","648","518.4","777.6"],
    ["B"],
    "V = IR = 8×81 = 648 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00117', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 1.0 m from an axis and produces a torque of 81 N m. Find the force.",
    ["64.8","97.2","81","113.4"],
    ["C"],
    "τ = rF, so F = τ/r = 81/1.0 = 81 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00118', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 4 kg object slows from 82 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["13416","10732.8","18782.4","16099.2"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×4×(82²−4²) = 13416 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00119', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 81 N acts normally on an area of 1.0 m². What pressure is exerted?",
    ["113.4","97.2","81","64.8"],
    ["C"],
    "P = F/A = 81/1.0 = 81 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00120', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 83 m s⁻¹ and moves with constant acceleration 5 m s⁻² for 4 s. What distance does it cover?",
    ["372","520.8","297.6","446.4"],
    ["A"],
    "Use s = ut + ½at² = 83×4 + ½×5×4² = 372 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00121', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 90 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["18.71","12.47","15.59","21.82"],
    ["C"],
    "T = 2u sinθ/g = 2×90×sin(60°)/10 = 15.59 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00122', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 14 kg body initially at rest receives a net work of 498 J. What speed does it attain? Refer to the accompanying schematic.",
    ["8.43","6.75","10.12","11.81"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×498/14) = 8.43 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00123', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 9 kg is attached to a spring of force constant 825 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.66","0.66","2.66","-0.34"],
    ["B"],
    "T = 2π√(m/k) = 2π√(9/825) = 0.66 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00124', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 82 Ω and 163 Ω are connected in parallel. Find their equivalent resistance.",
    ["54.56","43.64","65.47","76.38"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 82×163/(82+163) = 54.56 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00125', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 82 μF is connected across a potential difference of 6 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["492","393.6","590.4","688.8"],
    ["A"],
    "Q = CV = 82×6 = 492 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00126', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 171 cm from a converging lens of focal length 85 cm. Using magnitudes, find the image distance.",
    ["135.21","169.01","202.81","236.62"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 171×85/(171−85) = 169.01 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00127', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 82 μC moves at 5×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["287","205","164","246"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 82×5×0.5 N = 205 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00128', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "1 mol of an ideal gas is at 1050 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1222158","1047564","872970","698376"],
    ["C"],
    "PV = nRT, so P = nRT/V = 1×8.314×1050/0.01 = 872970 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00129', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 850 N m⁻¹ is compressed by 0.3 m. How much elastic potential energy is stored?",
    ["45.9","38.25","53.55","30.6"],
    ["B"],
    "U = ½kx² = ½×850×0.3² = 38.25 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00130', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 1 A flows through a resistor of 82 Ω. What is the potential difference across it?",
    ["114.8","98.4","65.6","82"],
    ["D"],
    "V = IR = 1×82 = 82 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00131', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 82 N m. Find the force.",
    ["328","574","410","492"],
    ["C"],
    "τ = rF, so F = τ/r = 82/0.2 = 410 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00132', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 5 kg object slows from 83 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["13776","20664","17220","24108"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×5×(83²−1²) = 17220 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00133', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 82 N acts normally on an area of 1.5 m². What pressure is exerted?",
    ["65.6","76.53","54.67","43.73"],
    ["C"],
    "P = F/A = 82/1.5 = 54.67 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00134', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 84 m s⁻¹ and moves with constant acceleration 6 m s⁻² for 5 s. What distance does it cover?",
    ["693","594","495","396"],
    ["C"],
    "Use s = ut + ½at² = 84×5 + ½×6×5² = 495 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00135', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 91 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["9.1","12.74","7.28","10.92"],
    ["A"],
    "T = 2u sinθ/g = 2×91×sin(30°)/10 = 9.1 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00136', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 15 kg body initially at rest receives a net work of 504 J. What speed does it attain? Refer to the accompanying schematic.",
    ["8.2","6.56","9.84","11.48"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×504/15) = 8.2 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00137', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 10 kg is attached to a spring of force constant 835 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.69","-0.31","1.69","0.69"],
    ["D"],
    "T = 2π√(m/k) = 2π√(10/835) = 0.69 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00138', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 83 Ω and 165 Ω are connected in parallel. Find their equivalent resistance.",
    ["55.22","66.27","77.31","44.18"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 83×165/(83+165) = 55.22 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00139', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 83 μF is connected across a potential difference of 7 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["581","697.2","464.8","813.4"],
    ["A"],
    "Q = CV = 83×7 = 581 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00140', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 174 cm from a converging lens of focal length 86 cm. Using magnitudes, find the image distance.",
    ["136.04","204.05","238.06","170.05"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 174×86/(174−86) = 170.05 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00141', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 83 μC moves at 6×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["373.5","448.2","522.9","298.8"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 83×6×0.75 N = 373.5 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00142', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "2 mol of an ideal gas is at 1060 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["705027.2","1233797.6","1057540.8","881284"],
    ["D"],
    "PV = nRT, so P = nRT/V = 2×8.314×1060/0.02 = 881284 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00143', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 860 N m⁻¹ is compressed by 0.4 m. How much elastic potential energy is stored?",
    ["82.56","68.8","55.04","96.32"],
    ["B"],
    "U = ½kx² = ½×860×0.4² = 68.8 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00144', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 2 A flows through a resistor of 83 Ω. What is the potential difference across it?",
    ["132.8","199.2","166","232.4"],
    ["C"],
    "V = IR = 2×83 = 166 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00145', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 83 N m. Find the force.",
    ["166","207.5","290.5","249"],
    ["B"],
    "τ = rF, so F = τ/r = 83/0.4 = 207.5 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00146', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 6 kg object slows from 84 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["21156","25387.2","29618.4","16924.8"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×6×(84²−2²) = 21156 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00147', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 83 N acts normally on an area of 2.0 m². What pressure is exerted?",
    ["58.1","33.2","41.5","49.8"],
    ["C"],
    "P = F/A = 83/2.0 = 41.5 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00148', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 85 m s⁻¹ and moves with constant acceleration 7 m s⁻² for 6 s. What distance does it cover?",
    ["890.4","636","508.8","763.2"],
    ["B"],
    "Use s = ut + ½at² = 85×6 + ½×7×6² = 636 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00149', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 92 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["10.41","15.61","13.01","18.22"],
    ["C"],
    "T = 2u sinθ/g = 2×92×sin(45°)/10 = 13.01 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00150', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 16 kg body initially at rest receives a net work of 510 J. What speed does it attain? Refer to the accompanying schematic.",
    ["6.39","9.58","7.98","11.18"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×510/16) = 7.98 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00151', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 11 kg is attached to a spring of force constant 845 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.72","2.72","-0.28","1.72"],
    ["A"],
    "T = 2π√(m/k) = 2π√(11/845) = 0.72 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00152', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 84 Ω and 167 Ω are connected in parallel. Find their equivalent resistance.",
    ["67.07","55.89","78.24","44.71"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 84×167/(84+167) = 55.89 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00153', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 84 μF is connected across a potential difference of 8 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["806.4","537.6","672","940.8"],
    ["C"],
    "Q = CV = 84×8 = 672 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00154', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 177 cm from a converging lens of focal length 87 cm. Using magnitudes, find the image distance.",
    ["171.1","205.32","239.54","136.88"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 177×87/(177−87) = 171.1 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00155', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 84 μC moves at 7×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["470.4","823.2","705.6","588"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 84×7×1.0 N = 588 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00156', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "3 mol of an ideal gas is at 1070 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["711678.4","889598","1067517.6","1245437.2"],
    ["B"],
    "PV = nRT, so P = nRT/V = 3×8.314×1070/0.03 = 889598 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00157', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 870 N m⁻¹ is compressed by 0.5 m. How much elastic potential energy is stored?",
    ["152.25","130.5","87","108.75"],
    ["D"],
    "U = ½kx² = ½×870×0.5² = 108.75 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00158', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 3 A flows through a resistor of 84 Ω. What is the potential difference across it?",
    ["252","201.6","352.8","302.4"],
    ["A"],
    "V = IR = 3×84 = 252 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00159', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 84 N m. Find the force.",
    ["196","168","112","140"],
    ["D"],
    "τ = rF, so F = τ/r = 84/0.6 = 140 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00160', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 7 kg object slows from 85 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["25256","35358.4","30307.2","20204.8"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×7×(85²−3²) = 25256 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00161', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 84 N acts normally on an area of 2.5 m². What pressure is exerted?",
    ["40.32","26.88","33.6","47.04"],
    ["C"],
    "P = F/A = 84/2.5 = 33.6 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00162', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 86 m s⁻¹ and moves with constant acceleration 8 m s⁻² for 7 s. What distance does it cover?",
    ["638.4","957.6","1117.2","798"],
    ["D"],
    "Use s = ut + ½at² = 86×7 + ½×8×7² = 798 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00163', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 93 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["16.11","19.33","12.89","22.55"],
    ["A"],
    "T = 2u sinθ/g = 2×93×sin(60°)/10 = 16.11 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00164', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 17 kg body initially at rest receives a net work of 516 J. What speed does it attain? Refer to the accompanying schematic.",
    ["9.35","10.91","7.79","6.23"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×516/17) = 7.79 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00165', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 12 kg is attached to a spring of force constant 855 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.74","1.74","-0.26","2.74"],
    ["A"],
    "T = 2π√(m/k) = 2π√(12/855) = 0.74 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00166', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 85 Ω and 169 Ω are connected in parallel. Find their equivalent resistance.",
    ["79.18","56.56","67.87","45.24"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 85×169/(85+169) = 56.56 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00167', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 85 μF is connected across a potential difference of 9 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["918","765","1071","612"],
    ["B"],
    "Q = CV = 85×9 = 765 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00168', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 180 cm from a converging lens of focal length 88 cm. Using magnitudes, find the image distance.",
    ["137.74","241.04","172.17","206.61"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 180×88/(180−88) = 172.17 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00169', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 85 μC moves at 8×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["680","1020","850","1190"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 85×8×1.25 N = 850 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00170', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "4 mol of an ideal gas is at 1080 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["718329.6","897912","1077494.4","1257076.8"],
    ["B"],
    "PV = nRT, so P = nRT/V = 4×8.314×1080/0.04 = 897912 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00171', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 880 N m⁻¹ is compressed by 0.6 m. How much elastic potential energy is stored?",
    ["190.08","221.76","158.4","126.72"],
    ["C"],
    "U = ½kx² = ½×880×0.6² = 158.4 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00172', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 4 A flows through a resistor of 85 Ω. What is the potential difference across it?",
    ["272","408","476","340"],
    ["D"],
    "V = IR = 4×85 = 340 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00173', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 85 N m. Find the force.",
    ["148.75","127.5","85","106.25"],
    ["D"],
    "τ = rF, so F = τ/r = 85/0.8 = 106.25 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00174', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 8 kg object slows from 86 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["29520","35424","41328","23616"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×8×(86²−4²) = 29520 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00175', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 85 N acts normally on an area of 3.0 m². What pressure is exerted?",
    ["39.67","28.33","22.67","34"],
    ["B"],
    "P = F/A = 85/3.0 = 28.33 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00176', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 87 m s⁻¹ and moves with constant acceleration 2 m s⁻² for 2 s. What distance does it cover?",
    ["213.6","178","142.4","249.2"],
    ["B"],
    "Use s = ut + ½at² = 87×2 + ½×2×2² = 178 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00177', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 94 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["11.28","13.16","7.52","9.4"],
    ["D"],
    "T = 2u sinθ/g = 2×94×sin(30°)/10 = 9.4 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00178', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 18 kg body initially at rest receives a net work of 522 J. What speed does it attain? Refer to the accompanying schematic.",
    ["6.09","10.66","7.62","9.14"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×522/18) = 7.62 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00179', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 13 kg is attached to a spring of force constant 865 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.23","1.77","2.77","0.77"],
    ["D"],
    "T = 2π√(m/k) = 2π√(13/865) = 0.77 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00180', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 86 Ω and 171 Ω are connected in parallel. Find their equivalent resistance.",
    ["80.11","45.78","68.67","57.22"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 86×171/(86+171) = 57.22 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00181', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 86 μF is connected across a potential difference of 3 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["309.6","361.2","258","206.4"],
    ["C"],
    "Q = CV = 86×3 = 258 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00182', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 183 cm from a converging lens of focal length 89 cm. Using magnitudes, find the image distance.",
    ["138.61","207.92","173.27","242.57"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 183×89/(183−89) = 173.27 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00183', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 86 μC moves at 3×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["464.4","541.8","309.6","387"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 86×3×1.5 N = 387 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00184', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "5 mol of an ideal gas is at 1090 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1268716.4","1087471.2","906226","724980.8"],
    ["C"],
    "PV = nRT, so P = nRT/V = 5×8.314×1090/0.05 = 906226 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00185', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 890 N m⁻¹ is compressed by 0.1 m. How much elastic potential energy is stored?",
    ["3.45","5.45","4.45","6.45"],
    ["C"],
    "U = ½kx² = ½×890×0.1² = 4.45 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00186', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 5 A flows through a resistor of 86 Ω. What is the potential difference across it?",
    ["516","344","602","430"],
    ["D"],
    "V = IR = 5×86 = 430 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00187', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 1.0 m from an axis and produces a torque of 86 N m. Find the force.",
    ["103.2","86","120.4","68.8"],
    ["B"],
    "τ = rF, so F = τ/r = 86/1.0 = 86 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00188', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 2 kg object slows from 87 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["9081.6","10595.2","7568","6054.4"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×2×(87²−1²) = 7568 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00189', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 86 N acts normally on an area of 0.5 m². What pressure is exerted?",
    ["206.4","240.8","137.6","172"],
    ["D"],
    "P = F/A = 86/0.5 = 172 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00190', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 88 m s⁻¹ and moves with constant acceleration 3 m s⁻² for 3 s. What distance does it cover?",
    ["222","277.5","388.5","333"],
    ["B"],
    "Use s = ut + ½at² = 88×3 + ½×3×3² = 277.5 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00191', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 95 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["10.75","18.81","13.44","16.12"],
    ["C"],
    "T = 2u sinθ/g = 2×95×sin(45°)/10 = 13.44 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00192', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 2 kg body initially at rest receives a net work of 528 J. What speed does it attain? Refer to the accompanying schematic.",
    ["27.57","18.38","32.17","22.98"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×528/2) = 22.98 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00193', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 14 kg is attached to a spring of force constant 875 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.79","-0.21","0.79","1.79"],
    ["C"],
    "T = 2π√(m/k) = 2π√(14/875) = 0.79 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00194', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 87 Ω and 173 Ω are connected in parallel. Find their equivalent resistance.",
    ["69.47","57.89","46.31","81.04"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 87×173/(87+173) = 57.89 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00195', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 87 μF is connected across a potential difference of 4 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["278.4","487.2","417.6","348"],
    ["D"],
    "Q = CV = 87×4 = 348 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00196', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 181 cm from a converging lens of focal length 90 cm. Using magnitudes, find the image distance.",
    ["214.81","179.01","250.62","143.21"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 181×90/(181−90) = 179.01 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00197', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 87 μC moves at 4×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["139.2","243.6","208.8","174"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 87×4×0.5 N = 174 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00198', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "1 mol of an ideal gas is at 1100 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1097448","731632","914540","1280356"],
    ["C"],
    "PV = nRT, so P = nRT/V = 1×8.314×1100/0.01 = 914540 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00199', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 900 N m⁻¹ is compressed by 0.2 m. How much elastic potential energy is stored?",
    ["21.6","18","25.2","14.4"],
    ["B"],
    "U = ½kx² = ½×900×0.2² = 18 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00200', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 6 A flows through a resistor of 87 Ω. What is the potential difference across it?",
    ["626.4","417.6","522","730.8"],
    ["C"],
    "V = IR = 6×87 = 522 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00201', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 87 N m. Find the force.",
    ["348","522","435","609"],
    ["C"],
    "τ = rF, so F = τ/r = 87/0.2 = 435 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00202', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 3 kg object slows from 88 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["9288","11610","13932","16254"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×3×(88²−2²) = 11610 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00203', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 87 N acts normally on an area of 1.0 m². What pressure is exerted?",
    ["121.8","87","104.4","69.6"],
    ["B"],
    "P = F/A = 87/1.0 = 87 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00204', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 89 m s⁻¹ and moves with constant acceleration 4 m s⁻² for 4 s. What distance does it cover?",
    ["543.2","465.6","388","310.4"],
    ["C"],
    "Use s = ut + ½at² = 89×4 + ½×4×4² = 388 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00205', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 96 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["16.63","13.3","19.95","23.28"],
    ["A"],
    "T = 2u sinθ/g = 2×96×sin(60°)/10 = 16.63 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00206', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 3 kg body initially at rest receives a net work of 534 J. What speed does it attain? Refer to the accompanying schematic.",
    ["15.09","18.87","22.64","26.42"],
    ["B"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×534/3) = 18.87 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00207', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 15 kg is attached to a spring of force constant 885 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.82","-0.18","1.82","0.82"],
    ["D"],
    "T = 2π√(m/k) = 2π√(15/885) = 0.82 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00208', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 88 Ω and 175 Ω are connected in parallel. Find their equivalent resistance.",
    ["81.98","46.84","58.56","70.27"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 88×175/(88+175) = 58.56 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00209', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 88 μF is connected across a potential difference of 5 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["528","616","352","440"],
    ["D"],
    "Q = CV = 88×5 = 440 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00210', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 184 cm from a converging lens of focal length 91 cm. Using magnitudes, find the image distance.",
    ["252.06","180.04","144.03","216.05"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 184×91/(184−91) = 180.04 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00211', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 88 μC moves at 5×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["330","264","396","462"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 88×5×0.75 N = 330 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00212', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "2 mol of an ideal gas is at 1110 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1107424.8","738283.2","1291995.6","922854"],
    ["D"],
    "PV = nRT, so P = nRT/V = 2×8.314×1110/0.02 = 922854 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00213', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 910 N m⁻¹ is compressed by 0.3 m. How much elastic potential energy is stored?",
    ["32.76","57.33","40.95","49.14"],
    ["C"],
    "U = ½kx² = ½×910×0.3² = 40.95 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00214', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 7 A flows through a resistor of 88 Ω. What is the potential difference across it?",
    ["739.2","492.8","862.4","616"],
    ["D"],
    "V = IR = 7×88 = 616 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00215', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 88 N m. Find the force.",
    ["308","220","176","264"],
    ["B"],
    "τ = rF, so F = τ/r = 88/0.4 = 220 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00216', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 4 kg object slows from 89 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["18988.8","15824","22153.6","12659.2"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×4×(89²−3²) = 15824 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00217', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 88 N acts normally on an area of 1.5 m². What pressure is exerted?",
    ["46.93","82.13","58.67","70.4"],
    ["C"],
    "P = F/A = 88/1.5 = 58.67 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00218', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 90 m s⁻¹ and moves with constant acceleration 5 m s⁻² for 5 s. What distance does it cover?",
    ["717.5","410","615","512.5"],
    ["D"],
    "Use s = ut + ½at² = 90×5 + ½×5×5² = 512.5 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00219', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 97 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["13.58","11.64","9.7","7.76"],
    ["C"],
    "T = 2u sinθ/g = 2×97×sin(30°)/10 = 9.7 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00220', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 4 kg body initially at rest receives a net work of 540 J. What speed does it attain? Refer to the accompanying schematic.",
    ["13.15","16.43","23","19.72"],
    ["B"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×540/4) = 16.43 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00221', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 16 kg is attached to a spring of force constant 895 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.84","-0.16","0.84","2.84"],
    ["C"],
    "T = 2π√(m/k) = 2π√(16/895) = 0.84 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00222', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 89 Ω and 177 Ω are connected in parallel. Find their equivalent resistance.",
    ["71.07","59.22","47.38","82.91"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 89×177/(89+177) = 59.22 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00223', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 89 μF is connected across a potential difference of 6 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["427.2","640.8","747.6","534"],
    ["D"],
    "Q = CV = 89×6 = 534 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00224', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 187 cm from a converging lens of focal length 92 cm. Using magnitudes, find the image distance.",
    ["217.31","181.09","144.88","253.53"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 187×92/(187−92) = 181.09 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00225', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 89 μC moves at 6×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["747.6","534","640.8","427.2"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 89×6×1.0 N = 534 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00226', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "3 mol of an ideal gas is at 1120 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["931168","744934.4","1303635.2","1117401.6"],
    ["A"],
    "PV = nRT, so P = nRT/V = 3×8.314×1120/0.03 = 931168 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00227', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 920 N m⁻¹ is compressed by 0.4 m. How much elastic potential energy is stored?",
    ["88.32","58.88","103.04","73.6"],
    ["D"],
    "U = ½kx² = ½×920×0.4² = 73.6 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00228', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 8 A flows through a resistor of 89 Ω. What is the potential difference across it?",
    ["569.6","712","996.8","854.4"],
    ["B"],
    "V = IR = 8×89 = 712 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00229', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 89 N m. Find the force.",
    ["178","118.67","207.67","148.33"],
    ["D"],
    "τ = rF, so F = τ/r = 89/0.6 = 148.33 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00230', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 5 kg object slows from 90 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["24252","28294","20210","16168"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×5×(90²−4²) = 20210 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00231', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 89 N acts normally on an area of 2.0 m². What pressure is exerted?",
    ["44.5","53.4","62.3","35.6"],
    ["A"],
    "P = F/A = 89/2.0 = 44.5 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00232', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 91 m s⁻¹ and moves with constant acceleration 6 m s⁻² for 6 s. What distance does it cover?",
    ["784.8","915.6","523.2","654"],
    ["D"],
    "Use s = ut + ½at² = 91×6 + ½×6×6² = 654 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00233', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 98 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["16.63","13.86","11.09","19.4"],
    ["B"],
    "T = 2u sinθ/g = 2×98×sin(45°)/10 = 13.86 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00234', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 5 kg body initially at rest receives a net work of 546 J. What speed does it attain? Refer to the accompanying schematic.",
    ["14.78","20.69","17.73","11.82"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×546/5) = 14.78 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00235', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 17 kg is attached to a spring of force constant 905 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.14","0.86","2.86","1.86"],
    ["B"],
    "T = 2π√(m/k) = 2π√(17/905) = 0.86 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00236', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 90 Ω and 179 Ω are connected in parallel. Find their equivalent resistance.",
    ["59.89","71.87","83.84","47.91"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 90×179/(90+179) = 59.89 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00237', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 90 μF is connected across a potential difference of 7 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["756","630","882","504"],
    ["B"],
    "Q = CV = 90×7 = 630 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00238', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 190 cm from a converging lens of focal length 93 cm. Using magnitudes, find the image distance.",
    ["218.6","182.16","255.03","145.73"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 190×93/(190−93) = 182.16 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00239', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 90 μC moves at 7×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["630","787.5","945","1102.5"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 90×7×1.25 N = 787.5 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00240', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "4 mol of an ideal gas is at 1130 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1127378.4","1315274.8","939482","751585.6"],
    ["C"],
    "PV = nRT, so P = nRT/V = 4×8.314×1130/0.04 = 939482 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00241', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 930 N m⁻¹ is compressed by 0.5 m. How much elastic potential energy is stored?",
    ["162.75","93","139.5","116.25"],
    ["D"],
    "U = ½kx² = ½×930×0.5² = 116.25 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00242', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 1 A flows through a resistor of 90 Ω. What is the potential difference across it?",
    ["108","126","72","90"],
    ["D"],
    "V = IR = 1×90 = 90 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00243', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 90 N m. Find the force.",
    ["135","157.5","112.5","90"],
    ["C"],
    "τ = rF, so F = τ/r = 90/0.8 = 112.5 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00244', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 6 kg object slows from 91 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["19872","29808","24840","34776"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×6×(91²−1²) = 24840 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00245', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 90 N acts normally on an area of 2.5 m². What pressure is exerted?",
    ["50.4","43.2","36","28.8"],
    ["C"],
    "P = F/A = 90/2.5 = 36 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00246', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 92 m s⁻¹ and moves with constant acceleration 7 m s⁻² for 7 s. What distance does it cover?",
    ["978.6","1141.7","652.4","815.5"],
    ["D"],
    "Use s = ut + ½at² = 92×7 + ½×7×7² = 815.5 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00247', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 99 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["13.72","17.15","20.58","24.01"],
    ["B"],
    "T = 2u sinθ/g = 2×99×sin(60°)/10 = 17.15 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00248', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 6 kg body initially at rest receives a net work of 552 J. What speed does it attain? Refer to the accompanying schematic.",
    ["16.28","18.99","13.56","10.85"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×552/6) = 13.56 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00249', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 18 kg is attached to a spring of force constant 915 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.88","2.88","-0.12","1.88"],
    ["A"],
    "T = 2π√(m/k) = 2π√(18/915) = 0.88 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00250', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 91 Ω and 181 Ω are connected in parallel. Find their equivalent resistance.",
    ["48.44","60.56","84.78","72.67"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 91×181/(91+181) = 60.56 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00251', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 91 μF is connected across a potential difference of 8 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["1019.2","873.6","582.4","728"],
    ["D"],
    "Q = CV = 91×8 = 728 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00252', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 193 cm from a converging lens of focal length 94 cm. Using magnitudes, find the image distance.",
    ["183.25","219.9","256.55","146.6"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 193×94/(193−94) = 183.25 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00253', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 91 μC moves at 8×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["1528.8","873.6","1092","1310.4"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 91×8×1.5 N = 1092 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00254', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "5 mol of an ideal gas is at 1140 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["947796","1326914.4","1137355.2","758236.8"],
    ["A"],
    "PV = nRT, so P = nRT/V = 5×8.314×1140/0.05 = 947796 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00255', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 940 N m⁻¹ is compressed by 0.6 m. How much elastic potential energy is stored?",
    ["203.04","236.88","135.36","169.2"],
    ["D"],
    "U = ½kx² = ½×940×0.6² = 169.2 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00256', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 2 A flows through a resistor of 91 Ω. What is the potential difference across it?",
    ["182","145.6","254.8","218.4"],
    ["A"],
    "V = IR = 2×91 = 182 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00257', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 1.0 m from an axis and produces a torque of 91 N m. Find the force.",
    ["72.8","127.4","91","109.2"],
    ["C"],
    "τ = rF, so F = τ/r = 91/1.0 = 91 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00258', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 7 kg object slows from 92 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["29610","35532","23688","41454"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×7×(92²−2²) = 29610 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00259', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 91 N acts normally on an area of 3.0 m². What pressure is exerted?",
    ["42.47","36.4","24.27","30.33"],
    ["D"],
    "P = F/A = 91/3.0 = 30.33 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00260', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 93 m s⁻¹ and moves with constant acceleration 8 m s⁻² for 2 s. What distance does it cover?",
    ["242.4","161.6","202","282.8"],
    ["C"],
    "Use s = ut + ½at² = 93×2 + ½×8×2² = 202 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00261', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 100 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["12","10","14","8"],
    ["B"],
    "T = 2u sinθ/g = 2×100×sin(30°)/10 = 10 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00262', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 7 kg body initially at rest receives a net work of 558 J. What speed does it attain? Refer to the accompanying schematic.",
    ["17.68","10.1","15.15","12.63"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×558/7) = 12.63 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00263', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 1 kg is attached to a spring of force constant 925 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.21","0.21","-0.79","1.21"],
    ["B"],
    "T = 2π√(m/k) = 2π√(1/925) = 0.21 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00264', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 92 Ω and 183 Ω are connected in parallel. Find their equivalent resistance.",
    ["48.98","61.22","85.71","73.47"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 92×183/(92+183) = 61.22 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00265', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 92 μF is connected across a potential difference of 9 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["1159.2","662.4","828","993.6"],
    ["C"],
    "Q = CV = 92×9 = 828 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00266', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 191 cm from a converging lens of focal length 95 cm. Using magnitudes, find the image distance.",
    ["264.61","189.01","226.81","151.21"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 191×95/(191−95) = 189.01 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00267', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 92 μC moves at 3×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["193.2","110.4","138","165.6"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 92×3×0.5 N = 138 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00268', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "1 mol of an ideal gas is at 1150 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1338554","1147332","764888","956110"],
    ["D"],
    "PV = nRT, so P = nRT/V = 1×8.314×1150/0.01 = 956110 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00269', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 950 N m⁻¹ is compressed by 0.1 m. How much elastic potential energy is stored?",
    ["3.75","6.75","5.75","4.75"],
    ["D"],
    "U = ½kx² = ½×950×0.1² = 4.75 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00270', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 3 A flows through a resistor of 92 Ω. What is the potential difference across it?",
    ["386.4","331.2","220.8","276"],
    ["D"],
    "V = IR = 3×92 = 276 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00271', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 92 N m. Find the force.",
    ["460","368","552","644"],
    ["A"],
    "τ = rF, so F = τ/r = 92/0.2 = 460 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00272', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 8 kg object slows from 93 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["34560","41472","27648","48384"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×8×(93²−3²) = 34560 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00273', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 92 N acts normally on an area of 0.5 m². What pressure is exerted?",
    ["257.6","147.2","184","220.8"],
    ["C"],
    "P = F/A = 92/0.5 = 184 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00274', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 94 m s⁻¹ and moves with constant acceleration 2 m s⁻² for 3 s. What distance does it cover?",
    ["232.8","291","349.2","407.4"],
    ["B"],
    "Use s = ut + ½at² = 94×3 + ½×2×3² = 291 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00275', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 101 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["14.28","11.43","17.14","20"],
    ["A"],
    "T = 2u sinθ/g = 2×101×sin(45°)/10 = 14.28 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00276', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 8 kg body initially at rest receives a net work of 564 J. What speed does it attain? Refer to the accompanying schematic.",
    ["16.62","14.25","11.87","9.5"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×564/8) = 11.87 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00277', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 2 kg is attached to a spring of force constant 935 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.29","1.29","2.29","-0.71"],
    ["A"],
    "T = 2π√(m/k) = 2π√(2/935) = 0.29 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00278', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 93 Ω and 185 Ω are connected in parallel. Find their equivalent resistance.",
    ["74.27","61.89","86.64","49.51"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 93×185/(93+185) = 61.89 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00279', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 93 μF is connected across a potential difference of 3 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["334.8","223.2","279","390.6"],
    ["C"],
    "Q = CV = 93×3 = 279 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00280', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 194 cm from a converging lens of focal length 96 cm. Using magnitudes, find the image distance.",
    ["228.05","266.06","152.03","190.04"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 194×96/(194−96) = 190.04 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00281', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 93 μC moves at 4×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["223.2","279","334.8","390.6"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 93×4×0.75 N = 279 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00282', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "2 mol of an ideal gas is at 1160 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1157308.8","964424","1350193.6","771539.2"],
    ["B"],
    "PV = nRT, so P = nRT/V = 2×8.314×1160/0.02 = 964424 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00283', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 960 N m⁻¹ is compressed by 0.2 m. How much elastic potential energy is stored?",
    ["23.04","26.88","15.36","19.2"],
    ["D"],
    "U = ½kx² = ½×960×0.2² = 19.2 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00284', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 4 A flows through a resistor of 93 Ω. What is the potential difference across it?",
    ["297.6","520.8","446.4","372"],
    ["D"],
    "V = IR = 4×93 = 372 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00285', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 93 N m. Find the force.",
    ["232.5","325.5","279","186"],
    ["A"],
    "τ = rF, so F = τ/r = 93/0.4 = 232.5 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00286', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 2 kg object slows from 94 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["7056","12348","10584","8820"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×2×(94²−4²) = 8820 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00287', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 93 N acts normally on an area of 1.0 m². What pressure is exerted?",
    ["111.6","93","130.2","74.4"],
    ["B"],
    "P = F/A = 93/1.0 = 93 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00288', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 95 m s⁻¹ and moves with constant acceleration 3 m s⁻² for 4 s. What distance does it cover?",
    ["404","565.6","323.2","484.8"],
    ["A"],
    "Use s = ut + ½at² = 95×4 + ½×3×4² = 404 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00289', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 102 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["14.13","24.73","21.2","17.67"],
    ["D"],
    "T = 2u sinθ/g = 2×102×sin(60°)/10 = 17.67 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00290', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 9 kg body initially at rest receives a net work of 570 J. What speed does it attain? Refer to the accompanying schematic.",
    ["9","11.25","13.51","15.76"],
    ["B"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×570/9) = 11.25 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00291', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 3 kg is attached to a spring of force constant 945 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.35","0.35","2.35","-0.65"],
    ["B"],
    "T = 2π√(m/k) = 2π√(3/945) = 0.35 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00292', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 94 Ω and 187 Ω are connected in parallel. Find their equivalent resistance.",
    ["50.04","75.07","62.56","87.58"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 94×187/(94+187) = 62.56 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00293', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 94 μF is connected across a potential difference of 4 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["526.4","376","300.8","451.2"],
    ["B"],
    "Q = CV = 94×4 = 376 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00294', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 197 cm from a converging lens of focal length 97 cm. Using magnitudes, find the image distance.",
    ["229.31","191.09","267.53","152.87"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 197×97/(197−97) = 191.09 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00295', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 94 μC moves at 5×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["564","470","658","376"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 94×5×1.0 N = 470 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00296', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "3 mol of an ideal gas is at 1170 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1167285.6","972738","1361833.2","778190.4"],
    ["B"],
    "PV = nRT, so P = nRT/V = 3×8.314×1170/0.03 = 972738 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00297', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 970 N m⁻¹ is compressed by 0.3 m. How much elastic potential energy is stored?",
    ["52.38","43.65","61.11","34.92"],
    ["B"],
    "U = ½kx² = ½×970×0.3² = 43.65 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00298', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 5 A flows through a resistor of 94 Ω. What is the potential difference across it?",
    ["564","376","658","470"],
    ["D"],
    "V = IR = 5×94 = 470 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00299', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 94 N m. Find the force.",
    ["188","219.33","156.67","125.33"],
    ["C"],
    "τ = rF, so F = τ/r = 94/0.6 = 156.67 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00300', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 3 kg object slows from 95 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["18950.4","16243.2","10828.8","13536"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×3×(95²−1²) = 13536 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00301', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 94 N acts normally on an area of 1.5 m². What pressure is exerted?",
    ["62.67","87.73","75.2","50.13"],
    ["A"],
    "P = F/A = 94/1.5 = 62.67 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00302', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 96 m s⁻¹ and moves with constant acceleration 4 m s⁻² for 5 s. What distance does it cover?",
    ["636","424","530","742"],
    ["C"],
    "Use s = ut + ½at² = 96×5 + ½×4×5² = 530 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00303', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 103 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["10.3","12.36","8.24","14.42"],
    ["A"],
    "T = 2u sinθ/g = 2×103×sin(30°)/10 = 10.3 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00304', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 10 kg body initially at rest receives a net work of 576 J. What speed does it attain? Refer to the accompanying schematic.",
    ["10.73","12.88","8.59","15.03"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×576/10) = 10.73 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00305', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 4 kg is attached to a spring of force constant 955 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.59","1.41","0.41","2.41"],
    ["C"],
    "T = 2π√(m/k) = 2π√(4/955) = 0.41 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00306', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 95 Ω and 189 Ω are connected in parallel. Find their equivalent resistance.",
    ["88.51","75.87","50.58","63.22"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 95×189/(95+189) = 63.22 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00307', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 95 μF is connected across a potential difference of 5 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["475","570","380","665"],
    ["A"],
    "Q = CV = 95×5 = 475 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00308', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 200 cm from a converging lens of focal length 98 cm. Using magnitudes, find the image distance.",
    ["230.59","269.02","192.16","153.73"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 200×98/(200−98) = 192.16 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00309', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 95 μC moves at 6×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["997.5","855","712.5","570"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 95×6×1.25 N = 712.5 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00310', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "4 mol of an ideal gas is at 1180 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["784841.6","1373472.8","981052","1177262.4"],
    ["C"],
    "PV = nRT, so P = nRT/V = 4×8.314×1180/0.04 = 981052 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00311', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 980 N m⁻¹ is compressed by 0.4 m. How much elastic potential energy is stored?",
    ["78.4","62.72","109.76","94.08"],
    ["A"],
    "U = ½kx² = ½×980×0.4² = 78.4 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00312', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 6 A flows through a resistor of 95 Ω. What is the potential difference across it?",
    ["798","456","684","570"],
    ["D"],
    "V = IR = 6×95 = 570 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00313', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 95 N m. Find the force.",
    ["118.75","166.25","142.5","95"],
    ["A"],
    "τ = rF, so F = τ/r = 95/0.8 = 118.75 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00314', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 4 kg object slows from 96 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["25793.6","18424","22108.8","14739.2"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×4×(96²−2²) = 18424 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00315', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 95 N acts normally on an area of 2.0 m². What pressure is exerted?",
    ["47.5","38","57","66.5"],
    ["A"],
    "P = F/A = 95/2.0 = 47.5 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00316', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 97 m s⁻¹ and moves with constant acceleration 5 m s⁻² for 6 s. What distance does it cover?",
    ["806.4","672","940.8","537.6"],
    ["B"],
    "Use s = ut + ½at² = 97×6 + ½×5×6² = 672 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00317', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 104 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["14.71","11.77","17.65","20.59"],
    ["A"],
    "T = 2u sinθ/g = 2×104×sin(45°)/10 = 14.71 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00318', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 11 kg body initially at rest receives a net work of 582 J. What speed does it attain? Refer to the accompanying schematic.",
    ["10.29","12.34","8.23","14.4"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×582/11) = 10.29 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00319', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 5 kg is attached to a spring of force constant 965 N m⁻¹. What is the time period? Give the value in seconds.",
    ["2.45","0.45","-0.55","1.45"],
    ["B"],
    "T = 2π√(m/k) = 2π√(5/965) = 0.45 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00320', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 96 Ω and 191 Ω are connected in parallel. Find their equivalent resistance.",
    ["89.44","76.67","51.11","63.89"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 96×191/(96+191) = 63.89 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00321', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 96 μF is connected across a potential difference of 6 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["691.2","806.4","576","460.8"],
    ["C"],
    "Q = CV = 96×6 = 576 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00322', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 203 cm from a converging lens of focal length 99 cm. Using magnitudes, find the image distance.",
    ["270.54","231.89","154.59","193.24"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 203×99/(203−99) = 193.24 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00323', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 96 μC moves at 7×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["1411.2","1008","806.4","1209.6"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 96×7×1.5 N = 1008 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00324', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "5 mol of an ideal gas is at 1190 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1385112.4","989366","791492.8","1187239.2"],
    ["B"],
    "PV = nRT, so P = nRT/V = 5×8.314×1190/0.05 = 989366 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00325', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 990 N m⁻¹ is compressed by 0.5 m. How much elastic potential energy is stored?",
    ["123.75","173.25","99","148.5"],
    ["A"],
    "U = ½kx² = ½×990×0.5² = 123.75 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00326', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 7 A flows through a resistor of 96 Ω. What is the potential difference across it?",
    ["672","940.8","537.6","806.4"],
    ["A"],
    "V = IR = 7×96 = 672 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00327', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 1.0 m from an axis and produces a torque of 96 N m. Find the force.",
    ["76.8","134.4","96","115.2"],
    ["C"],
    "τ = rF, so F = τ/r = 96/1.0 = 96 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00328', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 5 kg object slows from 97 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["18800","28200","32900","23500"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×5×(97²−3²) = 23500 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00329', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 96 N acts normally on an area of 2.5 m². What pressure is exerted?",
    ["38.4","30.72","46.08","53.76"],
    ["A"],
    "P = F/A = 96/2.5 = 38.4 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00330', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 98 m s⁻¹ and moves with constant acceleration 6 m s⁻² for 7 s. What distance does it cover?",
    ["999.6","1166.2","666.4","833"],
    ["D"],
    "Use s = ut + ½at² = 98×7 + ½×6×7² = 833 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00331', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 105 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["21.82","18.19","14.55","25.46"],
    ["B"],
    "T = 2u sinθ/g = 2×105×sin(60°)/10 = 18.19 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00332', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 12 kg body initially at rest receives a net work of 588 J. What speed does it attain? Refer to the accompanying schematic.",
    ["9.9","11.88","7.92","13.86"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×588/12) = 9.9 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00333', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 6 kg is attached to a spring of force constant 975 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.49","-0.51","1.49","2.49"],
    ["A"],
    "T = 2π√(m/k) = 2π√(6/975) = 0.49 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00334', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 97 Ω and 193 Ω are connected in parallel. Find their equivalent resistance.",
    ["77.47","90.38","64.56","51.64"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 97×193/(97+193) = 64.56 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00335', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 97 μF is connected across a potential difference of 7 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["814.8","950.6","543.2","679"],
    ["D"],
    "Q = CV = 97×7 = 679 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00336', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 201 cm from a converging lens of focal length 100 cm. Using magnitudes, find the image distance.",
    ["238.81","199.01","278.61","159.21"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 201×100/(201−100) = 199.01 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00337', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 97 μC moves at 8×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["388","543.2","310.4","465.6"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 97×8×0.5 N = 388 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00338', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "1 mol of an ideal gas is at 1200 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["997680","798144","1197216","1396752"],
    ["A"],
    "PV = nRT, so P = nRT/V = 1×8.314×1200/0.01 = 997680 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00339', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 1000 N m⁻¹ is compressed by 0.6 m. How much elastic potential energy is stored?",
    ["216","180","144","252"],
    ["B"],
    "U = ½kx² = ½×1000×0.6² = 180 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00340', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 8 A flows through a resistor of 97 Ω. What is the potential difference across it?",
    ["620.8","776","1086.4","931.2"],
    ["B"],
    "V = IR = 8×97 = 776 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00341', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 97 N m. Find the force.",
    ["582","485","388","679"],
    ["B"],
    "τ = rF, so F = τ/r = 97/0.2 = 485 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00342', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 6 kg object slows from 98 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["23011.2","28764","40269.6","34516.8"],
    ["B"],
    "ΔK = ½m(v₀²−v₁²) = ½×6×(98²−4²) = 28764 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00343', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 97 N acts normally on an area of 3.0 m². What pressure is exerted?",
    ["38.8","45.27","32.33","25.87"],
    ["C"],
    "P = F/A = 97/3.0 = 32.33 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00344', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 99 m s⁻¹ and moves with constant acceleration 7 m s⁻² for 2 s. What distance does it cover?",
    ["254.4","212","169.6","296.8"],
    ["B"],
    "Use s = ut + ½at² = 99×2 + ½×7×2² = 212 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00345', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 106 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["12.72","8.48","14.84","10.6"],
    ["D"],
    "T = 2u sinθ/g = 2×106×sin(30°)/10 = 10.6 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00346', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 13 kg body initially at rest receives a net work of 594 J. What speed does it attain? Refer to the accompanying schematic.",
    ["11.47","13.38","7.65","9.56"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×594/13) = 9.56 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00347', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 7 kg is attached to a spring of force constant 985 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.47","2.53","1.53","0.53"],
    ["D"],
    "T = 2π√(m/k) = 2π√(7/985) = 0.53 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00348', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 98 Ω and 195 Ω are connected in parallel. Find their equivalent resistance.",
    ["78.27","52.18","65.22","91.31"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 98×195/(98+195) = 65.22 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00349', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 98 μF is connected across a potential difference of 8 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["1097.6","784","940.8","627.2"],
    ["B"],
    "Q = CV = 98×8 = 784 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00350', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 204 cm from a converging lens of focal length 101 cm. Using magnitudes, find the image distance.",
    ["240.05","280.05","200.04","160.03"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 204×101/(204−101) = 200.04 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00351', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 98 μC moves at 3×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["176.4","220.5","308.7","264.6"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 98×3×0.75 N = 220.5 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00352', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "2 mol of an ideal gas is at 1210 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1005994","1207192.8","804795.2","1408391.6"],
    ["A"],
    "PV = nRT, so P = nRT/V = 2×8.314×1210/0.02 = 1005994 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00353', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 1010 N m⁻¹ is compressed by 0.1 m. How much elastic potential energy is stored?",
    ["7.07","6.06","5.05","4.04"],
    ["C"],
    "U = ½kx² = ½×1010×0.1² = 5.05 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00354', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 1 A flows through a resistor of 98 Ω. What is the potential difference across it?",
    ["98","78.4","117.6","137.2"],
    ["A"],
    "V = IR = 1×98 = 98 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00355', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 98 N m. Find the force.",
    ["196","245","294","343"],
    ["B"],
    "τ = rF, so F = τ/r = 98/0.4 = 245 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00356', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 7 kg object slows from 99 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["48020","41160","27440","34300"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×7×(99²−1²) = 34300 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00357', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 98 N acts normally on an area of 0.5 m². What pressure is exerted?",
    ["196","156.8","235.2","274.4"],
    ["A"],
    "P = F/A = 98/0.5 = 196 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00358', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 100 m s⁻¹ and moves with constant acceleration 8 m s⁻² for 3 s. What distance does it cover?",
    ["336","268.8","470.4","403.2"],
    ["A"],
    "Use s = ut + ½at² = 100×3 + ½×8×3² = 336 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00359', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 107 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["18.16","15.13","12.11","21.18"],
    ["B"],
    "T = 2u sinθ/g = 2×107×sin(45°)/10 = 15.13 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00360', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 14 kg body initially at rest receives a net work of 600 J. What speed does it attain? Refer to the accompanying schematic.",
    ["7.41","12.96","11.11","9.26"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×600/14) = 9.26 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00361', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 8 kg is attached to a spring of force constant 995 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.44","2.56","0.56","1.56"],
    ["C"],
    "T = 2π√(m/k) = 2π√(8/995) = 0.56 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00362', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 99 Ω and 197 Ω are connected in parallel. Find their equivalent resistance.",
    ["65.89","52.71","79.07","92.24"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 99×197/(99+197) = 65.89 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00363', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 99 μF is connected across a potential difference of 9 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["1247.4","712.8","891","1069.2"],
    ["C"],
    "Q = CV = 99×9 = 891 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00364', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 207 cm from a converging lens of focal length 102 cm. Using magnitudes, find the image distance.",
    ["160.87","201.09","281.52","241.3"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 207×102/(207−102) = 201.09 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00365', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 99 μC moves at 4×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["554.4","475.2","396","316.8"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 99×4×1.0 N = 396 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00366', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "3 mol of an ideal gas is at 1220 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1217169.6","1420031.2","1014308","811446.4"],
    ["C"],
    "PV = nRT, so P = nRT/V = 3×8.314×1220/0.03 = 1014308 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00367', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 1020 N m⁻¹ is compressed by 0.2 m. How much elastic potential energy is stored?",
    ["28.56","20.4","24.48","16.32"],
    ["B"],
    "U = ½kx² = ½×1020×0.2² = 20.4 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00368', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 2 A flows through a resistor of 99 Ω. What is the potential difference across it?",
    ["277.2","158.4","237.6","198"],
    ["D"],
    "V = IR = 2×99 = 198 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00369', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 99 N m. Find the force.",
    ["165","198","231","132"],
    ["A"],
    "τ = rF, so F = τ/r = 99/0.6 = 165 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00370', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 8 kg object slows from 100 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["47980.8","31987.2","39984","55977.6"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×8×(100²−2²) = 39984 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00371', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 99 N acts normally on an area of 1.0 m². What pressure is exerted?",
    ["118.8","79.2","138.6","99"],
    ["D"],
    "P = F/A = 99/1.0 = 99 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00372', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 101 m s⁻¹ and moves with constant acceleration 2 m s⁻² for 4 s. What distance does it cover?",
    ["504","336","420","588"],
    ["C"],
    "Use s = ut + ½at² = 101×4 + ½×2×4² = 420 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00373', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 108 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["26.19","18.71","22.45","14.96"],
    ["B"],
    "T = 2u sinθ/g = 2×108×sin(60°)/10 = 18.71 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00374', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 15 kg body initially at rest receives a net work of 606 J. What speed does it attain? Refer to the accompanying schematic.",
    ["8.99","7.19","10.79","12.58"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×606/15) = 8.99 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00375', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 9 kg is attached to a spring of force constant 1005 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.41","1.59","0.59","2.59"],
    ["C"],
    "T = 2π√(m/k) = 2π√(9/1005) = 0.59 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00376', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 100 Ω and 199 Ω are connected in parallel. Find their equivalent resistance.",
    ["79.87","53.24","93.18","66.56"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 100×199/(100+199) = 66.56 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00377', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 100 μF is connected across a potential difference of 3 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["240","360","420","300"],
    ["D"],
    "Q = CV = 100×3 = 300 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00378', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 210 cm from a converging lens of focal length 103 cm. Using magnitudes, find the image distance.",
    ["202.15","283.01","242.58","161.72"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 210×103/(210−103) = 202.15 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00379', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 100 μC moves at 5×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["875","750","500","625"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 100×5×1.25 N = 625 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00380', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "4 mol of an ideal gas is at 1230 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1431670.8","818097.6","1022622","1227146.4"],
    ["C"],
    "PV = nRT, so P = nRT/V = 4×8.314×1230/0.04 = 1022622 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00381', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 1030 N m⁻¹ is compressed by 0.3 m. How much elastic potential energy is stored?",
    ["46.35","37.08","64.89","55.62"],
    ["A"],
    "U = ½kx² = ½×1030×0.3² = 46.35 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00382', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 3 A flows through a resistor of 100 Ω. What is the potential difference across it?",
    ["420","240","360","300"],
    ["D"],
    "V = IR = 3×100 = 300 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00383', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 100 N m. Find the force.",
    ["125","175","100","150"],
    ["A"],
    "τ = rF, so F = τ/r = 100/0.8 = 125 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00384', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 2 kg object slows from 101 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["8153.6","12230.4","10192","14268.8"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×2×(101²−3²) = 10192 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00385', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 100 N acts normally on an area of 1.5 m². What pressure is exerted?",
    ["93.33","66.67","80","53.33"],
    ["B"],
    "P = F/A = 100/1.5 = 66.67 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00386', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 102 m s⁻¹ and moves with constant acceleration 3 m s⁻² for 5 s. What distance does it cover?",
    ["766.5","438","547.5","657"],
    ["C"],
    "Use s = ut + ½at² = 102×5 + ½×3×5² = 547.5 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00387', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 109 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["8.72","15.26","13.08","10.9"],
    ["D"],
    "T = 2u sinθ/g = 2×109×sin(30°)/10 = 10.9 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00388', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 16 kg body initially at rest receives a net work of 612 J. What speed does it attain? Refer to the accompanying schematic.",
    ["7","12.24","8.75","10.5"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×612/16) = 8.75 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00389', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 10 kg is attached to a spring of force constant 1015 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.62","-0.38","2.62","0.62"],
    ["D"],
    "T = 2π√(m/k) = 2π√(10/1015) = 0.62 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00390', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 101 Ω and 201 Ω are connected in parallel. Find their equivalent resistance.",
    ["53.78","67.22","94.11","80.67"],
    ["B"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 101×201/(101+201) = 67.22 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00391', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 101 μF is connected across a potential difference of 4 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["484.8","323.2","565.6","404"],
    ["D"],
    "Q = CV = 101×4 = 404 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00392', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 213 cm from a converging lens of focal length 104 cm. Using magnitudes, find the image distance.",
    ["162.58","203.23","243.88","284.52"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 213×104/(213−104) = 203.23 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00393', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 101 μC moves at 6×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["1090.8","1272.6","727.2","909"],
    ["D"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 101×6×1.5 N = 909 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00394', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "5 mol of an ideal gas is at 1240 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["824748.8","1237123.2","1443310.4","1030936"],
    ["D"],
    "PV = nRT, so P = nRT/V = 5×8.314×1240/0.05 = 1030936 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00395', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 1040 N m⁻¹ is compressed by 0.4 m. How much elastic potential energy is stored?",
    ["83.2","66.56","116.48","99.84"],
    ["A"],
    "U = ½kx² = ½×1040×0.4² = 83.2 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00396', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 4 A flows through a resistor of 101 Ω. What is the potential difference across it?",
    ["323.2","484.8","565.6","404"],
    ["D"],
    "V = IR = 4×101 = 404 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00397', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 1.0 m from an axis and produces a torque of 101 N m. Find the force.",
    ["101","80.8","121.2","141.4"],
    ["A"],
    "τ = rF, so F = τ/r = 101/1.0 = 101 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00398', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 3 kg object slows from 102 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["18698.4","21814.8","12465.6","15582"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×3×(102²−4²) = 15582 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00399', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 101 N acts normally on an area of 2.0 m². What pressure is exerted?",
    ["70.7","40.4","60.6","50.5"],
    ["D"],
    "P = F/A = 101/2.0 = 50.5 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00400', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 103 m s⁻¹ and moves with constant acceleration 4 m s⁻² for 6 s. What distance does it cover?",
    ["966","552","828","690"],
    ["D"],
    "Use s = ut + ½at² = 103×6 + ½×4×6² = 690 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00401', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 110 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["15.56","18.67","21.78","12.45"],
    ["A"],
    "T = 2u sinθ/g = 2×110×sin(45°)/10 = 15.56 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00402', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 17 kg body initially at rest receives a net work of 618 J. What speed does it attain? Refer to the accompanying schematic.",
    ["11.94","10.23","6.82","8.53"],
    ["D"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×618/17) = 8.53 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00403', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 11 kg is attached to a spring of force constant 1025 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.65","-0.35","2.65","0.65"],
    ["D"],
    "T = 2π√(m/k) = 2π√(11/1025) = 0.65 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00404', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 102 Ω and 203 Ω are connected in parallel. Find their equivalent resistance.",
    ["95.04","54.31","67.89","81.47"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 102×203/(102+203) = 67.89 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00405', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 102 μF is connected across a potential difference of 5 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["612","510","714","408"],
    ["B"],
    "Q = CV = 102×5 = 510 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00406', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 211 cm from a converging lens of focal length 105 cm. Using magnitudes, find the image distance.",
    ["209.01","292.61","250.81","167.21"],
    ["A"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 211×105/(211−105) = 209.01 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00407', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 102 μC moves at 7×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["499.8","357","285.6","428.4"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 102×7×0.5 N = 357 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00408', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "1 mol of an ideal gas is at 1250 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1454950","1039250","1247100","831400"],
    ["B"],
    "PV = nRT, so P = nRT/V = 1×8.314×1250/0.01 = 1039250 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00409', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 1050 N m⁻¹ is compressed by 0.5 m. How much elastic potential energy is stored?",
    ["183.75","105","131.25","157.5"],
    ["C"],
    "U = ½kx² = ½×1050×0.5² = 131.25 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00410', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 5 A flows through a resistor of 102 Ω. What is the potential difference across it?",
    ["510","408","714","612"],
    ["A"],
    "V = IR = 5×102 = 510 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00411', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 102 N m. Find the force.",
    ["714","408","612","510"],
    ["D"],
    "τ = rF, so F = τ/r = 102/0.2 = 510 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00412', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 4 kg object slows from 103 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["29702.4","25459.2","16972.8","21216"],
    ["D"],
    "ΔK = ½m(v₀²−v₁²) = ½×4×(103²−1²) = 21216 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00413', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 102 N acts normally on an area of 2.5 m². What pressure is exerted?",
    ["57.12","48.96","32.64","40.8"],
    ["D"],
    "P = F/A = 102/2.5 = 40.8 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00414', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 104 m s⁻¹ and moves with constant acceleration 5 m s⁻² for 7 s. What distance does it cover?",
    ["680.4","1020.6","850.5","1190.7"],
    ["C"],
    "Use s = ut + ½at² = 104×7 + ½×5×7² = 850.5 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00415', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 111 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["26.92","19.23","15.38","23.07"],
    ["B"],
    "T = 2u sinθ/g = 2×111×sin(60°)/10 = 19.23 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00416', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 18 kg body initially at rest receives a net work of 624 J. What speed does it attain? Refer to the accompanying schematic.",
    ["11.66","9.99","8.33","6.66"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×624/18) = 8.33 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00417', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 12 kg is attached to a spring of force constant 1035 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.68","-0.32","2.68","0.68"],
    ["D"],
    "T = 2π√(m/k) = 2π√(12/1035) = 0.68 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00418', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 103 Ω and 205 Ω are connected in parallel. Find their equivalent resistance.",
    ["68.56","82.27","54.84","95.98"],
    ["A"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 103×205/(103+205) = 68.56 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00419', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 103 μF is connected across a potential difference of 6 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["494.4","618","865.2","741.6"],
    ["B"],
    "Q = CV = 103×6 = 618 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00420', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 214 cm from a converging lens of focal length 106 cm. Using magnitudes, find the image distance.",
    ["294.05","210.04","168.03","252.04"],
    ["B"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 214×106/(214−106) = 210.04 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00421', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 103 μC moves at 8×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["865.2","494.4","618","741.6"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 103×8×0.75 N = 618 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00422', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "2 mol of an ideal gas is at 1260 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1257076.8","1047564","1466589.6","838051.2"],
    ["B"],
    "PV = nRT, so P = nRT/V = 2×8.314×1260/0.02 = 1047564 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00423', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 1060 N m⁻¹ is compressed by 0.6 m. How much elastic potential energy is stored?",
    ["152.64","190.8","267.12","228.96"],
    ["B"],
    "U = ½kx² = ½×1060×0.6² = 190.8 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00424', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 6 A flows through a resistor of 103 Ω. What is the potential difference across it?",
    ["618","494.4","865.2","741.6"],
    ["A"],
    "V = IR = 6×103 = 618 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00425', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 103 N m. Find the force.",
    ["257.5","360.5","206","309"],
    ["A"],
    "τ = rF, so F = τ/r = 103/0.4 = 257.5 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00426', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 5 kg object slows from 104 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["27030","37842","21624","32436"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×5×(104²−2²) = 27030 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00427', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 103 N acts normally on an area of 3.0 m². What pressure is exerted?",
    ["41.2","34.33","48.07","27.47"],
    ["B"],
    "P = F/A = 103/3.0 = 34.33 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00428', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 105 m s⁻¹ and moves with constant acceleration 6 m s⁻² for 2 s. What distance does it cover?",
    ["177.6","222","310.8","266.4"],
    ["B"],
    "Use s = ut + ½at² = 105×2 + ½×6×2² = 222 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00429', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 112 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["13.44","8.96","11.2","15.68"],
    ["C"],
    "T = 2u sinθ/g = 2×112×sin(30°)/10 = 11.2 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00430', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 2 kg body initially at rest receives a net work of 630 J. What speed does it attain? Refer to the accompanying schematic.",
    ["20.08","25.1","35.14","30.12"],
    ["B"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×630/2) = 25.1 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00431', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 13 kg is attached to a spring of force constant 1045 N m⁻¹. What is the time period? Give the value in seconds.",
    ["1.7","-0.3","0.7","2.7"],
    ["C"],
    "T = 2π√(m/k) = 2π√(13/1045) = 0.7 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00432', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 104 Ω and 207 Ω are connected in parallel. Find their equivalent resistance.",
    ["55.38","83.07","69.22","96.91"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 104×207/(104+207) = 69.22 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00433', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 104 μF is connected across a potential difference of 7 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["1019.2","582.4","728","873.6"],
    ["C"],
    "Q = CV = 104×7 = 728 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00434', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 217 cm from a converging lens of focal length 107 cm. Using magnitudes, find the image distance.",
    ["295.51","168.87","211.08","253.3"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 217×107/(217−107) = 211.08 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00435', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 104 μC moves at 3×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.0 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["312","436.8","374.4","249.6"],
    ["A"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 104×3×1.0 N = 312 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00436', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "3 mol of an ideal gas is at 1270 K in a volume of 0.03 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1055878","844702.4","1267053.6","1478229.2"],
    ["A"],
    "PV = nRT, so P = nRT/V = 3×8.314×1270/0.03 = 1055878 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00437', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 1070 N m⁻¹ is compressed by 0.1 m. How much elastic potential energy is stored?",
    ["6.42","4.28","7.49","5.35"],
    ["D"],
    "U = ½kx² = ½×1070×0.1² = 5.35 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00438', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 7 A flows through a resistor of 104 Ω. What is the potential difference across it?",
    ["1019.2","582.4","728","873.6"],
    ["C"],
    "V = IR = 7×104 = 728 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00439', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.6 m from an axis and produces a torque of 104 N m. Find the force.",
    ["173.33","138.67","242.67","208"],
    ["A"],
    "τ = rF, so F = τ/r = 104/0.6 = 173.33 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00440', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 6 kg object slows from 105 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["33048","26438.4","46267.2","39657.6"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×6×(105²−3²) = 33048 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00441', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 104 N acts normally on an area of 0.5 m². What pressure is exerted?",
    ["166.4","249.6","208","291.2"],
    ["C"],
    "P = F/A = 104/0.5 = 208 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00442', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 106 m s⁻¹ and moves with constant acceleration 7 m s⁻² for 3 s. What distance does it cover?",
    ["349.5","279.6","489.3","419.4"],
    ["A"],
    "Use s = ut + ½at² = 106×3 + ½×7×3² = 349.5 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00443', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 113 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["12.78","19.18","22.37","15.98"],
    ["D"],
    "T = 2u sinθ/g = 2×113×sin(45°)/10 = 15.98 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00444', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 3 kg body initially at rest receives a net work of 636 J. What speed does it attain? Refer to the accompanying schematic.",
    ["20.59","24.71","16.47","28.83"],
    ["A"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×636/3) = 20.59 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00445', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 14 kg is attached to a spring of force constant 1055 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.28","2.72","0.72","1.72"],
    ["C"],
    "T = 2π√(m/k) = 2π√(14/1055) = 0.72 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00446', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 105 Ω and 209 Ω are connected in parallel. Find their equivalent resistance.",
    ["97.84","83.87","55.91","69.89"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 105×209/(105+209) = 69.89 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00447', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 105 μF is connected across a potential difference of 8 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["1008","1176","672","840"],
    ["D"],
    "Q = CV = 105×8 = 840 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00448', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 220 cm from a converging lens of focal length 108 cm. Using magnitudes, find the image distance.",
    ["254.57","297","169.71","212.14"],
    ["D"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 220×108/(220−108) = 212.14 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00449', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 105 μC moves at 4×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.25 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["420","735","525","630"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 105×4×1.25 N = 525 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00450', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "4 mol of an ideal gas is at 1280 K in a volume of 0.04 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["1489868.8","1277030.4","851353.6","1064192"],
    ["D"],
    "PV = nRT, so P = nRT/V = 4×8.314×1280/0.04 = 1064192 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00451', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 1080 N m⁻¹ is compressed by 0.2 m. How much elastic potential energy is stored?",
    ["25.92","21.6","30.24","17.28"],
    ["B"],
    "U = ½kx² = ½×1080×0.2² = 21.6 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00452', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 8 A flows through a resistor of 105 Ω. What is the potential difference across it?",
    ["672","1176","840","1008"],
    ["C"],
    "V = IR = 8×105 = 840 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00453', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.8 m from an axis and produces a torque of 105 N m. Find the force.",
    ["183.75","105","131.25","157.5"],
    ["C"],
    "τ = rF, so F = τ/r = 105/0.8 = 131.25 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00454', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 7 kg object slows from 106 m s⁻¹ to 4 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["39270","54978","31416","47124"],
    ["A"],
    "ΔK = ½m(v₀²−v₁²) = ½×7×(106²−4²) = 39270 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00455', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 105 N acts normally on an area of 1.0 m². What pressure is exerted?",
    ["84","105","126","147"],
    ["B"],
    "P = F/A = 105/1.0 = 105 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00456', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 107 m s⁻¹ and moves with constant acceleration 8 m s⁻² for 4 s. What distance does it cover?",
    ["492","590.4","688.8","393.6"],
    ["A"],
    "Use s = ut + ½at² = 107×4 + ½×8×4² = 492 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00457', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 114 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["15.8","19.75","23.69","27.64"],
    ["B"],
    "T = 2u sinθ/g = 2×114×sin(60°)/10 = 19.75 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00458', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 4 kg body initially at rest receives a net work of 642 J. What speed does it attain? Refer to the accompanying schematic.",
    ["14.33","21.5","17.92","25.08"],
    ["C"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×642/4) = 17.92 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00459', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 15 kg is attached to a spring of force constant 1065 N m⁻¹. What is the time period? Give the value in seconds.",
    ["-0.25","1.75","0.75","2.75"],
    ["C"],
    "T = 2π√(m/k) = 2π√(15/1065) = 0.75 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00460', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 106 Ω and 211 Ω are connected in parallel. Find their equivalent resistance.",
    ["98.78","84.67","56.44","70.56"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 106×211/(106+211) = 70.56 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00461', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 106 μF is connected across a potential difference of 9 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["763.2","1335.6","954","1144.8"],
    ["C"],
    "Q = CV = 106×9 = 954 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00462', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 223 cm from a converging lens of focal length 109 cm. Using magnitudes, find the image distance.",
    ["170.58","255.86","213.22","298.51"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 223×109/(223−109) = 213.22 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00463', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 106 μC moves at 5×10⁶ m s⁻¹ perpendicular to a magnetic field of 1.5 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["636","1113","795","954"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 106×5×1.5 N = 795 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00464', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "5 mol of an ideal gas is at 1290 K in a volume of 0.05 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["858004.8","1287007.2","1072506","1501508.4"],
    ["C"],
    "PV = nRT, so P = nRT/V = 5×8.314×1290/0.05 = 1072506 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00465', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 1090 N m⁻¹ is compressed by 0.3 m. How much elastic potential energy is stored?",
    ["68.67","58.86","39.24","49.05"],
    ["D"],
    "U = ½kx² = ½×1090×0.3² = 49.05 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00466', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 1 A flows through a resistor of 106 Ω. What is the potential difference across it?",
    ["106","84.8","148.4","127.2"],
    ["A"],
    "V = IR = 1×106 = 106 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00467', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 1.0 m from an axis and produces a torque of 106 N m. Find the force.",
    ["84.8","127.2","106","148.4"],
    ["C"],
    "τ = rF, so F = τ/r = 106/1.0 = 106 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00468', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 8 kg object slows from 107 m s⁻¹ to 1 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["64108.8","36633.6","45792","54950.4"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×8×(107²−1²) = 45792 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00469', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 106 N acts normally on an area of 1.5 m². What pressure is exerted?",
    ["56.53","70.67","98.93","84.8"],
    ["B"],
    "P = F/A = 106/1.5 = 70.67 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00470', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 108 m s⁻¹ and moves with constant acceleration 2 m s⁻² for 5 s. What distance does it cover?",
    ["565","678","791","452"],
    ["A"],
    "Use s = ut + ½at² = 108×5 + ½×2×5² = 565 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00471', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 115 m s⁻¹ at 30° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["16.1","13.8","9.2","11.5"],
    ["D"],
    "T = 2u sinθ/g = 2×115×sin(30°)/10 = 11.5 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00472', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 5 kg body initially at rest receives a net work of 648 J. What speed does it attain? Refer to the accompanying schematic.",
    ["12.88","16.1","22.54","19.32"],
    ["B"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×648/5) = 16.1 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00473', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 16 kg is attached to a spring of force constant 1075 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.77","1.77","2.77","-0.23"],
    ["A"],
    "T = 2π√(m/k) = 2π√(16/1075) = 0.77 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00474', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 107 Ω and 213 Ω are connected in parallel. Find their equivalent resistance.",
    ["99.71","56.98","71.22","85.47"],
    ["C"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 107×213/(107+213) = 71.22 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00475', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 107 μF is connected across a potential difference of 3 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["385.2","449.4","256.8","321"],
    ["D"],
    "Q = CV = 107×3 = 321 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00476', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 221 cm from a converging lens of focal length 110 cm. Using magnitudes, find the image distance.",
    ["175.21","262.81","219.01","306.61"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 221×110/(221−110) = 219.01 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00477', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 107 μC moves at 6×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.5 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["385.2","321","256.8","449.4"],
    ["B"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 107×6×0.5 N = 321 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00478', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "1 mol of an ideal gas is at 1300 K in a volume of 0.01 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["864656","1080820","1296984","1513148"],
    ["B"],
    "PV = nRT, so P = nRT/V = 1×8.314×1300/0.01 = 1080820 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00479', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 1100 N m⁻¹ is compressed by 0.4 m. How much elastic potential energy is stored?",
    ["123.2","105.6","70.4","88"],
    ["D"],
    "U = ½kx² = ½×1100×0.4² = 88 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00480', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 2 A flows through a resistor of 107 Ω. What is the potential difference across it?",
    ["256.8","299.6","171.2","214"],
    ["D"],
    "V = IR = 2×107 = 214 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00481', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.2 m from an axis and produces a torque of 107 N m. Find the force.",
    ["535","642","428","749"],
    ["A"],
    "τ = rF, so F = τ/r = 107/0.2 = 535 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00482', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 2 kg object slows from 108 m s⁻¹ to 2 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["13992","16324","11660","9328"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×2×(108²−2²) = 11660 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00483', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 107 N acts normally on an area of 2.0 m². What pressure is exerted?",
    ["64.2","74.9","53.5","42.8"],
    ["C"],
    "P = F/A = 107/2.0 = 53.5 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00484', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 109 m s⁻¹ and moves with constant acceleration 3 m s⁻² for 6 s. What distance does it cover?",
    ["708","566.4","849.6","991.2"],
    ["A"],
    "Use s = ut + ½at² = 109×6 + ½×3×6² = 708 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00485', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 116 m s⁻¹ at 45° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["16.4","19.69","13.12","22.97"],
    ["A"],
    "T = 2u sinθ/g = 2×116×sin(45°)/10 = 16.4 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00486', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 6 kg body initially at rest receives a net work of 654 J. What speed does it attain? Refer to the accompanying schematic.",
    ["20.67","14.76","11.81","17.72"],
    ["B"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×654/6) = 14.76 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00487', 'Physics', 'Class 11', 'Oscillations', 'Mass–spring SHM', 'Hard', 'single_correct',
    "A mass of 17 kg is attached to a spring of force constant 1085 N m⁻¹. What is the time period? Give the value in seconds.",
    ["0.79","2.79","-0.21","1.79"],
    ["A"],
    "T = 2π√(m/k) = 2π√(17/1085) = 0.79 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:oscillations","topic:mass-spring_shm","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00488', 'Physics', 'Class 11', 'Current Electricity', 'Parallel resistors', 'Hard', 'single_correct',
    "Two resistors of 108 Ω and 215 Ω are connected in parallel. Find their equivalent resistance.",
    ["100.64","86.27","57.51","71.89"],
    ["D"],
    "For parallel resistors, 1/R = 1/R₁ + 1/R₂; hence R = R₁R₂/(R₁+R₂) = 108×215/(108+215) = 71.89 Ω.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:parallel_resistors","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00489', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    "A capacitor of capacitance 108 μF is connected across a potential difference of 4 V. What charge is stored, in μC? Refer to the accompanying schematic.",
    ["604.8","345.6","518.4","432"],
    ["D"],
    "Q = CV = 108×4 = 432 μC.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:electrostatics","topic:capacitance","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circuit","alt_text":"Two resistors connected in parallel across an ideal battery.","render_instruction":"Circuit diagram with a battery and two labelled resistors R1 and R2 in separate parallel branches.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00490', 'Physics', 'Class 11', 'Optics', 'Thin lens equation', 'Hard', 'single_correct',
    "An object is placed 224 cm from a converging lens of focal length 111 cm. Using magnitudes, find the image distance.",
    ["308.05","264.04","220.04","176.03"],
    ["C"],
    "Using 1/f = 1/v + 1/u, v = uf/(u−f) = 224×111/(224−111) = 220.04 cm.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:optics","topic:thin_lens_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00491', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic force on a moving charge', 'Hard', 'single_correct',
    "A charge of 108 μC moves at 7×10⁶ m s⁻¹ perpendicular to a magnetic field of 0.75 T. Find the force in newtons. Refer to the accompanying schematic.",
    ["453.6","793.8","567","680.4"],
    ["C"],
    "F = qvB. With q in μC and v in 10⁶ m s⁻¹, the numerical value is 108×7×0.75 N = 567 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:magnetic_effects_of_current_and_magnetism","topic:magnetic_force_on_a_moving_charge","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"lens","alt_text":"A converging lens with object, principal axis, focal points and image rays.","render_instruction":"Ray diagram for a thin converging lens with principal axis, optical centre, focal points, object and image.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-PHY-00492', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas equation', 'Hard', 'single_correct',
    "2 mol of an ideal gas is at 1310 K in a volume of 0.02 m³. Using R = 8.314 J mol⁻¹ K⁻¹, calculate its pressure in pascals.",
    ["871307.2","1524787.6","1306960.8","1089134"],
    ["D"],
    "PV = nRT, so P = nRT/V = 2×8.314×1310/0.02 = 1089134 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:thermodynamics","topic:ideal_gas_equation","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00493', 'Physics', 'Class 11', 'Work, Energy and Power', 'Elastic potential energy', 'Hard', 'single_correct',
    "A spring of force constant 1110 N m⁻¹ is compressed by 0.5 m. How much elastic potential energy is stored?",
    ["166.5","111","138.75","194.25"],
    ["C"],
    "U = ½kx² = ½×1110×0.5² = 138.75 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:elastic_potential_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00494', 'Physics', 'Class 11', 'Current Electricity', 'Ohm’s law', 'Hard', 'single_correct',
    "A current of 3 A flows through a resistor of 108 Ω. What is the potential difference across it?",
    ["453.6","388.8","324","259.2"],
    ["C"],
    "V = IR = 3×108 = 324 V.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:current_electricity","topic:ohm’s_law","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00495', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    "A perpendicular force acts at a distance 0.4 m from an axis and produces a torque of 108 N m. Find the force.",
    ["270","378","324","216"],
    ["A"],
    "τ = rF, so F = τ/r = 108/0.4 = 270 N.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:system_of_particles_and_rotational_motion","topic:torque","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00496', 'Physics', 'Class 11', 'Work, Energy and Power', 'Change in kinetic energy', 'Hard', 'single_correct',
    "A 3 kg object slows from 109 m s⁻¹ to 3 m s⁻¹. Find the magnitude of the decrease in its kinetic energy.",
    ["24931.2","21369.6","17808","14246.4"],
    ["C"],
    "ΔK = ½m(v₀²−v₁²) = ½×3×(109²−3²) = 17808 J.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:change_in_kinetic_energy","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00497', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    "A force of 108 N acts normally on an area of 2.5 m². What pressure is exerted?",
    ["34.56","60.48","43.2","51.84"],
    ["C"],
    "P = F/A = 108/2.5 = 43.2 Pa.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:properties_of_solids_and_fluids","topic:pressure","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00498', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    "A particle starts with speed 110 m s⁻¹ and moves with constant acceleration 4 m s⁻² for 7 s. What distance does it cover?",
    ["694.4","1041.6","868","1215.2"],
    ["C"],
    "Use s = ut + ½at² = 110×7 + ½×4×7² = 868 m.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:uniform_acceleration","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00499', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    "A projectile is launched at 117 m s⁻¹ at 60° above the horizontal. Taking g = 10 m s⁻², what is its time of flight?",
    ["20.26","28.37","24.32","16.21"],
    ["A"],
    "T = 2u sinθ/g = 2×117×sin(60°)/10 = 20.26 s.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:kinematics","topic:projectile_motion","difficulty:hard","format:single_correct"]
  );

  q('HARD-PHY-00500', 'Physics', 'Class 11', 'Work, Energy and Power', 'Work–energy theorem', 'Hard', 'single_correct',
    "A 7 kg body initially at rest receives a net work of 660 J. What speed does it attain? Refer to the accompanying schematic.",
    ["10.99","13.73","16.48","19.22"],
    ["B"],
    "By the work–energy theorem, W = ½mv², so v = √(2W/m) = √(2×660/7) = 13.73 m s⁻¹.",
    ["exam:jee_advanced_pattern","subject:physics","chapter:work,_energy_and_power","topic:work-energy_theorem","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"projectile","alt_text":"A projectile launched from ground at angle θ with velocity components u cosθ and u sinθ.","render_instruction":"Projectile trajectory with launch velocity components and horizontal range R labelled.","must_render":true,"source":"original_schematic"}
  );

  window.__JEE_CLASS11_ADDITIONAL_PHYSICS__ = QS;
  console.log('Physics questions loaded:', QS.length);
})();

  q('GEN-PHY-KINEMATICS-0001', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Easy', 'single_correct',
    ["A particle starts with velocity {u} m/s and accelerates at {a} m/s² for {t} s. Find its final velocity.","An object moving at {u} m/s undergoes uniform acceleration {a} m/s² for {t} s. What is its velocity after {t} s?"],
    ["19.74","12.88","31.63","32.42"],
    ["C"],
    "Using v = u + at: Apply the formula v = u + at with the given values.",
    ["Projectile motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0002', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    ["A projectile is launched at {u} m/s at {θ}° above horizontal. Find its time of flight. (g = 10 m/s²)","A projectile has time of flight {T} s when launched at {θ}°. Find its initial speed. (g = 10 m/s²)"],
    ["43.63","34.42","70.38","36.37"],
    ["D"],
    "Using Time of flight = 2u sinθ/g: Apply the formula Time of flight = 2u sinθ/g with the given values.",
    ["Projectile motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0003', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    ["A car accelerates from {u} m/s to {v} m/s over a distance of {s} m. Find the acceleration.","An object moving at {u} m/s comes to rest after traveling {s} m. Find the deceleration."],
    ["74.95","143.50","131.00","104.89"],
    ["A"],
    "Using v² = u² + 2as: Apply the formula v² = u² + 2as with the given values.",
    ["Uniform acceleration","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0004', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    [],
    ["19.88","37.64","27.10","37.43"],
    ["A"],
    "Using Max height = u²sin²θ/2g: Apply the formula Max height = u²sin²θ/2g with the given values.",
    ["Uniform acceleration","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0005', 'Physics', 'Class 11', 'Kinematics', 'Vector addition', 'Easy', 'single_correct',
    ["A particle starts with velocity {u} m/s and accelerates at {a} m/s² for {t} s. Find its final velocity.","An object moving at {u} m/s undergoes uniform acceleration {a} m/s² for {t} s. What is its velocity after {t} s?"],
    ["34.05","47.23","52.10","18.66"],
    ["B"],
    "Using v = u + at: Apply the formula v = u + at with the given values.",
    ["Vector addition","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0006', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    ["A car accelerates from {u} m/s to {v} m/s over a distance of {s} m. Find the acceleration.","An object moving at {u} m/s comes to rest after traveling {s} m. Find the deceleration."],
    ["76.72","78.20","92.90","87.31"],
    ["B"],
    "Using v² = u² + 2as: Apply the formula v² = u² + 2as with the given values.",
    ["Uniform acceleration","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0007', 'Physics', 'Class 11', 'Kinematics', 'Relative motion', 'Easy', 'single_correct',
    [],
    ["18.43","18.00","27.87","25.73"],
    ["C"],
    "Using Max height = u²sin²θ/2g: Apply the formula Max height = u²sin²θ/2g with the given values.",
    ["Relative motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0008', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Easy', 'single_correct',
    ["A body starts from rest and accelerates at {a} m/s² for {t} s. Find the distance covered.","A particle with initial velocity {u} m/s accelerates at {a} m/s² for {t} s. Calculate the displacement."],
    ["34.47","19.20","28.62","18.28"],
    ["B"],
    "Using s = ut + ½at²: Apply the formula s = ut + ½at² with the given values.",
    ["Projectile motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0009', 'Physics', 'Class 11', 'Kinematics', 'Vector addition', 'Medium', 'single_correct',
    ["A projectile is launched at {u} m/s at angle {θ}°. Find its range. (g = 10 m/s²)","Find the launch angle for a projectile with range {R} m and initial speed {u} m/s. (g = 10 m/s²)"],
    ["16.02","28.32","29.36","28.07"],
    ["D"],
    "Using Range = u²sin2θ/g: Apply the formula Range = u²sin2θ/g with the given values.",
    ["Vector addition","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0010', 'Physics', 'Class 11', 'Kinematics', 'Relative motion', 'Medium', 'single_correct',
    ["A body starts from rest and accelerates at {a} m/s² for {t} s. Find the distance covered.","A particle with initial velocity {u} m/s accelerates at {a} m/s² for {t} s. Calculate the displacement."],
    ["21.84","32.70","32.30","28.62"],
    ["A"],
    "Using s = ut + ½at²: Apply the formula s = ut + ½at² with the given values.",
    ["Relative motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0011', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    ["A car accelerates from {u} m/s to {v} m/s over a distance of {s} m. Find the acceleration.","An object moving at {u} m/s comes to rest after traveling {s} m. Find the deceleration."],
    ["62.89","100.43","51.33","87.09"],
    ["B"],
    "Using v² = u² + 2as: Apply the formula v² = u² + 2as with the given values.",
    ["Projectile motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0012', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Easy', 'single_correct',
    ["A particle starts with velocity {u} m/s and accelerates at {a} m/s² for {t} s. Find its final velocity.","An object moving at {u} m/s undergoes uniform acceleration {a} m/s² for {t} s. What is its velocity after {t} s?"],
    ["39.64","32.22","75.08","78.73"],
    ["D"],
    "Using v = u + at: Apply the formula v = u + at with the given values.",
    ["Projectile motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0013', 'Physics', 'Class 11', 'Kinematics', 'Vector addition', 'Easy', 'single_correct',
    ["A projectile is launched at {u} m/s at {θ}° above horizontal. Find its time of flight. (g = 10 m/s²)","A projectile has time of flight {T} s when launched at {θ}°. Find its initial speed. (g = 10 m/s²)"],
    ["10.78","7.69","11.41","11.55"],
    ["A"],
    "Using Time of flight = 2u sinθ/g: Apply the formula Time of flight = 2u sinθ/g with the given values.",
    ["Vector addition","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0014', 'Physics', 'Class 11', 'Kinematics', 'Relative motion', 'Easy', 'single_correct',
    ["A projectile is launched at {u} m/s at {θ}° above horizontal. Find its time of flight. (g = 10 m/s²)","A projectile has time of flight {T} s when launched at {θ}°. Find its initial speed. (g = 10 m/s²)"],
    ["25.31","37.36","26.68","46.06"],
    ["C"],
    "Using Time of flight = 2u sinθ/g: Apply the formula Time of flight = 2u sinθ/g with the given values.",
    ["Relative motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0015', 'Physics', 'Class 11', 'Kinematics', 'Relative motion', 'Medium', 'single_correct',
    [],
    ["8.89","5.79","15.48","12.87"],
    ["B"],
    "Using Max height = u²sin²θ/2g: Apply the formula Max height = u²sin²θ/2g with the given values.",
    ["Relative motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0016', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    ["A car accelerates from {u} m/s to {v} m/s over a distance of {s} m. Find the acceleration.","An object moving at {u} m/s comes to rest after traveling {s} m. Find the deceleration."],
    ["52.53","70.16","33.81","54.21"],
    ["B"],
    "Using v² = u² + 2as: Apply the formula v² = u² + 2as with the given values.",
    ["Projectile motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0017', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Easy', 'single_correct',
    ["A particle starts with velocity {u} m/s and accelerates at {a} m/s² for {t} s. Find its final velocity.","An object moving at {u} m/s undergoes uniform acceleration {a} m/s² for {t} s. What is its velocity after {t} s?"],
    ["70.15","101.97","116.49","55.54"],
    ["B"],
    "Using v = u + at: Apply the formula v = u + at with the given values.",
    ["Uniform acceleration","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0018', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Easy', 'single_correct',
    ["A projectile is launched at {u} m/s at {θ}° above horizontal. Find its time of flight. (g = 10 m/s²)","A projectile has time of flight {T} s when launched at {θ}°. Find its initial speed. (g = 10 m/s²)"],
    ["41.76","50.80","81.85","59.31"],
    ["A"],
    "Using Time of flight = 2u sinθ/g: Apply the formula Time of flight = 2u sinθ/g with the given values.",
    ["Uniform acceleration","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0019', 'Physics', 'Class 11', 'Kinematics', 'Vector addition', 'Hard', 'single_correct',
    ["A car accelerates from {u} m/s to {v} m/s over a distance of {s} m. Find the acceleration.","An object moving at {u} m/s comes to rest after traveling {s} m. Find the deceleration."],
    ["29.53","57.04","46.84","34.66"],
    ["A"],
    "Using v² = u² + 2as: Apply the formula v² = u² + 2as with the given values.",
    ["Vector addition","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0020', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    [],
    ["69.27","36.76","98.51","57.90"],
    ["B"],
    "Using Max height = u²sin²θ/2g: Apply the formula Max height = u²sin²θ/2g with the given values.",
    ["Projectile motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0021', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Easy', 'single_correct',
    ["A body starts from rest and accelerates at {a} m/s² for {t} s. Find the distance covered.","A particle with initial velocity {u} m/s accelerates at {a} m/s² for {t} s. Calculate the displacement."],
    ["3.09","4.51","5.59","6.07"],
    ["D"],
    "Using s = ut + ½at²: Apply the formula s = ut + ½at² with the given values.",
    ["Projectile motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0022', 'Physics', 'Class 11', 'Kinematics', 'Vector addition', 'Easy', 'single_correct',
    ["A car accelerates from {u} m/s to {v} m/s over a distance of {s} m. Find the acceleration.","An object moving at {u} m/s comes to rest after traveling {s} m. Find the deceleration."],
    ["52.66","40.50","51.34","93.54"],
    ["A"],
    "Using v² = u² + 2as: Apply the formula v² = u² + 2as with the given values.",
    ["Vector addition","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0023', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    ["A car accelerates from {u} m/s to {v} m/s over a distance of {s} m. Find the acceleration.","An object moving at {u} m/s comes to rest after traveling {s} m. Find the deceleration."],
    ["8.33","15.27","9.62","7.19"],
    ["C"],
    "Using v² = u² + 2as: Apply the formula v² = u² + 2as with the given values.",
    ["Uniform acceleration","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0024', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    [],
    ["1.53","2.61","1.49","1.92"],
    ["A"],
    "Using Max height = u²sin²θ/2g: Apply the formula Max height = u²sin²θ/2g with the given values.",
    ["Projectile motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0025', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Medium', 'single_correct',
    ["A car accelerates from {u} m/s to {v} m/s over a distance of {s} m. Find the acceleration.","An object moving at {u} m/s comes to rest after traveling {s} m. Find the deceleration."],
    ["81.54","104.20","74.08","72.59"],
    ["C"],
    "Using v² = u² + 2as: Apply the formula v² = u² + 2as with the given values.",
    ["Projectile motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0026', 'Physics', 'Class 11', 'Kinematics', 'Vector addition', 'Medium', 'single_correct',
    ["A particle starts with velocity {u} m/s and accelerates at {a} m/s² for {t} s. Find its final velocity.","An object moving at {u} m/s undergoes uniform acceleration {a} m/s² for {t} s. What is its velocity after {t} s?"],
    ["94.29","103.53","146.19","90.98"],
    ["D"],
    "Using v = u + at: Apply the formula v = u + at with the given values.",
    ["Vector addition","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0027', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Easy', 'single_correct',
    ["A projectile is launched at {u} m/s at angle {θ}°. Find its range. (g = 10 m/s²)","Find the launch angle for a projectile with range {R} m and initial speed {u} m/s. (g = 10 m/s²)"],
    ["91.03","65.58","147.48","136.93"],
    ["C"],
    "Using Range = u²sin2θ/g: Apply the formula Range = u²sin2θ/g with the given values.",
    ["Projectile motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0028', 'Physics', 'Class 11', 'Kinematics', 'Relative motion', 'Medium', 'single_correct',
    ["A projectile is launched at {u} m/s at angle {θ}°. Find its range. (g = 10 m/s²)","Find the launch angle for a projectile with range {R} m and initial speed {u} m/s. (g = 10 m/s²)"],
    ["96.75","139.02","77.83","77.21"],
    ["B"],
    "Using Range = u²sin2θ/g: Apply the formula Range = u²sin2θ/g with the given values.",
    ["Relative motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0029', 'Physics', 'Class 11', 'Kinematics', 'Relative motion', 'Medium', 'single_correct',
    ["A car accelerates from {u} m/s to {v} m/s over a distance of {s} m. Find the acceleration.","An object moving at {u} m/s comes to rest after traveling {s} m. Find the deceleration."],
    ["16.04","10.66","13.63","29.83"],
    ["C"],
    "Using v² = u² + 2as: Apply the formula v² = u² + 2as with the given values.",
    ["Relative motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0030', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    ["A projectile is launched at {u} m/s at angle {θ}°. Find its range. (g = 10 m/s²)","Find the launch angle for a projectile with range {R} m and initial speed {u} m/s. (g = 10 m/s²)"],
    ["66.90","36.01","87.65","102.02"],
    ["D"],
    "Using Range = u²sin2θ/g: Apply the formula Range = u²sin2θ/g with the given values.",
    ["Uniform acceleration","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0031', 'Physics', 'Class 11', 'Kinematics', 'Vector addition', 'Hard', 'single_correct',
    [],
    ["27.57","54.85","15.19","38.57"],
    ["B"],
    "Using Max height = u²sin²θ/2g: Apply the formula Max height = u²sin²θ/2g with the given values.",
    ["Vector addition","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0032', 'Physics', 'Class 11', 'Kinematics', 'Relative motion', 'Hard', 'single_correct',
    ["A particle starts with velocity {u} m/s and accelerates at {a} m/s² for {t} s. Find its final velocity.","An object moving at {u} m/s undergoes uniform acceleration {a} m/s² for {t} s. What is its velocity after {t} s?"],
    ["54.47","100.55","54.83","88.38"],
    ["D"],
    "Using v = u + at: Apply the formula v = u + at with the given values.",
    ["Relative motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0033', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Hard', 'single_correct',
    ["A car accelerates from {u} m/s to {v} m/s over a distance of {s} m. Find the acceleration.","An object moving at {u} m/s comes to rest after traveling {s} m. Find the deceleration."],
    ["48.59","72.94","46.25","64.80"],
    ["D"],
    "Using v² = u² + 2as: Apply the formula v² = u² + 2as with the given values.",
    ["Uniform acceleration","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0034', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Hard', 'single_correct',
    ["A projectile is launched at {u} m/s at angle {θ}°. Find its range. (g = 10 m/s²)","Find the launch angle for a projectile with range {R} m and initial speed {u} m/s. (g = 10 m/s²)"],
    ["37.16","19.13","65.25","65.51"],
    ["D"],
    "Using Range = u²sin2θ/g: Apply the formula Range = u²sin2θ/g with the given values.",
    ["Projectile motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0035', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Easy', 'single_correct',
    ["A projectile is launched at {u} m/s at {θ}° above horizontal. Find its time of flight. (g = 10 m/s²)","A projectile has time of flight {T} s when launched at {θ}°. Find its initial speed. (g = 10 m/s²)"],
    ["71.53","53.07","84.67","38.49"],
    ["A"],
    "Using Time of flight = 2u sinθ/g: Apply the formula Time of flight = 2u sinθ/g with the given values.",
    ["Projectile motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0036', 'Physics', 'Class 11', 'Kinematics', 'Relative motion', 'Medium', 'single_correct',
    ["A car accelerates from {u} m/s to {v} m/s over a distance of {s} m. Find the acceleration.","An object moving at {u} m/s comes to rest after traveling {s} m. Find the deceleration."],
    ["1.40","2.68","1.83","2.01"],
    ["A"],
    "Using v² = u² + 2as: Apply the formula v² = u² + 2as with the given values.",
    ["Relative motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0037', 'Physics', 'Class 11', 'Kinematics', 'Relative motion', 'Medium', 'single_correct',
    ["A particle starts with velocity {u} m/s and accelerates at {a} m/s² for {t} s. Find its final velocity.","An object moving at {u} m/s undergoes uniform acceleration {a} m/s² for {t} s. What is its velocity after {t} s?"],
    ["36.98","73.21","43.38","50.34"],
    ["B"],
    "Using v = u + at: Apply the formula v = u + at with the given values.",
    ["Relative motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0038', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Easy', 'single_correct',
    ["A projectile is launched at {u} m/s at {θ}° above horizontal. Find its time of flight. (g = 10 m/s²)","A projectile has time of flight {T} s when launched at {θ}°. Find its initial speed. (g = 10 m/s²)"],
    ["69.46","127.82","125.33","119.52"],
    ["B"],
    "Using Time of flight = 2u sinθ/g: Apply the formula Time of flight = 2u sinθ/g with the given values.",
    ["Uniform acceleration","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0039', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    [],
    ["56.79","100.01","83.33","51.80"],
    ["A"],
    "Using Max height = u²sin²θ/2g: Apply the formula Max height = u²sin²θ/2g with the given values.",
    ["Uniform acceleration","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0040', 'Physics', 'Class 11', 'Kinematics', 'Relative motion', 'Hard', 'single_correct',
    ["A car accelerates from {u} m/s to {v} m/s over a distance of {s} m. Find the acceleration.","An object moving at {u} m/s comes to rest after traveling {s} m. Find the deceleration."],
    ["64.08","96.64","95.70","57.92"],
    ["B"],
    "Using v² = u² + 2as: Apply the formula v² = u² + 2as with the given values.",
    ["Relative motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0041', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    ["A body starts from rest and accelerates at {a} m/s² for {t} s. Find the distance covered.","A particle with initial velocity {u} m/s accelerates at {a} m/s² for {t} s. Calculate the displacement."],
    ["20.31","36.29","28.88","38.28"],
    ["C"],
    "Using s = ut + ½at²: Apply the formula s = ut + ½at² with the given values.",
    ["Uniform acceleration","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0042', 'Physics', 'Class 11', 'Kinematics', 'Vector addition', 'Medium', 'single_correct',
    ["A body starts from rest and accelerates at {a} m/s² for {t} s. Find the distance covered.","A particle with initial velocity {u} m/s accelerates at {a} m/s² for {t} s. Calculate the displacement."],
    ["35.95","52.04","35.93","71.67"],
    ["A"],
    "Using s = ut + ½at²: Apply the formula s = ut + ½at² with the given values.",
    ["Vector addition","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0043', 'Physics', 'Class 11', 'Kinematics', 'Vector addition', 'Medium', 'single_correct',
    ["A car accelerates from {u} m/s to {v} m/s over a distance of {s} m. Find the acceleration.","An object moving at {u} m/s comes to rest after traveling {s} m. Find the deceleration."],
    ["35.46","68.11","66.19","19.82"],
    ["A"],
    "Using v² = u² + 2as: Apply the formula v² = u² + 2as with the given values.",
    ["Vector addition","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0044', 'Physics', 'Class 11', 'Kinematics', 'Relative motion', 'Medium', 'single_correct',
    ["A projectile is launched at {u} m/s at {θ}° above horizontal. Find its time of flight. (g = 10 m/s²)","A projectile has time of flight {T} s when launched at {θ}°. Find its initial speed. (g = 10 m/s²)"],
    ["2.84","5.31","5.16","4.03"],
    ["B"],
    "Using Time of flight = 2u sinθ/g: Apply the formula Time of flight = 2u sinθ/g with the given values.",
    ["Relative motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0045', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Easy', 'single_correct',
    ["A projectile is launched at {u} m/s at angle {θ}°. Find its range. (g = 10 m/s²)","Find the launch angle for a projectile with range {R} m and initial speed {u} m/s. (g = 10 m/s²)"],
    ["18.31","13.18","24.37","22.48"],
    ["D"],
    "Using Range = u²sin2θ/g: Apply the formula Range = u²sin2θ/g with the given values.",
    ["Uniform acceleration","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0046', 'Physics', 'Class 11', 'Kinematics', 'Vector addition', 'Easy', 'single_correct',
    ["A projectile is launched at {u} m/s at {θ}° above horizontal. Find its time of flight. (g = 10 m/s²)","A projectile has time of flight {T} s when launched at {θ}°. Find its initial speed. (g = 10 m/s²)"],
    ["68.10","37.88","119.64","121.02"],
    ["D"],
    "Using Time of flight = 2u sinθ/g: Apply the formula Time of flight = 2u sinθ/g with the given values.",
    ["Vector addition","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0047', 'Physics', 'Class 11', 'Kinematics', 'Projectile motion', 'Easy', 'single_correct',
    ["A projectile is launched at {u} m/s at angle {θ}°. Find its range. (g = 10 m/s²)","Find the launch angle for a projectile with range {R} m and initial speed {u} m/s. (g = 10 m/s²)"],
    ["47.90","85.57","82.92","59.07"],
    ["B"],
    "Using Range = u²sin2θ/g: Apply the formula Range = u²sin2θ/g with the given values.",
    ["Projectile motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0048', 'Physics', 'Class 11', 'Kinematics', 'Relative motion', 'Hard', 'single_correct',
    ["A projectile is launched at {u} m/s at angle {θ}°. Find its range. (g = 10 m/s²)","Find the launch angle for a projectile with range {R} m and initial speed {u} m/s. (g = 10 m/s²)"],
    ["31.01","58.97","34.90","35.93"],
    ["B"],
    "Using Range = u²sin2θ/g: Apply the formula Range = u²sin2θ/g with the given values.",
    ["Relative motion","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0049', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Easy', 'single_correct',
    ["A particle starts with velocity {u} m/s and accelerates at {a} m/s² for {t} s. Find its final velocity.","An object moving at {u} m/s undergoes uniform acceleration {a} m/s² for {t} s. What is its velocity after {t} s?"],
    ["93.37","142.71","162.67","102.77"],
    ["A"],
    "Using v = u + at: Apply the formula v = u + at with the given values.",
    ["Uniform acceleration","class 11","physics"]
  );

  q('GEN-PHY-KINEMATICS-0050', 'Physics', 'Class 11', 'Kinematics', 'Uniform acceleration', 'Medium', 'single_correct',
    ["A particle starts with velocity {u} m/s and accelerates at {a} m/s² for {t} s. Find its final velocity.","An object moving at {u} m/s undergoes uniform acceleration {a} m/s² for {t} s. What is its velocity after {t} s?"],
    ["33.84","59.17","52.14","57.00"],
    ["C"],
    "Using v = u + at: Apply the formula v = u + at with the given values.",
    ["Uniform acceleration","class 11","physics"]
  );

  q('GEN-PHY-WORK-0051', 'Physics', 'Class 11', 'work', 'Kinetic energy', 'Easy', 'single_correct',
    [],
    ["47.51","43.03","48.12","41.76"],
    ["B"],
    "Using Spring PE = ½kx²: Apply the formula Spring PE = ½kx² with the given values.",
    ["Kinetic energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0052', 'Physics', 'Class 11', 'work', 'Power', 'Hard', 'single_correct',
    [],
    ["25.04","48.65","45.56","35.45"],
    ["A"],
    "Using W = F·d·cosθ: Apply the formula W = F·d·cosθ with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-WORK-0053', 'Physics', 'Class 11', 'work', 'Potential energy', 'Hard', 'single_correct',
    [],
    ["71.31","112.41","49.42","45.57"],
    ["B"],
    "Using Spring PE = ½kx²: Apply the formula Spring PE = ½kx² with the given values.",
    ["Potential energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0054', 'Physics', 'Class 11', 'work', 'Work-energy theorem', 'Hard', 'single_correct',
    [],
    ["81.41","45.31","94.09","110.05"],
    ["C"],
    "Using PE = mgh: Apply the formula PE = mgh with the given values.",
    ["Work-energy theorem","class 11","physics"]
  );

  q('GEN-PHY-WORK-0055', 'Physics', 'Class 11', 'work', 'Work-energy theorem', 'Medium', 'single_correct',
    [],
    ["93.77","60.63","173.06","184.49"],
    ["B"],
    "Using W = F·d·cosθ: Apply the formula W = F·d·cosθ with the given values.",
    ["Work-energy theorem","class 11","physics"]
  );

  q('GEN-PHY-WORK-0056', 'Physics', 'Class 11', 'work', 'Conservation of energy', 'Medium', 'single_correct',
    [],
    ["11.12","20.58","19.82","13.22"],
    ["A"],
    "Using Power = W/t: Apply the formula Power = W/t with the given values.",
    ["Conservation of energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0057', 'Physics', 'Class 11', 'work', 'Power', 'Hard', 'single_correct',
    [],
    ["36.35","63.50","25.52","39.59"],
    ["C"],
    "Using Power = W/t: Apply the formula Power = W/t with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-WORK-0058', 'Physics', 'Class 11', 'work', 'Work-energy theorem', 'Medium', 'single_correct',
    [],
    ["29.77","57.59","59.34","59.31"],
    ["D"],
    "Using PE = mgh: Apply the formula PE = mgh with the given values.",
    ["Work-energy theorem","class 11","physics"]
  );

  q('GEN-PHY-WORK-0059', 'Physics', 'Class 11', 'work', 'Kinetic energy', 'Medium', 'single_correct',
    [],
    ["24.86","45.07","49.28","47.04"],
    ["C"],
    "Using W = F·d·cosθ: Apply the formula W = F·d·cosθ with the given values.",
    ["Kinetic energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0060', 'Physics', 'Class 11', 'work', 'Conservation of energy', 'Medium', 'single_correct',
    [],
    ["40.91","67.69","56.65","72.58"],
    ["B"],
    "Using W = F·d·cosθ: Apply the formula W = F·d·cosθ with the given values.",
    ["Conservation of energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0061', 'Physics', 'Class 11', 'work', 'Power', 'Easy', 'single_correct',
    [],
    ["97.83","92.70","70.19","192.68"],
    ["B"],
    "Using Power = F·v: Apply the formula Power = F·v with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-WORK-0062', 'Physics', 'Class 11', 'work', 'Kinetic energy', 'Hard', 'single_correct',
    [],
    ["75.40","38.10","68.78","43.47"],
    ["B"],
    "Using KE = ½mv²: Apply the formula KE = ½mv² with the given values.",
    ["Kinetic energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0063', 'Physics', 'Class 11', 'work', 'Power', 'Medium', 'single_correct',
    [],
    ["16.84","19.95","18.27","33.12"],
    ["B"],
    "Using KE = ½mv²: Apply the formula KE = ½mv² with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-WORK-0064', 'Physics', 'Class 11', 'work', 'Potential energy', 'Hard', 'single_correct',
    [],
    ["100.71","180.11","121.78","99.08"],
    ["D"],
    "Using KE = ½mv²: Apply the formula KE = ½mv² with the given values.",
    ["Potential energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0065', 'Physics', 'Class 11', 'work', 'Kinetic energy', 'Easy', 'single_correct',
    [],
    ["81.70","100.48","97.53","118.22"],
    ["C"],
    "Using KE = ½mv²: Apply the formula KE = ½mv² with the given values.",
    ["Kinetic energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0066', 'Physics', 'Class 11', 'work', 'Kinetic energy', 'Medium', 'single_correct',
    [],
    ["27.81","35.03","30.31","26.74"],
    ["B"],
    "Using W = F·d·cosθ: Apply the formula W = F·d·cosθ with the given values.",
    ["Kinetic energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0067', 'Physics', 'Class 11', 'work', 'Kinetic energy', 'Easy', 'single_correct',
    [],
    ["39.42","40.34","41.70","40.32"],
    ["B"],
    "Using Power = F·v: Apply the formula Power = F·v with the given values.",
    ["Kinetic energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0068', 'Physics', 'Class 11', 'work', 'Power', 'Hard', 'single_correct',
    [],
    ["99.23","100.91","95.61","180.83"],
    ["B"],
    "Using W = F·d·cosθ: Apply the formula W = F·d·cosθ with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-WORK-0069', 'Physics', 'Class 11', 'work', 'Potential energy', 'Medium', 'single_correct',
    [],
    ["47.04","28.45","56.56","23.85"],
    ["C"],
    "Using W = F·d·cosθ: Apply the formula W = F·d·cosθ with the given values.",
    ["Potential energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0070', 'Physics', 'Class 11', 'work', 'Work-energy theorem', 'Easy', 'single_correct',
    [],
    ["1.75","1.91","3.48","2.05"],
    ["B"],
    "Using PE = mgh: Apply the formula PE = mgh with the given values.",
    ["Work-energy theorem","class 11","physics"]
  );

  q('GEN-PHY-WORK-0071', 'Physics', 'Class 11', 'work', 'Conservation of energy', 'Medium', 'single_correct',
    [],
    ["85.75","117.98","50.12","167.38"],
    ["A"],
    "Using Power = W/t: Apply the formula Power = W/t with the given values.",
    ["Conservation of energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0072', 'Physics', 'Class 11', 'work', 'Kinetic energy', 'Easy', 'single_correct',
    [],
    ["21.88","19.95","22.07","29.44"],
    ["A"],
    "Using Power = W/t: Apply the formula Power = W/t with the given values.",
    ["Kinetic energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0073', 'Physics', 'Class 11', 'work', 'Work-energy theorem', 'Medium', 'single_correct',
    [],
    ["61.46","117.88","59.52","57.49"],
    ["A"],
    "Using W = F·d·cosθ: Apply the formula W = F·d·cosθ with the given values.",
    ["Work-energy theorem","class 11","physics"]
  );

  q('GEN-PHY-WORK-0074', 'Physics', 'Class 11', 'work', 'Kinetic energy', 'Easy', 'single_correct',
    [],
    ["17.78","28.88","21.39","32.19"],
    ["C"],
    "Using Power = F·v: Apply the formula Power = F·v with the given values.",
    ["Kinetic energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0075', 'Physics', 'Class 11', 'work', 'Potential energy', 'Hard', 'single_correct',
    [],
    ["50.03","90.60","68.11","42.47"],
    ["C"],
    "Using PE = mgh: Apply the formula PE = mgh with the given values.",
    ["Potential energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0076', 'Physics', 'Class 11', 'work', 'Kinetic energy', 'Easy', 'single_correct',
    [],
    ["5.14","7.41","9.00","9.88"],
    ["D"],
    "Using Spring PE = ½kx²: Apply the formula Spring PE = ½kx² with the given values.",
    ["Kinetic energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0077', 'Physics', 'Class 11', 'work', 'Conservation of energy', 'Medium', 'single_correct',
    [],
    ["38.14","72.95","67.88","53.99"],
    ["B"],
    "Using W = F·d·cosθ: Apply the formula W = F·d·cosθ with the given values.",
    ["Conservation of energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0078', 'Physics', 'Class 11', 'work', 'Potential energy', 'Hard', 'single_correct',
    [],
    ["68.54","116.00","75.20","132.32"],
    ["C"],
    "Using PE = mgh: Apply the formula PE = mgh with the given values.",
    ["Potential energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0079', 'Physics', 'Class 11', 'work', 'Potential energy', 'Easy', 'single_correct',
    [],
    ["44.16","41.62","85.74","38.64"],
    ["B"],
    "Using Power = W/t: Apply the formula Power = W/t with the given values.",
    ["Potential energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0080', 'Physics', 'Class 11', 'work', 'Conservation of energy', 'Easy', 'single_correct',
    [],
    ["67.49","93.86","129.48","114.22"],
    ["C"],
    "Using PE = mgh: Apply the formula PE = mgh with the given values.",
    ["Conservation of energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0081', 'Physics', 'Class 11', 'work', 'Work-energy theorem', 'Easy', 'single_correct',
    [],
    ["71.49","131.90","121.95","116.78"],
    ["B"],
    "Using Power = F·v: Apply the formula Power = F·v with the given values.",
    ["Work-energy theorem","class 11","physics"]
  );

  q('GEN-PHY-WORK-0082', 'Physics', 'Class 11', 'work', 'Power', 'Easy', 'single_correct',
    [],
    ["82.42","159.45","98.42","61.25"],
    ["D"],
    "Using PE = mgh: Apply the formula PE = mgh with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-WORK-0083', 'Physics', 'Class 11', 'work', 'Conservation of energy', 'Easy', 'single_correct',
    [],
    ["31.06","21.21","49.48","16.04"],
    ["B"],
    "Using W = F·d·cosθ: Apply the formula W = F·d·cosθ with the given values.",
    ["Conservation of energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0084', 'Physics', 'Class 11', 'work', 'Kinetic energy', 'Medium', 'single_correct',
    [],
    ["24.06","13.48","32.44","34.95"],
    ["A"],
    "Using Spring PE = ½kx²: Apply the formula Spring PE = ½kx² with the given values.",
    ["Kinetic energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0085', 'Physics', 'Class 11', 'work', 'Conservation of energy', 'Medium', 'single_correct',
    [],
    ["20.02","37.67","23.31","11.94"],
    ["D"],
    "Using W = F·d·cosθ: Apply the formula W = F·d·cosθ with the given values.",
    ["Conservation of energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0086', 'Physics', 'Class 11', 'work', 'Conservation of energy', 'Medium', 'single_correct',
    [],
    ["28.00","55.97","50.19","55.63"],
    ["B"],
    "Using Spring PE = ½kx²: Apply the formula Spring PE = ½kx² with the given values.",
    ["Conservation of energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0087', 'Physics', 'Class 11', 'work', 'Kinetic energy', 'Medium', 'single_correct',
    [],
    ["38.60","21.42","55.93","73.12"],
    ["C"],
    "Using KE = ½mv²: Apply the formula KE = ½mv² with the given values.",
    ["Kinetic energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0088', 'Physics', 'Class 11', 'work', 'Work-energy theorem', 'Medium', 'single_correct',
    [],
    ["43.81","63.85","23.31","46.00"],
    ["D"],
    "Using KE = ½mv²: Apply the formula KE = ½mv² with the given values.",
    ["Work-energy theorem","class 11","physics"]
  );

  q('GEN-PHY-WORK-0089', 'Physics', 'Class 11', 'work', 'Kinetic energy', 'Medium', 'single_correct',
    [],
    ["74.96","93.16","112.25","95.59"],
    ["B"],
    "Using W = F·d·cosθ: Apply the formula W = F·d·cosθ with the given values.",
    ["Kinetic energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0090', 'Physics', 'Class 11', 'work', 'Kinetic energy', 'Medium', 'single_correct',
    [],
    ["76.37","122.26","85.79","69.44"],
    ["C"],
    "Using Power = W/t: Apply the formula Power = W/t with the given values.",
    ["Kinetic energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0091', 'Physics', 'Class 11', 'work', 'Power', 'Hard', 'single_correct',
    [],
    ["29.06","40.05","41.70","31.54"],
    ["D"],
    "Using W = F·d·cosθ: Apply the formula W = F·d·cosθ with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-WORK-0092', 'Physics', 'Class 11', 'work', 'Conservation of energy', 'Easy', 'single_correct',
    [],
    ["35.98","57.56","40.39","63.24"],
    ["B"],
    "Using Power = W/t: Apply the formula Power = W/t with the given values.",
    ["Conservation of energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0093', 'Physics', 'Class 11', 'work', 'Potential energy', 'Hard', 'single_correct',
    [],
    ["60.00","92.90","33.29","116.15"],
    ["A"],
    "Using Power = W/t: Apply the formula Power = W/t with the given values.",
    ["Potential energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0094', 'Physics', 'Class 11', 'work', 'Power', 'Easy', 'single_correct',
    [],
    ["77.66","56.43","137.81","147.53"],
    ["B"],
    "Using Spring PE = ½kx²: Apply the formula Spring PE = ½kx² with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-WORK-0095', 'Physics', 'Class 11', 'work', 'Conservation of energy', 'Hard', 'single_correct',
    [],
    ["8.12","13.09","10.39","13.64"],
    ["C"],
    "Using KE = ½mv²: Apply the formula KE = ½mv² with the given values.",
    ["Conservation of energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0096', 'Physics', 'Class 11', 'work', 'Work-energy theorem', 'Hard', 'single_correct',
    [],
    ["90.99","120.43","156.56","89.33"],
    ["A"],
    "Using Spring PE = ½kx²: Apply the formula Spring PE = ½kx² with the given values.",
    ["Work-energy theorem","class 11","physics"]
  );

  q('GEN-PHY-WORK-0097', 'Physics', 'Class 11', 'work', 'Power', 'Medium', 'single_correct',
    [],
    ["35.59","36.88","63.01","51.93"],
    ["A"],
    "Using KE = ½mv²: Apply the formula KE = ½mv² with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-WORK-0098', 'Physics', 'Class 11', 'work', 'Power', 'Easy', 'single_correct',
    [],
    ["80.40","127.18","108.62","58.51"],
    ["D"],
    "Using Power = W/t: Apply the formula Power = W/t with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-WORK-0099', 'Physics', 'Class 11', 'work', 'Conservation of energy', 'Easy', 'single_correct',
    [],
    ["40.02","29.90","25.99","61.96"],
    ["D"],
    "Using Power = F·v: Apply the formula Power = F·v with the given values.",
    ["Conservation of energy","class 11","physics"]
  );

  q('GEN-PHY-WORK-0100', 'Physics', 'Class 11', 'work', 'Work-energy theorem', 'Easy', 'single_correct',
    [],
    ["54.13","95.69","52.79","35.85"],
    ["C"],
    "Using Power = W/t: Apply the formula Power = W/t with the given values.",
    ["Work-energy theorem","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0101', 'Physics', 'Class 11', 'Oscillations', 'Simple pendulum', 'Hard', 'single_correct',
    [],
    ["96.10","63.32","98.01","163.41"],
    ["A"],
    "Using T = 2π√(m/k): Apply the formula T = 2π√(m/k) with the given values.",
    ["Simple pendulum","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0102', 'Physics', 'Class 11', 'Oscillations', 'SHM', 'Easy', 'single_correct',
    [],
    ["19.31","21.38","20.45","10.12"],
    ["C"],
    "Using T = 2π√(m/k): Apply the formula T = 2π√(m/k) with the given values.",
    ["SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0103', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Hard', 'single_correct',
    [],
    ["78.53","130.14","65.22","71.32"],
    ["B"],
    "Using T = 2π√(m/k): Apply the formula T = 2π√(m/k) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0104', 'Physics', 'Class 11', 'Oscillations', 'Spring-mass', 'Hard', 'single_correct',
    [],
    ["66.38","87.45","79.72","100.16"],
    ["D"],
    "Using ω = √(k/m): Apply the formula ω = √(k/m) with the given values.",
    ["Spring-mass","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0105', 'Physics', 'Class 11', 'Oscillations', 'Simple pendulum', 'Easy', 'single_correct',
    [],
    ["14.24","25.23","15.86","21.38"],
    ["C"],
    "Using x = A sin(ωt + φ): Apply the formula x = A sin(ωt + φ) with the given values.",
    ["Simple pendulum","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0106', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Medium', 'single_correct',
    [],
    ["91.28","83.08","60.48","137.97"],
    ["D"],
    "Using ω = √(k/m): Apply the formula ω = √(k/m) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0107', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Hard', 'single_correct',
    [],
    ["1.51","2.79","0.89","2.50"],
    ["C"],
    "Using T = 2π√(L/g): Apply the formula T = 2π√(L/g) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0108', 'Physics', 'Class 11', 'Oscillations', 'Spring-mass', 'Medium', 'single_correct',
    [],
    ["45.88","45.67","77.50","49.42"],
    ["C"],
    "Using T = 2π√(L/g): Apply the formula T = 2π√(L/g) with the given values.",
    ["Spring-mass","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0109', 'Physics', 'Class 11', 'Oscillations', 'SHM', 'Medium', 'single_correct',
    [],
    ["12.44","13.13","21.86","9.82"],
    ["C"],
    "Using T = 2π√(L/g): Apply the formula T = 2π√(L/g) with the given values.",
    ["SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0110', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Hard', 'single_correct',
    [],
    ["54.83","83.08","69.68","60.50"],
    ["B"],
    "Using x = A sin(ωt + φ): Apply the formula x = A sin(ωt + φ) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0111', 'Physics', 'Class 11', 'Oscillations', 'Spring-mass', 'Easy', 'single_correct',
    [],
    ["13.47","23.77","18.73","25.11"],
    ["D"],
    "Using x = A sin(ωt + φ): Apply the formula x = A sin(ωt + φ) with the given values.",
    ["Spring-mass","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0112', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Hard', 'single_correct',
    [],
    ["92.99","100.30","83.20","128.02"],
    ["D"],
    "Using E = ½kA²: Apply the formula E = ½kA² with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0113', 'Physics', 'Class 11', 'Oscillations', 'Spring-mass', 'Hard', 'single_correct',
    [],
    ["54.90","102.55","58.56","29.26"],
    ["A"],
    "Using x = A sin(ωt + φ): Apply the formula x = A sin(ωt + φ) with the given values.",
    ["Spring-mass","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0114', 'Physics', 'Class 11', 'Oscillations', 'Spring-mass', 'Medium', 'single_correct',
    [],
    ["57.04","102.40","43.43","97.58"],
    ["C"],
    "Using T = 2π√(L/g): Apply the formula T = 2π√(L/g) with the given values.",
    ["Spring-mass","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0115', 'Physics', 'Class 11', 'Oscillations', 'Simple pendulum', 'Hard', 'single_correct',
    [],
    ["99.60","189.56","154.13","121.99"],
    ["A"],
    "Using x = A sin(ωt + φ): Apply the formula x = A sin(ωt + φ) with the given values.",
    ["Simple pendulum","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0116', 'Physics', 'Class 11', 'Oscillations', 'Spring-mass', 'Easy', 'single_correct',
    [],
    ["12.33","23.68","6.93","10.40"],
    ["D"],
    "Using T = 2π√(m/k): Apply the formula T = 2π√(m/k) with the given values.",
    ["Spring-mass","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0117', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Medium', 'single_correct',
    [],
    ["65.49","124.56","68.44","99.92"],
    ["A"],
    "Using T = 2π√(L/g): Apply the formula T = 2π√(L/g) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0118', 'Physics', 'Class 11', 'Oscillations', 'Damped/forced oscillations', 'Easy', 'single_correct',
    [],
    ["2.52","2.80","4.53","1.70"],
    ["C"],
    "Using x = A sin(ωt + φ): Apply the formula x = A sin(ωt + φ) with the given values.",
    ["Damped/forced oscillations","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0119', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Medium', 'single_correct',
    [],
    ["87.74","53.60","57.10","105.77"],
    ["B"],
    "Using T = 2π√(m/k): Apply the formula T = 2π√(m/k) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0120', 'Physics', 'Class 11', 'Oscillations', 'Damped/forced oscillations', 'Hard', 'single_correct',
    [],
    ["71.24","87.94","92.37","128.41"],
    ["D"],
    "Using x = A sin(ωt + φ): Apply the formula x = A sin(ωt + φ) with the given values.",
    ["Damped/forced oscillations","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0121', 'Physics', 'Class 11', 'Oscillations', 'Spring-mass', 'Easy', 'single_correct',
    [],
    ["63.92","106.35","102.94","113.36"],
    ["A"],
    "Using T = 2π√(L/g): Apply the formula T = 2π√(L/g) with the given values.",
    ["Spring-mass","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0122', 'Physics', 'Class 11', 'Oscillations', 'Spring-mass', 'Hard', 'single_correct',
    [],
    ["87.06","127.16","104.10","74.96"],
    ["D"],
    "Using ω = √(k/m): Apply the formula ω = √(k/m) with the given values.",
    ["Spring-mass","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0123', 'Physics', 'Class 11', 'Oscillations', 'Simple pendulum', 'Easy', 'single_correct',
    [],
    ["38.40","64.81","51.52","35.25"],
    ["B"],
    "Using x = A sin(ωt + φ): Apply the formula x = A sin(ωt + φ) with the given values.",
    ["Simple pendulum","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0124', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Medium', 'single_correct',
    [],
    ["94.24","183.16","63.59","103.64"],
    ["A"],
    "Using E = ½kA²: Apply the formula E = ½kA² with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0125', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Medium', 'single_correct',
    [],
    ["13.54","9.21","25.37","11.74"],
    ["A"],
    "Using T = 2π√(m/k): Apply the formula T = 2π√(m/k) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0126', 'Physics', 'Class 11', 'Oscillations', 'SHM', 'Easy', 'single_correct',
    [],
    ["94.99","134.47","140.00","177.78"],
    ["C"],
    "Using T = 2π√(L/g): Apply the formula T = 2π√(L/g) with the given values.",
    ["SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0127', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Medium', 'single_correct',
    [],
    ["29.88","17.94","52.27","57.13"],
    ["A"],
    "Using T = 2π√(m/k): Apply the formula T = 2π√(m/k) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0128', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Medium', 'single_correct',
    [],
    ["16.62","25.89","21.96","31.00"],
    ["A"],
    "Using x = A sin(ωt + φ): Apply the formula x = A sin(ωt + φ) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0129', 'Physics', 'Class 11', 'Oscillations', 'SHM', 'Medium', 'single_correct',
    [],
    ["90.62","103.43","107.60","55.03"],
    ["C"],
    "Using ω = √(k/m): Apply the formula ω = √(k/m) with the given values.",
    ["SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0130', 'Physics', 'Class 11', 'Oscillations', 'Simple pendulum', 'Medium', 'single_correct',
    [],
    ["59.78","93.04","115.01","88.55"],
    ["A"],
    "Using x = A sin(ωt + φ): Apply the formula x = A sin(ωt + φ) with the given values.",
    ["Simple pendulum","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0131', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Easy', 'single_correct',
    [],
    ["33.21","58.15","50.61","18.84"],
    ["D"],
    "Using ω = √(k/m): Apply the formula ω = √(k/m) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0132', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Hard', 'single_correct',
    [],
    ["79.37","69.96","55.61","129.28"],
    ["D"],
    "Using ω = √(k/m): Apply the formula ω = √(k/m) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0133', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Easy', 'single_correct',
    [],
    ["49.22","25.37","75.80","25.29"],
    ["C"],
    "Using T = 2π√(L/g): Apply the formula T = 2π√(L/g) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0134', 'Physics', 'Class 11', 'Oscillations', 'SHM', 'Easy', 'single_correct',
    [],
    ["25.35","14.69","41.51","34.92"],
    ["D"],
    "Using E = ½kA²: Apply the formula E = ½kA² with the given values.",
    ["SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0135', 'Physics', 'Class 11', 'Oscillations', 'Damped/forced oscillations', 'Medium', 'single_correct',
    [],
    ["89.75","87.20","152.87","159.45"],
    ["C"],
    "Using x = A sin(ωt + φ): Apply the formula x = A sin(ωt + φ) with the given values.",
    ["Damped/forced oscillations","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0136', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Hard', 'single_correct',
    [],
    ["84.83","80.75","138.44","109.27"],
    ["C"],
    "Using E = ½kA²: Apply the formula E = ½kA² with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0137', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Medium', 'single_correct',
    [],
    ["59.06","58.16","93.42","91.98"],
    ["B"],
    "Using E = ½kA²: Apply the formula E = ½kA² with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0138', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Easy', 'single_correct',
    [],
    ["41.95","72.21","27.73","46.00"],
    ["B"],
    "Using ω = √(k/m): Apply the formula ω = √(k/m) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0139', 'Physics', 'Class 11', 'Oscillations', 'Damped/forced oscillations', 'Medium', 'single_correct',
    [],
    ["88.75","49.83","105.68","108.52"],
    ["C"],
    "Using T = 2π√(L/g): Apply the formula T = 2π√(L/g) with the given values.",
    ["Damped/forced oscillations","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0140', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Medium', 'single_correct',
    [],
    ["47.79","83.66","36.22","85.01"],
    ["A"],
    "Using T = 2π√(L/g): Apply the formula T = 2π√(L/g) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0141', 'Physics', 'Class 11', 'Oscillations', 'Spring-mass', 'Medium', 'single_correct',
    [],
    ["42.57","69.42","37.47","36.46"],
    ["A"],
    "Using T = 2π√(m/k): Apply the formula T = 2π√(m/k) with the given values.",
    ["Spring-mass","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0142', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Hard', 'single_correct',
    [],
    ["79.63","84.29","44.51","131.16"],
    ["B"],
    "Using x = A sin(ωt + φ): Apply the formula x = A sin(ωt + φ) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0143', 'Physics', 'Class 11', 'Oscillations', 'Spring-mass', 'Medium', 'single_correct',
    [],
    ["16.13","10.95","13.31","22.40"],
    ["B"],
    "Using E = ½kA²: Apply the formula E = ½kA² with the given values.",
    ["Spring-mass","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0144', 'Physics', 'Class 11', 'Oscillations', 'Damped/forced oscillations', 'Medium', 'single_correct',
    [],
    ["21.82","38.62","31.65","18.18"],
    ["B"],
    "Using E = ½kA²: Apply the formula E = ½kA² with the given values.",
    ["Damped/forced oscillations","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0145', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Medium', 'single_correct',
    [],
    ["62.97","54.31","97.98","122.45"],
    ["D"],
    "Using E = ½kA²: Apply the formula E = ½kA² with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0146', 'Physics', 'Class 11', 'Oscillations', 'Spring-mass', 'Hard', 'single_correct',
    [],
    ["18.65","23.48","14.34","11.20"],
    ["D"],
    "Using ω = √(k/m): Apply the formula ω = √(k/m) with the given values.",
    ["Spring-mass","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0147', 'Physics', 'Class 11', 'Oscillations', 'SHM', 'Easy', 'single_correct',
    [],
    ["95.19","66.32","77.75","139.93"],
    ["B"],
    "Using ω = √(k/m): Apply the formula ω = √(k/m) with the given values.",
    ["SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0148', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Medium', 'single_correct',
    [],
    ["66.00","89.26","86.10","92.01"],
    ["D"],
    "Using E = ½kA²: Apply the formula E = ½kA² with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0149', 'Physics', 'Class 11', 'Oscillations', 'Energy in SHM', 'Medium', 'single_correct',
    [],
    ["66.57","129.14","120.31","68.26"],
    ["D"],
    "Using x = A sin(ωt + φ): Apply the formula x = A sin(ωt + φ) with the given values.",
    ["Energy in SHM","class 11","physics"]
  );

  q('GEN-PHY-OSCILLATIONS-0150', 'Physics', 'Class 11', 'Oscillations', 'Simple pendulum', 'Hard', 'single_correct',
    [],
    ["30.42","33.42","50.66","55.14"],
    ["D"],
    "Using T = 2π√(L/g): Apply the formula T = 2π√(L/g) with the given values.",
    ["Simple pendulum","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0151', 'Physics', 'Class 11', 'Current electricity', 'Power', 'Medium', 'single_correct',
    [],
    ["11.99","11.01","9.14","22.57"],
    ["C"],
    "Using Parallel: 1/R = 1/R₁ + 1/R₂ + ...: Apply the formula Parallel: 1/R = 1/R₁ + 1/R₂ + ... with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0152', 'Physics', 'Class 11', 'Current electricity', 'Series/Parallel resistors', 'Easy', 'single_correct',
    ["A current of {I} A flows through a resistor of {R} Ω. Find the potential difference.","A {V} V battery is connected across a resistor. If the current is {I} A, find the resistance."],
    ["36.02","24.87","46.80","69.58"],
    ["A"],
    "Using V = IR: Apply the formula V = IR with the given values.",
    ["Series/Parallel resistors","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0153', 'Physics', 'Class 11', 'Current electricity', 'Resistivity', 'Easy', 'single_correct',
    [],
    ["26.56","22.92","36.47","40.34"],
    ["A"],
    "Using P = VI = I²R = V²/R: Apply the formula P = VI = I²R = V²/R with the given values.",
    ["Resistivity","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0154', 'Physics', 'Class 11', 'Current electricity', 'Series/Parallel resistors', 'Hard', 'single_correct',
    [],
    ["6.17","10.97","7.70","8.09"],
    ["C"],
    "Using Parallel: 1/R = 1/R₁ + 1/R₂ + ...: Apply the formula Parallel: 1/R = 1/R₁ + 1/R₂ + ... with the given values.",
    ["Series/Parallel resistors","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0155', 'Physics', 'Class 11', 'Current electricity', 'Resistivity', 'Easy', 'single_correct',
    [],
    ["59.80","32.36","55.84","39.24"],
    ["A"],
    "Using R = ρL/A: Apply the formula R = ρL/A with the given values.",
    ["Resistivity","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0156', 'Physics', 'Class 11', 'Current electricity', 'Kirchhoff\'s laws', 'Medium', 'single_correct',
    [],
    ["59.08","60.19","104.91","52.50"],
    ["C"],
    "Using R = ρL/A: Apply the formula R = ρL/A with the given values.",
    ["Kirchhoff\'s laws","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0157', 'Physics', 'Class 11', 'Current electricity', 'Kirchhoff\'s laws', 'Medium', 'single_correct',
    [],
    ["40.17","75.95","58.96","23.71"],
    ["A"],
    "Using Parallel: 1/R = 1/R₁ + 1/R₂ + ...: Apply the formula Parallel: 1/R = 1/R₁ + 1/R₂ + ... with the given values.",
    ["Kirchhoff\'s laws","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0158', 'Physics', 'Class 11', 'Current electricity', 'Resistivity', 'Easy', 'single_correct',
    [],
    ["77.79","132.94","145.85","92.75"],
    ["C"],
    "Using P = VI = I²R = V²/R: Apply the formula P = VI = I²R = V²/R with the given values.",
    ["Resistivity","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0159', 'Physics', 'Class 11', 'Current electricity', 'Ohm\'s law', 'Easy', 'single_correct',
    ["A current of {I} A flows through a resistor of {R} Ω. Find the potential difference.","A {V} V battery is connected across a resistor. If the current is {I} A, find the resistance."],
    ["11.90","13.61","15.35","12.17"],
    ["C"],
    "Using V = IR: Apply the formula V = IR with the given values.",
    ["Ohm\'s law","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0160', 'Physics', 'Class 11', 'Current electricity', 'Ohm\'s law', 'Medium', 'single_correct',
    [],
    ["8.43","8.95","10.48","14.68"],
    ["B"],
    "Using Series: R = R₁ + R₂ + ...: Apply the formula Series: R = R₁ + R₂ + ... with the given values.",
    ["Ohm\'s law","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0161', 'Physics', 'Class 11', 'Current electricity', 'Ohm\'s law', 'Hard', 'single_correct',
    [],
    ["73.68","143.40","104.16","114.15"],
    ["A"],
    "Using Series: R = R₁ + R₂ + ...: Apply the formula Series: R = R₁ + R₂ + ... with the given values.",
    ["Ohm\'s law","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0162', 'Physics', 'Class 11', 'Current electricity', 'Power', 'Hard', 'single_correct',
    ["A current of {I} A flows through a resistor of {R} Ω. Find the potential difference.","A {V} V battery is connected across a resistor. If the current is {I} A, find the resistance."],
    ["28.92","28.91","38.84","38.14"],
    ["D"],
    "Using V = IR: Apply the formula V = IR with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0163', 'Physics', 'Class 11', 'Current electricity', 'Kirchhoff\'s laws', 'Easy', 'single_correct',
    ["A current of {I} A flows through a resistor of {R} Ω. Find the potential difference.","A {V} V battery is connected across a resistor. If the current is {I} A, find the resistance."],
    ["70.76","36.17","90.53","79.61"],
    ["D"],
    "Using V = IR: Apply the formula V = IR with the given values.",
    ["Kirchhoff\'s laws","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0164', 'Physics', 'Class 11', 'Current electricity', 'Power', 'Hard', 'single_correct',
    [],
    ["47.89","24.57","60.00","87.85"],
    ["C"],
    "Using P = VI = I²R = V²/R: Apply the formula P = VI = I²R = V²/R with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0165', 'Physics', 'Class 11', 'Current electricity', 'Power', 'Medium', 'single_correct',
    [],
    ["67.77","73.62","43.59","80.46"],
    ["A"],
    "Using P = VI = I²R = V²/R: Apply the formula P = VI = I²R = V²/R with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0166', 'Physics', 'Class 11', 'Current electricity', 'Power', 'Hard', 'single_correct',
    [],
    ["33.46","66.30","60.02","28.17"],
    ["B"],
    "Using Series: R = R₁ + R₂ + ...: Apply the formula Series: R = R₁ + R₂ + ... with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0167', 'Physics', 'Class 11', 'Current electricity', 'Series/Parallel resistors', 'Medium', 'single_correct',
    [],
    ["14.49","16.42","20.29","27.41"],
    ["C"],
    "Using R = ρL/A: Apply the formula R = ρL/A with the given values.",
    ["Series/Parallel resistors","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0168', 'Physics', 'Class 11', 'Current electricity', 'Series/Parallel resistors', 'Hard', 'single_correct',
    [],
    ["48.30","63.03","41.40","50.63"],
    ["B"],
    "Using P = VI = I²R = V²/R: Apply the formula P = VI = I²R = V²/R with the given values.",
    ["Series/Parallel resistors","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0169', 'Physics', 'Class 11', 'Current electricity', 'Kirchhoff\'s laws', 'Medium', 'single_correct',
    ["A current of {I} A flows through a resistor of {R} Ω. Find the potential difference.","A {V} V battery is connected across a resistor. If the current is {I} A, find the resistance."],
    ["2.95","2.87","5.21","4.44"],
    ["D"],
    "Using V = IR: Apply the formula V = IR with the given values.",
    ["Kirchhoff\'s laws","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0170', 'Physics', 'Class 11', 'Current electricity', 'Kirchhoff\'s laws', 'Hard', 'single_correct',
    ["A current of {I} A flows through a resistor of {R} Ω. Find the potential difference.","A {V} V battery is connected across a resistor. If the current is {I} A, find the resistance."],
    ["63.10","102.44","45.53","86.63"],
    ["A"],
    "Using V = IR: Apply the formula V = IR with the given values.",
    ["Kirchhoff\'s laws","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0171', 'Physics', 'Class 11', 'Current electricity', 'Series/Parallel resistors', 'Medium', 'single_correct',
    [],
    ["69.35","123.55","93.01","79.12"],
    ["C"],
    "Using P = VI = I²R = V²/R: Apply the formula P = VI = I²R = V²/R with the given values.",
    ["Series/Parallel resistors","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0172', 'Physics', 'Class 11', 'Current electricity', 'Kirchhoff\'s laws', 'Medium', 'single_correct',
    ["A current of {I} A flows through a resistor of {R} Ω. Find the potential difference.","A {V} V battery is connected across a resistor. If the current is {I} A, find the resistance."],
    ["76.36","63.02","56.17","120.78"],
    ["A"],
    "Using V = IR: Apply the formula V = IR with the given values.",
    ["Kirchhoff\'s laws","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0173', 'Physics', 'Class 11', 'Current electricity', 'Series/Parallel resistors', 'Medium', 'single_correct',
    [],
    ["35.43","46.94","36.11","30.84"],
    ["A"],
    "Using R = ρL/A: Apply the formula R = ρL/A with the given values.",
    ["Series/Parallel resistors","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0174', 'Physics', 'Class 11', 'Current electricity', 'Power', 'Hard', 'single_correct',
    ["A current of {I} A flows through a resistor of {R} Ω. Find the potential difference.","A {V} V battery is connected across a resistor. If the current is {I} A, find the resistance."],
    ["11.66","16.25","8.08","12.37"],
    ["C"],
    "Using V = IR: Apply the formula V = IR with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0175', 'Physics', 'Class 11', 'Current electricity', 'Power', 'Hard', 'single_correct',
    [],
    ["59.30","96.40","80.31","111.99"],
    ["C"],
    "Using P = VI = I²R = V²/R: Apply the formula P = VI = I²R = V²/R with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0176', 'Physics', 'Class 11', 'Current electricity', 'Resistivity', 'Medium', 'single_correct',
    ["A current of {I} A flows through a resistor of {R} Ω. Find the potential difference.","A {V} V battery is connected across a resistor. If the current is {I} A, find the resistance."],
    ["79.69","74.79","127.27","50.86"],
    ["C"],
    "Using V = IR: Apply the formula V = IR with the given values.",
    ["Resistivity","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0177', 'Physics', 'Class 11', 'Current electricity', 'Resistivity', 'Medium', 'single_correct',
    [],
    ["13.87","25.64","15.22","14.69"],
    ["B"],
    "Using Parallel: 1/R = 1/R₁ + 1/R₂ + ...: Apply the formula Parallel: 1/R = 1/R₁ + 1/R₂ + ... with the given values.",
    ["Resistivity","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0178', 'Physics', 'Class 11', 'Current electricity', 'Series/Parallel resistors', 'Medium', 'single_correct',
    ["A current of {I} A flows through a resistor of {R} Ω. Find the potential difference.","A {V} V battery is connected across a resistor. If the current is {I} A, find the resistance."],
    ["92.79","98.11","98.98","92.43"],
    ["C"],
    "Using V = IR: Apply the formula V = IR with the given values.",
    ["Series/Parallel resistors","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0179', 'Physics', 'Class 11', 'Current electricity', 'Ohm\'s law', 'Easy', 'single_correct',
    [],
    ["63.25","75.11","58.42","74.58"],
    ["D"],
    "Using Series: R = R₁ + R₂ + ...: Apply the formula Series: R = R₁ + R₂ + ... with the given values.",
    ["Ohm\'s law","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0180', 'Physics', 'Class 11', 'Current electricity', 'Ohm\'s law', 'Medium', 'single_correct',
    [],
    ["39.33","25.62","57.01","38.15"],
    ["C"],
    "Using Parallel: 1/R = 1/R₁ + 1/R₂ + ...: Apply the formula Parallel: 1/R = 1/R₁ + 1/R₂ + ... with the given values.",
    ["Ohm\'s law","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0181', 'Physics', 'Class 11', 'Current electricity', 'Power', 'Easy', 'single_correct',
    [],
    ["18.12","11.46","25.35","36.12"],
    ["B"],
    "Using Parallel: 1/R = 1/R₁ + 1/R₂ + ...: Apply the formula Parallel: 1/R = 1/R₁ + 1/R₂ + ... with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0182', 'Physics', 'Class 11', 'Current electricity', 'Series/Parallel resistors', 'Hard', 'single_correct',
    [],
    ["50.92","55.71","80.76","30.99"],
    ["A"],
    "Using Series: R = R₁ + R₂ + ...: Apply the formula Series: R = R₁ + R₂ + ... with the given values.",
    ["Series/Parallel resistors","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0183', 'Physics', 'Class 11', 'Current electricity', 'Resistivity', 'Easy', 'single_correct',
    [],
    ["59.11","89.57","80.64","75.71"],
    ["C"],
    "Using Parallel: 1/R = 1/R₁ + 1/R₂ + ...: Apply the formula Parallel: 1/R = 1/R₁ + 1/R₂ + ... with the given values.",
    ["Resistivity","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0184', 'Physics', 'Class 11', 'Current electricity', 'Resistivity', 'Hard', 'single_correct',
    [],
    ["98.94","80.60","129.24","191.26"],
    ["A"],
    "Using Parallel: 1/R = 1/R₁ + 1/R₂ + ...: Apply the formula Parallel: 1/R = 1/R₁ + 1/R₂ + ... with the given values.",
    ["Resistivity","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0185', 'Physics', 'Class 11', 'Current electricity', 'Power', 'Medium', 'single_correct',
    [],
    ["88.24","127.22","98.42","77.61"],
    ["A"],
    "Using R = ρL/A: Apply the formula R = ρL/A with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0186', 'Physics', 'Class 11', 'Current electricity', 'Kirchhoff\'s laws', 'Hard', 'single_correct',
    [],
    ["72.63","91.20","105.42","138.99"],
    ["B"],
    "Using R = ρL/A: Apply the formula R = ρL/A with the given values.",
    ["Kirchhoff\'s laws","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0187', 'Physics', 'Class 11', 'Current electricity', 'Power', 'Easy', 'single_correct',
    [],
    ["15.81","9.80","19.90","27.44"],
    ["A"],
    "Using P = VI = I²R = V²/R: Apply the formula P = VI = I²R = V²/R with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0188', 'Physics', 'Class 11', 'Current electricity', 'Kirchhoff\'s laws', 'Medium', 'single_correct',
    [],
    ["26.89","33.32","24.55","16.43"],
    ["A"],
    "Using Parallel: 1/R = 1/R₁ + 1/R₂ + ...: Apply the formula Parallel: 1/R = 1/R₁ + 1/R₂ + ... with the given values.",
    ["Kirchhoff\'s laws","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0189', 'Physics', 'Class 11', 'Current electricity', 'Ohm\'s law', 'Easy', 'single_correct',
    [],
    ["72.42","139.34","111.36","60.08"],
    ["A"],
    "Using R = ρL/A: Apply the formula R = ρL/A with the given values.",
    ["Ohm\'s law","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0190', 'Physics', 'Class 11', 'Current electricity', 'Resistivity', 'Medium', 'single_correct',
    [],
    ["86.22","77.56","122.97","118.89"],
    ["C"],
    "Using Parallel: 1/R = 1/R₁ + 1/R₂ + ...: Apply the formula Parallel: 1/R = 1/R₁ + 1/R₂ + ... with the given values.",
    ["Resistivity","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0191', 'Physics', 'Class 11', 'Current electricity', 'Power', 'Medium', 'single_correct',
    [],
    ["31.20","17.18","48.83","60.65"],
    ["B"],
    "Using R = ρL/A: Apply the formula R = ρL/A with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0192', 'Physics', 'Class 11', 'Current electricity', 'Ohm\'s law', 'Medium', 'single_correct',
    [],
    ["14.74","7.80","21.95","9.73"],
    ["C"],
    "Using Parallel: 1/R = 1/R₁ + 1/R₂ + ...: Apply the formula Parallel: 1/R = 1/R₁ + 1/R₂ + ... with the given values.",
    ["Ohm\'s law","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0193', 'Physics', 'Class 11', 'Current electricity', 'Power', 'Easy', 'single_correct',
    ["A current of {I} A flows through a resistor of {R} Ω. Find the potential difference.","A {V} V battery is connected across a resistor. If the current is {I} A, find the resistance."],
    ["19.50","26.97","26.39","38.77"],
    ["D"],
    "Using V = IR: Apply the formula V = IR with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0194', 'Physics', 'Class 11', 'Current electricity', 'Series/Parallel resistors', 'Medium', 'single_correct',
    [],
    ["94.78","65.55","80.39","186.27"],
    ["C"],
    "Using Series: R = R₁ + R₂ + ...: Apply the formula Series: R = R₁ + R₂ + ... with the given values.",
    ["Series/Parallel resistors","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0195', 'Physics', 'Class 11', 'Current electricity', 'Ohm\'s law', 'Easy', 'single_correct',
    [],
    ["42.52","81.91","27.12","48.69"],
    ["A"],
    "Using Parallel: 1/R = 1/R₁ + 1/R₂ + ...: Apply the formula Parallel: 1/R = 1/R₁ + 1/R₂ + ... with the given values.",
    ["Ohm\'s law","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0196', 'Physics', 'Class 11', 'Current electricity', 'Kirchhoff\'s laws', 'Easy', 'single_correct',
    ["A current of {I} A flows through a resistor of {R} Ω. Find the potential difference.","A {V} V battery is connected across a resistor. If the current is {I} A, find the resistance."],
    ["85.93","61.74","73.12","94.38"],
    ["B"],
    "Using V = IR: Apply the formula V = IR with the given values.",
    ["Kirchhoff\'s laws","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0197', 'Physics', 'Class 11', 'Current electricity', 'Power', 'Easy', 'single_correct',
    [],
    ["42.84","83.69","70.26","84.72"],
    ["C"],
    "Using Series: R = R₁ + R₂ + ...: Apply the formula Series: R = R₁ + R₂ + ... with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0198', 'Physics', 'Class 11', 'Current electricity', 'Power', 'Easy', 'single_correct',
    [],
    ["39.29","34.69","78.39","74.87"],
    ["D"],
    "Using Series: R = R₁ + R₂ + ...: Apply the formula Series: R = R₁ + R₂ + ... with the given values.",
    ["Power","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0199', 'Physics', 'Class 11', 'Current electricity', 'Series/Parallel resistors', 'Hard', 'single_correct',
    [],
    ["13.17","18.40","17.15","20.13"],
    ["D"],
    "Using R = ρL/A: Apply the formula R = ρL/A with the given values.",
    ["Series/Parallel resistors","class 11","physics"]
  );

  q('GEN-PHY-CURRENTELECTRICITY-0200', 'Physics', 'Class 11', 'Current electricity', 'Ohm\'s law', 'Easy', 'single_correct',
    [],
    ["36.75","51.09","36.55","36.52"],
    ["A"],
    "Using Parallel: 1/R = 1/R₁ + 1/R₂ + ...: Apply the formula Parallel: 1/R = 1/R₁ + 1/R₂ + ... with the given values.",
    ["Ohm\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0201', 'Physics', 'Class 11', 'Electrostatics', 'Electric field', 'Medium', 'single_correct',
    [],
    ["64.56","70.57","113.17","45.83"],
    ["B"],
    "Using Parallel plate: C = ε₀A/d: Apply the formula Parallel plate: C = ε₀A/d with the given values.",
    ["Electric field","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0202', 'Physics', 'Class 11', 'Electrostatics', 'Gauss\'s law', 'Medium', 'single_correct',
    [],
    ["56.84","112.15","97.87","38.00"],
    ["A"],
    "Using F = kq₁q₂/r²: Apply the formula F = kq₁q₂/r² with the given values.",
    ["Gauss\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0203', 'Physics', 'Class 11', 'Electrostatics', 'Gauss\'s law', 'Hard', 'single_correct',
    [],
    ["30.75","36.60","33.42","21.21"],
    ["C"],
    "Using Parallel plate: C = ε₀A/d: Apply the formula Parallel plate: C = ε₀A/d with the given values.",
    ["Gauss\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0204', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    [],
    ["75.77","107.60","67.00","54.40"],
    ["D"],
    "Using V = kq/r: Apply the formula V = kq/r with the given values.",
    ["Capacitance","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0205', 'Physics', 'Class 11', 'Electrostatics', 'Electric potential', 'Hard', 'single_correct',
    [],
    ["34.92","22.85","64.88","66.19"],
    ["A"],
    "Using E = kq/r²: Apply the formula E = kq/r² with the given values.",
    ["Electric potential","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0206', 'Physics', 'Class 11', 'Electrostatics', 'Coulomb\'s law', 'Easy', 'single_correct',
    [],
    ["77.00","65.25","91.31","85.46"],
    ["C"],
    "Using Parallel plate: C = ε₀A/d: Apply the formula Parallel plate: C = ε₀A/d with the given values.",
    ["Coulomb\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0207', 'Physics', 'Class 11', 'Electrostatics', 'Electric field', 'Easy', 'single_correct',
    [],
    ["28.04","42.76","55.12","53.86"],
    ["D"],
    "Using V = kq/r: Apply the formula V = kq/r with the given values.",
    ["Electric field","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0208', 'Physics', 'Class 11', 'Electrostatics', 'Gauss\'s law', 'Hard', 'single_correct',
    [],
    ["93.13","159.33","85.37","87.11"],
    ["A"],
    "Using V = kq/r: Apply the formula V = kq/r with the given values.",
    ["Gauss\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0209', 'Physics', 'Class 11', 'Electrostatics', 'Coulomb\'s law', 'Easy', 'single_correct',
    [],
    ["9.83","18.21","4.93","7.09"],
    ["A"],
    "Using Parallel plate: C = ε₀A/d: Apply the formula Parallel plate: C = ε₀A/d with the given values.",
    ["Coulomb\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0210', 'Physics', 'Class 11', 'Electrostatics', 'Coulomb\'s law', 'Hard', 'single_correct',
    [],
    ["19.91","11.54","13.97","35.93"],
    ["B"],
    "Using F = kq₁q₂/r²: Apply the formula F = kq₁q₂/r² with the given values.",
    ["Coulomb\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0211', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    [],
    ["56.90","75.94","42.71","97.16"],
    ["C"],
    "Using Energy = ½CV² = ½QV = Q²/2C: Apply the formula Energy = ½CV² = ½QV = Q²/2C with the given values.",
    ["Capacitance","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0212', 'Physics', 'Class 11', 'Electrostatics', 'Electric potential', 'Hard', 'single_correct',
    [],
    ["27.12","19.41","27.37","35.13"],
    ["A"],
    "Using V = kq/r: Apply the formula V = kq/r with the given values.",
    ["Electric potential","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0213', 'Physics', 'Class 11', 'Electrostatics', 'Coulomb\'s law', 'Medium', 'single_correct',
    [],
    ["20.41","27.75","17.88","33.25"],
    ["C"],
    "Using Energy = ½CV² = ½QV = Q²/2C: Apply the formula Energy = ½CV² = ½QV = Q²/2C with the given values.",
    ["Coulomb\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0214', 'Physics', 'Class 11', 'Electrostatics', 'Electric potential', 'Easy', 'single_correct',
    [],
    ["65.11","62.24","42.86","54.13"],
    ["B"],
    "Using C = Q/V: Apply the formula C = Q/V with the given values.",
    ["Electric potential","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0215', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    [],
    ["66.48","130.13","109.12","59.19"],
    ["D"],
    "Using V = kq/r: Apply the formula V = kq/r with the given values.",
    ["Capacitance","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0216', 'Physics', 'Class 11', 'Electrostatics', 'Electric potential', 'Easy', 'single_correct',
    [],
    ["82.26","79.74","121.11","135.37"],
    ["C"],
    "Using F = kq₁q₂/r²: Apply the formula F = kq₁q₂/r² with the given values.",
    ["Electric potential","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0217', 'Physics', 'Class 11', 'Electrostatics', 'Electric potential', 'Easy', 'single_correct',
    [],
    ["13.56","25.71","7.98","13.04"],
    ["A"],
    "Using Parallel plate: C = ε₀A/d: Apply the formula Parallel plate: C = ε₀A/d with the given values.",
    ["Electric potential","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0218', 'Physics', 'Class 11', 'Electrostatics', 'Electric potential', 'Easy', 'single_correct',
    [],
    ["5.15","4.31","10.17","6.01"],
    ["B"],
    "Using Parallel plate: C = ε₀A/d: Apply the formula Parallel plate: C = ε₀A/d with the given values.",
    ["Electric potential","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0219', 'Physics', 'Class 11', 'Electrostatics', 'Gauss\'s law', 'Hard', 'single_correct',
    [],
    ["55.10","54.34","32.86","74.72"],
    ["D"],
    "Using Energy = ½CV² = ½QV = Q²/2C: Apply the formula Energy = ½CV² = ½QV = Q²/2C with the given values.",
    ["Gauss\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0220', 'Physics', 'Class 11', 'Electrostatics', 'Coulomb\'s law', 'Hard', 'single_correct',
    [],
    ["47.70","89.17","63.91","91.76"],
    ["D"],
    "Using F = kq₁q₂/r²: Apply the formula F = kq₁q₂/r² with the given values.",
    ["Coulomb\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0221', 'Physics', 'Class 11', 'Electrostatics', 'Gauss\'s law', 'Medium', 'single_correct',
    [],
    ["25.03","34.53","38.55","47.47"],
    ["C"],
    "Using Energy = ½CV² = ½QV = Q²/2C: Apply the formula Energy = ½CV² = ½QV = Q²/2C with the given values.",
    ["Gauss\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0222', 'Physics', 'Class 11', 'Electrostatics', 'Gauss\'s law', 'Medium', 'single_correct',
    [],
    ["37.74","40.25","61.08","64.85"],
    ["D"],
    "Using Parallel plate: C = ε₀A/d: Apply the formula Parallel plate: C = ε₀A/d with the given values.",
    ["Gauss\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0223', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    [],
    ["81.67","94.35","41.89","80.46"],
    ["D"],
    "Using E = kq/r²: Apply the formula E = kq/r² with the given values.",
    ["Capacitance","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0224', 'Physics', 'Class 11', 'Electrostatics', 'Gauss\'s law', 'Medium', 'single_correct',
    [],
    ["88.70","149.32","100.63","158.45"],
    ["D"],
    "Using Energy = ½CV² = ½QV = Q²/2C: Apply the formula Energy = ½CV² = ½QV = Q²/2C with the given values.",
    ["Gauss\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0225', 'Physics', 'Class 11', 'Electrostatics', 'Gauss\'s law', 'Easy', 'single_correct',
    [],
    ["93.17","63.73","77.43","100.30"],
    ["C"],
    "Using Energy = ½CV² = ½QV = Q²/2C: Apply the formula Energy = ½CV² = ½QV = Q²/2C with the given values.",
    ["Gauss\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0226', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    [],
    ["65.75","44.63","38.92","119.94"],
    ["B"],
    "Using F = kq₁q₂/r²: Apply the formula F = kq₁q₂/r² with the given values.",
    ["Capacitance","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0227', 'Physics', 'Class 11', 'Electrostatics', 'Electric field', 'Medium', 'single_correct',
    [],
    ["68.52","114.41","54.44","121.45"],
    ["C"],
    "Using V = kq/r: Apply the formula V = kq/r with the given values.",
    ["Electric field","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0228', 'Physics', 'Class 11', 'Electrostatics', 'Coulomb\'s law', 'Medium', 'single_correct',
    [],
    ["80.99","137.08","79.82","105.15"],
    ["B"],
    "Using Energy = ½CV² = ½QV = Q²/2C: Apply the formula Energy = ½CV² = ½QV = Q²/2C with the given values.",
    ["Coulomb\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0229', 'Physics', 'Class 11', 'Electrostatics', 'Coulomb\'s law', 'Medium', 'single_correct',
    [],
    ["62.62","99.53","120.79","52.40"],
    ["C"],
    "Using E = kq/r²: Apply the formula E = kq/r² with the given values.",
    ["Coulomb\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0230', 'Physics', 'Class 11', 'Electrostatics', 'Gauss\'s law', 'Medium', 'single_correct',
    [],
    ["12.09","17.42","7.37","22.92"],
    ["A"],
    "Using C = Q/V: Apply the formula C = Q/V with the given values.",
    ["Gauss\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0231', 'Physics', 'Class 11', 'Electrostatics', 'Electric field', 'Medium', 'single_correct',
    [],
    ["97.21","144.06","91.84","76.01"],
    ["B"],
    "Using Energy = ½CV² = ½QV = Q²/2C: Apply the formula Energy = ½CV² = ½QV = Q²/2C with the given values.",
    ["Electric field","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0232', 'Physics', 'Class 11', 'Electrostatics', 'Electric field', 'Hard', 'single_correct',
    [],
    ["28.72","18.42","38.17","25.69"],
    ["B"],
    "Using C = Q/V: Apply the formula C = Q/V with the given values.",
    ["Electric field","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0233', 'Physics', 'Class 11', 'Electrostatics', 'Gauss\'s law', 'Easy', 'single_correct',
    [],
    ["91.96","161.65","115.09","172.03"],
    ["D"],
    "Using Energy = ½CV² = ½QV = Q²/2C: Apply the formula Energy = ½CV² = ½QV = Q²/2C with the given values.",
    ["Gauss\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0234', 'Physics', 'Class 11', 'Electrostatics', 'Coulomb\'s law', 'Hard', 'single_correct',
    [],
    ["11.35","14.95","13.40","13.12"],
    ["D"],
    "Using Energy = ½CV² = ½QV = Q²/2C: Apply the formula Energy = ½CV² = ½QV = Q²/2C with the given values.",
    ["Coulomb\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0235', 'Physics', 'Class 11', 'Electrostatics', 'Electric potential', 'Hard', 'single_correct',
    [],
    ["5.62","5.65","8.17","7.35"],
    ["D"],
    "Using C = Q/V: Apply the formula C = Q/V with the given values.",
    ["Electric potential","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0236', 'Physics', 'Class 11', 'Electrostatics', 'Electric potential', 'Easy', 'single_correct',
    [],
    ["87.94","82.80","54.32","95.45"],
    ["A"],
    "Using F = kq₁q₂/r²: Apply the formula F = kq₁q₂/r² with the given values.",
    ["Electric potential","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0237', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Hard', 'single_correct',
    [],
    ["86.65","77.54","121.15","124.95"],
    ["D"],
    "Using C = Q/V: Apply the formula C = Q/V with the given values.",
    ["Capacitance","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0238', 'Physics', 'Class 11', 'Electrostatics', 'Electric potential', 'Easy', 'single_correct',
    [],
    ["60.91","61.51","41.61","81.57"],
    ["B"],
    "Using V = kq/r: Apply the formula V = kq/r with the given values.",
    ["Electric potential","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0239', 'Physics', 'Class 11', 'Electrostatics', 'Electric field', 'Medium', 'single_correct',
    [],
    ["79.16","82.22","120.00","50.03"],
    ["C"],
    "Using C = Q/V: Apply the formula C = Q/V with the given values.",
    ["Electric field","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0240', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    [],
    ["82.85","107.68","67.79","100.78"],
    ["C"],
    "Using C = Q/V: Apply the formula C = Q/V with the given values.",
    ["Capacitance","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0241', 'Physics', 'Class 11', 'Electrostatics', 'Gauss\'s law', 'Hard', 'single_correct',
    [],
    ["78.22","75.22","136.16","44.21"],
    ["C"],
    "Using F = kq₁q₂/r²: Apply the formula F = kq₁q₂/r² with the given values.",
    ["Gauss\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0242', 'Physics', 'Class 11', 'Electrostatics', 'Electric field', 'Hard', 'single_correct',
    [],
    ["15.63","19.43","16.02","17.78"],
    ["B"],
    "Using C = Q/V: Apply the formula C = Q/V with the given values.",
    ["Electric field","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0243', 'Physics', 'Class 11', 'Electrostatics', 'Electric field', 'Medium', 'single_correct',
    [],
    ["92.76","115.49","168.40","56.30"],
    ["D"],
    "Using Parallel plate: C = ε₀A/d: Apply the formula Parallel plate: C = ε₀A/d with the given values.",
    ["Electric field","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0244', 'Physics', 'Class 11', 'Electrostatics', 'Gauss\'s law', 'Easy', 'single_correct',
    [],
    ["77.71","135.47","149.95","129.42"],
    ["A"],
    "Using E = kq/r²: Apply the formula E = kq/r² with the given values.",
    ["Gauss\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0245', 'Physics', 'Class 11', 'Electrostatics', 'Electric potential', 'Easy', 'single_correct',
    [],
    ["48.51","83.31","91.77","49.25"],
    ["D"],
    "Using F = kq₁q₂/r²: Apply the formula F = kq₁q₂/r² with the given values.",
    ["Electric potential","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0246', 'Physics', 'Class 11', 'Electrostatics', 'Electric potential', 'Medium', 'single_correct',
    [],
    ["28.92","43.46","19.88","22.31"],
    ["B"],
    "Using Parallel plate: C = ε₀A/d: Apply the formula Parallel plate: C = ε₀A/d with the given values.",
    ["Electric potential","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0247', 'Physics', 'Class 11', 'Electrostatics', 'Electric potential', 'Easy', 'single_correct',
    [],
    ["73.33","46.69","136.82","69.96"],
    ["C"],
    "Using C = Q/V: Apply the formula C = Q/V with the given values.",
    ["Electric potential","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0248', 'Physics', 'Class 11', 'Electrostatics', 'Capacitance', 'Medium', 'single_correct',
    [],
    ["16.58","24.64","12.89","19.54"],
    ["A"],
    "Using Parallel plate: C = ε₀A/d: Apply the formula Parallel plate: C = ε₀A/d with the given values.",
    ["Capacitance","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0249', 'Physics', 'Class 11', 'Electrostatics', 'Coulomb\'s law', 'Easy', 'single_correct',
    [],
    ["52.33","69.82","63.36","78.88"],
    ["A"],
    "Using V = kq/r: Apply the formula V = kq/r with the given values.",
    ["Coulomb\'s law","class 11","physics"]
  );

  q('GEN-PHY-ELECTROSTATICS-0250', 'Physics', 'Class 11', 'Electrostatics', 'Electric potential', 'Medium', 'single_correct',
    [],
    ["82.02","83.99","62.68","124.61"],
    ["D"],
    "Using Parallel plate: C = ε₀A/d: Apply the formula Parallel plate: C = ε₀A/d with the given values.",
    ["Electric potential","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0251', 'Physics', 'Class 11', 'Optics', 'Total internal reflection', 'Medium', 'single_correct',
    [],
    ["32.95","34.75","44.73","62.02"],
    ["B"],
    "Using Lens maker: 1/f = (n-1)(1/R₁ - 1/R₂): Apply the formula Lens maker: 1/f = (n-1)(1/R₁ - 1/R₂) with the given values.",
    ["Total internal reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0252', 'Physics', 'Class 11', 'Optics', 'Refraction', 'Hard', 'single_correct',
    [],
    ["96.64","65.70","99.67","85.08"],
    ["B"],
    "Using m = v/u = h'/h: Apply the formula m = v/u = h'/h with the given values.",
    ["Refraction","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0253', 'Physics', 'Class 11', 'Optics', 'Refraction', 'Medium', 'single_correct',
    [],
    ["65.66","53.96","116.23","112.41"],
    ["D"],
    "Using 1/f = 1/v + 1/u: Apply the formula 1/f = 1/v + 1/u with the given values.",
    ["Refraction","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0254', 'Physics', 'Class 11', 'Optics', 'Reflection', 'Hard', 'single_correct',
    [],
    ["72.43","94.86","129.41","96.66"],
    ["A"],
    "Using 1/f = 1/v + 1/u: Apply the formula 1/f = 1/v + 1/u with the given values.",
    ["Reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0255', 'Physics', 'Class 11', 'Optics', 'Reflection', 'Hard', 'single_correct',
    [],
    ["71.07","102.23","114.66","53.80"],
    ["C"],
    "Using n₁sinθ₁ = n₂sinθ₂: Apply the formula n₁sinθ₁ = n₂sinθ₂ with the given values.",
    ["Reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0256', 'Physics', 'Class 11', 'Optics', 'Mirror formula', 'Easy', 'single_correct',
    [],
    ["87.57","125.42","140.53","136.14"],
    ["C"],
    "Using 1/f = 1/v + 1/u: Apply the formula 1/f = 1/v + 1/u with the given values.",
    ["Mirror formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0257', 'Physics', 'Class 11', 'Optics', 'Reflection', 'Hard', 'single_correct',
    [],
    ["57.54","89.22","51.58","98.23"],
    ["A"],
    "Using n₁sinθ₁ = n₂sinθ₂: Apply the formula n₁sinθ₁ = n₂sinθ₂ with the given values.",
    ["Reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0258', 'Physics', 'Class 11', 'Optics', 'Reflection', 'Hard', 'single_correct',
    [],
    ["32.21","31.61","40.91","56.35"],
    ["C"],
    "Using 1/f = 1/v + 1/u: Apply the formula 1/f = 1/v + 1/u with the given values.",
    ["Reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0259', 'Physics', 'Class 11', 'Optics', 'Refraction', 'Easy', 'single_correct',
    [],
    ["78.27","143.44","96.85","43.24"],
    ["B"],
    "Using Critical angle: sinθc = n₂/n₁: Apply the formula Critical angle: sinθc = n₂/n₁ with the given values.",
    ["Refraction","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0260', 'Physics', 'Class 11', 'Optics', 'Total internal reflection', 'Easy', 'single_correct',
    [],
    ["23.72","42.49","21.27","17.93"],
    ["B"],
    "Using Critical angle: sinθc = n₂/n₁: Apply the formula Critical angle: sinθc = n₂/n₁ with the given values.",
    ["Total internal reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0261', 'Physics', 'Class 11', 'Optics', 'Total internal reflection', 'Easy', 'single_correct',
    [],
    ["24.67","45.28","47.81","31.88"],
    ["A"],
    "Using m = v/u = h'/h: Apply the formula m = v/u = h'/h with the given values.",
    ["Total internal reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0262', 'Physics', 'Class 11', 'Optics', 'Reflection', 'Hard', 'single_correct',
    [],
    ["91.96","94.80","105.11","142.41"],
    ["B"],
    "Using n₁sinθ₁ = n₂sinθ₂: Apply the formula n₁sinθ₁ = n₂sinθ₂ with the given values.",
    ["Reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0263', 'Physics', 'Class 11', 'Optics', 'Lens formula', 'Hard', 'single_correct',
    [],
    ["48.01","60.94","68.42","39.99"],
    ["B"],
    "Using n₁sinθ₁ = n₂sinθ₂: Apply the formula n₁sinθ₁ = n₂sinθ₂ with the given values.",
    ["Lens formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0264', 'Physics', 'Class 11', 'Optics', 'Total internal reflection', 'Easy', 'single_correct',
    [],
    ["35.82","19.72","18.59","55.76"],
    ["C"],
    "Using Lens maker: 1/f = (n-1)(1/R₁ - 1/R₂): Apply the formula Lens maker: 1/f = (n-1)(1/R₁ - 1/R₂) with the given values.",
    ["Total internal reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0265', 'Physics', 'Class 11', 'Optics', 'Mirror formula', 'Medium', 'single_correct',
    [],
    ["27.86","41.63","23.34","46.80"],
    ["A"],
    "Using n₁sinθ₁ = n₂sinθ₂: Apply the formula n₁sinθ₁ = n₂sinθ₂ with the given values.",
    ["Mirror formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0266', 'Physics', 'Class 11', 'Optics', 'Mirror formula', 'Easy', 'single_correct',
    [],
    ["35.28","36.47","68.78","35.48"],
    ["B"],
    "Using m = v/u = h'/h: Apply the formula m = v/u = h'/h with the given values.",
    ["Mirror formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0267', 'Physics', 'Class 11', 'Optics', 'Lens formula', 'Easy', 'single_correct',
    [],
    ["78.52","144.76","47.26","88.20"],
    ["C"],
    "Using m = v/u = h'/h: Apply the formula m = v/u = h'/h with the given values.",
    ["Lens formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0268', 'Physics', 'Class 11', 'Optics', 'Lens formula', 'Hard', 'single_correct',
    [],
    ["15.28","13.00","22.31","18.78"],
    ["D"],
    "Using n₁sinθ₁ = n₂sinθ₂: Apply the formula n₁sinθ₁ = n₂sinθ₂ with the given values.",
    ["Lens formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0269', 'Physics', 'Class 11', 'Optics', 'Lens formula', 'Medium', 'single_correct',
    [],
    ["70.43","104.96","122.27","126.77"],
    ["B"],
    "Using n₁sinθ₁ = n₂sinθ₂: Apply the formula n₁sinθ₁ = n₂sinθ₂ with the given values.",
    ["Lens formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0270', 'Physics', 'Class 11', 'Optics', 'Lens formula', 'Medium', 'single_correct',
    [],
    ["3.75","2.87","2.98","2.19"],
    ["D"],
    "Using 1/f = 1/v + 1/u: Apply the formula 1/f = 1/v + 1/u with the given values.",
    ["Lens formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0271', 'Physics', 'Class 11', 'Optics', 'Total internal reflection', 'Hard', 'single_correct',
    [],
    ["45.16","44.48","24.99","24.09"],
    ["B"],
    "Using 1/f = 1/v + 1/u: Apply the formula 1/f = 1/v + 1/u with the given values.",
    ["Total internal reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0272', 'Physics', 'Class 11', 'Optics', 'Lens formula', 'Medium', 'single_correct',
    [],
    ["36.41","33.63","37.35","67.09"],
    ["C"],
    "Using Lens maker: 1/f = (n-1)(1/R₁ - 1/R₂): Apply the formula Lens maker: 1/f = (n-1)(1/R₁ - 1/R₂) with the given values.",
    ["Lens formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0273', 'Physics', 'Class 11', 'Optics', 'Total internal reflection', 'Hard', 'single_correct',
    [],
    ["25.89","20.08","28.41","18.88"],
    ["D"],
    "Using Critical angle: sinθc = n₂/n₁: Apply the formula Critical angle: sinθc = n₂/n₁ with the given values.",
    ["Total internal reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0274', 'Physics', 'Class 11', 'Optics', 'Total internal reflection', 'Easy', 'single_correct',
    [],
    ["73.74","57.52","77.98","139.85"],
    ["B"],
    "Using Lens maker: 1/f = (n-1)(1/R₁ - 1/R₂): Apply the formula Lens maker: 1/f = (n-1)(1/R₁ - 1/R₂) with the given values.",
    ["Total internal reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0275', 'Physics', 'Class 11', 'Optics', 'Total internal reflection', 'Easy', 'single_correct',
    [],
    ["6.28","8.82","11.13","5.64"],
    ["B"],
    "Using Critical angle: sinθc = n₂/n₁: Apply the formula Critical angle: sinθc = n₂/n₁ with the given values.",
    ["Total internal reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0276', 'Physics', 'Class 11', 'Optics', 'Refraction', 'Medium', 'single_correct',
    [],
    ["10.89","21.23","6.83","20.99"],
    ["B"],
    "Using n₁sinθ₁ = n₂sinθ₂: Apply the formula n₁sinθ₁ = n₂sinθ₂ with the given values.",
    ["Refraction","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0277', 'Physics', 'Class 11', 'Optics', 'Lens formula', 'Hard', 'single_correct',
    [],
    ["2.56","4.72","1.46","3.62"],
    ["B"],
    "Using m = v/u = h'/h: Apply the formula m = v/u = h'/h with the given values.",
    ["Lens formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0278', 'Physics', 'Class 11', 'Optics', 'Total internal reflection', 'Hard', 'single_correct',
    [],
    ["32.36","37.54","48.77","37.25"],
    ["D"],
    "Using Critical angle: sinθc = n₂/n₁: Apply the formula Critical angle: sinθc = n₂/n₁ with the given values.",
    ["Total internal reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0279', 'Physics', 'Class 11', 'Optics', 'Reflection', 'Easy', 'single_correct',
    [],
    ["63.40","114.51","66.89","104.72"],
    ["A"],
    "Using m = v/u = h'/h: Apply the formula m = v/u = h'/h with the given values.",
    ["Reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0280', 'Physics', 'Class 11', 'Optics', 'Mirror formula', 'Hard', 'single_correct',
    [],
    ["41.37","22.43","41.93","60.76"],
    ["A"],
    "Using 1/f = 1/v + 1/u: Apply the formula 1/f = 1/v + 1/u with the given values.",
    ["Mirror formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0281', 'Physics', 'Class 11', 'Optics', 'Total internal reflection', 'Easy', 'single_correct',
    [],
    ["9.49","16.23","16.00","16.13"],
    ["C"],
    "Using Lens maker: 1/f = (n-1)(1/R₁ - 1/R₂): Apply the formula Lens maker: 1/f = (n-1)(1/R₁ - 1/R₂) with the given values.",
    ["Total internal reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0282', 'Physics', 'Class 11', 'Optics', 'Reflection', 'Easy', 'single_correct',
    [],
    ["4.81","4.29","4.09","3.41"],
    ["B"],
    "Using 1/f = 1/v + 1/u: Apply the formula 1/f = 1/v + 1/u with the given values.",
    ["Reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0283', 'Physics', 'Class 11', 'Optics', 'Lens formula', 'Medium', 'single_correct',
    [],
    ["42.66","45.04","64.18","40.97"],
    ["B"],
    "Using n₁sinθ₁ = n₂sinθ₂: Apply the formula n₁sinθ₁ = n₂sinθ₂ with the given values.",
    ["Lens formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0284', 'Physics', 'Class 11', 'Optics', 'Refraction', 'Medium', 'single_correct',
    [],
    ["73.88","132.01","126.06","55.09"],
    ["C"],
    "Using Critical angle: sinθc = n₂/n₁: Apply the formula Critical angle: sinθc = n₂/n₁ with the given values.",
    ["Refraction","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0285', 'Physics', 'Class 11', 'Optics', 'Mirror formula', 'Easy', 'single_correct',
    [],
    ["90.71","136.27","97.79","111.81"],
    ["A"],
    "Using m = v/u = h'/h: Apply the formula m = v/u = h'/h with the given values.",
    ["Mirror formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0286', 'Physics', 'Class 11', 'Optics', 'Total internal reflection', 'Medium', 'single_correct',
    [],
    ["98.10","81.61","170.75","88.39"],
    ["C"],
    "Using n₁sinθ₁ = n₂sinθ₂: Apply the formula n₁sinθ₁ = n₂sinθ₂ with the given values.",
    ["Total internal reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0287', 'Physics', 'Class 11', 'Optics', 'Refraction', 'Easy', 'single_correct',
    [],
    ["6.42","10.95","8.36","10.23"],
    ["A"],
    "Using n₁sinθ₁ = n₂sinθ₂: Apply the formula n₁sinθ₁ = n₂sinθ₂ with the given values.",
    ["Refraction","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0288', 'Physics', 'Class 11', 'Optics', 'Lens formula', 'Hard', 'single_correct',
    [],
    ["52.45","37.33","70.74","103.51"],
    ["B"],
    "Using Critical angle: sinθc = n₂/n₁: Apply the formula Critical angle: sinθc = n₂/n₁ with the given values.",
    ["Lens formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0289', 'Physics', 'Class 11', 'Optics', 'Mirror formula', 'Hard', 'single_correct',
    [],
    ["47.72","74.70","25.19","56.05"],
    ["B"],
    "Using Lens maker: 1/f = (n-1)(1/R₁ - 1/R₂): Apply the formula Lens maker: 1/f = (n-1)(1/R₁ - 1/R₂) with the given values.",
    ["Mirror formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0290', 'Physics', 'Class 11', 'Optics', 'Reflection', 'Hard', 'single_correct',
    [],
    ["91.31","145.33","148.45","124.06"],
    ["B"],
    "Using 1/f = 1/v + 1/u: Apply the formula 1/f = 1/v + 1/u with the given values.",
    ["Reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0291', 'Physics', 'Class 11', 'Optics', 'Reflection', 'Easy', 'single_correct',
    [],
    ["35.84","62.67","18.85","70.80"],
    ["B"],
    "Using m = v/u = h'/h: Apply the formula m = v/u = h'/h with the given values.",
    ["Reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0292', 'Physics', 'Class 11', 'Optics', 'Refraction', 'Hard', 'single_correct',
    [],
    ["92.36","87.32","121.85","167.18"],
    ["A"],
    "Using 1/f = 1/v + 1/u: Apply the formula 1/f = 1/v + 1/u with the given values.",
    ["Refraction","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0293', 'Physics', 'Class 11', 'Optics', 'Lens formula', 'Hard', 'single_correct',
    [],
    ["28.19","32.17","35.22","50.79"],
    ["A"],
    "Using Lens maker: 1/f = (n-1)(1/R₁ - 1/R₂): Apply the formula Lens maker: 1/f = (n-1)(1/R₁ - 1/R₂) with the given values.",
    ["Lens formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0294', 'Physics', 'Class 11', 'Optics', 'Mirror formula', 'Easy', 'single_correct',
    [],
    ["93.49","123.09","55.43","62.82"],
    ["C"],
    "Using Critical angle: sinθc = n₂/n₁: Apply the formula Critical angle: sinθc = n₂/n₁ with the given values.",
    ["Mirror formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0295', 'Physics', 'Class 11', 'Optics', 'Reflection', 'Easy', 'single_correct',
    [],
    ["94.31","124.45","109.03","167.88"],
    ["D"],
    "Using m = v/u = h'/h: Apply the formula m = v/u = h'/h with the given values.",
    ["Reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0296', 'Physics', 'Class 11', 'Optics', 'Mirror formula', 'Easy', 'single_correct',
    [],
    ["90.54","60.23","123.27","136.38"],
    ["C"],
    "Using Critical angle: sinθc = n₂/n₁: Apply the formula Critical angle: sinθc = n₂/n₁ with the given values.",
    ["Mirror formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0297', 'Physics', 'Class 11', 'Optics', 'Reflection', 'Easy', 'single_correct',
    [],
    ["6.31","8.32","5.01","3.58"],
    ["D"],
    "Using m = v/u = h'/h: Apply the formula m = v/u = h'/h with the given values.",
    ["Reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0298', 'Physics', 'Class 11', 'Optics', 'Reflection', 'Medium', 'single_correct',
    [],
    ["26.69","28.51","33.11","19.65"],
    ["B"],
    "Using Critical angle: sinθc = n₂/n₁: Apply the formula Critical angle: sinθc = n₂/n₁ with the given values.",
    ["Reflection","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0299', 'Physics', 'Class 11', 'Optics', 'Lens formula', 'Hard', 'single_correct',
    [],
    ["73.45","88.52","74.36","48.25"],
    ["C"],
    "Using m = v/u = h'/h: Apply the formula m = v/u = h'/h with the given values.",
    ["Lens formula","class 11","physics"]
  );

  q('GEN-PHY-OPTICS-0300', 'Physics', 'Class 11', 'Optics', 'Reflection', 'Hard', 'single_correct',
    [],
    ["57.95","45.98","61.78","29.50"],
    ["A"],
    "Using n₁sinθ₁ = n₂sinθ₂: Apply the formula n₁sinθ₁ = n₂sinθ₂ with the given values.",
    ["Reflection","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0301', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Biot-Savart law', 'Medium', 'single_correct',
    [],
    ["25.35","20.26","19.38","49.14"],
    ["D"],
    "Using B = μ₀I/2πr: Apply the formula B = μ₀I/2πr with the given values.",
    ["Biot-Savart law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0302', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Biot-Savart law', 'Medium', 'single_correct',
    [],
    ["38.07","32.91","35.21","28.68"],
    ["A"],
    "Using F = BIl sinθ: Apply the formula F = BIl sinθ with the given values.",
    ["Biot-Savart law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0303', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Biot-Savart law', 'Medium', 'single_correct',
    [],
    ["94.21","110.47","147.16","54.87"],
    ["B"],
    "Using B = μ₀I/2πr: Apply the formula B = μ₀I/2πr with the given values.",
    ["Biot-Savart law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0304', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Biot-Savart law', 'Hard', 'single_correct',
    [],
    ["65.48","61.38","42.38","40.50"],
    ["D"],
    "Using τ = mB sinθ: Apply the formula τ = mB sinθ with the given values.",
    ["Biot-Savart law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0305', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Ampere\'s law', 'Hard', 'single_correct',
    [],
    ["51.26","81.33","102.51","80.93"],
    ["D"],
    "Using τ = mB sinθ: Apply the formula τ = mB sinθ with the given values.",
    ["Ampere\'s law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0306', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on moving charge', 'Medium', 'single_correct',
    [],
    ["50.60","49.22","47.15","46.30"],
    ["D"],
    "Using B = μ₀nI (solenoid): Apply the formula B = μ₀nI (solenoid) with the given values.",
    ["Force on moving charge","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0307', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on current', 'Easy', 'single_correct',
    [],
    ["78.72","126.58","125.58","87.84"],
    ["D"],
    "Using B = μ₀nI (solenoid): Apply the formula B = μ₀nI (solenoid) with the given values.",
    ["Force on current","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0308', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Ampere\'s law', 'Medium', 'single_correct',
    [],
    ["40.57","39.27","71.93","80.23"],
    ["B"],
    "Using F = BIl sinθ: Apply the formula F = BIl sinθ with the given values.",
    ["Ampere\'s law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0309', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Biot-Savart law', 'Easy', 'single_correct',
    ["A charge of {q} C moves at {v} m/s perpendicular to a magnetic field of {B} T. Find the force.","A charge {q} C moving at {v} m/s at angle {θ}° to a field {B} T experiences force {F} N. Find {θ}."],
    ["29.65","44.23","25.54","53.18"],
    ["D"],
    "Using F = qvB sinθ: Apply the formula F = qvB sinθ with the given values.",
    ["Biot-Savart law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0310', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Ampere\'s law', 'Medium', 'single_correct',
    [],
    ["69.09","89.76","79.77","76.27"],
    ["D"],
    "Using B = μ₀nI (solenoid): Apply the formula B = μ₀nI (solenoid) with the given values.",
    ["Ampere\'s law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0311', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on current', 'Hard', 'single_correct',
    [],
    ["17.73","13.03","22.75","20.01"],
    ["D"],
    "Using τ = mB sinθ: Apply the formula τ = mB sinθ with the given values.",
    ["Force on current","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0312', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on current', 'Easy', 'single_correct',
    ["A charge of {q} C moves at {v} m/s perpendicular to a magnetic field of {B} T. Find the force.","A charge {q} C moving at {v} m/s at angle {θ}° to a field {B} T experiences force {F} N. Find {θ}."],
    ["95.00","161.69","109.75","90.58"],
    ["C"],
    "Using F = qvB sinθ: Apply the formula F = qvB sinθ with the given values.",
    ["Force on current","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0313', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on current', 'Easy', 'single_correct',
    ["A charge of {q} C moves at {v} m/s perpendicular to a magnetic field of {B} T. Find the force.","A charge {q} C moving at {v} m/s at angle {θ}° to a field {B} T experiences force {F} N. Find {θ}."],
    ["59.29","108.16","97.21","114.29"],
    ["C"],
    "Using F = qvB sinθ: Apply the formula F = qvB sinθ with the given values.",
    ["Force on current","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0314', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on current', 'Easy', 'single_correct',
    [],
    ["76.20","51.27","40.77","115.44"],
    ["B"],
    "Using B = μ₀nI (solenoid): Apply the formula B = μ₀nI (solenoid) with the given values.",
    ["Force on current","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0315', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Ampere\'s law', 'Hard', 'single_correct',
    [],
    ["59.09","31.46","51.38","74.92"],
    ["D"],
    "Using F = BIl sinθ: Apply the formula F = BIl sinθ with the given values.",
    ["Ampere\'s law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0316', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Biot-Savart law', 'Medium', 'single_correct',
    ["A charge of {q} C moves at {v} m/s perpendicular to a magnetic field of {B} T. Find the force.","A charge {q} C moving at {v} m/s at angle {θ}° to a field {B} T experiences force {F} N. Find {θ}."],
    ["36.41","34.50","71.28","26.11"],
    ["A"],
    "Using F = qvB sinθ: Apply the formula F = qvB sinθ with the given values.",
    ["Biot-Savart law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0317', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on current', 'Hard', 'single_correct',
    [],
    ["85.91","48.65","166.33","130.51"],
    ["D"],
    "Using F = BIl sinθ: Apply the formula F = BIl sinθ with the given values.",
    ["Force on current","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0318', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on moving charge', 'Medium', 'single_correct',
    [],
    ["98.17","169.10","179.37","72.20"],
    ["D"],
    "Using B = μ₀nI (solenoid): Apply the formula B = μ₀nI (solenoid) with the given values.",
    ["Force on moving charge","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0319', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on moving charge', 'Easy', 'single_correct',
    ["A charge of {q} C moves at {v} m/s perpendicular to a magnetic field of {B} T. Find the force.","A charge {q} C moving at {v} m/s at angle {θ}° to a field {B} T experiences force {F} N. Find {θ}."],
    ["94.30","92.94","121.96","125.02"],
    ["C"],
    "Using F = qvB sinθ: Apply the formula F = qvB sinθ with the given values.",
    ["Force on moving charge","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0320', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic moment', 'Medium', 'single_correct',
    [],
    ["11.37","7.18","21.73","10.58"],
    ["C"],
    "Using τ = mB sinθ: Apply the formula τ = mB sinθ with the given values.",
    ["Magnetic moment","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0321', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on moving charge', 'Medium', 'single_correct',
    [],
    ["17.81","18.71","15.65","23.35"],
    ["A"],
    "Using F = BIl sinθ: Apply the formula F = BIl sinθ with the given values.",
    ["Force on moving charge","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0322', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Ampere\'s law', 'Medium', 'single_correct',
    [],
    ["59.49","67.71","68.04","64.05"],
    ["D"],
    "Using τ = mB sinθ: Apply the formula τ = mB sinθ with the given values.",
    ["Ampere\'s law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0323', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Ampere\'s law', 'Easy', 'single_correct',
    [],
    ["7.27","10.38","4.09","12.47"],
    ["C"],
    "Using τ = mB sinθ: Apply the formula τ = mB sinθ with the given values.",
    ["Ampere\'s law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0324', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Ampere\'s law', 'Easy', 'single_correct',
    [],
    ["16.88","19.15","8.57","19.23"],
    ["B"],
    "Using τ = mB sinθ: Apply the formula τ = mB sinθ with the given values.",
    ["Ampere\'s law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0325', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on moving charge', 'Medium', 'single_correct',
    [],
    ["74.66","74.26","43.83","63.74"],
    ["D"],
    "Using τ = mB sinθ: Apply the formula τ = mB sinθ with the given values.",
    ["Force on moving charge","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0326', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Ampere\'s law', 'Hard', 'single_correct',
    [],
    ["61.76","56.10","43.04","117.39"],
    ["B"],
    "Using F = BIl sinθ: Apply the formula F = BIl sinθ with the given values.",
    ["Ampere\'s law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0327', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Ampere\'s law', 'Hard', 'single_correct',
    ["A charge of {q} C moves at {v} m/s perpendicular to a magnetic field of {B} T. Find the force.","A charge {q} C moving at {v} m/s at angle {θ}° to a field {B} T experiences force {F} N. Find {θ}."],
    ["57.27","54.13","29.36","76.70"],
    ["C"],
    "Using F = qvB sinθ: Apply the formula F = qvB sinθ with the given values.",
    ["Ampere\'s law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0328', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Ampere\'s law', 'Hard', 'single_correct',
    [],
    ["32.43","52.27","52.34","19.39"],
    ["B"],
    "Using B = μ₀nI (solenoid): Apply the formula B = μ₀nI (solenoid) with the given values.",
    ["Ampere\'s law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0329', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on moving charge', 'Medium', 'single_correct',
    [],
    ["46.11","47.89","59.02","29.30"],
    ["D"],
    "Using B = μ₀nI (solenoid): Apply the formula B = μ₀nI (solenoid) with the given values.",
    ["Force on moving charge","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0330', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on moving charge', 'Medium', 'single_correct',
    [],
    ["87.85","144.66","47.45","87.23"],
    ["C"],
    "Using τ = mB sinθ: Apply the formula τ = mB sinθ with the given values.",
    ["Force on moving charge","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0331', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Ampere\'s law', 'Easy', 'single_correct',
    [],
    ["90.99","124.87","180.43","164.01"],
    ["B"],
    "Using B = μ₀I/2πr: Apply the formula B = μ₀I/2πr with the given values.",
    ["Ampere\'s law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0332', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on current', 'Easy', 'single_correct',
    ["A charge of {q} C moves at {v} m/s perpendicular to a magnetic field of {B} T. Find the force.","A charge {q} C moving at {v} m/s at angle {θ}° to a field {B} T experiences force {F} N. Find {θ}."],
    ["58.69","31.72","77.93","63.07"],
    ["C"],
    "Using F = qvB sinθ: Apply the formula F = qvB sinθ with the given values.",
    ["Force on current","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0333', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Ampere\'s law', 'Easy', 'single_correct',
    [],
    ["4.37","5.26","6.15","8.04"],
    ["C"],
    "Using B = μ₀nI (solenoid): Apply the formula B = μ₀nI (solenoid) with the given values.",
    ["Ampere\'s law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0334', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Biot-Savart law', 'Medium', 'single_correct',
    [],
    ["6.31","11.19","11.06","10.39"],
    ["B"],
    "Using B = μ₀nI (solenoid): Apply the formula B = μ₀nI (solenoid) with the given values.",
    ["Biot-Savart law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0335', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on current', 'Medium', 'single_correct',
    [],
    ["67.44","55.08","93.45","99.17"],
    ["C"],
    "Using τ = mB sinθ: Apply the formula τ = mB sinθ with the given values.",
    ["Force on current","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0336', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on moving charge', 'Easy', 'single_correct',
    [],
    ["31.17","53.69","23.02","60.23"],
    ["A"],
    "Using B = μ₀I/2πr: Apply the formula B = μ₀I/2πr with the given values.",
    ["Force on moving charge","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0337', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on current', 'Medium', 'single_correct',
    [],
    ["19.74","11.16","22.53","12.51"],
    ["C"],
    "Using τ = mB sinθ: Apply the formula τ = mB sinθ with the given values.",
    ["Force on current","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0338', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on current', 'Medium', 'single_correct',
    [],
    ["52.82","82.34","37.28","97.27"],
    ["A"],
    "Using B = μ₀I/2πr: Apply the formula B = μ₀I/2πr with the given values.",
    ["Force on current","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0339', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Biot-Savart law', 'Hard', 'single_correct',
    ["A charge of {q} C moves at {v} m/s perpendicular to a magnetic field of {B} T. Find the force.","A charge {q} C moving at {v} m/s at angle {θ}° to a field {B} T experiences force {F} N. Find {θ}."],
    ["65.81","123.73","70.51","71.29"],
    ["B"],
    "Using F = qvB sinθ: Apply the formula F = qvB sinθ with the given values.",
    ["Biot-Savart law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0340', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Biot-Savart law', 'Easy', 'single_correct',
    [],
    ["83.18","69.79","113.68","158.23"],
    ["D"],
    "Using τ = mB sinθ: Apply the formula τ = mB sinθ with the given values.",
    ["Biot-Savart law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0341', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on moving charge', 'Hard', 'single_correct',
    [],
    ["44.76","81.15","28.67","88.65"],
    ["A"],
    "Using B = μ₀nI (solenoid): Apply the formula B = μ₀nI (solenoid) with the given values.",
    ["Force on moving charge","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0342', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on moving charge', 'Medium', 'single_correct',
    [],
    ["40.17","56.61","61.94","24.15"],
    ["C"],
    "Using F = BIl sinθ: Apply the formula F = BIl sinθ with the given values.",
    ["Force on moving charge","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0343', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Ampere\'s law', 'Easy', 'single_correct',
    [],
    ["18.58","32.50","12.95","20.72"],
    ["C"],
    "Using B = μ₀I/2πr: Apply the formula B = μ₀I/2πr with the given values.",
    ["Ampere\'s law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0344', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Ampere\'s law', 'Medium', 'single_correct',
    ["A charge of {q} C moves at {v} m/s perpendicular to a magnetic field of {B} T. Find the force.","A charge {q} C moving at {v} m/s at angle {θ}° to a field {B} T experiences force {F} N. Find {θ}."],
    ["78.41","106.82","48.50","41.22"],
    ["C"],
    "Using F = qvB sinθ: Apply the formula F = qvB sinθ with the given values.",
    ["Ampere\'s law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0345', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on current', 'Medium', 'single_correct',
    [],
    ["58.11","87.11","43.19","41.36"],
    ["B"],
    "Using B = μ₀nI (solenoid): Apply the formula B = μ₀nI (solenoid) with the given values.",
    ["Force on current","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0346', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Biot-Savart law', 'Easy', 'single_correct',
    [],
    ["20.88","39.35","41.59","41.17"],
    ["D"],
    "Using B = μ₀nI (solenoid): Apply the formula B = μ₀nI (solenoid) with the given values.",
    ["Biot-Savart law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0347', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on current', 'Hard', 'single_correct',
    [],
    ["6.92","5.77","11.40","6.22"],
    ["D"],
    "Using B = μ₀I/2πr: Apply the formula B = μ₀I/2πr with the given values.",
    ["Force on current","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0348', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Magnetic moment', 'Easy', 'single_correct',
    [],
    ["96.16","158.21","63.40","85.51"],
    ["A"],
    "Using τ = mB sinθ: Apply the formula τ = mB sinθ with the given values.",
    ["Magnetic moment","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0349', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Ampere\'s law', 'Medium', 'single_correct',
    ["A charge of {q} C moves at {v} m/s perpendicular to a magnetic field of {B} T. Find the force.","A charge {q} C moving at {v} m/s at angle {θ}° to a field {B} T experiences force {F} N. Find {θ}."],
    ["100.30","90.63","129.93","183.08"],
    ["D"],
    "Using F = qvB sinθ: Apply the formula F = qvB sinθ with the given values.",
    ["Ampere\'s law","class 11","physics"]
  );

  q('GEN-PHY-MAGNETICEFFECTSOFCUR-0350', 'Physics', 'Class 11', 'Magnetic Effects of Current and Magnetism', 'Force on moving charge', 'Hard', 'single_correct',
    [],
    ["28.63","55.97","28.21","31.66"],
    ["A"],
    "Using B = μ₀nI (solenoid): Apply the formula B = μ₀nI (solenoid) with the given values.",
    ["Force on moving charge","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0351', 'Physics', 'Class 11', 'Thermodynamics', 'Heat engines', 'Easy', 'single_correct',
    ["{n} mol of ideal gas at {T} K occupies {V} m³. Find the pressure. (R = 8.314 J/mol·K)","At {P} Pa and {T} K, {n} mol of gas occupies what volume? (R = 8.314 J/mol·K)"],
    ["56.73","78.60","106.44","83.45"],
    ["D"],
    "Using PV = nRT: Apply the formula PV = nRT with the given values.",
    ["Heat engines","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0352', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas', 'Hard', 'single_correct',
    [],
    ["25.76","49.31","46.20","45.54"],
    ["B"],
    "Using Isothermal: W = nRT ln(V₂/V₁): Apply the formula Isothermal: W = nRT ln(V₂/V₁) with the given values.",
    ["Ideal gas","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0353', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas', 'Hard', 'single_correct',
    ["{n} mol of ideal gas at {T} K occupies {V} m³. Find the pressure. (R = 8.314 J/mol·K)","At {P} Pa and {T} K, {n} mol of gas occupies what volume? (R = 8.314 J/mol·K)"],
    ["90.69","133.29","80.44","130.32"],
    ["C"],
    "Using PV = nRT: Apply the formula PV = nRT with the given values.",
    ["Ideal gas","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0354', 'Physics', 'Class 11', 'Thermodynamics', 'Heat engines', 'Hard', 'single_correct',
    ["A system absorbs {Q} J of heat and does {W} J of work. Find the change in internal energy.","In a process, {Q} J heat is supplied and internal energy increases by {ΔU} J. Find work done."],
    ["97.15","131.83","77.16","75.91"],
    ["A"],
    "Using ΔU = Q - W: Apply the formula ΔU = Q - W with the given values.",
    ["Heat engines","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0355', 'Physics', 'Class 11', 'Thermodynamics', 'First law', 'Hard', 'single_correct',
    ["{n} mol of ideal gas at {T} K occupies {V} m³. Find the pressure. (R = 8.314 J/mol·K)","At {P} Pa and {T} K, {n} mol of gas occupies what volume? (R = 8.314 J/mol·K)"],
    ["77.84","75.55","113.25","154.17"],
    ["C"],
    "Using PV = nRT: Apply the formula PV = nRT with the given values.",
    ["First law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0356', 'Physics', 'Class 11', 'Thermodynamics', 'Processes', 'Medium', 'single_correct',
    [],
    ["70.34","115.95","55.44","50.12"],
    ["C"],
    "Using Adiabatic: PV^γ = constant: Apply the formula Adiabatic: PV^γ = constant with the given values.",
    ["Processes","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0357', 'Physics', 'Class 11', 'Thermodynamics', 'Second law', 'Easy', 'single_correct',
    [],
    ["100.29","56.05","194.78","92.26"],
    ["B"],
    "Using Efficiency = 1 - T₂/T₁: Apply the formula Efficiency = 1 - T₂/T₁ with the given values.",
    ["Second law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0358', 'Physics', 'Class 11', 'Thermodynamics', 'First law', 'Hard', 'single_correct',
    ["{n} mol of ideal gas at {T} K occupies {V} m³. Find the pressure. (R = 8.314 J/mol·K)","At {P} Pa and {T} K, {n} mol of gas occupies what volume? (R = 8.314 J/mol·K)"],
    ["7.07","13.83","5.38","13.02"],
    ["B"],
    "Using PV = nRT: Apply the formula PV = nRT with the given values.",
    ["First law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0359', 'Physics', 'Class 11', 'Thermodynamics', 'Second law', 'Hard', 'single_correct',
    ["{n} mol of ideal gas at {T} K occupies {V} m³. Find the pressure. (R = 8.314 J/mol·K)","At {P} Pa and {T} K, {n} mol of gas occupies what volume? (R = 8.314 J/mol·K)"],
    ["94.24","106.16","175.33","72.36"],
    ["C"],
    "Using PV = nRT: Apply the formula PV = nRT with the given values.",
    ["Second law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0360', 'Physics', 'Class 11', 'Thermodynamics', 'Second law', 'Medium', 'single_correct',
    ["{n} mol of ideal gas at {T} K occupies {V} m³. Find the pressure. (R = 8.314 J/mol·K)","At {P} Pa and {T} K, {n} mol of gas occupies what volume? (R = 8.314 J/mol·K)"],
    ["26.32","21.06","24.58","18.07"],
    ["A"],
    "Using PV = nRT: Apply the formula PV = nRT with the given values.",
    ["Second law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0361', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas', 'Medium', 'single_correct',
    [],
    ["15.69","23.46","8.77","18.35"],
    ["C"],
    "Using Efficiency = 1 - T₂/T₁: Apply the formula Efficiency = 1 - T₂/T₁ with the given values.",
    ["Ideal gas","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0362', 'Physics', 'Class 11', 'Thermodynamics', 'First law', 'Easy', 'single_correct',
    [],
    ["16.18","10.69","11.77","20.95"],
    ["C"],
    "Using Adiabatic: PV^γ = constant: Apply the formula Adiabatic: PV^γ = constant with the given values.",
    ["First law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0363', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas', 'Easy', 'single_correct',
    ["A system absorbs {Q} J of heat and does {W} J of work. Find the change in internal energy.","In a process, {Q} J heat is supplied and internal energy increases by {ΔU} J. Find work done."],
    ["3.20","4.10","6.10","4.50"],
    ["C"],
    "Using ΔU = Q - W: Apply the formula ΔU = Q - W with the given values.",
    ["Ideal gas","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0364', 'Physics', 'Class 11', 'Thermodynamics', 'Second law', 'Medium', 'single_correct',
    [],
    ["45.29","83.02","71.83","59.49"],
    ["C"],
    "Using Adiabatic: PV^γ = constant: Apply the formula Adiabatic: PV^γ = constant with the given values.",
    ["Second law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0365', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas', 'Hard', 'single_correct',
    ["A system absorbs {Q} J of heat and does {W} J of work. Find the change in internal energy.","In a process, {Q} J heat is supplied and internal energy increases by {ΔU} J. Find work done."],
    ["4.53","7.07","6.02","4.99"],
    ["B"],
    "Using ΔU = Q - W: Apply the formula ΔU = Q - W with the given values.",
    ["Ideal gas","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0366', 'Physics', 'Class 11', 'Thermodynamics', 'Processes', 'Medium', 'single_correct',
    [],
    ["80.03","128.80","148.16","114.58"],
    ["B"],
    "Using Isothermal: W = nRT ln(V₂/V₁): Apply the formula Isothermal: W = nRT ln(V₂/V₁) with the given values.",
    ["Processes","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0367', 'Physics', 'Class 11', 'Thermodynamics', 'First law', 'Easy', 'single_correct',
    ["A system absorbs {Q} J of heat and does {W} J of work. Find the change in internal energy.","In a process, {Q} J heat is supplied and internal energy increases by {ΔU} J. Find work done."],
    ["16.78","15.56","27.38","12.83"],
    ["B"],
    "Using ΔU = Q - W: Apply the formula ΔU = Q - W with the given values.",
    ["First law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0368', 'Physics', 'Class 11', 'Thermodynamics', 'Heat engines', 'Hard', 'single_correct',
    ["A system absorbs {Q} J of heat and does {W} J of work. Find the change in internal energy.","In a process, {Q} J heat is supplied and internal energy increases by {ΔU} J. Find work done."],
    ["91.60","132.66","60.04","132.25"],
    ["C"],
    "Using ΔU = Q - W: Apply the formula ΔU = Q - W with the given values.",
    ["Heat engines","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0369', 'Physics', 'Class 11', 'Thermodynamics', 'Heat engines', 'Easy', 'single_correct',
    [],
    ["90.41","165.98","133.22","111.00"],
    ["B"],
    "Using Adiabatic: PV^γ = constant: Apply the formula Adiabatic: PV^γ = constant with the given values.",
    ["Heat engines","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0370', 'Physics', 'Class 11', 'Thermodynamics', 'Second law', 'Medium', 'single_correct',
    [],
    ["27.53","34.01","14.27","24.64"],
    ["B"],
    "Using Adiabatic: PV^γ = constant: Apply the formula Adiabatic: PV^γ = constant with the given values.",
    ["Second law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0371', 'Physics', 'Class 11', 'Thermodynamics', 'Processes', 'Hard', 'single_correct',
    [],
    ["53.32","69.11","70.41","90.25"],
    ["A"],
    "Using Adiabatic: PV^γ = constant: Apply the formula Adiabatic: PV^γ = constant with the given values.",
    ["Processes","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0372', 'Physics', 'Class 11', 'Thermodynamics', 'Second law', 'Hard', 'single_correct',
    [],
    ["41.83","27.26","77.28","68.16"],
    ["D"],
    "Using Isothermal: W = nRT ln(V₂/V₁): Apply the formula Isothermal: W = nRT ln(V₂/V₁) with the given values.",
    ["Second law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0373', 'Physics', 'Class 11', 'Thermodynamics', 'Second law', 'Medium', 'single_correct',
    ["A system absorbs {Q} J of heat and does {W} J of work. Find the change in internal energy.","In a process, {Q} J heat is supplied and internal energy increases by {ΔU} J. Find work done."],
    ["87.17","47.32","79.60","122.76"],
    ["D"],
    "Using ΔU = Q - W: Apply the formula ΔU = Q - W with the given values.",
    ["Second law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0374', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas', 'Medium', 'single_correct',
    [],
    ["74.65","83.57","117.13","111.54"],
    ["C"],
    "Using Efficiency = 1 - T₂/T₁: Apply the formula Efficiency = 1 - T₂/T₁ with the given values.",
    ["Ideal gas","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0375', 'Physics', 'Class 11', 'Thermodynamics', 'First law', 'Medium', 'single_correct',
    ["{n} mol of ideal gas at {T} K occupies {V} m³. Find the pressure. (R = 8.314 J/mol·K)","At {P} Pa and {T} K, {n} mol of gas occupies what volume? (R = 8.314 J/mol·K)"],
    ["47.58","70.94","73.19","34.33"],
    ["B"],
    "Using PV = nRT: Apply the formula PV = nRT with the given values.",
    ["First law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0376', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas', 'Easy', 'single_correct',
    ["{n} mol of ideal gas at {T} K occupies {V} m³. Find the pressure. (R = 8.314 J/mol·K)","At {P} Pa and {T} K, {n} mol of gas occupies what volume? (R = 8.314 J/mol·K)"],
    ["99.38","56.77","163.56","176.30"],
    ["A"],
    "Using PV = nRT: Apply the formula PV = nRT with the given values.",
    ["Ideal gas","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0377', 'Physics', 'Class 11', 'Thermodynamics', 'First law', 'Medium', 'single_correct',
    [],
    ["1.35","1.83","1.66","1.02"],
    ["A"],
    "Using Isothermal: W = nRT ln(V₂/V₁): Apply the formula Isothermal: W = nRT ln(V₂/V₁) with the given values.",
    ["First law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0378', 'Physics', 'Class 11', 'Thermodynamics', 'Second law', 'Easy', 'single_correct',
    ["{n} mol of ideal gas at {T} K occupies {V} m³. Find the pressure. (R = 8.314 J/mol·K)","At {P} Pa and {T} K, {n} mol of gas occupies what volume? (R = 8.314 J/mol·K)"],
    ["92.27","177.30","51.30","140.11"],
    ["A"],
    "Using PV = nRT: Apply the formula PV = nRT with the given values.",
    ["Second law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0379', 'Physics', 'Class 11', 'Thermodynamics', 'Processes', 'Medium', 'single_correct',
    [],
    ["66.78","69.37","54.86","101.92"],
    ["B"],
    "Using Efficiency = 1 - T₂/T₁: Apply the formula Efficiency = 1 - T₂/T₁ with the given values.",
    ["Processes","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0380', 'Physics', 'Class 11', 'Thermodynamics', 'First law', 'Hard', 'single_correct',
    [],
    ["79.58","107.03","56.43","58.93"],
    ["B"],
    "Using Adiabatic: PV^γ = constant: Apply the formula Adiabatic: PV^γ = constant with the given values.",
    ["First law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0381', 'Physics', 'Class 11', 'Thermodynamics', 'First law', 'Medium', 'single_correct',
    ["A system absorbs {Q} J of heat and does {W} J of work. Find the change in internal energy.","In a process, {Q} J heat is supplied and internal energy increases by {ΔU} J. Find work done."],
    ["96.26","158.21","117.53","78.85"],
    ["D"],
    "Using ΔU = Q - W: Apply the formula ΔU = Q - W with the given values.",
    ["First law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0382', 'Physics', 'Class 11', 'Thermodynamics', 'Processes', 'Medium', 'single_correct',
    [],
    ["67.61","71.33","42.84","116.22"],
    ["C"],
    "Using Isothermal: W = nRT ln(V₂/V₁): Apply the formula Isothermal: W = nRT ln(V₂/V₁) with the given values.",
    ["Processes","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0383', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas', 'Hard', 'single_correct',
    [],
    ["40.16","79.76","35.97","52.99"],
    ["B"],
    "Using Adiabatic: PV^γ = constant: Apply the formula Adiabatic: PV^γ = constant with the given values.",
    ["Ideal gas","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0384', 'Physics', 'Class 11', 'Thermodynamics', 'Processes', 'Easy', 'single_correct',
    [],
    ["55.01","72.09","99.70","57.11"],
    ["C"],
    "Using Efficiency = 1 - T₂/T₁: Apply the formula Efficiency = 1 - T₂/T₁ with the given values.",
    ["Processes","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0385', 'Physics', 'Class 11', 'Thermodynamics', 'First law', 'Medium', 'single_correct',
    [],
    ["67.58","134.39","132.93","115.84"],
    ["B"],
    "Using Adiabatic: PV^γ = constant: Apply the formula Adiabatic: PV^γ = constant with the given values.",
    ["First law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0386', 'Physics', 'Class 11', 'Thermodynamics', 'Second law', 'Medium', 'single_correct',
    [],
    ["77.36","83.33","129.91","39.10"],
    ["B"],
    "Using Isothermal: W = nRT ln(V₂/V₁): Apply the formula Isothermal: W = nRT ln(V₂/V₁) with the given values.",
    ["Second law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0387', 'Physics', 'Class 11', 'Thermodynamics', 'Heat engines', 'Hard', 'single_correct',
    ["{n} mol of ideal gas at {T} K occupies {V} m³. Find the pressure. (R = 8.314 J/mol·K)","At {P} Pa and {T} K, {n} mol of gas occupies what volume? (R = 8.314 J/mol·K)"],
    ["93.18","95.63","88.26","52.79"],
    ["B"],
    "Using PV = nRT: Apply the formula PV = nRT with the given values.",
    ["Heat engines","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0388', 'Physics', 'Class 11', 'Thermodynamics', 'Heat engines', 'Easy', 'single_correct',
    [],
    ["51.66","51.25","34.24","83.52"],
    ["A"],
    "Using Adiabatic: PV^γ = constant: Apply the formula Adiabatic: PV^γ = constant with the given values.",
    ["Heat engines","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0389', 'Physics', 'Class 11', 'Thermodynamics', 'First law', 'Hard', 'single_correct',
    [],
    ["79.40","69.11","50.01","100.12"],
    ["D"],
    "Using Adiabatic: PV^γ = constant: Apply the formula Adiabatic: PV^γ = constant with the given values.",
    ["First law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0390', 'Physics', 'Class 11', 'Thermodynamics', 'Processes', 'Easy', 'single_correct',
    ["{n} mol of ideal gas at {T} K occupies {V} m³. Find the pressure. (R = 8.314 J/mol·K)","At {P} Pa and {T} K, {n} mol of gas occupies what volume? (R = 8.314 J/mol·K)"],
    ["32.01","51.70","51.05","40.03"],
    ["C"],
    "Using PV = nRT: Apply the formula PV = nRT with the given values.",
    ["Processes","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0391', 'Physics', 'Class 11', 'Thermodynamics', 'Second law', 'Medium', 'single_correct',
    ["{n} mol of ideal gas at {T} K occupies {V} m³. Find the pressure. (R = 8.314 J/mol·K)","At {P} Pa and {T} K, {n} mol of gas occupies what volume? (R = 8.314 J/mol·K)"],
    ["41.85","39.08","73.71","66.36"],
    ["D"],
    "Using PV = nRT: Apply the formula PV = nRT with the given values.",
    ["Second law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0392', 'Physics', 'Class 11', 'Thermodynamics', 'Processes', 'Hard', 'single_correct',
    [],
    ["7.35","5.67","12.40","9.57"],
    ["A"],
    "Using Isothermal: W = nRT ln(V₂/V₁): Apply the formula Isothermal: W = nRT ln(V₂/V₁) with the given values.",
    ["Processes","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0393', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas', 'Medium', 'single_correct',
    [],
    ["15.67","13.73","25.23","8.86"],
    ["A"],
    "Using Adiabatic: PV^γ = constant: Apply the formula Adiabatic: PV^γ = constant with the given values.",
    ["Ideal gas","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0394', 'Physics', 'Class 11', 'Thermodynamics', 'Ideal gas', 'Easy', 'single_correct',
    ["{n} mol of ideal gas at {T} K occupies {V} m³. Find the pressure. (R = 8.314 J/mol·K)","At {P} Pa and {T} K, {n} mol of gas occupies what volume? (R = 8.314 J/mol·K)"],
    ["7.86","9.82","15.23","13.39"],
    ["B"],
    "Using PV = nRT: Apply the formula PV = nRT with the given values.",
    ["Ideal gas","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0395', 'Physics', 'Class 11', 'Thermodynamics', 'Second law', 'Easy', 'single_correct',
    [],
    ["28.83","30.99","19.31","18.16"],
    ["C"],
    "Using Isothermal: W = nRT ln(V₂/V₁): Apply the formula Isothermal: W = nRT ln(V₂/V₁) with the given values.",
    ["Second law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0396', 'Physics', 'Class 11', 'Thermodynamics', 'Processes', 'Easy', 'single_correct',
    ["{n} mol of ideal gas at {T} K occupies {V} m³. Find the pressure. (R = 8.314 J/mol·K)","At {P} Pa and {T} K, {n} mol of gas occupies what volume? (R = 8.314 J/mol·K)"],
    ["15.34","25.82","16.62","27.67"],
    ["A"],
    "Using PV = nRT: Apply the formula PV = nRT with the given values.",
    ["Processes","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0397', 'Physics', 'Class 11', 'Thermodynamics', 'Processes', 'Hard', 'single_correct',
    [],
    ["90.15","58.40","122.75","166.50"],
    ["D"],
    "Using Isothermal: W = nRT ln(V₂/V₁): Apply the formula Isothermal: W = nRT ln(V₂/V₁) with the given values.",
    ["Processes","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0398', 'Physics', 'Class 11', 'Thermodynamics', 'Processes', 'Easy', 'single_correct',
    ["{n} mol of ideal gas at {T} K occupies {V} m³. Find the pressure. (R = 8.314 J/mol·K)","At {P} Pa and {T} K, {n} mol of gas occupies what volume? (R = 8.314 J/mol·K)"],
    ["87.00","97.44","57.96","173.32"],
    ["B"],
    "Using PV = nRT: Apply the formula PV = nRT with the given values.",
    ["Processes","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0399', 'Physics', 'Class 11', 'Thermodynamics', 'Second law', 'Medium', 'single_correct',
    [],
    ["20.00","14.75","37.35","27.35"],
    ["B"],
    "Using Adiabatic: PV^γ = constant: Apply the formula Adiabatic: PV^γ = constant with the given values.",
    ["Second law","class 11","physics"]
  );

  q('GEN-PHY-THERMODYNAMICS-0400', 'Physics', 'Class 11', 'Thermodynamics', 'First law', 'Easy', 'single_correct',
    [],
    ["24.30","43.51","43.00","22.72"],
    ["A"],
    "Using Adiabatic: PV^γ = constant: Apply the formula Adiabatic: PV^γ = constant with the given values.",
    ["First law","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0401', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Center of mass', 'Easy', 'single_correct',
    [],
    ["24.37","33.35","43.63","41.12"],
    ["A"],
    "Using I = Σmr²: Apply the formula I = Σmr² with the given values.",
    ["Center of mass","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0402', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Moment of inertia', 'Easy', 'single_correct',
    [],
    ["24.23","46.09","29.99","21.41"],
    ["D"],
    "Using L = Iω: Apply the formula L = Iω with the given values.",
    ["Moment of inertia","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0403', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Rolling', 'Medium', 'single_correct',
    [],
    ["47.96","69.47","82.53","70.82"],
    ["C"],
    "Using I = Σmr²: Apply the formula I = Σmr² with the given values.",
    ["Rolling","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0404', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Angular momentum', 'Hard', 'single_correct',
    [],
    ["4.21","5.22","7.27","8.24"],
    ["C"],
    "Using τ = r × F: Apply the formula τ = r × F with the given values.",
    ["Angular momentum","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0405', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Rolling', 'Hard', 'single_correct',
    [],
    ["69.72","135.13","124.32","82.24"],
    ["B"],
    "Using I = Σmr²: Apply the formula I = Σmr² with the given values.",
    ["Rolling","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0406', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    [],
    ["5.75","11.46","8.43","4.42"],
    ["C"],
    "Using I = Σmr²: Apply the formula I = Σmr² with the given values.",
    ["Torque","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0407', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Center of mass', 'Medium', 'single_correct',
    [],
    ["26.76","37.12","48.60","40.87"],
    ["C"],
    "Using Rolling: v = ωR: Apply the formula Rolling: v = ωR with the given values.",
    ["Center of mass","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0408', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Center of mass', 'Easy', 'single_correct',
    [],
    ["36.20","66.59","57.05","22.61"],
    ["B"],
    "Using L = Iω: Apply the formula L = Iω with the given values.",
    ["Center of mass","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0409', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Easy', 'single_correct',
    [],
    ["77.40","45.60","134.02","65.11"],
    ["A"],
    "Using τ = Iα: Apply the formula τ = Iα with the given values.",
    ["Torque","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0410', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Angular momentum', 'Easy', 'single_correct',
    [],
    ["55.40","29.48","35.49","78.90"],
    ["B"],
    "Using Rolling: v = ωR: Apply the formula Rolling: v = ωR with the given values.",
    ["Angular momentum","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0411', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Moment of inertia', 'Easy', 'single_correct',
    [],
    ["61.11","57.50","78.90","61.49"],
    ["A"],
    "Using I = Σmr²: Apply the formula I = Σmr² with the given values.",
    ["Moment of inertia","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0412', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Angular momentum', 'Hard', 'single_correct',
    [],
    ["50.04","81.81","50.42","36.18"],
    ["B"],
    "Using τ = Iα: Apply the formula τ = Iα with the given values.",
    ["Angular momentum","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0413', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Moment of inertia', 'Medium', 'single_correct',
    [],
    ["74.33","60.46","116.55","107.60"],
    ["D"],
    "Using τ = Iα: Apply the formula τ = Iα with the given values.",
    ["Moment of inertia","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0414', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Angular momentum', 'Hard', 'single_correct',
    [],
    ["93.52","126.92","84.08","122.19"],
    ["D"],
    "Using τ = r × F: Apply the formula τ = r × F with the given values.",
    ["Angular momentum","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0415', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Angular momentum', 'Easy', 'single_correct',
    [],
    ["60.67","42.62","96.86","76.75"],
    ["A"],
    "Using τ = r × F: Apply the formula τ = r × F with the given values.",
    ["Angular momentum","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0416', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Moment of inertia', 'Easy', 'single_correct',
    [],
    ["11.49","11.61","21.03","21.44"],
    ["D"],
    "Using Rolling: v = ωR: Apply the formula Rolling: v = ωR with the given values.",
    ["Moment of inertia","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0417', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Moment of inertia', 'Medium', 'single_correct',
    [],
    ["90.68","118.21","86.14","155.12"],
    ["C"],
    "Using L = Iω: Apply the formula L = Iω with the given values.",
    ["Moment of inertia","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0418', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Easy', 'single_correct',
    [],
    ["22.51","43.45","25.53","28.61"],
    ["A"],
    "Using L = Iω: Apply the formula L = Iω with the given values.",
    ["Torque","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0419', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Easy', 'single_correct',
    [],
    ["76.29","90.49","151.07","46.51"],
    ["C"],
    "Using τ = r × F: Apply the formula τ = r × F with the given values.",
    ["Torque","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0420', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Rolling', 'Easy', 'single_correct',
    [],
    ["76.39","126.83","149.56","104.39"],
    ["C"],
    "Using Rolling: v = ωR: Apply the formula Rolling: v = ωR with the given values.",
    ["Rolling","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0421', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Angular momentum', 'Hard', 'single_correct',
    [],
    ["27.68","21.88","23.87","35.79"],
    ["D"],
    "Using I = Σmr²: Apply the formula I = Σmr² with the given values.",
    ["Angular momentum","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0422', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Center of mass', 'Easy', 'single_correct',
    [],
    ["40.98","29.22","25.91","65.72"],
    ["C"],
    "Using τ = r × F: Apply the formula τ = r × F with the given values.",
    ["Center of mass","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0423', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Angular momentum', 'Hard', 'single_correct',
    [],
    ["54.36","51.78","27.27","84.43"],
    ["B"],
    "Using Rolling: v = ωR: Apply the formula Rolling: v = ωR with the given values.",
    ["Angular momentum","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0424', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Moment of inertia', 'Hard', 'single_correct',
    [],
    ["60.29","111.68","71.98","71.66"],
    ["A"],
    "Using τ = Iα: Apply the formula τ = Iα with the given values.",
    ["Moment of inertia","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0425', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Angular momentum', 'Easy', 'single_correct',
    [],
    ["74.76","104.31","71.54","110.98"],
    ["C"],
    "Using Rolling: v = ωR: Apply the formula Rolling: v = ωR with the given values.",
    ["Angular momentum","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0426', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Moment of inertia', 'Hard', 'single_correct',
    [],
    ["20.58","34.33","27.92","28.00"],
    ["B"],
    "Using τ = r × F: Apply the formula τ = r × F with the given values.",
    ["Moment of inertia","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0427', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Easy', 'single_correct',
    [],
    ["86.71","163.24","90.31","148.55"],
    ["B"],
    "Using L = Iω: Apply the formula L = Iω with the given values.",
    ["Torque","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0428', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Center of mass', 'Medium', 'single_correct',
    [],
    ["42.99","31.90","82.85","80.00"],
    ["D"],
    "Using τ = Iα: Apply the formula τ = Iα with the given values.",
    ["Center of mass","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0429', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Center of mass', 'Hard', 'single_correct',
    [],
    ["76.49","112.48","84.15","106.12"],
    ["A"],
    "Using Rolling: v = ωR: Apply the formula Rolling: v = ωR with the given values.",
    ["Center of mass","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0430', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Rolling', 'Medium', 'single_correct',
    [],
    ["14.09","19.24","7.40","24.35"],
    ["D"],
    "Using Rolling: v = ωR: Apply the formula Rolling: v = ωR with the given values.",
    ["Rolling","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0431', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    [],
    ["11.45","22.80","22.26","16.73"],
    ["C"],
    "Using τ = r × F: Apply the formula τ = r × F with the given values.",
    ["Torque","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0432', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Rolling', 'Medium', 'single_correct',
    [],
    ["9.45","11.55","13.40","6.97"],
    ["C"],
    "Using τ = Iα: Apply the formula τ = Iα with the given values.",
    ["Rolling","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0433', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Center of mass', 'Easy', 'single_correct',
    [],
    ["37.82","40.11","32.06","23.79"],
    ["B"],
    "Using τ = r × F: Apply the formula τ = r × F with the given values.",
    ["Center of mass","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0434', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Moment of inertia', 'Medium', 'single_correct',
    [],
    ["39.77","24.50","25.50","47.48"],
    ["C"],
    "Using τ = Iα: Apply the formula τ = Iα with the given values.",
    ["Moment of inertia","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0435', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Moment of inertia', 'Medium', 'single_correct',
    [],
    ["28.39","35.55","16.25","16.07"],
    ["B"],
    "Using L = Iω: Apply the formula L = Iω with the given values.",
    ["Moment of inertia","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0436', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Center of mass', 'Medium', 'single_correct',
    [],
    ["45.63","31.67","31.17","69.06"],
    ["A"],
    "Using τ = Iα: Apply the formula τ = Iα with the given values.",
    ["Center of mass","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0437', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Rolling', 'Easy', 'single_correct',
    [],
    ["21.75","25.92","12.22","14.29"],
    ["D"],
    "Using I = Σmr²: Apply the formula I = Σmr² with the given values.",
    ["Rolling","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0438', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Moment of inertia', 'Easy', 'single_correct',
    [],
    ["20.11","23.02","40.15","16.78"],
    ["C"],
    "Using τ = Iα: Apply the formula τ = Iα with the given values.",
    ["Moment of inertia","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0439', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Center of mass', 'Medium', 'single_correct',
    [],
    ["9.62","10.47","16.68","6.69"],
    ["D"],
    "Using Rolling: v = ωR: Apply the formula Rolling: v = ωR with the given values.",
    ["Center of mass","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0440', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Moment of inertia', 'Medium', 'single_correct',
    [],
    ["9.11","6.79","7.80","17.32"],
    ["D"],
    "Using Rolling: v = ωR: Apply the formula Rolling: v = ωR with the given values.",
    ["Moment of inertia","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0441', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Center of mass', 'Hard', 'single_correct',
    [],
    ["96.51","75.71","91.63","51.86"],
    ["C"],
    "Using τ = Iα: Apply the formula τ = Iα with the given values.",
    ["Center of mass","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0442', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Easy', 'single_correct',
    [],
    ["71.70","96.86","129.20","76.05"],
    ["A"],
    "Using Rolling: v = ωR: Apply the formula Rolling: v = ωR with the given values.",
    ["Torque","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0443', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Center of mass', 'Hard', 'single_correct',
    [],
    ["75.19","41.03","140.48","122.60"],
    ["B"],
    "Using L = Iω: Apply the formula L = Iω with the given values.",
    ["Center of mass","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0444', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Center of mass', 'Hard', 'single_correct',
    [],
    ["6.45","10.06","8.50","4.23"],
    ["C"],
    "Using L = Iω: Apply the formula L = Iω with the given values.",
    ["Center of mass","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0445', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Moment of inertia', 'Hard', 'single_correct',
    [],
    ["59.51","95.85","115.21","54.88"],
    ["D"],
    "Using τ = r × F: Apply the formula τ = r × F with the given values.",
    ["Moment of inertia","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0446', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Angular momentum', 'Hard', 'single_correct',
    [],
    ["70.08","45.67","66.68","120.34"],
    ["A"],
    "Using τ = Iα: Apply the formula τ = Iα with the given values.",
    ["Angular momentum","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0447', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Hard', 'single_correct',
    [],
    ["83.01","137.23","152.31","57.23"],
    ["C"],
    "Using τ = Iα: Apply the formula τ = Iα with the given values.",
    ["Torque","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0448', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Medium', 'single_correct',
    [],
    ["31.38","49.35","42.53","20.55"],
    ["D"],
    "Using τ = Iα: Apply the formula τ = Iα with the given values.",
    ["Torque","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0449', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Center of mass', 'Hard', 'single_correct',
    [],
    ["45.12","74.23","63.01","80.41"],
    ["D"],
    "Using I = Σmr²: Apply the formula I = Σmr² with the given values.",
    ["Center of mass","class 11","physics"]
  );

  q('GEN-PHY-SYSTEMOFPARTICLESAND-0450', 'Physics', 'Class 11', 'System of Particles and Rotational Motion', 'Torque', 'Easy', 'single_correct',
    [],
    ["69.95","116.48","43.84","45.43"],
    ["A"],
    "Using τ = Iα: Apply the formula τ = Iα with the given values.",
    ["Torque","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0451', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Surface tension', 'Hard', 'single_correct',
    [],
    ["80.91","152.82","150.09","137.61"],
    ["A"],
    "Using Y = Stress/Strain: Apply the formula Y = Stress/Strain with the given values.",
    ["Surface tension","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0452', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Surface tension', 'Easy', 'single_correct',
    [],
    ["6.86","13.70","9.09","11.61"],
    ["B"],
    "Using P = P₀ + ρgh: Apply the formula P = P₀ + ρgh with the given values.",
    ["Surface tension","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0453', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Young\'s modulus', 'Medium', 'single_correct',
    [],
    ["97.85","153.66","174.34","184.83"],
    ["C"],
    "Using P = F/A: Apply the formula P = F/A with the given values.",
    ["Young\'s modulus","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0454', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Young\'s modulus', 'Hard', 'single_correct',
    [],
    ["2.82","4.67","1.92","4.74"],
    ["A"],
    "Using Stress = F/A: Apply the formula Stress = F/A with the given values.",
    ["Young\'s modulus","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0455', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Buoyancy', 'Hard', 'single_correct',
    [],
    ["55.37","43.93","53.32","30.05"],
    ["C"],
    "Using P = P₀ + ρgh: Apply the formula P = P₀ + ρgh with the given values.",
    ["Buoyancy","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0456', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Viscosity', 'Easy', 'single_correct',
    [],
    ["84.60","166.18","111.99","80.61"],
    ["A"],
    "Using Stress = F/A: Apply the formula Stress = F/A with the given values.",
    ["Viscosity","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0457', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Viscosity', 'Medium', 'single_correct',
    [],
    ["54.99","88.73","102.53","36.18"],
    ["A"],
    "Using Stress = F/A: Apply the formula Stress = F/A with the given values.",
    ["Viscosity","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0458', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Viscosity', 'Easy', 'single_correct',
    [],
    ["95.25","120.57","162.05","164.36"],
    ["A"],
    "Using P = P₀ + ρgh: Apply the formula P = P₀ + ρgh with the given values.",
    ["Viscosity","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0459', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    [],
    ["64.11","105.02","88.95","125.49"],
    ["B"],
    "Using Y = Stress/Strain: Apply the formula Y = Stress/Strain with the given values.",
    ["Pressure","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0460', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    [],
    ["49.93","49.88","29.57","57.24"],
    ["D"],
    "Using P = F/A: Apply the formula P = F/A with the given values.",
    ["Pressure","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0461', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Viscosity', 'Hard', 'single_correct',
    [],
    ["2.24","2.09","1.99","4.13"],
    ["C"],
    "Using Strain = ΔL/L: Apply the formula Strain = ΔL/L with the given values.",
    ["Viscosity","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0462', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Stress-strain', 'Medium', 'single_correct',
    [],
    ["58.55","98.13","102.51","81.29"],
    ["D"],
    "Using P = P₀ + ρgh: Apply the formula P = P₀ + ρgh with the given values.",
    ["Stress-strain","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0463', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Surface tension', 'Easy', 'single_correct',
    [],
    ["73.05","108.61","75.39","85.45"],
    ["C"],
    "Using P = F/A: Apply the formula P = F/A with the given values.",
    ["Surface tension","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0464', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Viscosity', 'Hard', 'single_correct',
    [],
    ["8.48","7.47","16.53","15.88"],
    ["D"],
    "Using Y = Stress/Strain: Apply the formula Y = Stress/Strain with the given values.",
    ["Viscosity","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0465', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    [],
    ["8.23","10.81","16.04","10.08"],
    ["B"],
    "Using P = P₀ + ρgh: Apply the formula P = P₀ + ρgh with the given values.",
    ["Pressure","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0466', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Young\'s modulus', 'Hard', 'single_correct',
    [],
    ["29.84","31.44","50.38","20.78"],
    ["B"],
    "Using Stress = F/A: Apply the formula Stress = F/A with the given values.",
    ["Young\'s modulus","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0467', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Viscosity', 'Medium', 'single_correct',
    [],
    ["54.94","108.13","71.58","100.02"],
    ["B"],
    "Using Buoyant force = ρVg: Apply the formula Buoyant force = ρVg with the given values.",
    ["Viscosity","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0468', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Easy', 'single_correct',
    [],
    ["44.57","55.88","36.00","40.32"],
    ["B"],
    "Using Y = Stress/Strain: Apply the formula Y = Stress/Strain with the given values.",
    ["Pressure","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0469', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Stress-strain', 'Medium', 'single_correct',
    [],
    ["35.34","53.45","18.40","62.44"],
    ["B"],
    "Using Strain = ΔL/L: Apply the formula Strain = ΔL/L with the given values.",
    ["Stress-strain","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0470', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    [],
    ["39.01","60.97","77.68","53.27"],
    ["C"],
    "Using Y = Stress/Strain: Apply the formula Y = Stress/Strain with the given values.",
    ["Pressure","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0471', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Stress-strain', 'Hard', 'single_correct',
    [],
    ["38.55","46.72","19.92","68.08"],
    ["C"],
    "Using P = F/A: Apply the formula P = F/A with the given values.",
    ["Stress-strain","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0472', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Viscosity', 'Hard', 'single_correct',
    [],
    ["64.18","109.95","56.10","97.50"],
    ["A"],
    "Using P = F/A: Apply the formula P = F/A with the given values.",
    ["Viscosity","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0473', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Viscosity', 'Easy', 'single_correct',
    [],
    ["59.67","51.37","32.22","95.35"],
    ["B"],
    "Using P = P₀ + ρgh: Apply the formula P = P₀ + ρgh with the given values.",
    ["Viscosity","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0474', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Viscosity', 'Easy', 'single_correct',
    [],
    ["60.15","75.30","110.41","68.06"],
    ["B"],
    "Using P = P₀ + ρgh: Apply the formula P = P₀ + ρgh with the given values.",
    ["Viscosity","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0475', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Young\'s modulus', 'Medium', 'single_correct',
    [],
    ["46.84","36.46","80.36","78.49"],
    ["D"],
    "Using Buoyant force = ρVg: Apply the formula Buoyant force = ρVg with the given values.",
    ["Young\'s modulus","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0476', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Buoyancy', 'Hard', 'single_correct',
    [],
    ["44.48","53.70","33.78","50.20"],
    ["A"],
    "Using Strain = ΔL/L: Apply the formula Strain = ΔL/L with the given values.",
    ["Buoyancy","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0477', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Buoyancy', 'Hard', 'single_correct',
    [],
    ["20.40","34.72","11.87","11.36"],
    ["A"],
    "Using Y = Stress/Strain: Apply the formula Y = Stress/Strain with the given values.",
    ["Buoyancy","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0478', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Stress-strain', 'Easy', 'single_correct',
    [],
    ["27.40","36.31","47.73","22.23"],
    ["C"],
    "Using Strain = ΔL/L: Apply the formula Strain = ΔL/L with the given values.",
    ["Stress-strain","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0479', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Viscosity', 'Hard', 'single_correct',
    [],
    ["43.60","82.08","24.09","68.01"],
    ["D"],
    "Using P = F/A: Apply the formula P = F/A with the given values.",
    ["Viscosity","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0480', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Buoyancy', 'Easy', 'single_correct',
    [],
    ["18.06","23.14","11.96","26.18"],
    ["B"],
    "Using Stress = F/A: Apply the formula Stress = F/A with the given values.",
    ["Buoyancy","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0481', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Viscosity', 'Easy', 'single_correct',
    [],
    ["38.87","67.33","54.02","27.15"],
    ["A"],
    "Using Strain = ΔL/L: Apply the formula Strain = ΔL/L with the given values.",
    ["Viscosity","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0482', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Easy', 'single_correct',
    [],
    ["27.95","14.39","30.68","19.17"],
    ["B"],
    "Using Y = Stress/Strain: Apply the formula Y = Stress/Strain with the given values.",
    ["Pressure","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0483', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Surface tension', 'Easy', 'single_correct',
    [],
    ["69.20","133.55","94.32","49.17"],
    ["C"],
    "Using Stress = F/A: Apply the formula Stress = F/A with the given values.",
    ["Surface tension","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0484', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Buoyancy', 'Hard', 'single_correct',
    [],
    ["96.13","167.46","71.20","119.77"],
    ["D"],
    "Using Strain = ΔL/L: Apply the formula Strain = ΔL/L with the given values.",
    ["Buoyancy","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0485', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Buoyancy', 'Medium', 'single_correct',
    [],
    ["52.50","83.05","66.62","91.15"],
    ["D"],
    "Using Strain = ΔL/L: Apply the formula Strain = ΔL/L with the given values.",
    ["Buoyancy","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0486', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Stress-strain', 'Hard', 'single_correct',
    [],
    ["8.99","17.65","4.72","15.81"],
    ["A"],
    "Using Buoyant force = ρVg: Apply the formula Buoyant force = ρVg with the given values.",
    ["Stress-strain","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0487', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Stress-strain', 'Medium', 'single_correct',
    [],
    ["95.22","49.21","152.90","154.27"],
    ["C"],
    "Using P = P₀ + ρgh: Apply the formula P = P₀ + ρgh with the given values.",
    ["Stress-strain","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0488', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Young\'s modulus', 'Hard', 'single_correct',
    [],
    ["80.00","42.39","44.44","106.63"],
    ["C"],
    "Using P = P₀ + ρgh: Apply the formula P = P₀ + ρgh with the given values.",
    ["Young\'s modulus","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0489', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Viscosity', 'Medium', 'single_correct',
    [],
    ["3.66","3.57","1.95","5.33"],
    ["A"],
    "Using Strain = ΔL/L: Apply the formula Strain = ΔL/L with the given values.",
    ["Viscosity","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0490', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Viscosity', 'Easy', 'single_correct',
    [],
    ["25.05","21.47","23.05","13.35"],
    ["A"],
    "Using Strain = ΔL/L: Apply the formula Strain = ΔL/L with the given values.",
    ["Viscosity","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0491', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Buoyancy', 'Medium', 'single_correct',
    [],
    ["41.13","40.17","79.21","67.72"],
    ["B"],
    "Using P = F/A: Apply the formula P = F/A with the given values.",
    ["Buoyancy","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0492', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Stress-strain', 'Easy', 'single_correct',
    [],
    ["83.43","100.74","122.56","107.78"],
    ["C"],
    "Using Buoyant force = ρVg: Apply the formula Buoyant force = ρVg with the given values.",
    ["Stress-strain","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0493', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Viscosity', 'Hard', 'single_correct',
    [],
    ["33.95","33.19","58.42","39.45"],
    ["D"],
    "Using Strain = ΔL/L: Apply the formula Strain = ΔL/L with the given values.",
    ["Viscosity","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0494', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Stress-strain', 'Medium', 'single_correct',
    [],
    ["42.97","63.77","75.72","30.72"],
    ["B"],
    "Using P = P₀ + ρgh: Apply the formula P = P₀ + ρgh with the given values.",
    ["Stress-strain","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0495', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Young\'s modulus', 'Hard', 'single_correct',
    [],
    ["86.43","149.15","172.43","152.37"],
    ["B"],
    "Using Stress = F/A: Apply the formula Stress = F/A with the given values.",
    ["Young\'s modulus","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0496', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Viscosity', 'Medium', 'single_correct',
    [],
    ["86.76","159.22","104.09","78.80"],
    ["A"],
    "Using P = F/A: Apply the formula P = F/A with the given values.",
    ["Viscosity","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0497', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Hard', 'single_correct',
    [],
    ["75.51","66.25","100.83","119.66"],
    ["C"],
    "Using Stress = F/A: Apply the formula Stress = F/A with the given values.",
    ["Pressure","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0498', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Stress-strain', 'Easy', 'single_correct',
    [],
    ["41.20","26.35","56.59","66.58"],
    ["A"],
    "Using P = F/A: Apply the formula P = F/A with the given values.",
    ["Stress-strain","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0499', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Buoyancy', 'Hard', 'single_correct',
    [],
    ["48.67","44.93","45.24","44.88"],
    ["A"],
    "Using Stress = F/A: Apply the formula Stress = F/A with the given values.",
    ["Buoyancy","class 11","physics"]
  );

  q('GEN-PHY-PROPERTIESOFSOLIDSAN-0500', 'Physics', 'Class 11', 'Properties of Solids and Fluids', 'Pressure', 'Medium', 'single_correct',
    [],
    ["99.23","92.61","163.86","50.82"],
    ["C"],
    "Using Strain = ΔL/L: Apply the formula Strain = ΔL/L with the given values.",
    ["Pressure","class 11","physics"]
  );

  });
window.__JEE_CLASS11_ADDITIONAL_PHYSICS__ = QS;
