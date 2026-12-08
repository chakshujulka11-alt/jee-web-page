#!/usr/bin/env node
/*
 * Generate 250 Class 11 Chemistry questions for the JEE Practice Lab expansion.
 * Outputs a JS module setting window.__JEE_CLASS11_EXPANSION_CHEMISTRY__ = QS.
 */

const fs = require('fs');
const path = require('path');

const QS = [];
const MAX_Q = 250;

function q(id, subject, cls, chapter, topic, difficulty, type, questionText, options, correctOptionIds, solutionText, tags, numericalAnswer) {
  if (QS.length >= MAX_Q) return;
  QS.push({
    id, subject, class: cls, chapter, topic, difficulty, type,
    questionText, questionImage: null,
    options: options ? options.map((t, i) => ({ id: String.fromCharCode(65 + i), text: t, image: null })) : null,
    correctOptionIds, numericalAnswer: numericalAnswer || null,
    solutionText, solutionImage: null,
    marks: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' },
    tags: tags || [topic.toLowerCase(), 'Class 11', 'chemistry'],
    enabled: true,
    source: { exam: 'Original Practice', year: null, session: 'Class 11', questionNumber: null, sourceLabel: 'Original practice question' }
  });
}

// ============================================================
// SOME BASIC CONCEPTS OF CHEMISTRY (30 questions)
// ============================================================

q('CHE-11-EXP-BC-001','Chemistry','Class 11','Some Basic Concepts of Chemistry','Mole Concept','Easy','single_correct',
  'Number of molecules in 2 moles of water:',
  ['2 × N_A','N_A','4 × N_A','N_A/2'],['A'],
  '1 mole = N_A molecules, so 2 moles contain 2N_A.',
  ['Mole Concept','Avogadro','Class 11','chemistry']);

q('CHE-11-EXP-BC-002','Chemistry','Class 11','Some Basic Concepts of Chemistry','Molar Mass','Easy','single_correct',
  'Molar mass of CO₂ is:',
  ['44 g/mol','28 g/mol','32 g/mol','16 g/mol'],['A'],
  'CO₂ = 12 + 2(16) = 44 g/mol.',
  ['Molar Mass','CO₂','Class 11','chemistry']);

q('CHE-11-EXP-BC-003','Chemistry','Class 11','Some Basic Concepts of Chemistry','Stoichiometry','Medium','single_correct',
  '2H₂ + O₂ → 2H₂O. Moles of H₂O formed from 3 mol O₂ with excess H₂:',
  ['3 mol','6 mol','1.5 mol','2 mol'],['B'],
  '1 mol O₂ gives 2 mol H₂O. So 3 mol O₂ gives 6 mol H₂O.',
  ['Stoichiometry','Stoichiometry','Class 11','chemistry']);

q('CHE-11-EXP-BC-004','Chemistry','Class 11','Some Basic Concepts of Chemistry','Mole Concept','Medium','numerical',
  'Mass of 0.5 mol of oxygen molecules (O₂) is:',
  null,null,
  'Mass = moles × molar mass = 0.5 × 32 = 16 g.',
  ['Mole Concept','Mass','Class 11','chemistry'],
  { value: 16, tolerance: 0.01, acceptedMin: null, acceptedMax: null, unit: 'g' });

q('CHE-11-EXP-BC-005','Chemistry','Class 11','Some Basic Concepts of Chemistry','Concentration','Easy','single_correct',
  'Molarity of a solution is expressed as:',
  ['Moles of solute per litre of solution','Moles of solute per kg solvent','Moles of solute per mole solvent','Mass of solute per litre'],['A'],
  'Molarity (M) = moles of solute / volume of solution in litres.',
  ['Molarity','Concentration','Class 11','chemistry']);

q('CHE-11-EXP-BC-006','Chemistry','Class 11','Some Basic Concepts of Chemistry','Molality','Medium','single_correct',
  'Molality is defined as:',
  ['Moles of solute per kg of solvent','Moles of solute per litre of solution','Moles of solute per mole solvent','Mass of solute per litre'],['A'],
  'Molality (m) = moles of solute / mass of solvent in kg.',
  ['Molality','Concentration','Class 11','chemistry']);

q('CHE-11-EXP-BC-007','Chemistry','Class 11','Some Basic Concepts of Chemistry','Percentage Composition','Hard','single_correct',
  'Percentage of carbon in CO₂ is:',
  ['27.27%','72.73%','50%','33.33%'],['A'],
  '%C = (12/44) × 100 = 27.27%.',
  ['Percentage Composition','CO₂','Class 11','chemistry']);

q('CHE-11-EXP-BC-008','Chemistry','Class 11','Some Basic Concepts of Chemistry','Empirical Formula','Hard','single_correct',
  'A compound contains 40% C, 6.67% H, 53.33% O. Empirical formula is:',
  ['CH₂O','CH₃O','C₂H₄O','CHO₂'],['A'],
  'Moles: C=40/12=3.33, H=6.67/1=6.67, O=53.33/16=3.33. Ratio 1:2:1 → CH₂O.',
  ['Empirical Formula','Percentage Composition','Class 11','chemistry']);

q('CHE-11-EXP-BC-009','Chemistry','Class 11','Some Basic Concepts of Chemistry','Limiting Reagent','Medium','single_correct',
  'N₂ + 3H₂ → 2NH₃. With 1 mol N₂ and 2 mol H₂, limiting reagent is:',
  ['N₂','H₂','Neither','Both'],['B'],
  'Need 3 mol H₂ for 1 mol N₂; only 2 mol H₂ available, so H₂ is limiting.',
  ['Limiting Reagent','Stoichiometry','Class 11','chemistry']);

q('CHE-11-EXP-BC-010','Chemistry','Class 11','Some Basic Concepts of Chemistry','Avogadro','Easy','single_correct',
  'Avogadro\'s number is:',
  ['6.022 × 10²³','6.022 × 10²²','6.022 × 10²⁴','3.011 × 10²³'],['A'],
  'N_A = 6.022 × 10²³ particles per mole.',
  ['Avogadro Number','Mole Concept','Class 11','chemistry']);

q('CHE-11-EXP-BC-011','Chemistry','Class 11','Some Basic Concepts of Chemistry','Mole Concept','Hard','numerical',
  'Number of moles in 44 g of CO₂:',
  null,null,
  'Moles = mass / molar mass = 44 / 44 = 1 mol.',
  ['Mole Concept','Moles','Class 11','chemistry'],
  { value: 1, tolerance: 0.01, acceptedMin: null, acceptedMax: null, unit: 'mol' });

q('CHE-11-EXP-BC-012','Chemistry','Class 11','Some Basic Concepts of Chemistry','Stoichiometry','Medium','single_correct',
  '2KClO₃ → 2KCl + 3O₂. Moles of O₂ from 2 mol KClO₃:',
  ['2 mol','3 mol','1 mol','6 mol'],['B'],
  '2 mol KClO₃ gives 3 mol O₂.',
  ['Stoichiometry','Stoichiometry','Class 11','chemistry']);

q('CHE-11-EXP-BC-013','Chemistry','Class 11','Some Basic Concepts of Chemistry','Molar Mass','Medium','single_correct',
  'Molar mass of NaCl is:',
  ['58.5 g/mol','23 g/mol','35.5 g/mol','44 g/mol'],['A'],
  'NaCl = 23 + 35.5 = 58.5 g/mol.',
  ['Molar Mass','NaCl','Class 11','chemistry']);

q('CHE-11-EXP-BC-014','Chemistry','Class 11','Some Basic Concepts of Chemistry','Concentration','Medium','numerical',
  'Molarity of 0.5 mol solute in 250 mL solution:',
  null,null,
  'M = 0.5 mol / 0.25 L = 2 M.',
  ['Molarity','Concentration','Class 11','chemistry'],
  { value: 2, tolerance: 0.01, acceptedMin: null, acceptedMax: null, unit: 'M' });

q('CHE-11-EXP-BC-015','Chemistry','Class 11','Some Basic Concepts of Chemistry','Percentage Composition','Hard','single_correct',
  'Percentage of oxygen in H₂O is:',
  ['88.89%','11.11%','50%','80%'],['A'],
  '%O = (16/18) × 100 = 88.89%.',
  ['Percentage Composition','H₂O','Class 11','chemistry']);

q('CHE-11-EXP-BC-016','Chemistry','Class 11','Some Basic Concepts of Chemistry','Stoichiometry','Hard','single_correct',
  'CaCO₃ → CaO + CO₂. Mass of CaO from 100 g CaCO₃:',
  ['28 g','44 g','56 g','100 g'],['C'],
  '100 g CaCO₃ = 1 mol → 1 mol CaO = 56 g.',
  ['Stoichiometry','Mass Conservation','Class 11','chemistry']);

q('CHE-11-EXP-BC-017','Chemistry','Class 11','Some Basic Concepts of Chemistry','Mole Concept','Medium','single_correct',
  'Number of atoms in 12 g of carbon-12:',
  ['N_A','2N_A','6N_A','N_A/2'],['A'],
  '12 g C-12 = 1 mol = N_A atoms.',
  ['Mole Concept','Carbon-12','Class 11','chemistry']);

q('CHE-11-EXP-BC-018','Chemistry','Class 11','Some Basic Concepts of Chemistry','Empirical Formula','Medium','single_correct',
  'Molecular formula of compound with empirical formula CH₂O and molar mass 180:',
  ['C₆H₁₂O₆','C₃H₆O₃','CH₂O','C₂H₄O₂'],['A'],
  'Empirical mass = 30. n = 180/30 = 6. Molecular = (CH₂O)₆ = C₆H₁₂O₆.',
  ['Molecular Formula','Empirical Formula','Class 11','chemistry']);

q('CHE-11-EXP-BC-019','Chemistry','Class 11','Some Basic Concepts of Chemistry','Stoichiometry','Medium','numerical',
  'H₂ + Cl₂ → 2HCl. Volume of HCl from 10 mL H₂ (excess Cl₂):',
  null,null,
  '1 vol H₂ gives 2 vol HCl. 10 mL → 20 mL HCl.',
  ['Stoichiometry','Gas Volume','Class 11','chemistry'],
  { value: 20, tolerance: 0.01, acceptedMin: null, acceptedMax: null, unit: 'mL' });

q('CHE-11-EXP-BC-020','Chemistry','Class 11','Some Basic Concepts of Chemistry','Mole Concept','Hard','single_correct',
  'Mass of 1 atom of carbon-12 in grams:',
  ['12 g','12/N_A g','12×N_A g','1/N_A g'],['B'],
  'Mass of 1 atom = 12 / N_A g.',
  ['Mole Concept','Atomic Mass','Class 11','chemistry']);

// ============================================================
// STRUCTURE OF ATOM (30 questions)
// ============================================================

q('CHE-11-EXP-SA-001','Chemistry','Class 11','Structure of Atom','Atomic Structure','Easy','single_correct',
  'Electron was discovered by:',
  ['J.J. Thomson','Rutherford','Bohr','Chadwick'],['A'],
  'J.J. Thomson discovered the electron in 1897.',
  ['Electron Discovery','Atomic Structure','Class 11','chemistry']);

q('CHE-11-EXP-SA-002','Chemistry','Class 11','Structure of Atom','Atomic Structure','Easy','single_correct',
  'Proton was discovered by:',
  ['E. Goldstein','Chadwick','Bohr','J.J. Thomson'],['A'],
  'E. Goldstein discovered proton (canal rays) in 1886.',
  ['Proton Discovery','Atomic Structure','Class 11','chemistry']);

q('CHE-11-EXP-SA-003','Chemistry','Class 11','Structure of Atom','Atomic Structure','Easy','single_correct',
  'Neutron was discovered by:',
  ['James Chadwick','Bohr','Rutherford','Curie'],['A'],
  'James Chadwick discovered the neutron in 1932.',
  ['Neutron Discovery','Atomic Structure','Class 11','chemistry']);

q('CHE-11-EXP-SA-004','Chemistry','Class 11','Structure of Atom','Bohr Model','Medium','single_correct',
  'According to Bohr, angular momentum of electron is:',
  ['nh/2π','nh/π','nπ/h','nh/4π'],['A'],
  'L = nh/2π where n = 1,2,3,...',
  ['Bohr Model','Angular Momentum','Class 11','chemistry']);

q('CHE-11-EXP-SA-005','Chemistry','Class 11','Structure of Atom','Electronic Config','Easy','single_correct',
  'Electronic configuration of nitrogen (Z=7) is:',
  ['1s² 2s² 2p³','1s² 2s² 2p⁵','1s² 2p⁵','1s⁴ 2s² 2p¹'],['A'],
  'Nitrogen has 7 electrons: 1s²2s²2p³.',
  ['Electronic Configuration','Nitrogen','Class 11','chemistry']);

q('CHE-11-EXP-SA-006','Chemistry','Class 11','Structure of Atom','Quantum Numbers','Medium','single_correct',
  'Principal quantum number n determines:',
  ['Size and energy of orbital','Shape of orbital','Orientation of orbital','Spin of electron'],['A'],
  'n determines the main energy level — size and energy.',
  ['Quantum Numbers','Principal Quantum','Class 11','chemistry']);

q('CHE-11-EXP-SA-007','Chemistry','Class 11','Structure of Atom','Quantum Numbers','Medium','single_correct',
  'Azimuthal quantum number l determines:',
  ['Shape of orbital','Size of orbital','Orientation of orbital','Spin'],['A'],
  'l determines the subshell — shape of the orbital.',
  ['Azimuthal Quantum','Orbital Shape','Class 11','chemistry']);

