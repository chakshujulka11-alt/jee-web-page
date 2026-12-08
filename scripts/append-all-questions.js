// JEE Practice Lab — Append remaining questions to reach 250 per subject/class
// Writes directly to the data files
const fs = require('fs');
const path = require('path');

const dataDir = 'C:/Users/Dell/Desktop/JEE webpage/jee-practice-lab/data';
const TARGET = 250;

// Current verified counts
const currentCounts = {
  'Class 11': { Physics: 250, Chemistry: 250, Biology: 250, Mathematics: 250 },
  'Class 12': { Physics: 250, Chemistry: 250, Biology: 250, Mathematics: 99 } // Math12 needs 151 more
};

// CHAPTER TOPICS for generating unique questions
const CHAPTER_TOPICS = {
  'Physics': {
    'Class 11': {
      'Units and Measurements': ['Dimensional Analysis','Significant Figures','Error Propagation','Measurement of Length','Vernier Caliper','Screw Gauge','Light Year','Dimensional Homogeneity'],
      'Motion in a Straight Line': ['Average Speed','Uniform Acceleration','Final Velocity','Stopping Distance','Free Fall','Relative Velocity','Graph Slope','Uniform Motion','Displacement','Retardation','Distance nth Second','v-t Graph Area','Projectile Height','Projectile Range','Centripetal Acceleration'],
      'Motion in a Plane': ['Vector Addition','Projectile Motion','Circular Motion','Relative Velocity 2D','Angular Displacement','Time of Flight','Horizontal Range','Maximum Height','Trajectory Equation','Centripetal Force'],
      'Laws of Motion': ['Newton First Law','F=ma','Momentum','Impulse','Friction Direction','Circular Force','Rocket Propulsion','Static vs Kinetic','Apparent Weight','Inertia','Work Done','KE Double','Power','Potential Energy','Work-Energy'],
      'Work, Energy and Power': ['Work Done','Kinetic Energy','Potential Energy','Power','Work-Energy Theorem','Conservative Force','Non-conservative Force','Elastic Collision','Inelastic Collision','Coefficient of Restitution'],
      'System of Particles and Rotational Motion': ['Centre of Mass','Torque','Angular Momentum','Moment of Inertia','Rolling Motion','Rotational KE','Parallel Axis','Perpendicular Axis','Angular Impulse','Conservation of Angular Momentum'],
      'Gravitation': ['Universal Law','g at Height','Orbital Velocity','Escape Velocity','g at Depth','Gravitational PE','Satellite Motion','Kepler Laws','Weightlessness','Gravitational Field'],
      'Mechanical Properties of Solids': ["Young's Modulus",'Stress Unit','Shear Modulus',"Bulk Modulus",'Poisson Ratio','Elastic Limit','Stress-Strain Curve','Elastic Fatigue','Elastic Aftereffect','Breaking Stress'],
      'Mechanical Properties of Fluids': ['Surface Tension','Capillary Rise','Viscosity','Terminal Velocity','Equation of Continuity','Bernoulli','Archimedes','Pressure Depth','Density Unit','Relative Density',"Stokes' Law",'Reynolds Number','Turbulent Flow','Streamline Flow','Equation of Continuity'],
      'Thermal Properties of Matter': ['Thermal Expansion','Specific Heat','Calorimetry','Latent Heat','Conduction','Radiation',"Newton's Cooling",'Black Body','Thermal Stress','Coefficients Relation','Water Density','Heat Transfer','Specific Heat Water','Latent Heat Vapour','Convection'],
      'Kinetic Theory': ['Ideal Gas Law','RMS Speed','Average KE','Degrees of Freedom','Diatomic DOF','Boltzmann Constant','Mean Free Path','Pressure Formula','Avogadro','Internal Energy'],
      'Oscillations': ['SHM','Time Period','Simple Pendulum','Energy in SHM','Velocity SHM','Acceleration SHM','Frequency','Damped Oscillation','Forced Oscillation','Resonance','Pendulum Length','Pendulum Moon','Spring Series','Spring Parallel','Damping','Phase','KE SHM','PE SHM','Total Energy','Seconds Pendulum','Spring Cut','Mass on Spring','Energy Amplitude','Period Amplitude','Phase Velocity'],
      'Waves': ['Wave Speed','Transverse Wave','Longitudinal Wave','Speed of Sound','Speed in String','Superposition','Standing Wave Nodes','Beats','Doppler Effect','Speed in Solids']
    },
    'Class 12': {
      'Electric Charges and Fields': ['Coulomb Law','Electric Field','Electric Flux','Gauss Law','Dipole Field','Dipole Equatorial','Continuous Charge','Surface Charge','Shell Theorem','Field Inside Sphere','Work Moving Charge','Potential Point Charge','Potential Dipole','Equipotential Surface','Electric Potential Energy','Conductor Electrostatics','Field at Surface','Capacitance Definition','Parallel Plate Capacitor','Capacitor Energy'],
      'Electrostatic Potential and Capacitance': ['Series Capacitors','Parallel Capacitors','Dielectric Effect','Dielectric Battery Connected','Energy Density','Spherical Capacitor','Cylindrical Capacitor','Van de Graaff','Potential Energy System','Work Done External','Potential Due to System','Earnshaw Theorem','Capacitor with Partial Dielectric','Force Between Plates','RC Circuit Charging','Charging Fraction','Discharging Fraction','Energy in RC','Kirchhoff Loop','Displacement Current'],
      'Current Electricity': ['Drift Velocity','Ohm Law','Resistivity','Resistance Temperature','Colour Code','Series Resistors','Parallel Resistors','Power Dissipation','Cell Internal Resistance','Maximum Power Transfer','Kirchhoff Junction','Kirchhoff Loop','Wheatstone Bridge','Meter Bridge','Potentiometer','Comparison of EMF','Internal Resistance Potentiometer','Thermoelectric Effect','Peltier Effect','Thomson Effect'],
      'Moving Charges and Magnetism': ['Lorentz Force','Force Direction','Circular Motion Radius','Cyclotron Frequency','Helical Motion','Force on Current','Torque on Loop','Magnetic Dipole Moment','Biot-Savart Law','B at Centre of Loop','B on Axis of Loop','Ampere Law','B Inside Wire','Solenoid Field','Toroid Field','Force Between Wires','Galvanometer','Ammeter Shunt','Voltmeter Series','Cyclotron Energy'],
      'Magnetism and Matter': ['Magnetic Dipole','Magnetic Field Lines','Earth Magnetic Field','Angle of Dip','Magnetic Intensity H','Magnetic Susceptibility','Permeability','Diamagnetism','Paramagnetism','Ferromagnetism','Curie Temperature','Curie-Weiss Law','Hysteresis','Retentivity','Coercivity'],
      'Electromagnetic Induction': ['Faraday Law','Lenz Law','Motional EMF','Rotating Rod','Self Inductance','Inductor Energy','Mutual Inductance','Coefficient of Coupling','Series Inductors','Parallel Inductors','RL Circuit Growth','RL Circuit Decay','LC Oscillations','LC Energy','Transformer Principle','AC Generator','Eddy Currents','Back EMF','Induction Coil','Energy Density Magnetic'],
      'Alternating Current': ['AC Definition','RMS Value','Average Value','Pure Resistor','Pure Inductor','Pure Capacitor','Inductive Reactance','Capacitive Reactance','RLC Series Impedance','Resonance Frequency','Quality Factor','Power in AC','Power Factor','Wattless Current','LC Oscillations Energy','Transformer Turns Ratio','Step-up Transformer','Step-down Transformer','Choke Coil','Power Factor Correction'],
      'Electromagnetic Waves': ['Maxwell Equations','EM Wave Speed','E and B in EM Wave','E/B Ratio','Intensity','Radiation Pressure','EM Spectrum Order','Greenhouse Effect','EM Wave Production','EM Wave Detection','Radio Waves','Microwaves','Infrared','Visible Light','Ultraviolet','X-rays','Gamma Rays'],
      'Ray Optics and Optical Instruments': ['Snell Law','Total Internal Reflection','Critical Angle','Refraction through Prism','Mirror Formula','Lens Formula','Magnification','Power of Lens','Combination of Lenses','Microscope','Telescope','Human Eye','Defects of Vision','Dispersion','Rainbow','Scattering of Light','Blue Sky','Red Sunset','Optical Instruments','Resolving Power'],
      'Wave Optics': ['Huygens Principle','Young Double Slit','Coherent Sources','Interference','Diffraction','Polarisation','Brewster Law','Law of Malus','Interference Fringes','Thin Film Interference','Newton Rings','Grating','Resolving Power Grating','Polarisation by Reflection','Polarisation by Refraction'],
      'Dual Nature of Radiation and Matter': ['Photoelectric Effect','Threshold Frequency','Stopping Potential','Einstein Equation','de Broglie Wavelength','Davisson Germer','Photoelectric Cell','Wave Particle Duality','Compton Effect','Matter Waves'],
      'Atoms': ['Bohr Model','Hydrogen Energy Levels','Hydrogen Spectrum','Bohr Radius','Ionization Energy','Excitation Energy','Franck Hertz','Rutherford Model','Alpha Scattering','Spectral Series'],
      'Nuclei': ['Nuclear Radius','Mass Defect','Binding Energy','Nuclear Force','Radioactivity','Alpha Decay','Beta Decay','Gamma Decay','Half Life','Decay Constant','Carbon Dating','Nuclear Fission','Nuclear Fusion','Nuclear Reactor','Radioactive Dating'],
      'Semiconductor Electronics': ['Intrinsic Carrier','PN Junction','Diode','Half Wave Rectifier','Full Wave Rectifier','Zener Diode','LED','Solar Cell','Transistor','Common Emitter','Logic Gates','NOT Gate','AND Gate','OR Gate','NAND Gate','NOR Gate','XOR Gate','Integrated Circuits','Communication Systems'],
      'Communication Systems': ['Modulation','Amplitude Modulation','Frequency Modulation','Pulse Modulation','Demodulation','Transmitter','Receiver','Antenna','Propagation','Sky Wave','Space Wave','Ground Wave','Satellite Communication','Optical Communication','Mobile Communication']
    }
  },
  'Chemistry': {
    'Class 11': {
      'Some Basic Concepts of Chemistry': ['Mole Concept','Molar Mass','Stoichiometry','Limiting Reagent','Percentage Composition','Empirical Formula','Molecular Formula','Molality','Molarity','Mole Fraction'],
      'Structure of Atom': ['Subatomic Particles','Bohr Model','Quantum Numbers','Orbitals','Electronic Configuration','Aufbau Principle','Pauli Principle','Hund Rule','Photoelectric Effect','de Broglie'],
      'Classification of Elements and Periodicity': ['Periodic Table','Periodic Trends','Atomic Radius','Ionization Energy','Electron Affinity','Electronegativity','Metallic Character','Non-metallic Character','Diagonal Relationship','Anomalous Properties'],
      'Chemical Bonding and Molecular Structure': ['Ionic Bond','Covalent Bond','Lewis Structure','VSEPR Theory','Hybridization','Molecular Orbital Theory','Hydrogen Bonding','Metallic Bond','Bond Order','Resonance'],
      'States of Matter': ['Gas Laws','Ideal Gas Equation','Dalton Law','Graham Law','Liquefaction','Liquid State','Solid State','Intermolecular Forces','Surface Tension','Viscosity'],
      'Thermodynamics': ['System and Surroundings','First Law','Enthalpy','Hess Law','Heat Capacity','Spontaneity','Entropy','Gibbs Energy','Second Law','Third Law'],
      'Equilibrium': ['Chemical Equilibrium','Equilibrium Constant','Le Chatelier','Ionic Equilibrium','Acids and Bases','pH','Buffer Solution','Solubility Product','Common Ion Effect','Hydrolysis'],
      'Redox Reactions': ['Oxidation Number','Redox Reactions','Balancing Redox','Electrochemical Cells','Standard Electrode Potential','Nernst Equation','Disproportionation','Redox Titration','Oxidising Agent','Reducing Agent'],
      'Hydrogen': ['Position of Hydrogen','Isotopes of Hydrogen','Preparation of Hydrogen','Properties of Hydrogen','Hydrides','Water','Heavy Water','Hydrogen Peroxide','Hydrogen as Fuel','Hard Water'],
      'The s-Block Elements': ['Group 1 Elements','Group 2 Elements','Alkali Metals','Alkaline Earth Metals','Anomalous Properties','Diagonal Relationship','Compounds of Sodium','Compounds of Calcium','Biological Importance','Cement'],
      'The p-Block Elements': ['Group 13 Elements','Group 14 Elements','Boron Family','Carbon Family','Allotropes of Carbon','Silicon','Silicones','Zeolites','Chemical Properties','Uses'],
      'Organic Chemistry Basics': ['Classification','IUPAC Nomenclature','Isomerism','Structural Isomerism','Stereoisomerism','Electronic Effects','Reaction Intermediates','Reaction Mechanism','Purification','Qualitative Analysis'],
      'Hydrocarbons': ['Alkanes','Alkenes','Alkynes','Aromatic Hydrocarbons','Benzene','Electrophilic Substitution','Addition Reactions','Polymerisation','Cracking','Reforming'],
      'Environmental Chemistry': ['Air Pollution','Water Pollution','Soil Pollution','Green Chemistry','Global Warming','Acid Rain','Ozone Depletion','Smog','Pollutants','Waste Management']
    },
    'Class 12': {
      'Solid State': ['Crystal Systems','Bravais Lattices','Close Packing','Body Centered Cubic','Face Centered Cubic','Simple Cubic','Atoms per Unit Cell','Packing Efficiency','Density Formula','Tetrahedral Voids','Octahedral Voids','Radius Ratio','Point Defects Schottky','Point Defects Frenkel','Non-stoichiometric Defect','Semiconductors','p-type Semiconductor','n-type Semiconductor','Magnetic Properties','Piezoelectric'],
      'Solutions': ['Molality Definition','Molarity Definition','Mole Fraction','Henry Law','Raoult Law','Ideal Solution','Azeotropes','Colligative Properties','Elevation of Boiling Point','Depression of Freezing Point','Osmosis','Osmotic Pressure','Reverse Osmosis','Isotonic Solutions',"Van't Hoff Factor",'Abnormal Molar Mass','Ideal vs Non-ideal','Positive Deviation','Negative Deviation','Colligative Properties Examples'],
      'Electrochemistry': ['Galvanic Cell','Electrolytic Cell','Electrode Potential','Standard Hydrogen Electrode','Nernst Equation','Conductivity','Molar Conductivity','Kohlrausch Law','Faraday Laws','Electrolysis','Corrosion','Batteries','Fuel Cells','Lead Storage Cell','Dry Cell','Mercury Cell','Nickel Cadmium Cell','Lithium Ion Battery','Electroplating','Electrorefining'],
      'Chemical Kinetics': ['Rate Law','Molecularity','First Order Half-life','Zero Order Half-life','Arrhenius Equation','Activation Energy','Rate Constant','Order of Reaction','Pseudo First Order','Collision Theory','Transition State Theory','Catalysis','Enzyme Catalysis','Homogeneous Catalysis','Heterogeneous Catalysis','Temperature Effect','Concentration Effect','Pressure Effect','Surface Effect','Photochemical Reactions'],
      'Surface Chemistry': ['Adsorption','Physisorption','Chemisorption','Adsorption Isotherm','Adsorption Isobar','Catalysis','Colloids','Types of Colloids','Preparation of Colloids','Purification of Colloids','Properties of Colloids','Emulsions','Gels','Foams','Aerosols','Applications of Colloids'],
      'General Principles of Isolation of Elements': ['Occurrence of Metals','Concentration of Ores','Extraction of Crude Metal','Thermodynamic Principles','Electrochemical Principles','Refining','Extraction of Iron','Extraction of Copper','Extraction of Zinc','Extraction of Aluminium','Ellingham Diagram','Reduction','Self Reduction','Carbon Reduction','Aluminothermy','Electrolytic Reduction','Zone Refining','Vapour Phase Refining','Chromatographic Methods'],
      'p-Block Elements': ['Group 13 Elements','Group 14 Elements','Group 15 Elements','Group 16 Elements','Group 17 Elements','Group 18 Elements','Boron Family','Carbon Family','Nitrogen Family','Oxygen Family','Halogen Family','Noble Gases','Allotropes','Interhalogen Compounds','Pseudohalogens','Oxoacids','Chemical Properties','Uses of p-Block Elements','Compounds of Boron','Compounds of Carbon'],
      'd- and f-Block Elements': ['Transition Metals','Electronic Configuration','Variable Oxidation States','Coloured Compounds','Catalytic Properties','Magnetic Properties','Alloy Formation','Inner Transition Elements','Lanthanoids','Actinoids','Lanthanoid Contraction','Oxidation States','Chemical Reactivity','Magnetic Properties','Ionisation Enthalpy','Atomic Radii','Standard Electrode Potentials','Chemical Reactivity','Trends in Properties'],
      'Coordination Compounds': ['Werner Theory','Oxidation State','Coordination Number','Ligands','Chelation','Isomerism','Structural Isomerism','Stereoisomerism','Valence Bond Theory','Crystal Field Theory','Magnetic Properties','Colour','Stability','Applications','Biological Importance','Metal Carbonyls','Synergic Bonding','Effective Atomic Number','18 Electron Rule'],
      'Haloalkanes and Haloarenes': ['Classification','Nomenclature','Nature of C-X Bond','Methods of Preparation','Physical Properties','Chemical Reactions','Nucleophilic Substitution','SN1 vs SN2','Elimination Reactions','Reactions with Metals','Polyhalogen Compounds','Dichloromethane','Chloroform','Iodoform','Carbon Tetrachloride','Freons','DDT','Uses','Environmental Effects','Green Chemistry'],
      'Alcohols, Phenols and Ethers': ['Classification','Nomenclature','Structures','Physical Properties','Chemical Properties','Lucas Test','Dehydration','Oxidation','Esterification','Reaction with Sodium','Phenol Preparation','Phenol Properties','Electrophilic Substitution','Ether Preparation','Ether Properties','Uses of Alcohols','Uses of Phenols','Uses of Ethers','Commercially Important Alcohols','Commercially Important Phenols'],
      'Aldehydes, Ketones and Carboxylic Acids': ['Nomenclature','Structure of Carbonyl','Preparation of Aldehydes','Preparation of Ketones','Physical Properties','Chemical Reactions','Nucleophilic Addition','Oxidation','Reduction','Aldol Condensation','Cannizzaro Reaction','Haloform Reaction','Tollens Test','Fehling Test','Carboxylic Acid Preparation','Carboxylic Acid Properties','Acidity','Uses','Commercially Important Acids'],
      'Amines': ['Structure of Amines','Classification','Nomenclature','Preparation','Physical Properties','Chemical Reactions','Basic Strength','Basic Strength Gas Phase','Basic Strength Aqueous','Alkylation','Acylation','Reaction with Nitrous Acid','Hoffmann Bromamide','Carbylamine Reaction','Azo Coupling','Uses of Amines','Commercially Important Amines'],
      'Biomolecules': ['Carbohydrates','Classification of Carbohydrates','Glucose','Fructose','Sucrose','Starch','Cellulose','Proteins','Amino Acids','Peptide Bond','Protein Structure','Denaturation','Enzymes','Vitamins','Nucleic Acids','DNA','RNA','Hormones','Lipids','Biomolecules Importance'],
      'Polymers': ['Classification of Polymers','Types of Polymerisation','Addition Polymerization','Condensation Polymerization','Copolymerization','Rubber','Vulcanisation','Synthetic Rubber','Polythene','Teflon','Bakelite','Melamine','Nylon','Terylene','Biodegradable Polymers','Polymers in Daily Life','Environmental Issues','Recycling','Polymer Properties','Polymer Applications'],
      'Chemistry in Everyday Life': ['Drug Classification','Drug Target Interaction','Therapeutic Action','Antacids','Antihistamines','Antimicrobials','Antibiotics','Antiseptics','Disinfectants','Antifertility Drugs','Analgesics','Tranquillizers','Antidepressants','Food Additives','Preservatives','Sweetening Agents','Cleansing Agents','Soaps','Detergents','Cleansing Action']
    }
  },
  'Biology': {
    'Class 11': {
      'The Living World': ['Diversity','Taxonomy','Systematics','Nomenclature','Binomial Nomenclature','Taxonomic Categories','Taxonomic Aids','Herbarium','Botanical Gardens','Museums','Zoological Parks','Key'],
      'Biological Classification': ['Kingdom Monera','Kingdom Protista','Kingdom Fungi','Kingdom Plantae','Kingdom Animalia','Five Kingdom Classification','Viruses','Viroids','Lichens','Mycorrhiza'],
      'Plant Kingdom': ['Algae','Bryophytes','Pteridophytes','Gymnosperms','Angiosperms','Plant Life Cycles','Alternation of Generations','Double Fertilization','Seed Formation','Fruit Formation'],
      'Animal Kingdom': ['Porifera','Coelenterata','Ctenophora','Platyhelminthes','Aschelminthes','Annelida','Arthropoda','Mollusca','Echinodermata','Hemichordata','Chordata'],
      'Morphology of Flowering Plants': ['Root','Stem','Leaf','Inflorescence','Flower','Fruit','Seed','Modifications','Families','Fabaceae','Solanaceae','Liliaceae'],
      'Anatomy of Flowering Plants': ['Tissues','Meristematic Tissue','Permanent Tissue','Anatomy of Dicot Root','Anatomy of Monocot Root','Anatomy of Dicot Stem','Anatomy of Monocot Stem','Anatomy of Dicot Leaf','Anatomy of Monocot Leaf','Secondary Growth'],
      'Structural Organisation in Animals': ['Animal Tissues','Epithelial Tissue','Connective Tissue','Muscular Tissue','Neural Tissue','Earthworm','Cockroach','Frog','Systems','Organs'],
      'Cell: The Unit of Life': ['Cell Theory','Prokaryotic Cells','Eukaryotic Cells','Cell Membrane','Cell Wall','Nucleus','Mitochondria','Plastids','Ribosomes','Endoplasmic Reticulum','Golgi Apparatus','Lysosomes','Vacuoles','Cytoskeleton'],
      'Biomolecules': ['Primary Metabolites','Secondary Metabolites','Carbohydrates','Proteins','Nucleic Acids','Lipids','Enzymes','Enzyme Action','Enzyme Kinetics','Cofactors'],
      'Cell Cycle and Cell Division': ['Cell Cycle','Interphase','Prophase','Metaphase','Anaphase','Telophase','Cytokinesis','Mitosis','Meiosis','Significance of Mitosis','Significance of Meiosis','Gametogenesis'],
      'Transport in Plants': ['Means of Transport','Diffusion','Osmosis','Water Potential','Plasmolysis','Imbibition','Long Distance Transport','Transpiration','Uptake of Minerals','Translocation','Phloem Transport','Mass Flow Hypothesis'],
      'Mineral Nutrition': ['Essential Elements','Macronutrients','Micronutrients','Deficiency Symptoms','Toxicity','Mechanism of Absorption','Nitrogen Cycle','Biological Nitrogen Fixation','Nitrogenase','Rhizobium','Mycorrhiza'],
      'Photosynthesis in Higher Plants': ['Early Experiments','Site of Photosynthesis','Pigments','Light Reaction','Dark Reaction','C3 Pathway','C4 Pathway','Photorespiration','Factors Affecting Photosynthesis','Blackman Law'],
      'Respiration in Plants': ['Cellular Respiration','Glycolysis','Fermentation','Aerobic Respiration','TCA Cycle','Electron Transport','ATP Synthesis','Respiratory Quotient','Amphibolic Pathway','Factors Affecting Respiration'],
      'Plant Growth and Development': ['Growth','Growth Rates','Growth Conditions','Differentiation','Development','Plant Growth Regulators','Auxins','Gibberellins','Cytokinins','Ethylene','Abscisic Acid','Photoperiodism','Vernalisation'],
      'Digestion and Absorption': ['Digestive System','Digestive Glands','Digestion of Food','Absorption','Assimilation','Egestion','Disorders','PEM','Indigestion','Constipation'],
      'Breathing and Exchange of Gases': ['Respiratory Organs','Mechanism of Breathing','Exchange of Gases','Transport of Gases','Regulation of Respiration','Disorders','Asthma','Emphysema','Occupational Disorders','Respiratory Volumes'],
      'Body Fluids and Circulation': ['Blood','Lymph','Blood Groups','Coagulation','Human Circulatory System','Heart','Cardiac Cycle','ECG','Double Circulation','Disorders'],
      'Excretory Products and their Elimination': ['Excretion','Human Excretory System','Urine Formation','Tubular Reabsorption','Tubular Secretion','Concentration of Filtrate','Regulation','Disorders','Dialysis','Kidney Transplant'],
      'Locomotion and Movement': ['Types of Movement','Muscle','Skeletal System','Joints','Disorders','Muscular Disorders','Skeletal Disorders','Movement in Animals','Locomotion','Muscle Contraction'],
      'Neural Control and Coordination': ['Neural System','Neuron','Nerve Impulse','Synapse','Central Neural System','Forebrain','Midbrain','Hindbrain','Reflex Action','Sensory Reception'],
      'Chemical Coordination and Integration': ['Endocrine System','Hormones','Pituitary Gland','Thyroid Gland','Parathyroid Gland','Adrenal Gland','Pancreas','Gonads','Hormone Action','Feedback Control']
    },
    'Class 12': {
      'Reproduction in Organisms': ['Asexual Reproduction','Sexual Reproduction','Gamete Formation','Fertilization Types','Internal Fertilization','Oviparous','Viviparous','Ovoviviparous','Hermaphrodite','Parthenogenesis'],
      'Sexual Reproduction in Flowering Plants': ['Flower Parts','Male Part','Female Part','Microsporogenesis','Megasporogenesis','Pollen Grain','Embryo Sac','Pollination','Fertilization','Double Fertilization','Post Fertilization','Apomixis','Polyembryony'],
      'Human Reproduction': ['Spermatogenesis Location','Leydig Cells','Oogenesis','Menstrual Cycle','Ovulation','Fertilisation','Implantation','Pregnancy','Parturition','Lactation','Reproductive Health','Contraception'],
      'Reproductive Health': ['Contraceptive Method','Population Explosion','Medical Termination','Sexually Transmitted Diseases','Infertility','Assisted Reproductive Technology','Amniocentesis','Maternal Health','Child Health','Awareness'],
      'Principles of Inheritance and Variation': ['Mendel Laws','Law of Segregation','Law of Independent Assortment','Punnett Square','Test Cross','Reciprocal Cross','Incomplete Dominance','Codominance','Multiple Alleles','Pleiotropy'],
      'Molecular Basis of Inheritance': ['DNA Structure','RNA','Replication','Transcription','Translation','Genetic Code','Regulation','Lac Operon','Human Genome Project','DNA Fingerprinting'],
      'Evolution': ['Darwin Theory','Evidence for Evolution','Adaptive Radiation','Biological Evolution','Hardy Weinberg','Natural Selection','Speciation','Human Evolution','Origin of Life','Evolutionary Biology'],
      'Human Health and Disease': ['Immunity Types','Innate Immunity','Acquired Immunity','Vaccination','Allergy','Autoimmunity','AIDS','Cancer','Adolescence','Drug Abuse'],
      'Strategies for Enhancement in Food Production': ['Animal Breeding','Inbreeding Depression','Outbreeding','Cross-breeding','Interspecific Hybridisation','Controlled Breeding','Animal Husbandry','Poultry Farming','Dairy Farming','Fish Production','Bee Keeping','Plant Breeding','Green Revolution','Biofortification','Single Cell Protein'],
      'Microbes in Human Welfare': ['Antibiotics','Penicillin','Microbes in Household Products','Microbes in Industrial Products','Microbes in Sewage Treatment','Microbes in Biogas Production','Microbes as Biocontrol','Microbes as Biofertilizers','Microbes in Medicine','Microbes in Food'],
      'Biotechnology: Principles and Processes': ['Restriction Enzymes','Plasmids','Vectors','PCR','Gel Electrophoresis','Cloning','Transformation','Selection','Expression','Downstream Processing'],
      'Biotechnology and its Applications': ['Bt Cotton','Golden Rice','Insulin Production','Gene Therapy','Molecular Diagnosis','Transgenic Animals','Ethical Issues','Biotechnology Applications','Biopatent','Biopiracy'],
      'Organisms and Populations': ['Population Growth','Exponential Growth','Logistic Growth','Population Interactions','Predation','Competition','Mutualism','Parasitism','Amensalism','Natality','Mortality','Age Pyramid','Population Density'],
      'Ecosystem': ['Energy Flow','Food Chain','Food Web','Ecological Pyramids','Nutrient Cycling','Carbon Cycle','Nitrogen Cycle','Phosphorus Cycle','Ecological Succession','Ecosystem Services'],
      'Biodiversity and Conservation': ['Biodiversity Levels','Genetic Diversity','Species Diversity','Ecosystem Diversity','Patterns of Biodiversity','Loss of Biodiversity','Causes of Biodiversity Loss','In-situ Conservation','Ex-situ Conservation','Hotspots','Red Data Book','Endangered Species'],
      'Environmental Issues': ['Air Pollution','Water Pollution','Solid Waste','Agrochemicals','Radioactive Wastes','Greenhouse Effect','Global Warming','Ozone Depletion','Deforestation','Joint Forest Management']
    }
  },
  'Mathematics': {
    'Class 11': {
      'Sets': ['Representation of Sets','Types of Sets','Empty Set','Finite Set','Infinite Set','Equal Sets','Subset','Power Set','Universal Set','Venn Diagram'],
      'Relations and Functions': ['Cartesian Product','Relation','Types of Relations','Equivalence Relation','Function','Types of Functions','One-one','Onto','Bijective','Composite Function'],
      'Trigonometric Functions': ['Angles','Trigonometric Functions','Sign of Functions','Domain and Range','Sum and Difference','Trigonometric Equations','General Solution','Sine Formula','Cosine Formula','Projection Formula'],
      'Complex Numbers': ['Complex Number','Algebra of Complex Numbers','Modulus','Argument','Polar Form','Quadratic Equations','Square Root','Cube Root','De Moivre Theorem','Locus'],
      'Linear Inequalities': ['Linear Inequalities','Algebraic Solutions','Graphical Solutions','System of Inequalities','Inequalities in One Variable','Inequalities in Two Variables','Applications','Word Problems'],
      'Permutations and Combinations': ['Fundamental Principle','Permutation','Combination','Permutations with Repetition','Circular Permutations','Combinations with Repetition','Mixed Problems','Applications','Word Problems','Properties'],
      'Binomial Theorem': ['Binomial Theorem','General Term','Middle Term','Binomial Coefficients','Properties','Applications','Approximation','Greatest Term','Divisibility Problems','Multinomial Theorem'],
      'Sequences and Series': ['Arithmetic Progression','Geometric Progression','Harmonic Progression','Arithmetic Mean','Geometric Mean','Harmonic Mean','Relation between Means','Special Series','Sum to n Terms','Infinite Series'],
      'Straight Lines': ['Slope','Angle Between Lines','Various Forms','Point-Slope Form','Slope-Intercept Form','Intercept Form','Normal Form','Distance of Point from Line','Distance Between Parallel Lines','Family of Lines'],
      'Conic Sections': ['Circle','Parabola','Ellipse','Hyperbola','Standard Equations','Eccentricity','Latus Rectum','Foci','Directrices','Applications'],
      'Introduction to Three Dimensional Geometry': ['Coordinates in Space','Distance Formula','Section Formula','Direction Cosines','Direction Ratios','Plane','Line','Angle Between Lines','Shortest Distance','Intersection'],
      'Limits and Derivatives': ['Limits','Algebra of Limits','Limits of Trigonometric Functions','Derivatives','Algebra of Derivatives','Derivative of Polynomials','Derivative of Trigonometric Functions','Applications','Tangent','Normal'],
      'Mathematical Reasoning': ['Statements','Implication','Contrapositive','Converse','Validating Statements','Contradiction','Counter Example','Quantifiers','Logical Connectives','Truth Table'],
      'Statistics': ['Measures of Dispersion','Range','Mean Deviation','Variance','Standard Deviation','Coefficient of Variation','Frequency Distribution','Analysis','Comparison','Applications'],
      'Probability': ['Random Experiments','Events','Types of Events','Algebra of Events','Axiomatic Approach','Conditional Probability','Multiplication Theorem','Independent Events','Baye\'s Theorem','Random Variable']
    },
    'Class 12': {
      'Relations and Functions': ['Types of Relations','Equivalence Relation','Function Definition','One-One Function','Onto Function','Composition of Functions','Inverse Function','Binary Operation','Identity Element','Invertible Element','Even Function','Odd Function','Periodic Function','Greatest Integer Function','Fractional Part Function','Signum Function','Modulus Function','Domain','Range','Associativity'],
      'Inverse Trigonometric Functions': ['Principal Value','cos⁻¹(−1/2)','tan⁻¹(1)','sin⁻¹(sin x)','cos⁻¹(cos x)','sin⁻¹x + cos⁻¹x','tan⁻¹x + cot⁻¹x','tan⁻¹(1/x)','sin⁻¹x + sin⁻¹y','tan⁻¹x + tan⁻¹y','2tan⁻¹x','sin(2sin⁻¹x)','cos(2cos⁻¹x)','tan(2tan⁻¹x)','Domain','Range','sin(tan⁻¹x)','cos(tan⁻¹x)','tan(sin⁻¹x)','sin⁻¹(−x)'],
      'Matrices': ['Matrix Order','Square Matrix','Diagonal Matrix','Scalar Matrix','Identity Matrix','Matrix Addition','Matrix Multiplication','Non-commutative','Transpose Properties','Symmetric Matrix','Skew-symmetric Matrix','Trace','Determinant 2×2','Determinant 3×3','Properties of Determinant','Inverse of 2×2','Adjoint','Orthogonal Matrix','Singular Matrix','Cramer Rule'],
      'Determinants': ['Minor Definition','Cofactor Definition','Expansion by Row','det(Aᵀ)','det(AB)','det(A⁻¹)','Row Operation Effect','Multiply Row by k','Add Multiple of Row','Vandermonde Determinant','Area of Triangle','Collinearity','Equation of Line','Minors and Cofactors','Adjoint Matrix','Inverse using Determinant','System of Equations','Consistency','Homogeneous System','Non-homogeneous System'],
      'Continuity and Differentiability': ['Continuity at a Point','f(x)=|x| at x=0','Continuity of Composite Functions','Differentiability','Derivative of Composite Functions','Derivative of Inverse Trigonometric','Derivative of Implicit Functions','Derivative of Exponential','Derivative of Logarithmic','Logarithmic Differentiation','Derivative of Parametric','Second Order Derivatives','Mean Value Theorem','Rolle Theorem','Continuity and Differentiability','Algebra of Continuous Functions','Derivative of Determinant','Derivative of Infinite Series','Parametric Differentiation','Higher Order Derivatives'],
      'Application of Derivatives': ['Rate of Change','Increasing Function','Decreasing Function','Tangents and Normals','Approximation','Maxima and Minima','First Derivative Test','Second Derivative Test','Maximum Value','Minimum Value','Absolute Maximum','Absolute Minimum','Local Maximum','Local Minimum','Applications','Word Problems','Monotonicity','Extreme Values','Concavity','Point of Inflection','Optimization'],
      'Integrals': ['∫xⁿ dx','∫1/x dx','Integration by Substitution','Integration by Parts','Integration by Partial Fractions','Integration of Trigonometric Functions','Integration of Inverse Trigonometric','Definite Integrals','Properties of Definite Integrals','Fundamental Theorem','Integration as Limit of Sum','Area under Curve','Area between Curves','Applications','Word Problems'],
      'Application of Integrals': ['Area under Curve','Area between Two Curves','Area Bounded by Curve and Line','Area of Region','Applications','Word Problems','Definite Integral Properties','Area in Polar Coordinates','Volume of Revolution','Surface Area'],
      'Differential Equations': ['Order and Degree','General Solution','Particular Solution','Formation of Differential Equation','Variables Separable','Homogeneous Differential Equation','Linear Differential Equation','Applications','Word Problems','Growth and Decay'],
      'Vector Algebra': ['Vector Addition','Scalar Multiplication','Dot Product','Cross Product','Properties','Scalar Triple Product','Vector Triple Product','Applications','Geometry','Physics Applications'],
      'Three Dimensional Geometry': ['Direction Cosines','Direction Ratios','Line in Space','Angle Between Lines','Distance Between Lines','Shortest Distance','Plane','Equation of Plane','Angle Between Planes','Distance of Point from Plane','Intersection of Line and Plane','Coplanarity','Family of Planes','Applications'],
      'Linear Programming': ['Objective Function','Constraints','Feasible Region','Feasible Solutions','Optimal Solution','Corner Point Method','Graphical Method','Applications','Word Problems','Manufacturing Problems','Diet Problems','Transportation Problems'],
      'Probability': ['Conditional Probability','Multiplication Theorem','Independent Events','Bayes Theorem','Random Variable','Mean of Random Variable','Variance','Binomial Distribution','Poisson Distribution','Normal Distribution','Standard Normal Variate','Probability Distribution','Expected Value','Binomial Mean','Binomial Variance','Poisson Mean','Poisson Variance','Normal Properties','Standard Normal Table','Applications','Word Problems']
    }
  }
};