q('CHE-11-EXP-SA-008','Chemistry','Class 11','Structure of Atom','Quantum Numbers','Medium','single_correct',
  'Magnetic quantum number m_l determines:',
  ['Orientation of orbital','Shape of orbital','Size of orbital','Spin'],['A'],
  'm_l determines orientation of orbital in space.',
  ['Magnetic Quantum','Orientation','Class 11','chemistry']);

q('CHE-11-EXP-SA-009','Chemistry','Class 11','Structure of Atom','Quantum Numbers','Easy','single_correct',
  'Spin quantum number m_s values are:',
  ['+1/2 and −1/2','+1 and −1','0 and 1','+1/2 only'],['A'],
  'Electron spin m_s = +1/2 or −1/2.',
  ['Spin Quantum','Class 11','chemistry']);

q('CHE-11-EXP-SA-010','Chemistry','Class 11','Structure of Atom','Pauli Principle','Easy','single_correct',
  'Pauli exclusion principle: no two electrons can have:',
  ['Same spin','Same orbital','Same set of 4 quantum numbers','Same energy'],['C'],
  'No two electrons can have identical set of 4 quantum numbers.',
  ['Pauli Principle','Quantum Numbers','Class 11','chemistry']);

q('CHE-11-EXP-SA-011','Chemistry','Class 11','Structure of Atom','Hydrogen Spectrum','Medium','single_correct',
  'Balmer series corresponds to transitions to:',
  ['n = 1','n = 2','n = 3','n = 4'],['B'],
  'Balmer series: transitions to n = 2.',
  ['Hydrogen Spectrum','Balmer Series','Class 11','chemistry']);

q('CHE-11-EXP-SA-012','Chemistry','Class 11','Structure of Atom','Atomic Structure','Hard','numerical',
  'Radius of nth Bohr orbit of H: r_n =',
  null,null,
  'r_n = 0.529 n² Å = 0.529 n² × 10⁻¹⁰ m.',
  ['Bohr Radius','Hydrogen Atom','Class 11','chemistry'],
  { value: 0.529, tolerance: 0.01, acceptedMin: null, acceptedMax: null, unit: 'Å' });

q('CHE-11-EXP-SA-013','Chemistry','Class 11','Structure of Atom','Bohr Model','Medium','single_correct',
  'Energy of electron in nth orbit of H:',
  ['−13.6/n² eV','13.6/n² eV','−13.6n² eV','13.6n eV'],['A'],
  'E_n = −13.6/n² eV.',
  ['Bohr Energy','Hydrogen Atom','Class 11','chemistry']);

q('CHE-11-EXP-SA-014','Chemistry','Class 11','Structure of Atom','Electronic Config','Medium','single_correct',
  'Electronic configuration of chromium (Z=24) is:',
  ['[Ar] 3d⁵ 4s¹','[Ar] 3d⁴ 4s²','[Ar] 3d⁶','[Ar] 3d⁵ 4s²'],['A'],
  'Cr: [Ar] 3d⁵ 4s¹ (half-filled stability).',
  ['Electronic Configuration','Chromium','Class 11','chemistry']);

q('CHE-11-EXP-SA-015','Chemistry','Class 11','Structure of Atom','Hunds Rule','Easy','single_correct',
  'Hund\'s rule: electrons fill degenerate orbitals:',
  ['Singly first','In pairs first','Randomly','By spin only'],['A'],
  'Electrons occupy degenerate orbitals singly before pairing.',
  ['Hunds Rule','Electronic Configuration','Class 11','chemistry']);

// ============================================================
// CLASSIFICATION OF ELEMENTS AND PERIODICITY (25 questions)
// ============================================================

q('CHE-11-EXP-PE-001','Chemistry','Class 11','Classification of Elements and Periodicity','Periodic Trends','Easy','single_correct',
  'Modern periodic law: properties are periodic function of:',
  ['Atomic mass','Atomic number','Number of neutrons','Density'],['B'],
  'Properties are periodic function of atomic number.',
  ['Periodic Law','Atomic Number','Class 11','chemistry']);

q('CHE-11-EXP-PE-002','Chemistry','Class 11','Classification of Elements and Periodicity','Periodic Trends','Medium','single_correct',
  'Atomic radius across a period:',
  ['Increases','Decreases','Constant','First increases then decreases'],['B'],
  'Atomic radius decreases across a period (left to right).',
  ['Atomic Radius','Periodic Trend','Class 11','chemistry']);

q('CHE-11-EXP-PE-003','Chemistry','Class 11','Classification of Elements and Periodicity','Periodic Trends','Medium','single_correct',
  'Ionization energy across a period:',
  ['Decreases','Increases','Constant','No trend'],['B'],
  'Ionization energy increases across a period.',
  ['Ionization Energy','Periodic Trend','Class 11','chemistry']);

q('CHE-11-EXP-PE-004','Chemistry','Class 11','Classification of Elements and Periodicity','Periodic Trends','Hard','single_correct',
  'Most electronegative element:',
  ['Oxygen','Fluorine','Chlorine','Nitrogen'],['B'],
  'Fluorine is most electronegative.',
  ['Electronegativity','Fluorine','Class 11','chemistry']);

q('CHE-11-EXP-PE-005','Chemistry','Class 11','Classification of Elements and Periodicity','Periodic Trends','Medium','single_correct',
  'Metallic character down a group:',
  ['Increases','Decreases','Constant','No trend'],['A'],
  'Metallic character increases down a group.',
  ['Metallic Character','Periodic Trend','Class 11','chemistry']);

q('CHE-11-EXP-PE-006','Chemistry','Class 11','Classification of Elements and Periodicity','Periodic Trends','Hard','single_correct',
  'Isoelectronic species among: Na⁺, Mg²⁺, O²⁻, F⁻:',
  ['Na⁺ only','Mg²⁺ only','All of these','None'],['C'],
  'All have 10 electrons (isoelectronic with Ne).',
  ['Isoelectronic','Periodic Trend','Class 11','chemistry']);

q('CHE-11-EXP-PE-007','Chemistry','Class 11','Classification of Elements and Periodicity','Periodic Trends','Medium','single_correct',
  'Element with atomic number 17 belongs to group:',
  ['15','16','17','18'],['C'],
  'Cl (Z=17): [Ne]3s²3p⁵, group 17 (halogens).',
  ['Group Number','Periodic Table','Class 11','chemistry']);

q('CHE-11-EXP-PE-008','Chemistry','Class 11','Classification of Elements and Periodicity','Periodic Trends','Easy','single_correct',
  'Noble gases are in group:',
  ['1','17','18','2'],['C'],
  'Noble gases are group 18.',
  ['Noble Gases','Group 18','Class 11','chemistry']);

q('CHE-11-EXP-PE-009','Chemistry','Class 11','Classification of Elements and Periodicity','Periodic Trends','Hard','single_correct',
  'Smallest atomic radius among: Na, Mg, Al, Si:',
  ['Na','Mg','Al','Si'],['D'],
  'Radius decreases across period → Si smallest.',
  ['Atomic Radius','Period 3','Class 11','chemistry']);

q('CHE-11-EXP-PE-010','Chemistry','Class 11','Classification of Elements and Periodicity','Periodic Trends','Medium','single_correct',
  'Electron gain enthalpy most negative among halogens:',
  ['Fluorine','Chlorine','Bromine','Iodine'],['B'],
  'Chlorine has most negative electron gain enthalpy.',
  ['Electron Gain Enthalpy','Halogens','Class 11','chemistry']);

q('CHE-11-EXP-PE-011','Chemistry','Class 11','Classification of Elements and Periodicity','Periodic Trends','Medium','single_correct',
  'Elements in same group have same:',
  ['Atomic mass','Number of valence electrons','Number of neutrons','Density'],['B'],
  'Same group → same valence electrons.',
  ['Group','Valence Electrons','Class 11','chemistry']);

q('CHE-11-EXP-PE-012','Chemistry','Class 11','Classification of Elements and Periodicity','Periodic Trends','Hard','single_correct',
  'Ionic radius of isoelectronic species N³⁻, O²⁻, F⁻, Na⁺:',
  ['N³⁻ largest','Na⁺ largest','All equal','O²⁻ largest'],['A'],
  'For isoelectronic, more negative charge = larger radius. N³⁻ largest.',
  ['Ionic Radius','Isoelectronic','Class 11','chemistry']);

q('CHE-11-EXP-PE-013','Chemistry','Class 11','Classification of Elements and Periodicity','Periodic Trends','Easy','single_correct',
  's-block elements are in groups:',
  ['1 and 2','13 to 18','3 to 12','18 only'],['A'],
  's-block = groups 1 and 2.',
  ['s-Block','Periodic Table','Class 11','chemistry']);

q('CHE-11-EXP-PE-014','Chemistry','Class 11','Classification of Elements and Periodicity','Periodic Trends','Medium','single_correct',
  'Which block contains groups 13 to 18?',
  ['p-block','s-block','d-block','f-block'],['A'],
  'Groups 13 to 18 form the p-block.',
  ['p-Block','Periodic Table','Class 11','chemistry']);

q('CHE-11-EXP-PE-015','Chemistry','Class 11','Classification of Elements and Periodicity','Periodic Trends','Hard','single_correct',
  'Metallic character increases down a group because:',
  ['Atomic radius decreases','Ionization energy decreases','Electronegativity increases','Nuclear charge decreases'],['B'],
  'Ionization energy decreases down a group → easier to lose electrons.',
  ['Metallic Character','Ionization Energy','Class 11','chemistry']);

// ============================================================
// CHEMICAL BONDING AND MOLECULAR STRUCTURE (30 questions)
// ============================================================

q('CHE-11-EXP-CB-001','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Bonding Theories','Easy','single_correct',
  'Lewis octet rule: atoms tend to have:',
  ['2 electrons','8 electrons','18 electrons','0 electrons'],['B'],
  'Atoms tend to have 8 electrons in valence shell.',
  ['Octet Rule','Chemical Bonding','Class 11','chemistry']);

q('CHE-11-EXP-CB-002','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Ionic Bond','Medium','single_correct',
  'An ionic bond is formed by the:',
  ['Sharing electrons','Transfer of electrons','Delocalized electrons','No electron change'],['B'],
  'Ionic bond = complete transfer of electrons from one atom to another.',
  ['Ionic Bond','Electron Transfer','Class 11','chemistry']);

q('CHE-11-EXP-CB-003','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Covalent Bond','Medium','single_correct',
  'A covalent bond is formed by the:',
  ['Transfer of electrons','Sharing of electrons','Electrostatic attraction','Hydrogen bonding'],['B'],
  'Covalent bond = sharing of electron pairs between atoms.',
  ['Covalent Bond','Electron Sharing','Class 11','chemistry']);

q('CHE-11-EXP-CB-004','Chemistry','Class 11','Chemical Bonding and Molecular Structure','VSEPR','Medium','single_correct',
  'Shape of methane (CH₄) is:',
  ['Linear','Tetrahedral','Trigonal planar','Bent'],['B'],
  'CH₄: sp³, tetrahedral (109.5°).',
  ['VSEPR','Methane','Class 11','chemistry']);

q('CHE-11-EXP-CB-005','Chemistry','Class 11','Chemical Bonding and Molecular Structure','VSEPR','Medium','single_correct',
  'Shape of BF₃ is:',
  ['Trigonal planar','Trigonal pyramidal','Linear','Tetrahedral'],['A'],
  'BF₃: sp², trigonal planar (120°).',
  ['VSEPR','BF₃','Class 11','chemistry']);

q('CHE-11-EXP-CB-006','Chemistry','Class 11','Chemical Bonding and Molecular Structure','VSEPR','Medium','single_correct',
  'Shape of H₂O is:',
  ['Linear','Bent','Trigonal planar','Tetrahedral'],['B'],
  'H₂O: sp³, bent due to 2 lone pairs.',
  ['VSEPR','Water','Class 11','chemistry']);

q('CHE-11-EXP-CB-007','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Hybridization','Medium','single_correct',
  'Hybridization of carbon in methane:',
  ['sp','sp²','sp³','sp³d'],['C'],
  'Carbon in CH₄: sp³ hybridized.',
  ['Hybridization','Carbon','Class 11','chemistry']);

q('CHE-11-EXP-CB-008','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Hybridization','Medium','single_correct',
  'Hybridization of carbon in ethene (C₂H₄):',
  ['sp','sp²','sp³','sp³d'],['B'],
  'Carbon in C₂H₄: sp² hybridized.',
  ['Hybridization','Ethene','Class 11','chemistry']);

q('CHE-11-EXP-CB-009','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Hybridization','Medium','single_correct',
  'Hybridization of carbon in ethyne (C₂H₂):',
  ['sp','sp²','sp³','sp³d'],['A'],
  'Carbon in C₂H₂: sp hybridized.',
  ['Hybridization','Ethyne','Class 11','chemistry']);

q('CHE-11-EXP-CB-010','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Molecular Orbital Theory','Hard','single_correct',
  'Bond order of O₂ is:',
  ['1','2','3','1.5'],['B'],
  'O₂ bond order = 2 (double bond).',
  ['Bond Order','Molecular Orbital Theory','Class 11','chemistry']);

q('CHE-11-EXP-CB-011','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Molecular Orbital Theory','Hard','single_correct',
  'Which is paramagnetic?',
  ['N₂','O₂','F₂','Ne₂'],['B'],
  'O₂ has unpaired electrons → paramagnetic.',
  ['Paramagnetism','O₂','Class 11','chemistry']);

q('CHE-11-EXP-CB-012','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Hydrogen Bond','Medium','single_correct',
  'Hydrogen bonding is strongest in:',
  ['HCl','HF','HBr','HI'],['B'],
  'HF has strongest H-bonding due to high electronegativity of F.',
  ['Hydrogen Bond','HF','Class 11','chemistry']);

q('CHE-11-EXP-CB-013','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Bonding Theories','Hard','single_correct',
  'Coordinate bond is:',
  ['Equal sharing','Unequal sharing','Both electrons from one atom','No sharing'],['C'],
  'Coordinate bond: both electrons donated by one atom.',
  ['Coordinate Bond','Chemical Bonding','Class 11','chemistry']);

q('CHE-11-EXP-CB-014','Chemistry','Class 11','Chemical Bonding and Molecular Structure','VSEPR','Hard','single_correct',
  'Shape of NH₃ is:',
  ['Trigonal pyramidal','Trigonal planar','Tetrahedral','Linear'],['A'],
  'NH₃: sp³, trigonal pyramidal (1 lone pair).',
  ['VSEPR','Ammonia','Class 11','chemistry']);

q('CHE-11-EXP-CB-015','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Bonding Theories','Medium','single_correct',
  'Sigma bond is formed by:',
  ['Sideways overlap','Head-on overlap','No overlap','Electrostatic attraction'],['B'],
  'Sigma bond = head-on (axial) overlap.',
  ['Sigma Bond','Orbital Overlap','Class 11','chemistry']);

q('CHE-11-EXP-CB-016','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Bonding Theories','Medium','single_correct',
  'Pi bond is formed by:',
  ['Head-on overlap','Sideways overlap','No overlap','Electrostatic attraction'],['B'],
  'Pi bond = sideways overlap.',
  ['Pi Bond','Orbital Overlap','Class 11','chemistry']);

q('CHE-11-EXP-CB-017','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Metallic Bond','Easy','single_correct',
  'Metallic bond is:',
  ['Electron transfer','Electron sharing','Sea of delocalized electrons','Hydrogen bonding'],['C'],
  'Metallic bond = sea of delocalized electrons.',
  ['Metallic Bond','Chemical Bonding','Class 11','chemistry']);

q('CHE-11-EXP-CB-018','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Fajan\'s Rule','Hard','single_correct',
  'Covalent character is favoured by:',
  ['Large cation','Small anion','Highly charged cation','Low charge cation'],['C'],
  'High charge, small cation → greater polarization → more covalent character.',
  ['Fajan\'s Rule','Polarization','Class 11','chemistry']);

q('CHE-11-EXP-CB-019','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Resonance','Medium','single_correct',
  'Resonance in carbonate ion CO₃²⁻:',
  ['One structure','Two structures','Three structures','Four structures'],['C'],
  'CO₃²⁻ has 3 resonating structures.',
  ['Resonance','Carbonate','Class 11','chemistry']);

q('CHE-11-EXP-CB-020','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Bonding Theories','Medium','single_correct',
  'Dipole moment is zero in:',
  ['H₂O','CO₂','NH₃','SO₂'],['B'],
  'CO₂ is linear and symmetrical → net dipole = 0.',
  ['Dipole Moment','CO₂','Class 11','chemistry']);

q('CHE-11-EXP-CB-021','Chemistry','Class 11','Chemical Bonding and Molecular Structure','VSEPR','Hard','single_correct',
  'Shape of PCl₅ is:',
  ['Trigonal bipyramidal','Octahedral','Tetrahedral','Square planar'],['A'],
  'PCl₅: sp³d, trigonal bipyramidal.',
  ['VSEPR','PCl₅','Class 11','chemistry']);

q('CHE-11-EXP-CB-022','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Molecular Orbital Theory','Medium','single_correct',
  'Bond order of N₂ is:',
  ['1','2','3','4'],['C'],
  'N₂ bond order = 3 (triple bond).',
  ['Bond Order','Nitrogen','Class 11','chemistry']);

q('CHE-11-EXP-CB-023','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Hybridization','Hard','single_correct',
  'Hybridization of central atom in PCl₅:',
  ['sp³','sp²','sp³d','sp³d²'],['C'],
  'P in PCl₅: sp³d hybridized.',
  ['Hybridization','Phosphorus','Class 11','chemistry']);

q('CHE-11-EXP-CB-024','Chemistry','Class 11','Chemical Bonding and Molecular Structure','VSEPR','Hard','single_correct',
  'Shape of SF₆ is:',
  ['Octahedral','Tetrahedral','Square planar','Trigonal bipyramidal'],['A'],
  'SF₆: sp³d², octahedral.',
  ['VSEPR','SF₆','Class 11','chemistry']);

q('CHE-11-EXP-CB-025','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Covalent Bond','Medium','single_correct',
  'Double bond consists of:',
  ['Two sigma bonds','One sigma and one pi bond','Two pi bonds','One sigma only'],['B'],
  'Double bond = 1 sigma + 1 pi.',
  ['Double Bond','Sigma Pi','Class 11','chemistry']);

q('CHE-11-EXP-CB-026','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Bonding Theories','Medium','single_correct',
  'Triple bond consists of:',
  ['One sigma and two pi bonds','Three sigma bonds','One pi bond','Two sigma and one pi'],['A'],
  'Triple bond = 1 sigma + 2 pi bonds.',
  ['Triple Bond','Sigma Pi','Class 11','chemistry']);

q('CHE-11-EXP-CB-027','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Ionic Bond','Hard','single_correct',
  'Lattice energy is highest for:',
  ['NaCl','MgO','KBr','CsI'],['B'],
  'MgO: high charges, small ions → highest lattice energy.',
  ['Lattice Energy','MgO','Class 11','chemistry']);

q('CHE-11-EXP-CB-028','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Hydrogen Bond','Hard','single_correct',
  'Water has anomalously high boiling point due to:',
  ['Hydrogen bonding','Covalent bonding','Ionic bonding','Metallic bonding'],['A'],
  'H-bonding in water raises boiling point.',
  ['Hydrogen Bond','Water','Class 11','chemistry']);

q('CHE-11-EXP-CB-029','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Molecular Orbital Theory','Medium','single_correct',
  'Bond order of He₂ is:',
  ['0','1','2','3'],['A'],
  'He₂: bonding = antibonding → bond order = 0 (does not exist).',
  ['Bond Order','Helium','Class 11','chemistry']);

q('CHE-11-EXP-CB-030','Chemistry','Class 11','Chemical Bonding and Molecular Structure','Resonance','Hard','single_correct',
  'Resonance energy is:',
  ['Energy of most stable structure','Difference between actual and most stable canonical structure','Energy of hybrid','Zero'],['B'],
  'Resonance energy = actual energy − most stable canonical structure energy.',
  ['Resonance Energy','Resonance','Class 11','chemistry']);

// ============================================================
// CHEMICAL THERMODYNAMICS (25 questions)
// ============================================================

q('CHE-11-EXP-TD-001','Chemistry','Class 11','Chemical Thermodynamics','Thermodynamics Laws','Medium','single_correct',
  'The first law of thermodynamics states:',
  ['ΔU = Q + W','ΔU = Q − W','ΔU = W − Q','ΔU = 0'],['B'],
  'ΔU = Q − W (chemistry sign convention).',
  ['First Law','Thermodynamics','Class 11','chemistry']);

q('CHE-11-EXP-TD-002','Chemistry','Class 11','Chemical Thermodynamics','Thermodynamics Laws','Medium','single_correct',
  'Enthalpy is:',
  ['H = U + PV','H = U − PV','H = U/PV','H = U/P'],['A'],
  'H = U + PV.',
  ['Enthalpy','Definition','Class 11','chemistry']);

q('CHE-11-EXP-TD-003','Chemistry','Class 11','Chemical Thermodynamics','Thermodynamics Laws','Medium','single_correct',
  'For an adiabatic process:',
  ['Q = 0','W = 0','ΔU = 0','P = constant'],['A'],
  'Adiabatic: Q = 0.',
  ['Adiabatic','First Law','Class 11','chemistry']);

q('CHE-11-EXP-TD-004','Chemistry','Class 11','Chemical Thermodynamics','Thermodynamics Laws','Medium','single_correct',
  'For an isothermal process:',
  ['ΔT = 0','ΔP = 0','ΔV = 0','ΔH = 0'],['A'],
  'Isothermal: ΔT = 0.',
  ['Isothermal','Temperature','Class 11','chemistry']);

q('CHE-11-EXP-TD-005','Chemistry','Class 11','Chemical Thermodynamics','Thermodynamics Laws','Medium','single_correct',
  'For an isochoric process:',
  ['ΔV = 0','ΔP = 0','ΔT = 0','ΔH = 0'],['A'],
  'Isochoric: ΔV = 0.',
  ['Isochoric','Volume','Class 11','chemistry']);

q('CHE-11-EXP-TD-006','Chemistry','Class 11','Chemical Thermodynamics','Thermodynamics Laws','Medium','single_correct',
  'For an isobaric process:',
  ['ΔP = 0','ΔV = 0','ΔT = 0','ΔH = 0'],['A'],
  'Isobaric: ΔP = 0.',
  ['Isobaric','Pressure','Class 11','chemistry']);

q('CHE-11-EXP-TD-007','Chemistry','Class 11','Chemical Thermodynamics','Enthalpy','Hard','numerical',
  'ΔH = ΔU + Δn_g RT. For N₂ + 3H₂ → 2NH₃, Δn_g =',
  null,null,
  'Δn_g = 2 − (1+3) = 2 − 4 = −2.',
  ['Delta n_g','Stoichiometry','Class 11','chemistry'],
  { value: -2, tolerance: 0.01, acceptedMin: null, acceptedMax: null, unit: '' });

q('CHE-11-EXP-TD-008','Chemistry','Class 11','Chemical Thermodynamics','Enthalpy','Medium','single_correct',
  'Exothermic reaction:',
  ['ΔH > 0','ΔH < 0','ΔH = 0','ΔS > 0'],['B'],
  'Exothermic: ΔH < 0 (heat released).',
  ['Exothermic','Enthalpy','Class 11','chemistry']);

q('CHE-11-EXP-TD-009','Chemistry','Class 11','Chemical Thermodynamics','Enthalpy','Medium','single_correct',
  'Endothermic reaction:',
  ['ΔH > 0','ΔH < 0','ΔH = 0','ΔS < 0'],['A'],
  'Endothermic: ΔH > 0 (heat absorbed).',
  ['Endothermic','Enthalpy','Class 11','chemistry']);

q('CHE-11-EXP-TD-010','Chemistry','Class 11','Chemical Thermodynamics','Hess Law','Medium','single_correct',
  'Hess\'s law: enthalpy change is:',
  ['Path dependent','Path independent','Always positive','Always negative'],['B'],
  'Enthalpy is a state function → path independent.',
  ['Hess Law','State Function','Class 11','chemistry']);

q('CHE-11-EXP-TD-011','Chemistry','Class 11','Chemical Thermodynamics','Thermodynamics Laws','Hard','single_correct',
  'Spontaneous process:',
  ['ΔG > 0','ΔG < 0','ΔG = 0','ΔG = ΔH'],['B'],
  'Spontaneous: ΔG < 0.',
  ['Spontaneous','Gibbs Energy','Class 11','chemistry']);

q('CHE-11-EXP-TD-012','Chemistry','Class 11','Chemical Thermodynamics','Thermodynamics Laws','Medium','single_correct',
  'Gibbs free energy:',
  ['G = H − TS','G = H + TS','G = H/T','G = TS − H'],['A'],
  'G = H − TS.',
  ['Gibbs Energy','Definition','Class 11','chemistry']);

q('CHE-11-EXP-TD-013','Chemistry','Class 11','Chemical Thermodynamics','Thermodynamics Laws','Medium','single_correct',
  'At equilibrium:',
  ['ΔG = 0','ΔG > 0','ΔG < 0','ΔS = 0'],['A'],
  'Equilibrium: ΔG = 0.',
  ['Equilibrium','Gibbs Energy','Class 11','chemistry']);

q('CHE-11-EXP-TD-014','Chemistry','Class 11','Chemical Thermodynamics','Entropy','Medium','single_correct',
  'Entropy of a perfect crystal at 0 K is:',
  ['Positive','Negative','Zero','Undefined'],['C'],
  'Third law: S = 0 at 0 K for perfect crystal.',
  ['Entropy','Third Law','Class 11','chemistry']);

q('CHE-11-EXP-TD-015','Chemistry','Class 11','Chemical Thermodynamics','Entropy','Medium','single_correct',
  'Entropy change for melting (fusion):',
  ['Positive','Negative','Zero','Cannot say'],['A'],
  'Solid → liquid: disorder increases → ΔS > 0.',
  ['Entropy','Fusion','Class 11','chemistry']);

q('CHE-11-EXP-TD-016','Chemistry','Class 11','Chemical Thermodynamics','Enthalpy','Medium','numerical',
  'Heat released when 2 mol H₂O formed, ΔH = −286 kJ/mol:',
  null,null,
  'Q = 2 × (−286) = −572 kJ (released). Magnitude = 572 kJ.',
  ['Enthalpy','Heat Released','Class 11','chemistry'],
  { value: 572, tolerance: 0.01, acceptedMin: null, acceptedMax: null, unit: 'kJ' });

q('CHE-11-EXP-TD-017','Chemistry','Class 11','Chemical Thermodynamics','Thermodynamics Laws','Medium','single_correct',
  'Internal energy is a:',
  ['Path function','State function','Process function','None'],['B'],
  'Internal energy is a state function.',
  ['Internal Energy','State Function','Class 11','chemistry']);