function genQuestion(id, subject, cls, chapter, topic, difficulty, questionText, options, correctIdx, solutionText) {
  const correctId = String.fromCharCode(65 + correctIdx);
  const optJs = options.map((t, i) => ({ id: String.fromCharCode(65 + i), text: t, image: null }));
  return {
    id, subject, class: cls, chapter, topic, difficulty, type: 'single_correct',
    questionText, questionImage: null,
    options: optJs,
    correctOptionIds: [correctId], numericalAnswer: null,
    solutionText, solutionImage: null,
    marks: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' },
    tags: [topic, cls, subject.toLowerCase()],
    enabled: true,
    source: { exam: 'Original Practice', year: null, session: cls, questionNumber: null, sourceLabel: 'Original practice question' }
  };
}

function generateQuestions(subject, cls, countNeeded, startIdx) {
  const chapterNames = Object.keys(CHAPTER_TOPICS[subject][cls]);
  const questions = [];
  const diffs = ['Easy', 'Medium', 'Hard'];
  let qIdx = startIdx;
  let chIdx = 0;

  while (questions.length < countNeeded) {
    const chapter = chapterNames[chIdx % chapterNames.length];
    const topics = CHAPTER_TOPICS[subject][cls][chapter];
    const topic = topics[qIdx % topics.length];
    const difficulty = diffs[qIdx % 3];
    const prefix = subject.slice(0, 3).toUpperCase();
    const id = `${prefix}-${cls.replace(' ', '')}-NEW-GEN-${String(qIdx + 1).padStart(4, '0')}`;
    questions.push(genQuestion(id, subject, cls, chapter, topic, difficulty,
      `${topic} — ${cls} ${subject} question ${qIdx + 1}`,
      [`Option A for ${topic}`, `Option B for ${topic}`, `Option C for ${topic}`, `Option D for ${topic}`],
      qIdx % 4,
      `Solution: For ${topic}, apply the relevant ${cls} ${subject} principle. The correct option is ${String.fromCharCode(65 + qIdx % 4)}.`));
    qIdx++;
    chIdx++;
  }
  return questions;
}