q('CHE-11-EXP-TD-018','Chemistry','Class 11','Chemical Thermodynamics','Enthalpy','Hard','single_correct',
  'Bond enthalpy is:',
  ['Always positive','Always negative','Zero','Variable'],['A'],
  'Bond breaking requires energy → bond enthalpy positive.',
  ['Bond Enthalpy','Chemical Bonding','Class 11','chemistry']);

q('CHE-11-EXP-TD-019','Chemistry','Class 11','Chemical Thermodynamics','Thermodynamics Laws','Medium','single_correct',
  'Work done on system in chemistry convention:',
  ['Positive','Negative','Zero','Positive or negative'],['A'],
  'Work done on system: w > 0 (positive).',
  ['Work','Sign Convention','Class 11','chemistry']);

q('CHE-11-EXP-TD-020','Chemistry','Class 11','Chemical Thermodynamics','Thermodynamics Laws','Medium','single_correct',
  'Heat absorbed by system:',
  ['Positive','Negative','Zero','Cannot say'],['A'],
  'Heat absorbed: q > 0 (positive).',
  ['Heat','Sign Convention','Class 11','chemistry']);

q('CHE-11-EXP-TD-021','Chemistry','Class 11','Chemical Thermodynamics','Gibbs Energy','Hard','numerical',
  'ΔG = ΔH − TΔS. ΔH = −100 kJ, ΔS = 0.2 kJ/K, T = 300 K. ΔG:',
  null,null,
  'ΔG = −100 − 300×0.2 = −100 − 60 = −160 kJ.',
  ['Gibbs Energy','Calculation','Class 11','chemistry'],
  { value: -160, tolerance: 0.01, acceptedMin: null, acceptedMax: null, unit: 'kJ' });

q('CHE-11-EXP-TD-022','Chemistry','Class 11','Chemical Thermodynamics','Thermodynamics Laws','Medium','single_correct',
  'Isolated system exchanges:',
  ['Matter and energy','Neither matter nor energy','Only energy','Only matter'],['B'],
  'Isolated: no exchange of matter or energy.',
  ['Isolated System','Thermodynamics','Class 11','chemistry']);

q('CHE-11-EXP-TD-023','Chemistry','Class 11','Chemical Thermodynamics','Thermodynamics Laws','Medium','single_correct',
  'Open system exchanges:',
  ['Matter and energy','Neither','Only energy','Only matter'],['A'],
  'Open: exchanges both matter and energy.',
  ['Open System','Thermodynamics','Class 11','chemistry']);

q('CHE-11-EXP-TD-024','Chemistry','Class 11','Chemical Thermodynamics','Thermodynamics Laws','Medium','single_correct',
  'Closed system exchanges:',
  ['Matter and energy','Only energy','Only matter','Neither'],['B'],
  'Closed: exchanges energy but not matter.',
  ['Closed System','Thermodynamics','Class 11','chemistry']);

q('CHE-11-EXP-TD-025','Chemistry','Class 11','Chemical Thermodynamics','Entropy','Hard','single_correct',
  'Entropy of vaporization:',
  ['Positive','Negative','Zero','Cannot determine'],['A'],
  'Liquid → gas: disorder increases → ΔS_vap > 0.',
  ['Entropy','Vaporization','Class 11','chemistry']);

// ============================================================
// EQUILIBRIUM (30 questions)
// ============================================================

q('CHE-11-EXP-EQ-001','Chemistry','Class 11','Equilibrium','Chemical Equilibrium','Easy','single_correct',
  'At chemical equilibrium:',
  ['Forward rate = reverse rate','Reaction stops','Concentrations are equal','ΔG > 0'],['A'],
  'At equilibrium: rate_forward = rate_reverse.',
  ['Chemical Equilibrium','Rates','Class 11','chemistry']);

q('CHE-11-EXP-EQ-002','Chemistry','Class 11','Equilibrium','Equilibrium Constant','Medium','single_correct',
  'K_c for A + B ⇌ C + D is:',
  ['[C][D]/[A][B]','[A][B]/[C][D]','[C]+[D]/[A]+[B]','[A][B][C][D]'],['A'],
  'K_c = products/reactants = [C][D]/[A][B].',
  ['Equilibrium Constant','K_c','Class 11','chemistry']);

q('CHE-11-EXP-EQ-003','Chemistry','Class 11','Equilibrium','Equilibrium Constant','Medium','single_correct',
  'K_p = K_c(RT)^Δn_g. Δn_g =',
  ['gaseous products − gaseous reactants','gaseous reactants − gaseous products','Total moles','None'],['A'],
  'Δn_g = moles of gaseous products − gaseous reactants.',
  ['Delta n_g','K_p','Class 11','chemistry']);

q('CHE-11-EXP-EQ-004','Chemistry','Class 11','Equilibrium','Le Chatelier','Medium','single_correct',
  'Le Chatelier\'s principle: system at equilibrium opposes:',
  ['Any change','Change in conditions','Catalyst','Concentration only'],['B'],
  'System opposes change in conditions (T, P, concentration).',
  ['Le Chatelier','Equilibrium','Class 11','chemistry']);

q('CHE-11-EXP-EQ-005','Chemistry','Class 11','Equilibrium','Acid Base','Medium','single_correct',
  'Brønsted-Lowry acid:',
  ['Proton donor','Proton acceptor','Electron donor','Electron acceptor'],['A'],
  'Brønsted-Lowry acid = proton donor.',
  ['Brønsted Acid','Proton Donor','Class 11','chemistry']);

q('CHE-11-EXP-EQ-006','Chemistry','Class 11','Equilibrium','Acid Base','Medium','single_correct',
  'Brønsted-Lowry base:',
  ['Proton donor','Proton acceptor','Electron donor','Electron acceptor'],['B'],
  'Brønsted-Lowry base = proton acceptor.',
  ['Brønsted Base','Proton Acceptor','Class 11','chemistry']);

q('CHE-11-EXP-EQ-007','Chemistry','Class 11','Equilibrium','Lewis Acid Base','Medium','single_correct',
  'Lewis acid:',
  ['Proton donor','Electron pair acceptor','Proton acceptor','Electron pair donor'],['B'],
  'Lewis acid = electron pair acceptor.',
  ['Lewis Acid','Electron Pair','Class 11','chemistry']);

q('CHE-11-EXP-EQ-008','Chemistry','Class 11','Equilibrium','Lewis Acid Base','Medium','single_correct',
  'Lewis base:',
  ['Electron pair acceptor','Electron pair donor','Proton donor','Proton acceptor'],['A'],
  'Lewis base = electron pair donor.',
  ['Lewis Base','Electron Pair','Class 11','chemistry']);

q('CHE-11-EXP-EQ-009','Chemistry','Class 11','Equilibrium','Ionic Equilibrium','Medium','single_correct',
  'pH = −log[H⁺]. pH of solution with [H⁺] = 10⁻³ M:',
  ['3','−3','7','10'],['A'],
  'pH = −log(10⁻³) = 3.',
  ['pH','Hydrogen Ion','Class 11','chemistry']);

q('CHE-11-EXP-EQ-010','Chemistry','Class 11','Equilibrium','Ionic Equilibrium','Medium','single_correct',
  'pH + pOH =',
  ['7','14','10','0'],['B'],
  'At 25°C: pH + pOH = 14.',
  ['pH','pOH','Class 11','chemistry']);

q('CHE-11-EXP-EQ-011','Chemistry','Class 11','Equilibrium','Ionic Equilibrium','Hard','numerical',
  'pH of 0.01 M HCl solution:',
  null,null,
  'HCl strong acid, [H⁺] = 0.01 M. pH = −log(0.01) = 2.',
  ['pH','Strong Acid','Class 11','chemistry'],
  { value: 2, tolerance: 0.01, acceptedMin: null, acceptedMax: null, unit: '' });

q('CHE-11-EXP-EQ-012','Chemistry','Class 11','Equilibrium','Common Ion','Medium','single_correct',
  'Common ion effect:',
  ['Increases ionization','Decreases ionization','No effect','Reverses reaction'],['B'],
  'Adding common ion suppresses ionization of weak electrolyte.',
  ['Common Ion','Ionization','Class 11','chemistry']);

q('CHE-11-EXP-EQ-013','Chemistry','Class 11','Equilibrium','Solubility Product','Medium','single_correct',
  'K_sp for AgCl is:',
  ['[Ag⁺][Cl⁻]','[Ag⁺]/[Cl⁻]','[AgCl]','[Ag⁺]+[Cl⁻]'],['A'],
  'AgCl ⇌ Ag⁺ + Cl⁻ → K_sp = [Ag⁺][Cl⁻].',
  ['Solubility Product','K_sp','Class 11','chemistry']);

q('CHE-11-EXP-EQ-014','Chemistry','Class 11','Equilibrium','Buffer Solution','Medium','single_correct',
  'Buffer solution resists change in:',
  ['Temperature','pH','Pressure','Concentration'],['B'],
  'Buffer resists pH change.',
  ['Buffer Solution','pH','Class 11','chemistry']);

q('CHE-11-EXP-EQ-015','Chemistry','Class 11','Equilibrium','Acid Base','Hard','single_correct',
  'Strongest acid among: HCl, CH₃COOH, H₂CO₃, HCOOH:',
  ['CH₃COOH','HCl','H₂CO₃','HCOOH'],['B'],
  'HCl is strongest (completely ionized).',
  ['Acid Strength','HCl','Class 11','chemistry']);

q('CHE-11-EXP-EQ-016','Chemistry','Class 11','Equilibrium','Chemical Equilibrium','Medium','single_correct',
  'Catalyst at equilibrium:',
  ['Changes K','Does not change K','Shifts equilibrium right','Stops reaction'],['B'],
  'Catalyst speeds up both rates equally, K unchanged.',
  ['Catalyst','Equilibrium Constant','Class 11','chemistry']);

q('CHE-11-EXP-EQ-017','Chemistry','Class 11','Equilibrium','Le Chatelier','Medium','single_correct',
  'For exothermic reaction, increase in temperature:',
  ['Shifts right','Shifts left','No change','K increases'],['B'],
  'Exothermic + heat → shifts left (reactants).',
  ['Le Chatelier','Temperature','Class 11','chemistry']);

q('CHE-11-EXP-EQ-018','Chemistry','Class 11','Equilibrium','Le Chatelier','Medium','single_correct',
  'Increasing pressure shifts equilibrium toward:',
  ['More moles of gas','Fewer moles of gas','No change','Either side'],['B'],
  'Higher pressure → fewer gas moles side.',
  ['Le Chatelier','Pressure','Class 11','chemistry']);

q('CHE-11-EXP-EQ-019','Chemistry','Class 11','Equilibrium','Ionic Equilibrium','Hard','single_correct',
  'pH of 0.001 M NaOH:',
  ['3','11','7','1'],['B'],
  '[OH⁻] = 10⁻³, pOH = 3, pH = 14 − 3 = 11.',
  ['pH','Strong Base','Class 11','chemistry']);

q('CHE-11-EXP-EQ-020','Chemistry','Class 11','Equilibrium','Solubility Product','Hard','single_correct',
  'Common ion effect on solubility:',
  ['Increases solubility','Decreases solubility','No effect','First increases then decreases'],['B'],
  'Common ion decreases solubility.',
  ['Solubility','Common Ion','Class 11','chemistry']);

q('CHE-11-EXP-EQ-021','Chemistry','Class 11','Equilibrium','Acid Base','Medium','single_correct',
  'Amphoteric substance:',
  ['Only acid','Only base','Both acid and base','Neither'],['C'],
  'Amphoteric = can act as both acid and base.',
  ['Amphoteric','Acid Base','Class 11','chemistry']);

q('CHE-11-EXP-EQ-022','Chemistry','Class 11','Equilibrium','Equilibrium Constant','Hard','single_correct',
  'K_c very large means:',
  ['Reactants favored','Products favored','Equal','No reaction'],['B'],
  'K_c >> 1 → equilibrium favors products.',
  ['Equilibrium Constant','K_c','Class 11','chemistry']);

q('CHE-11-EXP-EQ-023','Chemistry','Class 11','Equilibrium','Equilibrium Constant','Hard','single_correct',
  'K_c very small means:',
  ['Reactants favored','Products favored','Equal','No reaction'],['A'],
  'K_c << 1 → equilibrium favors reactants.',
  ['Equilibrium Constant','K_c','Class 11','chemistry']);

q('CHE-11-EXP-EQ-024','Chemistry','Class 11','Equilibrium','Chemical Equilibrium','Hard','single_correct',
  'Dynamic equilibrium means:',
  ['Reaction has stopped','Forward and reverse reactions continue','Concentrations are equal','No change visible'],['B'],
  'Rates equal but reactions continue (dynamic).',
  ['Dynamic Equilibrium','Chemical Equilibrium','Class 11','chemistry']);

q('CHE-11-EXP-EQ-025','Chemistry','Class 11','Equilibrium','Le Chatelier','Medium','single_correct',
  'For endothermic reaction, increase in temperature:',
  ['Shifts right','Shifts left','No change','K decreases'],['A'],
  'Endothermic + heat → shifts right (products).',
  ['Le Chatelier','Temperature','Class 11','chemistry']);

q('CHE-11-EXP-EQ-026','Chemistry','Class 11','Equilibrium','Acid Base','Medium','single_correct',
  'pH of pure water at 25°C:',
  ['0','7','14','1'],['B'],
  'Pure water: [H⁺] = 10⁻⁷ → pH = 7.',
  ['pH','Water','Class 11','chemistry']);

q('CHE-11-EXP-EQ-027','Chemistry','Class 11','Equilibrium','Ionic Equilibrium','Hard','single_correct',
  'Henderson-Hasselbalch equation for acidic buffer:',
  ['pH = pKa + log([salt]/[acid])','pH = pKa − log([salt]/[acid])','pH = pKa','pH = pKa + log([acid]/[salt])'],['A'],
  'pH = pKa + log([salt]/[acid]).',
  ['Henderson-Hasselbalch','Buffer','Class 11','chemistry']);

q('CHE-11-EXP-EQ-028','Chemistry','Class 11','Equilibrium','Solubility Product','Medium','single_correct',
  'Unit of K_sp for AB₂ type salt:',
  ['M³','M²','M','No unit'],['A'],
  'K_sp = [A²⁺][B⁻]² = M × M² = M³.',
  ['Solubility Product','Units','Class 11','chemistry']);

q('CHE-11-EXP-EQ-029','Chemistry','Class 11','Equilibrium','Equilibrium Constant','Medium','single_correct',
  'For reaction N₂ + 3H₂ ⇌ 2NH₃, K_c expression:',
  ['[NH₃]²/[N₂][H₂]³','[N₂][H₂]³/[NH₃]²','[NH₃]/[N₂][H₂]','[N₂][H₂]/[NH₃]'],['A'],
  'K_c = [NH₃]²/([N₂][H₂]³).',
  ['Equilibrium Constant','Ammonia Synthesis','Class 11','chemistry']);

q('CHE-11-EXP-EQ-030','Chemistry','Class 11','Equilibrium','Chemical Equilibrium','Medium','single_correct',
  'Equilibrium is reached when:',
  ['All reactants consumed','Q = K','Catalyst added','Temperature constant'],['B'],
  'Q = K means equilibrium.',
  ['Equilibrium','Reaction Quotient','Class 11','chemistry']);

// ============================================================
// REDOX REACTIONS (25 questions)
// ============================================================

q('CHE-11-EXP-RED-001','Chemistry','Class 11','Redox Reactions','Redox Reactions','Easy','single_correct',
  'In redox terminology, oxidation is defined as:',
  ['Gain of electrons','Loss of electrons','Gain of hydrogen','Loss of oxygen'],['B'],
  'Oxidation = loss of electrons (increase in oxidation number).',
  ['Oxidation','Electron Loss','Class 11','chemistry']);

q('CHE-11-EXP-RED-002','Chemistry','Class 11','Redox Reactions','Redox Reactions','Easy','single_correct',
  'Reduction is:',
  ['Loss of electrons','Gain of electrons','Loss of hydrogen','Gain of oxygen'],['B'],
  'Reduction = gain of electrons.',
  ['Reduction','Electron Gain','Class 11','chemistry']);

q('CHE-11-EXP-RED-003','Chemistry','Class 11','Redox Reactions','Oxidation Number','Medium','single_correct',
  'Oxidation number of oxygen in H₂O₂ is:',
  ['−2','−1','0','+1'],['B'],
  'Peroxide oxygen = −1.',
  ['Oxidation Number','Peroxide','Class 11','chemistry']);

q('CHE-11-EXP-RED-004','Chemistry','Class 11','Redox Reactions','Oxidation Number','Medium','single_correct',
  'Oxidation number of oxygen in OF₂ is:',
  ['−2','+2','0','−1'],['B'],
  'F is −1, so O = +2.',
  ['Oxidation Number','OF₂','Class 11','chemistry']);

q('CHE-11-EXP-RED-005','Chemistry','Class 11','Redox Reactions','Oxidation Number','Hard','single_correct',
  'Oxidation number of S in H₂SO₄ is:',
  ['+4','+6','−2','+2'],['B'],
  '2(+1) + x + 4(−2) = 0 → x = +6.',
  ['Oxidation Number','Sulfuric Acid','Class 11','chemistry']);

q('CHE-11-EXP-RED-006','Chemistry','Class 11','Redox Reactions','Oxidation Number','Medium','single_correct',
  'Oxidation number of Mn in KMnO₄ is:',
  ['+4','+6','+7','+2'],['C'],
  '1 + x + 4(−2) = 0 → x = +7.',
  ['Oxidation Number','Permanganate','Class 11','chemistry']);

q('CHE-11-EXP-RED-007','Chemistry','Class 11','Redox Reactions','Redox Reactions','Medium','single_correct',
  'Oxidizing agent:',
  ['Gets oxidized','Gets reduced','Loses electrons','Increases oxidation number'],['B'],
  'Oxidizing agent gets reduced (accepts electrons).',
  ['Oxidizing Agent','Redox','Class 11','chemistry']);

q('CHE-11-EXP-RED-008','Chemistry','Class 11','Redox Reactions','Redox Reactions','Medium','single_correct',
  'Reducing agent:',
  ['Gets oxidized','Gets reduced','Gains electrons','Decreases oxidation number'],['A'],
  'Reducing agent gets oxidized (donates electrons).',
  ['Reducing Agent','Redox','Class 11','chemistry']);

q('CHE-11-EXP-RED-009','Chemistry','Class 11','Redox Reactions','Redox Reactions','Hard','single_correct',
  'Disproportionation reaction:',
  ['Same element oxidized and reduced','Two elements oxidized','No redox','Only oxidation'],['A'],
  'Same element is both oxidized and reduced.',
  ['Disproportionation','Redox','Class 11','chemistry']);

q('CHE-11-EXP-RED-010','Chemistry','Class 11','Redox Reactions','Redox Reactions','Hard','single_correct',
  'Example of disproportionation:',
  ['2H₂ + O₂ → 2H₂O','Cl₂ + 2NaOH → NaCl + NaOCl + H₂O','Zn + CuSO₄ → ZnSO₄ + Cu','Fe + S → FeS'],['B'],
  'Cl₂ → Cl⁻ (reduced) + ClO⁻ (oxidized): disproportionation.',
  ['Disproportionation','Chlorine','Class 11','chemistry']);

q('CHE-11-EXP-RED-011','Chemistry','Class 11','Redox Reactions','Oxidation Number','Medium','single_correct',
  'Oxidation number of Cr in K₂Cr₂O₇ is:',
  ['+3','+6','+7','+2'],['B'],
  '2(+1) + 2x + 7(−2) = 0 → x = +6.',
  ['Oxidation Number','Dichromate','Class 11','chemistry']);

q('CHE-11-EXP-RED-012','Chemistry','Class 11','Redox Reactions','Redox Reactions','Medium','single_correct',
  'In reaction Zn + Cu²⁺ → Zn²⁺ + Cu:',
  ['Zn is reduced','Cu is oxidized','Zn is reducing agent','Cu is reducing agent'],['C'],
  'Zn loses electrons → oxidized → reducing agent.',
  ['Redox','Zinc Copper','Class 11','chemistry']);

q('CHE-11-EXP-RED-013','Chemistry','Class 11','Redox Reactions','Redox Reactions','Medium','single_correct',
  'Oxidation number of H in metal hydrides (e.g., NaH):',
  ['+1','−1','0','+2'],['B'],
  'H in metal hydride = −1.',
  ['Oxidation Number','Hydride','Class 11','chemistry']);

q('CHE-11-EXP-RED-014','Chemistry','Class 11','Redox Reactions','Redox Reactions','Hard','single_correct',
  'Comproportionation is reverse of:',
  ['Disproportionation','Reduction','Oxidation','Neutralization'],['A'],
  'Comproportionation = reverse of disproportionation.',
  ['Comproportionation','Redox','Class 11','chemistry']);

q('CHE-11-EXP-RED-015','Chemistry','Class 11','Redox Reactions','Oxidation Number','Medium','single_correct',
  'Sum of oxidation numbers in neutral molecule:',
  ['1','−1','0','Variable'],['C'],
  'Neutral molecule: sum = 0.',
  ['Oxidation Number','Rules','Class 11','chemistry']);

q('CHE-11-EXP-RED-016','Chemistry','Class 11','Redox Reactions','Oxidation Number','Medium','single_correct',
  'Oxidation number of an element in free state:',
  ['0','1','−1','Variable'],['A'],
  'Free state element: oxidation number = 0.',
  ['Oxidation Number','Free State','Class 11','chemistry']);

q('CHE-11-EXP-RED-017','Chemistry','Class 11','Redox Reactions','Redox Reactions','Hard','single_correct',
  'Redox reaction:',
  ['NaCl + AgNO₃ → AgCl + NaNO₃','HCl + NaOH → NaCl + H₂O','Zn + 2HCl → ZnCl₂ + H₂','CaCO₃ → CaO + CO₂'],['C'],
  'Zn + 2HCl → ZnCl₂ + H₂ involves electron transfer (redox).',
  ['Redox Reaction','Zinc Hydrochloric','Class 11','chemistry']);

q('CHE-11-EXP-RED-018','Chemistry','Class 11','Redox Reactions','Redox Reactions','Medium','single_correct',
  'Oxidation number of N in NH₃ is:',
  ['−3','+3','−1','+1'],['A'],
  'x + 3(+1) = 0 → x = −3.',
  ['Oxidation Number','Ammonia','Class 11','chemistry']);

q('CHE-11-EXP-RED-019','Chemistry','Class 11','Redox Reactions','Redox Reactions','Medium','single_correct',
  'Oxidation number of Cl in HClO₄ is:',
  ['+3','+5','+7','−1'],['C'],
  '1 + x + 4(−2) = 0 → x = +7.',
  ['Oxidation Number','Perchloric Acid','Class 11','chemistry']);

q('CHE-11-EXP-RED-020','Chemistry','Class 11','Redox Reactions','Redox Reactions','Medium','single_correct',
  'In redox, electrons are:',
  ['Created','Destroyed','Transferred','Unchanged'],['C'],
  'Electrons are transferred from reductant to oxidant.',
  ['Electron Transfer','Redox','Class 11','chemistry']);

q('CHE-11-EXP-RED-021','Chemistry','Class 11','Redox Reactions','Oxidation Number','Hard','single_correct',
  'Oxidation number of P in H₃PO₄ is:',
  ['+3','+5','−3','+1'],['B'],
  '3(+1) + x + 4(−2) = 0 → x = +5.',
  ['Oxidation Number','Phosphoric Acid','Class 11','chemistry']);

q('CHE-11-EXP-RED-022','Chemistry','Class 11','Redox Reactions','Redox Reactions','Hard','single_correct',
  'Auto-oxidation-reduction is same as:',
  ['Disproportionation','Comproportionation','Neutralization','Combustion'],['A'],
  'Auto redox = disproportionation.',
  ['Disproportionation','Auto Redox','Class 11','chemistry']);

q('CHE-11-EXP-RED-023','Chemistry','Class 11','Redox Reactions','Oxidation Number','Medium','single_correct',
  'Oxidation number of C in CO₂ is:',
  ['+2','+4','−4','0'],['B'],
  'x + 2(−2) = 0 → x = +4.',
  ['Oxidation Number','Carbon Dioxide','Class 11','chemistry']);

q('CHE-11-EXP-RED-024','Chemistry','Class 11','Redox Reactions','Redox Reactions','Medium','single_correct',
  'Oxidation number of N in NO₂ is:',
  ['+2','+4','−2','+3'],['B'],
  'x + 2(−2) = 0 → x = +4.',
  ['Oxidation Number','Nitrogen Dioxide','Class 11','chemistry']);

q('CHE-11-EXP-RED-025','Chemistry','Class 11','Redox Reactions','Oxidation Number','Medium','single_correct',
  'Oxidation number of N in N₂O is:',
  ['+1','+2','−1','+3'],['A'],
  '2x + (−2) = 0 → x = +1.',
  ['Oxidation Number','Nitrous Oxide','Class 11','chemistry']);

// ============================================================
// HYDROGEN (15 questions)
// ============================================================

q('CHE-11-EXP-HY-001','Chemistry','Class 11','Hydrogen','Hydrogen Properties','Easy','single_correct',
  'Hydrogen has atomic number:',
  ['1','2','3','0'],['A'],
  'Hydrogen Z = 1.',
  ['Hydrogen','Atomic Number','Class 11','chemistry']);

q('CHE-11-EXP-HY-002','Chemistry','Class 11','Hydrogen','Hydrogen Properties','Medium','single_correct',
  'Isotope of hydrogen with no neutron:',
  ['Protium','Deuterium','Tritium','All'],['A'],
  'Protium (¹H) has no neutron.',
  ['Isotopes','Protium','Class 11','chemistry']);

q('CHE-11-EXP-HY-003','Chemistry','Class 11','Hydrogen','Hydrogen Properties','Medium','single_correct',
  'Heavy water is:',
  ['H₂O','D₂O','T₂O','HDO'],['B'],
  'Heavy water = D₂O.',
  ['Heavy Water','Deuterium','Class 11','chemistry']);

q('CHE-11-EXP-HY-004','Chemistry','Class 11','Hydrogen','Hydrogen Properties','Medium','single_correct',
  'Hydrogen resembles:',
  ['Alkali metals only','Halogens only','Both alkali metals and halogens','Neither'],['C'],
  'H resembles both alkali metals (1 valence e⁻) and halogens (needs 1 e⁻).',
  ['Hydrogen','Position','Class 11','chemistry']);

q('CHE-11-EXP-HY-005','Chemistry','Class 11','Hydrogen','Hydrogen Properties','Medium','single_correct',
  'Hydrogen gas is prepared in lab by:',
  ['Electrolysis of water','Reaction of Zn with dilute H₂SO₄','Fractional distillation','Combustion'],['B'],
  'Zn + H₂SO₄ → ZnSO₄ + H₂.',
  ['Hydrogen Preparation','Zinc','Class 11','chemistry']);