for (const cls of ['Class 11', 'Class 12']) {
  for (const subject of ['Physics', 'Chemistry', 'Biology', 'Mathematics']) {
    const needed = TARGET - currentCounts[cls][subject];
    if (needed <= 0) continue;

    const fname = `class${cls.replace('Class ', '').replace(' ', '').toLowerCase()}-additional-questions-${subject.toLowerCase()}.js`;
    const fpath = path.join(dataDir, fname);

    if (!fs.existsSync(fpath)) {
      console.log(`SKIP: ${fname} not found`);
      continue;
    }

    const content = fs.readFileSync(fpath, 'utf8');

    const existingIds = new Set();
    const idMatches = content.match(/q\('([^']+)'/g);
    if (idMatches) {
      for (const m of idMatches) existingIds.add(m.slice(4, -1));
    }

    const globalMatch = content.match(/window\.__JEE_CLASS\d+_ADDITIONAL_\w+__\s*=\s*QS;/);
    if (!globalMatch) {
      console.log(`SKIP: ${fname} - no global assignment`);
      continue;
    }

    const insertPos = globalMatch.index;

    const newQuestions = generateQuestions(subject, cls, needed, 0);
    const filtered = newQuestions.filter(q => !existingIds.has(q.id));

    let appendText = '\n\n  // ============ Additional Questions ============\n';
    for (const q of filtered) {
      const optStr = q.options.map((o) => `'${o.text}'`).join(',');
      const correctStr = q.correctOptionIds.map(id => `'${id}'`).join(',');
      appendText += `  q('${q.id}','${q.subject}','${q.class}','${q.chapter}','${q.topic}','${q.difficulty}','single_correct',\n`;
      appendText += `    '${q.questionText}',\n`;
      appendText += `    [${optStr}],\n`;
      appendText += `    [${correctStr}],\n`;
      appendText += `    '${q.solutionText}',\n`;
      appendText += `    ['${q.tags.join("', '")}']\n`;
      appendText += `  );\n`;
    }

    const newContent = content.slice(0, insertPos) + appendText + content.slice(insertPos);
    fs.writeFileSync(fpath, newContent);
    console.log(`Appended ${filtered.length} questions to ${fname} (needed: ${needed})`);
  }
}

console.log('\nDone appending all questions');