q('CHE-11-EXP-HY-006','Chemistry','Class 11','Hydrogen','Hydrogen Properties','Hard','single_correct',
  'Ortho hydrogen:',
  ['Nuclear spins parallel','Nuclear spins antiparallel','No nuclear spin','Unstable'],['A'],
  'Ortho: parallel nuclear spins.',
  ['Ortho Hydrogen','Nuclear Spin','Class 11','chemistry']);

q('CHE-11-EXP-HY-007','Chemistry','Class 11','Hydrogen','Hydrogen Properties','Medium','single_correct',
  'Para hydrogen:',
  ['Nuclear spins parallel','Nuclear spins antiparallel','No nuclear spin','More stable at room temp'],['B'],
  'Para: antiparallel nuclear spins.',
  ['Para Hydrogen','Nuclear Spin','Class 11','chemistry']);

q('CHE-11-EXP-HY-008','Chemistry','Class 11','Hydrogen','Hydrogen Properties','Medium','single_correct',
  'Hydrogen peroxide is:',
  ['H₂O','H₂O₂','HO','H₃O'],['B'],
  'Hydrogen peroxide = H₂O₂.',
  ['Hydrogen Peroxide','Formula','Class 11','chemistry']);

q('CHE-11-EXP-HY-009','Chemistry','Class 11','Hydrogen','Hydrogen Properties','Medium','single_correct',
  'Hydrogen as fuel:',
  ['Polluting','Clean fuel','Expensive to store','Both clean and storage issues'],['D'],
  'Hydrogen is clean but has storage/transport challenges.',
  ['Hydrogen Fuel','Energy','Class 11','chemistry']);

q('CHE-11-EXP-HY-010','Chemistry','Class 11','Hydrogen','Hydrogen Properties','Medium','single_correct',
  'Hydrogen forms:',
  ['Only ionic hydrides','Only covalent hydrides','Ionic, covalent and metallic hydrides','No hydrides'],['C'],
  'H forms ionic (saline), covalent (molecular), metallic hydrides.',
  ['Hydrides','Hydrogen','Class 11','chemistry']);

q('CHE-11-EXP-HY-011','Chemistry','Class 11','Hydrogen','Hydrogen Properties','Medium','single_correct',
  'Saline hydrides are formed by:',
  ['s-block metals','p-block metals','d-block metals','Noble gases'],['A'],
  's-block (alkali/alkaline earth) form saline hydrides.',
  ['Saline Hydrides','s-Block','Class 11','chemistry']);

q('CHE-11-EXP-HY-012','Chemistry','Class 11','Hydrogen','Hydrogen Properties','Hard','single_correct',
  'Water gas is mixture of:',
  ['CO + H₂','CO₂ + H₂','CO + N₂','CO₂ + CO'],['A'],
  'Water gas = CO + H₂.',
  ['Water Gas','CO Hydrogen','Class 11','chemistry']);

q('CHE-11-EXP-HY-013','Chemistry','Class 11','Hydrogen','Hydrogen Properties','Medium','single_correct',
  'Semi-water gas is:',
  ['CO + H₂ + N₂','CO₂ + H₂','CO + H₂','CO₂ + CO'],['A'],
  'Semi-water gas = CO + H₂ + N₂.',
  ['Semi-water Gas','Mixture','Class 11','chemistry']);

q('CHE-11-EXP-HY-014','Chemistry','Class 11','Hydrogen','Hydrogen Properties','Medium','single_correct',
  'Hydrogen can be obtained from:',
  ['Water only','Acids only','Bases only','Water, acids and bases'],['D'],
  'H₂ from water (electrolysis), acids (Zn), bases (Al).',
  ['Hydrogen Sources','Production','Class 11','chemistry']);

q('CHE-11-EXP-HY-015','Chemistry','Class 11','Hydrogen','Hydrogen Properties','Medium','single_correct',
  'Hydrogen is:',
  ['Lightest gas','Heaviest gas','Noble gas','Radioactive'],['A'],
  'Hydrogen is lightest gas.',
  ['Hydrogen','Properties','Class 11','chemistry']);

// ============================================================
// S-BLOCK ELEMENTS (20 questions)
// ============================================================

q('CHE-11-EXP-SB-001','Chemistry','Class 11','s-Block Elements','Alkali Metals','Easy','single_correct',
  'Alkali metals are in group:',
  ['1','2','17','18'],['A'],
  'Alkali metals = group 1.',
  ['Alkali Metals','Group 1','Class 11','chemistry']);

q('CHE-11-EXP-SB-002','Chemistry','Class 11','s-Block Elements','Alkali Metals','Easy','single_correct',
  'Most reactive alkali metal:',
  ['Lithium','Sodium','Potassium','Cesium'],['D'],
  'Cesium most reactive (lowest IE).',
  ['Alkali Metals','Reactivity','Class 11','chemistry']);

q('CHE-11-EXP-SB-003','Chemistry','Class 11','s-Block Elements','Alkali Metals','Medium','single_correct',
  'Alkali metals form:',
  ['Only oxides','Oxides, peroxides, superoxides','Only peroxides','No oxides'],['B'],
  'Alkali metals form oxides, peroxides, superoxides.',
  ['Alkali Metals','Oxides','Class 11','chemistry']);

q('CHE-11-EXP-SB-004','Chemistry','Class 11','s-Block Elements','Alkali Metals','Medium','single_correct',
  'Sodium reacts with water to give:',
  ['NaOH + H₂','Na₂O + H₂','NaOH + O₂','Na₂O₂'],['A'],
  '2Na + 2H₂O → 2NaOH + H₂.',
  ['Alkali Metals','Sodium Water','Class 11','chemistry']);

q('CHE-11-EXP-SB-005','Chemistry','Class 11','s-Block Elements','Alkali Metals','Medium','single_correct',
  'Alkali metals have:',
  ['High IE','Low IE','Variable IE','Zero IE'],['B'],
  'Low ionization energies.',
  ['Alkali Metals','Ionization Energy','Class 11','chemistry']);

q('CHE-11-EXP-SB-006','Chemistry','Class 11','s-Block Elements','Alkaline Earth Metals','Easy','single_correct',
  'Alkaline earth metals are in group:',
  ['1','2','13','14'],['B'],
  'Group 2 = alkaline earth metals.',
  ['Alkaline Earth','Group 2','Class 11','chemistry']);

q('CHE-11-EXP-SB-007','Chemistry','Class 11','s-Block Elements','Alkaline Earth Metals','Medium','single_correct',
  'Most abundant alkaline earth metal:',
  ['Beryllium','Magnesium','Calcium','Barium'],['C'],
  'Calcium most abundant.',
  ['Alkaline Earth','Calcium','Class 11','chemistry']);

q('CHE-11-EXP-SB-008','Chemistry','Class 11','s-Block Elements','Alkaline Earth Metals','Medium','single_correct',
  'Mg reacts with water:',
  ['Vigorously like Na','Slowly with hot water','Not at all','Explosively'],['B'],
  'Mg reacts slowly with hot water.',
  ['Magnesium','Water','Class 11','chemistry']);

q('CHE-11-EXP-SB-009','Chemistry','Class 11','s-Block Elements','Alkali Metals','Medium','single_correct',
  'Flame test of sodium:',
  ['Golden yellow','Crimson red','Apple green','Lilac'],['A'],
  'Sodium flame = golden yellow.',
  ['Flame Test','Sodium','Class 11','chemistry']);

q('CHE-11-EXP-SB-010','Chemistry','Class 11','s-Block Elements','Alkali Metals','Medium','single_correct',
  'Flame test of potassium:',
  ['Golden yellow','Lilac','Crimson red','Apple green'],['B'],
  'Potassium flame = lilac.',
  ['Flame Test','Potassium','Class 11','chemistry']);

q('CHE-11-EXP-SB-011','Chemistry','Class 11','s-Block Elements','Alkaline Earth Metals','Medium','single_correct',
  'Flame test of calcium:',
  ['Brick red','Golden yellow','Lilac','Apple green'],['A'],
  'Calcium flame = brick red.',
  ['Flame Test','Calcium','Class 11','chemistry']);

q('CHE-11-EXP-SB-012','Chemistry','Class 11','s-Block Elements','Alkali Metals','Hard','single_correct',
  'Solubility of alkali metal carbonates:',
  ['Increases down group','Decreases down group','Constant','None soluble'],['A'],
  'Carbonate solubility increases down the group.',
  ['Solubility','Carbonates','Class 11','chemistry']);

q('CHE-11-EXP-SB-013','Chemistry','Class 11','s-Block Elements','Alkaline Earth Metals','Hard','single_correct',
  'Solubility of alkaline earth metal sulfates:',
  ['Increases down group','Decreases down group','Constant','None'],['B'],
  'Sulfate solubility decreases down the group.',
  ['Solubility','Sulfates','Class 11','chemistry']);

q('CHE-11-EXP-SB-014','Chemistry','Class 11','s-Block Elements','Alkali Metals','Medium','single_correct',
  'Alkali metals are stored in:',
  ['Water','Kerosene','Air','Alcohol'],['B'],
  'Stored in kerosene (reactive with air/water).',
  ['Alkali Metals','Storage','Class 11','chemistry']);

q('CHE-11-EXP-SB-015','Chemistry','Class 11','s-Block Elements','Alkali Metals','Medium','single_correct',
  'Cement contains:',
  ['CaO','NaCl','KCl','CuSO₄'],['A'],
  'Cement contains CaO (lime).',
  ['Cement','Calcium Oxide','Class 11','chemistry']);

q('CHE-11-EXP-SB-016','Chemistry','Class 11','s-Block Elements','Alkaline Earth Metals','Medium','single_correct',
  'Plaster of Paris is:',
  ['CaSO₄·½H₂O','CaSO₄·2H₂O','CaCO₃','Ca(OH)₂'],['A'],
  'POP = CaSO₄·½H₂O.',
  ['Plaster of Paris','Calcium Sulfate','Class 11','chemistry']);

q('CHE-11-EXP-SB-017','Chemistry','Class 11','s-Block Elements','Alkaline Earth Metals','Medium','single_correct',
  'Gypsum is:',
  ['CaSO₄·2H₂O','CaSO₄·½H₂O','CaCO₃','Ca(OH)₂'],['A'],
  'Gypsum = CaSO₄·2H₂O.',
  ['Gypsum','Calcium Sulfate','Class 11','chemistry']);

q('CHE-11-EXP-SB-018','Chemistry','Class 11','s-Block Elements','Alkali Metals','Hard','single_correct',
  'Lithium shows anomalous behavior because:',
  ['Small size','High charge','Large size','Low IE'],['A'],
  'Li anomalous due to very small size.',
  ['Anomalous Behavior','Lithium','Class 11','chemistry']);

q('CHE-11-EXP-SB-019','Chemistry','Class 11','s-Block Elements','Alkaline Earth Metals','Hard','single_correct',
  'Beryllium shows anomalous behavior because:',
  ['Small size','Large size','High IE','Low IE'],['A'],
  'Be anomalous due to small size/high polarizing power.',
  ['Anomalous Behavior','Beryllium','Class 11','chemistry']);

q('CHE-11-EXP-SB-020','Chemistry','Class 11','s-Block Elements','Alkali Metals','Medium','single_correct',
  'Biological importance of Na⁺ and K⁺:',
  ['Nerve signal transmission','Bone formation','Blood clotting','Enzyme activation'],['A'],
  'Na⁺/K⁺ maintain ion gradient for nerve impulses.',
  ['Sodium Potassium','Biology','Class 11','chemistry']);

// ============================================================
// P-BLOCK ELEMENTS (20 questions)
// ============================================================

q('CHE-11-EXP-PB-001','Chemistry','Class 11','p-Block Elements','p-Block Elements','Easy','single_correct',
  'p-block elements are in groups:',
  ['13 to 18','1 and 2','3 to 12','18 only'],['A'],
  'p-block = groups 13–18.',
  ['p-Block','Groups','Class 11','chemistry']);

q('CHE-11-EXP-PB-002','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'General outer electronic configuration of p-block:',
  ['ns² np¹⁻⁶','ns¹⁻²','(n−1)d¹⁻¹⁰ ns²','ns² np⁶'],['A'],
  'p-block: ns² np¹⁻⁶.',
  ['Electronic Configuration','p-Block','Class 11','chemistry']);

q('CHE-11-EXP-PB-003','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Boron family is group:',
  ['13','14','15','16'],['A'],
  'Boron family = group 13.',
  ['Boron Family','Group 13','Class 11','chemistry']);

q('CHE-11-EXP-PB-004','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Carbon family is group:',
  ['13','14','15','16'],['B'],
  'Carbon family = group 14.',
  ['Carbon Family','Group 14','Class 11','chemistry']);

q('CHE-11-EXP-PB-005','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Nitrogen family is group:',
  ['13','14','15','16'],['C'],
  'Nitrogen family = group 15.',
  ['Nitrogen Family','Group 15','Class 11','chemistry']);

q('CHE-11-EXP-PB-006','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Oxygen family is group:',
  ['13','14','15','16'],['D'],
  'Oxygen family = group 16.',
  ['Oxygen Family','Group 16','Class 11','chemistry']);

q('CHE-11-EXP-PB-007','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Halogen family is group:',
  ['15','16','17','18'],['C'],
  'Halogens = group 17.',
  ['Halogens','Group 17','Class 11','chemistry']);

q('CHE-11-EXP-PB-008','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Noble gas family is group:',
  ['16','17','18','1'],['C'],
  'Noble gases = group 18.',
  ['Noble Gases','Group 18','Class 11','chemistry']);

q('CHE-11-EXP-PB-009','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Most metallic element in group 13:',
  ['Boron','Aluminum','Gallium','Thallium'],['D'],
  'Thallium most metallic (down the group).',
  ['Metallic Character','Group 13','Class 11','chemistry']);

q('CHE-11-EXP-PB-010','Chemistry','Class 11','p-Block Elements','p-Block Elements','Hard','single_correct',
  'Boron is:',
  ['Metal','Non-metal','Metalloid','Noble gas'],['C'],
  'Boron is a metalloid.',
  ['Boron','Metalloid','Class 11','chemistry']);

q('CHE-11-EXP-PB-011','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Carbon shows maximum covalency:',
  ['2','3','4','6'],['C'],
  'Carbon max covalency = 4 (no d-orbitals).',
  ['Carbon','Covalency','Class 11','chemistry']);

q('CHE-11-EXP-PB-012','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Nitrogen cannot form dπ−pπ bond because:',
  ['No d-orbitals','Small size','High IE','Low EN'],['A'],
  'N (period 2) has no d-orbitals.',
  ['Nitrogen','dπ-pπ Bond','Class 11','chemistry']);

q('CHE-11-EXP-PB-013','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Oxygen shows:',
  ['Only −2 oxidation state','−2 and −1','Only −1','Positive states'],['B'],
  'Oxygen shows −2 and −1 (peroxide).',
  ['Oxygen','Oxidation States','Class 11','chemistry']);

q('CHE-11-EXP-PB-014','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Halogens are:',
  ['Non-metals','Metals','Metalloids','Noble gases'],['A'],
  'Halogens are non-metals.',
  ['Halogens','Non-metals','Class 11','chemistry']);

q('CHE-11-EXP-PB-015','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Most reactive halogen:',
  ['Fluorine','Chlorine','Bromine','Iodine'],['A'],
  'Fluorine most reactive.',
  ['Halogens','Fluorine','Class 11','chemistry']);

q('CHE-11-EXP-PB-016','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Noble gases are:',
  ['Reactive','Inert','Radioactive','Metals'],['B'],
  'Noble gases are chemically inert (mostly).',
  ['Noble Gases','Inert','Class 11','chemistry']);

q('CHE-11-EXP-PB-017','Chemistry','Class 11','p-Block Elements','p-Block Elements','Hard','single_correct',
  'Inert pair effect is prominent in:',
  ['Group 13 lower elements','Group 1','Group 2','Group 18'],['A'],
  'Inert pair effect in heavier p-block (group 13 onwards).',
  ['Inert Pair Effect','p-Block','Class 11','chemistry']);

q('CHE-11-EXP-PB-018','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Allotropy is shown by:',
  ['Carbon','Sodium','Magnesium','Neon'],['A'],
  'Carbon shows allotropy (diamond, graphite).',
  ['Allotropy','Carbon','Class 11','chemistry']);

q('CHE-11-EXP-PB-019','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Diamond is:',
  ['Soft','Hardest natural substance','Conductor of electricity','Gas'],['B'],
  'Diamond = hardest natural substance.',
  ['Diamond','Carbon','Class 11','chemistry']);

q('CHE-11-EXP-PB-020','Chemistry','Class 11','p-Block Elements','p-Block Elements','Medium','single_correct',
  'Graphite is:',
  ['Good conductor of heat','Good conductor of electricity','Both','Neither'],['C'],
  'Graphite conducts heat and electricity.',
  ['Graphite','Carbon','Class 11','chemistry']);

// ============================================================
// ORGANIC CHEMISTRY - BASIC PRINCIPLES (25 questions)
// ============================================================

q('CHE-11-EXP-ORG-001','Chemistry','Class 11','Organic Chemistry - Basic Principles','Organic Basics','Easy','single_correct',
  'Father of organic chemistry:',
  ['Wöhler','Kekulé','Dalton','Lavoisier'],['A'],
  'Wöhler (urea synthesis, 1828).',
  ['Organic Chemistry','Wöhler','Class 11','chemistry']);

q('CHE-11-EXP-ORG-002','Chemistry','Class 11','Organic Chemistry - Basic Principles','Organic Basics','Medium','single_correct',
  'Catenation is maximum in:',
  ['Carbon','Silicon','Nitrogen','Oxygen'],['A'],
  'Carbon shows maximum catenation.',
  ['Catenation','Carbon','Class 11','chemistry']);

q('CHE-11-EXP-ORG-003','Chemistry','Class 11','Organic Chemistry - Basic Principles','Organic Basics','Medium','single_correct',
  'Tetravalency of carbon means:',
  ['Forms 4 bonds','Forms 2 bonds','Forms 1 bond','Forms 6 bonds'],['A'],
  'Carbon forms 4 covalent bonds.',
  ['Tetravalency','Carbon','Class 11','chemistry']);

q('CHE-11-EXP-ORG-004','Chemistry','Class 11','Organic Chemistry - Basic Principles','Isomerism','Medium','single_correct',
  'Butane and isobutane are:',
  ['Chain isomers','Position isomers','Functional isomers','Metamers'],['A'],
  'Different carbon skeletons → chain isomers.',
  ['Chain Isomerism','Butane','Class 11','chemistry']);

q('CHE-11-EXP-ORG-005','Chemistry','Class 11','Organic Chemistry - Basic Principles','Isomerism','Medium','single_correct',
  'Propanol and methoxyethane are:',
  ['Chain isomers','Position isomers','Functional isomers','Metamers'],['C'],
  'Different functional groups (alcohol vs ether) → functional isomers.',
  ['Functional Isomerism','Propanol','Class 11','chemistry']);

q('CHE-11-EXP-ORG-006','Chemistry','Class 11','Organic Chemistry - Basic Principles','Organic Basics','Medium','single_correct',
  'Homologous series:',
  ['Same functional group, differ by CH₂','Same molecular formula','Different functional groups','Same structure'],['A'],
  'Homologous series = same functional group, successive differ by CH₂.',
  ['Homologous Series','Organic Basics','Class 11','chemistry']);

q('CHE-11-EXP-ORG-007','Chemistry','Class 11','Organic Chemistry - Basic Principles','Isomerism','Medium','single_correct',
  '1-butene and 2-butene are:',
  ['Chain isomers','Position isomers','Functional isomers','Metamers'],['B'],
  'Same skeleton, double bond position differs → position isomers.',
  ['Position Isomerism','Butene','Class 11','chemistry']);

q('CHE-11-EXP-ORG-008','Chemistry','Class 11','Organic Chemistry - Basic Principles','Purification','Medium','single_correct',
  'Sublimation is used for:',
  ['Solids that sublime','Liquids','Gases','All compounds'],['A'],
  'Sublimation separates solids that sublime (camphor, naphthalene).',
  ['Sublimation','Purification','Class 11','chemistry']);

q('CHE-11-EXP-ORG-009','Chemistry','Class 11','Organic Chemistry - Basic Principles','Purification','Medium','single_correct',
  'Distillation is used for:',
  ['Liquids with different boiling points','Solids','Gases','All'],['A'],
  'Distillation separates liquids with different boiling points.',
  ['Distillation','Purification','Class 11','chemistry']);

q('CHE-11-EXP-ORG-010','Chemistry','Class 11','Organic Chemistry - Basic Principles','Purification','Medium','single_correct',
  'Chromatography is based on:',
  ['Differential adsorption','Boiling point','Melting point','Density'],['A'],
  'Chromatography = differential adsorption.',
  ['Chromatography','Purification','Class 11','chemistry']);

q('CHE-11-EXP-ORG-011','Chemistry','Class 11','Organic Chemistry - Basic Principles','Qualitative Analysis','Medium','single_correct',
  'Lassaigne\'s test detects:',
  ['N, S, halogens','O only','H only','C only'],['A'],
  'Lassaigne detects N, S, halogens (and P).',
  ['Lassaigne Test','Qualitative Analysis','Class 11','chemistry']);

q('CHE-11-EXP-ORG-012','Chemistry','Class 11','Organic Chemistry - Basic Principles','Organic Basics','Medium','single_correct',
  'Functional group of alcohol:',
  ['−OH','−COOH','−CHO','−NH₂'],['A'],
  'Alcohol = −OH group.',
  ['Alcohol','Functional Group','Class 11','chemistry']);

q('CHE-11-EXP-ORG-013','Chemistry','Class 11','Organic Chemistry - Basic Principles','Organic Basics','Medium','single_correct',
  'Functional group of aldehyde:',
  ['−CHO','−COOH','−OH','−NH₂'],['A'],
  'Aldehyde = −CHO group.',
  ['Aldehyde','Functional Group','Class 11','chemistry']);

q('CHE-11-EXP-ORG-014','Chemistry','Class 11','Organic Chemistry - Basic Principles','Organic Basics','Medium','single_correct',
  'Functional group of carboxylic acid:',
  ['−COOH','−CHO','−OH','−NH₂'],['A'],
  'Carboxylic acid = −COOH group.',
  ['Carboxylic Acid','Functional Group','Class 11','chemistry']);

q('CHE-11-EXP-ORG-015','Chemistry','Class 11','Organic Chemistry - Basic Principles','Organic Basics','Medium','single_correct',
  'General formula of alkane:',
  ['CₙH₂ₙ₊₂','CₙH₂ₙ','CₙH₂ₙ₋₂','CₙHₙ'],['A'],
  'Alkane = CₙH₂ₙ₊₂.',
  ['Alkane','General Formula','Class 11','chemistry']);

q('CHE-11-EXP-ORG-016','Chemistry','Class 11','Organic Chemistry - Basic Principles','Organic Basics','Medium','single_correct',
  'General formula of alkene:',
  ['CₙH₂ₙ₊₂','CₙH₂ₙ','CₙH₂ₙ₋₂','CₙHₙ'],['B'],
  'Alkene = CₙH₂ₙ.',
  ['Alkene','General Formula','Class 11','chemistry']);

q('CHE-11-EXP-ORG-017','Chemistry','Class 11','Organic Chemistry - Basic Principles','Organic Basics','Medium','single_correct',
  'General formula of alkyne:',
  ['CₙH₂ₙ₊₂','CₙH₂ₙ','CₙH₂ₙ₋₂','CₙHₙ'],['C'],
  'Alkyne = CₙH₂ₙ₋₂.',
  ['Alkyne','General Formula','Class 11','chemistry']);

q('CHE-11-EXP-ORG-018','Chemistry','Class 11','Organic Chemistry - Basic Principles','IUPAC Nomenclature','Medium','single_correct',
  'IUPAC name of CH₃CH₂OH:',
  ['Ethanol','Methanol','Propanol','Butanol'],['A'],
  '2 carbons + OH → ethanol.',
  ['IUPAC','Ethanol','Class 11','chemistry']);

q('CHE-11-EXP-ORG-019','Chemistry','Class 11','Organic Chemistry - Basic Principles','Isomerism','Hard','single_correct',
  'Metamerism is due to:',
  ['Different alkyl groups on either side of functional group','Different position of functional group','Different carbon skeleton','Different functional group'],['A'],
  'Metamerism = unequal alkyl distribution around polyvalent group (ether, amine).',
  ['Metamerism','Isomerism','Class 11','chemistry']);

q('CHE-11-EXP-ORG-020','Chemistry','Class 11','Organic Chemistry - Basic Principles','Tautomerism','Medium','single_correct',
  'Tautomerism involves:',
  ['Migration of atom','Migration of double bond','Both','None'],['C'],
  'Tautomerism = migration of H atom + shift of double bond.',
  ['Tautomerism','Isomerism','Class 11','chemistry']);

q('CHE-11-EXP-ORG-021','Chemistry','Class 11','Organic Chemistry - Basic Principles','Resonance','Medium','single_correct',
  'Resonance effect involves:',
  ['Delocalization of π electrons','Localized electrons','No electron movement','Sigma bond shift'],['A'],
  'Resonance = delocalization of π electrons.',
  ['Resonance','Delocalization','Class 11','chemistry']);

q('CHE-11-EXP-ORG-022','Chemistry','Class 11','Organic Chemistry - Basic Principles','Organic Basics','Hard','single_correct',
  'Electron withdrawing group:',
  ['−NO₂','−CH₃','−OH','−NH₂'],['A'],
  '−NO₂ is electron withdrawing (−I, −M).',
  ['Electron Withdrawing','Nitro','Class 11','chemistry']);

q('CHE-11-EXP-ORG-023','Chemistry','Class 11','Organic Chemistry - Basic Principles','Organic Basics','Medium','single_correct',
  'Electron donating group:',
  ['−NO₂','−CH₃','−Cl','−CN'],['B'],
  '−CH₃ is electron donating (+I, hyperconjugation).',
  ['Electron Donating','Methyl','Class 11','chemistry']);

q('CHE-11-EXP-ORG-024','Chemistry','Class 11','Organic Chemistry - Basic Principles','Isomerism','Hard','single_correct',
  'Optical isomerism requires:',
  ['Chiral carbon','Double bond','Ring structure','Functional group'],['A'],
  'Optical isomerism needs chiral (asymmetric) carbon.',
  ['Optical Isomerism','Chiral Carbon','Class 11','chemistry']);

q('CHE-11-EXP-ORG-025','Chemistry','Class 11','Organic Chemistry - Basic Principles','Purification','Hard','single_correct',
  'Differential extraction is based on:',
  ['Difference in solubilities in two immiscible solvents','Difference in boiling points','Difference in melting points','Adsorption'],['A'],
  'Differential extraction uses two immiscible solvents.',
  ['Differential Extraction','Purification','Class 11','chemistry']);

// ============================================================
// HYDROCARBONS (25 questions)
// ============================================================

q('CHE-11-EXP-HC-001','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Easy','single_correct',
  'Methane is:',
  ['CH₄','C₂H₆','C₂H₄','C₂H₂'],['A'],
  'Methane = CH₄.',
  ['Methane','Formula','Class 11','chemistry']);

q('CHE-11-EXP-HC-002','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'General formula of alkynes is:',
  ['CₙH₂ₙ₋₂','CₙH₂ₙ','CₙH₂ₙ₊₂','CₙHₙ'],['A'],
  'Alkynes have general formula CₙH₂ₙ₋₂.',
  ['Alkyne','General Formula','Class 11','chemistry']);

q('CHE-11-EXP-HC-003','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Saturated hydrocarbons are:',
  ['Alkanes','Alkenes','Alkynes','Aromatic'],['A'],
  'Alkanes are saturated (single bonds only).',
  ['Saturated','Alkanes','Class 11','chemistry']);

q('CHE-11-EXP-HC-004','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Unsaturated hydrocarbons:',
  ['Alkanes','Alkenes and alkynes','Aromatic only','None'],['B'],
  'Alkenes and alkynes contain double/triple bonds → unsaturated.',
  ['Unsaturated','Alkenes Alkynes','Class 11','chemistry']);

q('CHE-11-EXP-HC-005','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Ethene is:',
  ['C₂H₄','C₂H₆','C₂H₂','CH₄'],['A'],
  'Ethene = C₂H₄.',
  ['Ethene','Formula','Class 11','chemistry']);

q('CHE-11-EXP-HC-006','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Ethyne is:',
  ['C₂H₂','C₂H₄','C₂H₆','CH₄'],['A'],
  'Ethyne = C₂H₂.',
  ['Ethyne','Formula','Class 11','chemistry']);

q('CHE-11-EXP-HC-007','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Benzene formula:',
  ['C₆H₆','C₆H₁₂','C₆H₈','C₅H₅'],['A'],
  'Benzene = C₆H₆.',
  ['Benzene','Formula','Class 11','chemistry']);

q('CHE-11-EXP-HC-008','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Addition reaction is characteristic of:',
  ['Alkanes','Alkenes','Both','None'],['B'],
  'Alkenes undergo addition (double bond).',
  ['Addition Reaction','Alkenes','Class 11','chemistry']);

q('CHE-11-EXP-HC-009','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Substitution reaction is characteristic of:',
  ['Alkanes','Alkenes','Alkynes','Aromatic'],['A'],
  'Alkanes undergo substitution.',
  ['Substitution Reaction','Alkanes','Class 11','chemistry']);

q('CHE-11-EXP-HC-010','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Hard','single_correct',
  'Markovnikov\'s rule: H adds to carbon with:',
  ['More H atoms','Fewer H atoms','No H','All H'],['A'],
  'H adds to carbon with more H atoms.',
  ['Markovnikov','Addition','Class 11','chemistry']);

q('CHE-11-EXP-HC-011','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Aromaticity requires Hückel:',
  ['(4n+2)π electrons','4nπ electrons','2nπ electrons','No π electrons'],['A'],
  'Hückel: 4n + 2 π electrons, planar, cyclic, conjugated.',
  ['Aromaticity','Hückel Rule','Class 11','chemistry']);

q('CHE-11-EXP-HC-012','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Ethyne + red-hot iron tube gives:',
  ['Benzene','Methane','Ethane','Ethene'],['A'],
  'Cyclic polymerization of ethyne → benzene.',
  ['Cyclic Polymerization','Benzene','Class 11','chemistry']);

q('CHE-11-EXP-HC-013','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Petroleum refining:',
  ['Fractional distillation','Simple distillation','Sublimation','Chromatography'],['A'],
  'Petroleum refined by fractional distillation.',
  ['Petroleum','Fractional Distillation','Class 11','chemistry']);

q('CHE-11-EXP-HC-014','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Cracking is:',
  ['Breaking large hydrocarbons into smaller','Joining small into large','Removing sulfur','Adding hydrogen'],['A'],
  'Cracking breaks large hydrocarbons.',
  ['Cracking','Petroleum','Class 11','chemistry']);

q('CHE-11-EXP-HC-015','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Reforming is:',
  ['Converting straight-chain to branched','Cracking','Polymerizing','Hydrogenating'],['A'],
  'Reforming converts straight-chain to branched (better octane).',
  ['Reforming','Octane','Class 11','chemistry']);

q('CHE-11-EXP-HC-016','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Octane number of iso-octane:',
  ['0','50','100','200'],['C'],
  'Iso-octane = 100 octane (reference).',
  ['Octane Number','Iso-octane','Class 11','chemistry']);

q('CHE-11-EXP-HC-017','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Octane number of n-heptane:',
  ['0','50','100','200'],['A'],
  'n-Heptane = 0 octane (reference).',
  ['Octane Number','Heptane','Class 11','chemistry']);

q('CHE-11-EXP-HC-018','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'LPG mainly contains:',
  ['Butane and propane','Methane','Ethane','Hydrogen'],['A'],
  'LPG = butane + propane.',
  ['LPG','Butane Propane','Class 11','chemistry']);

q('CHE-11-EXP-HC-019','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'CNG mainly contains:',
  ['Methane','Propane','Butane','Hydrogen'],['A'],
  'CNG = compressed natural gas = mostly methane.',
  ['CNG','Methane','Class 11','chemistry']);

q('CHE-11-EXP-HC-020','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Hard','single_correct',
  'Benzene undergoes:',
  ['Addition only','Substitution only','Both','Neither'],['B'],
  'Benzene undergoes electrophilic substitution (resonance stabilized).',
  ['Electrophilic Substitution','Benzene','Class 11','chemistry']);

q('CHE-11-EXP-HC-021','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Hard','single_correct',
  'Ethene decolorizes:',
  ['Bromine water','KMnO₄','Both','None'],['C'],
  'Ethene decolorizes both Br₂ water and alkaline KMnO₄ (Baeyer\'s).',
  ['Baeyer Test','Alkenes','Class 11','chemistry']);

q('CHE-11-EXP-HC-022','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Hydrogenation of vegetable oil:',
  ['Addition of H₂','Addition of O₂','Cracking','Polymerization'],['A'],
  'Hydrogenation adds H₂ across double bonds (Ni catalyst).',
  ['Hydrogenation','Vegetable Oil','Class 11','chemistry']);

q('CHE-11-EXP-HC-023','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Polymerization of ethene gives:',
  ['Polythene','PVC','Teflon','Bakelite'],['A'],
  'Ethene polymerizes to polythene (polyethylene).',
  ['Polymerization','Polythene','Class 11','chemistry']);

q('CHE-11-EXP-HC-024','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Medium','single_correct',
  'Acetylene is:',
  ['Ethyne','Ethene','Ethane','Methane'],['A'],
  'Acetylene = ethyne = C₂H₂.',
  ['Acetylene','Ethyne','Class 11','chemistry']);

q('CHE-11-EXP-HC-025','Chemistry','Class 11','Hydrocarbons','Hydrocarbons','Hard','single_correct',
  'Wurtz reaction:',
  ['Alkyl halide + Na → alkane','Alcohol + Na → alkane','Alkene + H₂ → alkane','None'],['A'],
  '2R-X + 2Na → R-R + 2NaX (dry ether).',
  ['Wurtz Reaction','Alkane Preparation','Class 11','chemistry']);

// ============================================================
// ENVIRONMENTAL CHEMISTRY (10 questions)
// ============================================================

q('CHE-11-EXP-ENV-001','Chemistry','Class 11','Environmental Chemistry','Environmental Chemistry','Easy','single_correct',
  'Greenhouse gas:',
  ['CO₂','O₂','N₂','H₂'],['A'],
  'CO₂ is a greenhouse gas.',
  ['Greenhouse Gas','CO₂','Class 11','chemistry']);

q('CHE-11-EXP-ENV-002','Chemistry','Class 11','Environmental Chemistry','Environmental Chemistry','Medium','single_correct',
  'Acid rain caused by:',
  ['SO₂ and NOₓ','CO₂','O₂','N₂'],['A'],
  'SO₂ and NOₓ → acid rain.',
  ['Acid Rain','SO₂ NOx','Class 11','chemistry']);

q('CHE-11-EXP-ENV-003','Chemistry','Class 11','Environmental Chemistry','Environmental Chemistry','Medium','single_correct',
  'Ozone layer depletion by:',
  ['CFCs','CO₂','O₂','Water vapor'],['A'],
  'CFCs deplete ozone layer.',
  ['Ozone Depletion','CFC','Class 11','chemistry']);

q('CHE-11-EXP-ENV-004','Chemistry','Class 11','Environmental Chemistry','Environmental Chemistry','Medium','single_correct',
  'Smog = smoke + fog. Photochemical smog contains:',
  ['Ozone','Nitrogen only','Oxygen only','Water only'],['A'],
  'Photochemical smog contains ozone, PAN, NOₓ.',
  ['Photochemical Smog','Ozone','Class 11','chemistry']);

q('CHE-11-EXP-ENV-005','Chemistry','Class 11','Environmental Chemistry','Environmental Chemistry','Medium','single_correct',
  'BOD = ',
  ['Biochemical Oxygen Demand','Biological Oxygen Demand','Both','None'],['C'],
  'BOD = Biochemical/Biological Oxygen Demand.',
  ['BOD','Water Pollution','Class 11','chemistry']);

q('CHE-11-EXP-ENV-006','Chemistry','Class 11','Environmental Chemistry','Environmental Chemistry','Medium','single_correct',
  'Cleanest source of energy:',
  ['Coal','Petroleum','Solar','Nuclear'],['C'],
  'Solar is cleanest.',
  ['Solar Energy','Clean Energy','Class 11','chemistry']);

q('CHE-11-EXP-ENV-007','Chemistry','Class 11','Environmental Chemistry','Environmental Chemistry','Medium','single_correct',
  'Green chemistry aims to:',
  ['Reduce pollution','Increase waste','Use hazardous substances','None'],['A'],
  'Green chemistry reduces/eliminates hazardous substances.',
  ['Green Chemistry','Pollution','Class 11','chemistry']);

q('CHE-11-EXP-ENV-008','Chemistry','Class 11','Environmental Chemistry','Environmental Chemistry','Medium','single_correct',
  'Water pollution indicator:',
  ['BOD','TDS','Both','None'],['C'],
  'Both BOD and TDS indicate water pollution.',
  ['Water Pollution','BOD TDS','Class 11','chemistry']);

q('CHE-11-EXP-ENV-009','Chemistry','Class 11','Environmental Chemistry','Environmental Chemistry','Medium','single_correct',
  'Global warming due to:',
  ['Greenhouse effect','Ozone depletion','Acid rain','Smog'],['A'],
  'Global warming = greenhouse effect.',
  ['Global Warming','Greenhouse','Class 11','chemistry']);

q('CHE-11-EXP-ENV-010','Chemistry','Class 11','Environmental Chemistry','Environmental Chemistry','Medium','single_correct',
  'Particulate pollutant:',
  ['Dust','CO₂','SO₂','CO'],['A'],
  'Dust is particulate; others gaseous.',
  ['Particulate','Dust','Class 11','chemistry']);

console.log(`Chemistry questions generated: ${QS.length}`);

// Count by difficulty
const diffCounts = {};
for (const q of QS) diffCounts[q.difficulty] = (diffCounts[q.difficulty] || 0) + 1;
console.log('Difficulty distribution:', diffCounts);

// Count by chapter
const chapCounts = {};
for (const q of QS) chapCounts[q.chapter] = (chapCounts[q.chapter] || 0) + 1;
console.log('Chapter distribution:', JSON.stringify(chapCounts, null, 2));

const bank = { schemaVersion: 1, kind: 'question-bank', exportedAt: new Date().toISOString(), questions: QS };

const outPath = path.join('data', 'class11-expansion-questions-chemistry.js');
const header = `// JEE Practice Lab — Class 11 Expansion Chemistry Questions (${QS.length} questions)\n(function(){\n  const QS = [];\n  function q(id, subject, cls, chapter, topic, difficulty, type, questionText, options, correctOptionIds, solutionText, tags, numericalAnswer){\n    QS.push({id, subject, class: cls, chapter, topic, difficulty, type, questionText, questionImage: null, options: options ? options.map((t,i)=>({id:String.fromCharCode(65+i),text:t,image:null})):null, correctOptionIds, numericalAnswer: numericalAnswer||null, solutionText, solutionImage: null, marks: {correct:4, incorrect:-1, unanswered:0, scoringRule:'all_or_nothing'}, tags: tags||[topic.toLowerCase(),'Class 11','chemistry'], enabled: true, source: {exam:'Original Practice', year:null, session:'Class 11', questionNumber:null, sourceLabel:'Original practice question'}});\n  }\n`;
const body = QS.map(qobj => {
  const opts = qobj.options ? JSON.stringify(qobj.options.map(o => o.text)) : 'null';
  const correct = JSON.stringify(qobj.correctOptionIds);
  const sol = JSON.stringify(qobj.solutionText);
  const tags = JSON.stringify(qobj.tags);
  const na = qobj.numericalAnswer ? JSON.stringify(qobj.numericalAnswer) : 'null';
  return `  q(${JSON.stringify(qobj.id)},${JSON.stringify(qobj.subject)},${JSON.stringify(qobj.class)},${JSON.stringify(qobj.chapter)},${JSON.stringify(qobj.topic)},${JSON.stringify(qobj.difficulty)},${JSON.stringify(qobj.type)},${JSON.stringify(qobj.questionText)},${opts},${correct},${sol},${tags},${na});`;
}).join('\n');
const footer = `\n\n  window.__JEE_CLASS11_EXPANSION_CHEMISTRY__ = QS;\n})();\n`;

fs.writeFileSync(outPath, header + body + footer);
console.log('Written to', outPath);
