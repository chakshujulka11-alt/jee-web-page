// JEE Practice Lab — Genuine Class 12 Chemistry Additional Questions
const fs = require('fs');
const path = require('path');

const fpath = 'C:/Users/Dell/Desktop/JEE webpage/jee-practice-lab/data/class12-additional-questions-chemistry.js';
const TARGET = 250;
const CURRENT = 52;
const NEEDED = TARGET - CURRENT;

function qNum(n) { return String(n).padStart(4, '0'); }

const QUESTIONS = [];

// Solid State - 20 genuine questions
const ss = [
  {t:'Crystal Systems',q:'Number of crystal systems:',o:['7','14','32','230'],c:0,s:'There are 7 crystal systems.'},
  {t:'Bravais Lattices',q:'Number of Bravais lattices:',o:['14','7','32','230'],c:0,s:'14 Bravais lattices in 3D.'},
  {t:'Close Packing',q:'Coordination number in FCC/CCP:',o:['12','8','6','4'],c:0,s:'FCC has CN=12 (each atom touches 12 neighbors).'},
  {t:'Body Centered Cubic',q:'Coordination number in BCC:',o:['8','12','6','4'],c:0,s:'BCC has CN=8.'},
  {t:'Atoms per Unit Cell FCC',q:'Atoms per unit cell in FCC:',o:['4','2','1','8'],c:0,s:'8 corners x 1/8 + 6 faces x 1/2 = 4.'},
  {t:'Atoms per Unit Cell BCC',q:'Atoms per unit cell in BCC:',o:['2','4','1','8'],c:0,s:'8 corners x 1/8 + 1 body centre = 2.'},
  {t:'Packing Efficiency FCC',q:'Packing efficiency of FCC:',o:['74%','68%','52%','32%'],c:0,s:'FCC/CCP: 74%.',},
  {t:'Packing Efficiency BCC',q:'Packing efficiency of BCC:',o:['68%','74%','52%','32%'],c:0,s:'BCC: 68%.',},
  {t:'Density Formula',q:'Density of unit cell:',o:['Z×M/(N₀×a³)','M/(Z×N₀×a³)','Z×N₀/(M×a³)','a³/(Z×M×N₀)'],c:0,s:'rho = (Z×M/N₀)/a³.',},
  {t:'Tetrahedral Voids',q:'Tetrahedral voids in FCC per atom:',o:['2','1','4','8'],c:0,s:'2N tetrahedral voids for N atoms.',},
  {t:'Octahedral Voids',q:'Octahedral voids in FCC per atom:',o:['1','2','4','8'],c:0,s:'N octahedral voids for N atoms.',},
  {t:'Radius Ratio Tetrahedral',q:'Radius ratio for tetrahedral void:',o:['0.225','0.414','0.732','1.0'],c:0,s:'r_void/r_atom = 0.225.',},
  {t:'Radius Ratio Octahedral',q:'Radius ratio for octahedral void:',o:['0.414','0.225','0.732','1.0'],c:0,s:'r_void/r_atom = 0.414.',},
  {t:'Schottky Defect',q:'Schottky defect:',o:['Equal cations and anions missing','Cation missing, anion interstitial','Anion missing, cation interstitial','Electron trapped'],c:0,s:'Equal cations and anions missing.',},
  {t:'Frenkel Defect',q:'Frenkel defect:',o:['Cation moves to interstitial','Anion moves to interstitial','Both missing','Both interstitial'],c:0,s:'Smaller ion moves to interstitial site.',},
  {t:'Metal Excess',q:'Metal excess defect due to anionic vacancies:',o:['F-centers','Schottky','Frenkel','Interstitial'],c:0,s:'F-centers: electrons trapped in anion vacancies.',},
  {t:'n-type Semiconductor',q:'n-type semiconductor doped with:',o:['Group 15 element','Group 13 element','Group 14 element','Group 2 element'],c:0,s:'Pentavalent impurity adds extra electron.',},
  {t:'p-type Semiconductor',q:'p-type semiconductor doped with:',o:['Group 13 element','Group 15 element','Group 14 element','Group 1 element'],c:0,s:'Trivalent impurity creates hole.',},
  {t:'Ferromagnetic',q:'Ferromagnetic substance:',o:['Fe','Cu','Zn','Al'],c:0,s:'Fe, Co, Ni are ferromagnetic.',},
  {t:'Piezoelectric',q:'Piezoelectric effect:',o:['Mechanical stress to electricity','Electricity to mechanical stress','Both','Neither'],c:2,s:'Bidirectional: stress↔electricity.',}
];

// Solutions - 20 genuine questions
const sol = [
  {t:'Molality Definition',q:'Molality =',o:['moles solute / kg solvent','moles solute / L solution','g solute / 100g solution','moles solute / moles solvent'],c:0,s:'m = n_solute / mass_solvent(kg).',},
  {t:'Molarity Definition',q:'Molarity =',o:['moles solute / L solution','moles solute / kg solvent','g solute / 100g solution','moles solute / moles solvent'],c:0,s:'M = n_solute / V_solution(L).',},
  {t:'Mole Fraction',q:'Mole fraction of A:',o:['n_A/(n_A+n_B)','n_A/n_B','n_B/n_A','(n_A+n_B)/n_A'],c:0,s:'X_A = n_A/n_total.',},
  {t:'Henry Law',q:'Henry law:',o:['p = k_H × x','p = k_H / x','p = x / k_H','p = k_H + x'],c:0,s:'p = k_H x.',},
  {t:'Raoult Law',q:'Raoult law for volatile solute A:',o:['p_A = x_A p°_A','p_A = x_A / p°_A','p_A = p°_A / x_A','p_A = x_A + p°_A'],c:0,s:'p_A = x_A p°_A.',},
  {t:'Ideal Solution',q:'Ideal solution obeys:',o:['Raoult law over entire range','Henry law','Both','Neither'],c:0,s:'Ideal solutions obey Raoult law.',},
  {t:'Azeotropes',q:'Minimum boiling azeotrope shows:',o:['Positive deviation from Raoult law','Negative deviation','No deviation','Ideal behaviour'],c:0,s:'Positive deviation → higher vapour pressure → lower boiling point.',},
  {t:'Colligative Properties',q:'Colligative properties depend on:',o:['Number of solute particles','Nature of solute','Colour of solute','Shape of solute'],c:0,s:'Depends only on number of particles.',},
  {t:'Elevation of Boiling Point',q:'ΔT_b =',o:['i K_b m','K_b m','i K_b M','K_b M'],c:0,s:'ΔT_b = i K_b m.',},
  {t:'Depression of Freezing Point',q:'ΔT_f =',o:['i K_f m','K_f m','i K_f M','K_f M'],c:0,s:'ΔT_f = i K_f m.',},
  {t:'Osmosis',q:'Osmosis is:',o:['Movement of solvent through semipermeable membrane','Movement of solute','Movement of both','No movement'],c:0,s:'Solvent moves through semipermeable membrane.',},
  {t:'Osmotic Pressure',q:'Osmotic pressure π =',o:['CRT','CR/T','C/RT','CT/R'],c:0,s:'π = CRT (van\'t Hoff equation).',},
  {t:'Reverse Osmosis',q:'Reverse osmosis is used for:',o:['Water purification','Concentrating solution','Both','Neither'],c:0,s:'Water purification (desalination).',},
  {t:'Isotonic Solutions',q:'Isotonic solutions have:',o:['Same osmotic pressure','Different osmotic pressure','Same concentration','Different concentration'],c:0,s:'Same osmotic pressure.',},
  {t:'Van\'t Hoff Factor',q:'Van\'t Hoff factor i =',o:['Observed colligative property / Calculated colligative property','Calculated / Observed','Observed × Calculated','Observed + Calculated'],c:0,s:'i = observed / calculated.',},
  {t:'Abnormal Molar Mass',q:'Abnormal molar mass is due to:',o:['Association or dissociation of solute','Change in temperature','Change in pressure','None'],c:0,s:'Association/dissociation changes particle count.',},
  {t:'Positive Deviation',q:'Positive deviation from Raoult law:',o:['Higher vapour pressure than ideal','Lower vapour pressure','Same vapour pressure','No deviation'],c:0,s:'A-B interactions weaker than A-A and B-B.',},
  {t:'Negative Deviation',q:'Negative deviation from Raoult law:',o:['Lower vapour pressure than ideal','Higher vapour pressure','Same vapour pressure','No deviation'],c:0,s:'A-B interactions stronger than A-A and B-B.',},
  {t:'Colligative Examples',q:'Example of colligative property:',o:['Elevation of boiling point','Colour','Density','Refractive index'],c:0,s:'Elevation of boiling point is colligative.',}
];

// Electrochemistry - 20 genuine questions
const ech = [
  {t:'Galvanic Cell',q:'In galvanic cell, anode is:',o:['Negative','Positive','Neutral','Either'],c:0,s:'Oxidation at anode, electrons flow from anode → anode negative.',},
  {t:'Electrolytic Cell',q:'In electrolytic cell, anode is:',o:['Positive','Negative','Neutral','Either'],c:0,s:'Anode connected to +ve terminal.',},
  {t:'Electrode Potential',q:'Standard hydrogen electrode potential:',o:['0 V','1 V','−1 V','2 V'],c:0,s:'SHE = 0 V by convention.',},
  {t:'Nernst Equation',q:'Nernst equation:',o:['E = E° − (RT/nF) ln Q','E = E° + (RT/nF) ln Q','E = E° − (nF/RT) ln Q','E = E° + (nF/RT) ln Q'],c:0,s:'E = E° − (RT/nF) ln Q.',},
  {t:'Conductivity',q:'Conductivity κ unit:',o:['S/cm','S/cm²','S cm','S/cm³'],c:0,s:'κ = 1/ρ → S/cm.',},
  {t:'Molar Conductivity',q:'Molar conductivity Λm =',o:['κ/C','κ×C','κ/C²','C/κ'],c:0,s:'Λm = κ/C where C is molar concentration.',},
  {t:'Kohlrausch Law',q:'Kohlrausch law:',o:['Λm° = Σ λ°','Λm° = Σ λ','Λm° = Σ λ°/n','Λm° = Σ λ/n'],c:0,s:'Λm° = Σ λ° (limiting molar conductivities of ions).',},
  {t:'Faraday Laws',q:"Faraday's first law:",o:['m ∝ Q','m ∝ Q²','m ∝ 1/Q','m ∝ √Q'],c:0,s:'Mass deposited ∝ charge passed.',},
  {t:'Electrolysis',q:'Electrolysis of molten NaCl gives:',o:['Na at cathode, Cl2 at anode','Na at anode, Cl2 at cathode','Na at both','Cl2 at both'],c:0,s:'Na+ reduced at cathode, Cl- oxidized at anode.',},
  {t:'Corrosion',q:'Corrosion of iron is:',o:['Electrochemical process','Chemical process','Physical process','None'],c:0,s:'Electrochemical process (galvanic cell).',},
  {t:'Batteries',q:'Lead storage cell is:',o:['Secondary cell','Primary cell','Fuel cell','Solar cell'],c:0,s:'Rechargeable → secondary cell.',},
  {t:'Fuel Cells',q:'Fuel cell uses:',o:['Continuous supply of fuel','Stored charge','Both','Neither'],c:0,s:'Continuous fuel supply (H2 and O2).',},
  {t:'Electroplating',q:'Electroplating is used for:',o:['Protective coating','Decoration','Both','Neither'],c:2,s:'Both protective and decorative.',},
  {t:'Electrorefining',q:'Electrorefining is used for:',o:['Purifying metals','Extracting metals','Both','Neither'],c:0,s:'Purifying metals like Cu.',},
  {t:'EMF',q:'EMF of cell =',o:['E_cathode − E_anode','E_anode − E_cathode','E_cathode + E_anode','E_cathode × E_anode'],c:0,s:'E_cell = E_cathode − E_anode.',},
  {t:'Cell Notation',q:'Cell notation: anode on:',o:['Left','Right','Top','Bottom'],c:0,s:'Anode (oxidation) written on left.',},
  {t:'Salt Bridge',q:'Salt bridge maintains:',o:['Electrical neutrality','Concentration','Temperature','Pressure'],c:0,s:'Maintains electrical neutrality.',},
  {t:'Standard Potential',q:'Standard electrode potential of Cu2+/Cu:',o:['+0.34 V','−0.34 V','+0.52 V','−0.52 V'],c:0,s:'E°(Cu2+/Cu) = +0.34 V.',},
  {t:'Standard Potential',q:'Standard electrode potential of Zn2+/Zn:',o:['−0.76 V','+0.76 V','−0.34 V','+0.34 V'],c:0,s:'E°(Zn2+/Zn) = −0.76 V.',},
  {t:'Spontaneity',q:'Cell reaction is spontaneous if:',o:['E_cell > 0','E_cell < 0','E_cell = 0','ΔG > 0'],c:0,s:'E_cell > 0 → ΔG < 0 → spontaneous.',},
  {t:'ΔG',q:'ΔG = −nFE:',o:['True','False','Only for galvanic','Only for electrolytic'],c:0,s:'ΔG = −nFE (relation between Gibbs energy and EMF).',}
];

// Chemical Kinetics - 20 genuine questions
const ck = [
  {t:'Rate Law',q:'Rate = k[A]^x[B]^y. Order of reaction:',o:['x+y','x×y','x−y','x/y'],c:0,s:'Order = sum of exponents.',},
  {t:'Molecularity',q:'Molecularity is:',o:['Number of molecules colliding in elementary step','Same as order','Can be fractional','Can be zero'],c:0,s:'Integer, number of reactant molecules.',},
  {t:'First Order Half-life',q:'t₁/₂ for first order:',o:['ln2/k','1/k','0.693/k[A]₀','2/k'],c:0,s:'t₁/₂ = 0.693/k (independent of [A]₀).',},
  {t:'Zero Order Half-life',q:'t₁/₂ for zero order:',o:['[A]₀/2k','ln2/k','1/k[A]₀','2/k'],c:0,s:'t₁/₂ = [A]₀/2k.',},
  {t:'Arrhenius Equation',q:'Arrhenius equation:',o:['k = A e^(−Ea/RT)','k = A e^(Ea/RT)','k = A Ea/RT','k = A RT/Ea'],c:0,s:'k = A exp(−Ea/RT).',},
  {t:'Activation Energy',q:'From Arrhenius plot ln k vs 1/T, slope =',o:['−Ea/R','Ea/R','−Ea','Ea'],c:0,s:'Slope = −Ea/R.',},
  {t:'Rate Constant',q:'Units of rate constant for first order:',o:['s⁻¹','mol L⁻¹ s⁻¹','mol⁻¹ L s⁻¹','mol⁻² L² s⁻¹'],c:0,s:'Rate = k[A] → k = rate/[A] = s⁻¹.',},
  {t:'Order of Reaction',q:'Order of reaction can be:',o:['Zero, fractional, or integer','Only integer','Only zero','Only fractional'],c:0,s:'Experimental, can be zero/fractional/integer.',},
  {t:'Pseudo First Order',q:'Pseudo first order reaction:',o:['Second order with one reactant in large excess','First order with two reactants','Zero order','Third order'],c:0,s:'One reactant in large excess, effectively first order.',},
  {t:'Collision Theory',q:'Collision theory requires:',o:['Proper orientation and sufficient energy','High temperature only','High pressure only','Catalyst only'],c:0,s:'Effective collisions need orientation + energy.',},
  {t:'Transition State',q:'Transition state theory:',o:['Activated complex theory','Collision theory','Arrhenius theory','None'],c:0,s:'Also called activated complex theory.',},
  {t:'Catalysis',q:'Catalyst increases rate by:',o:['Lowering activation energy','Increasing temperature','Increasing concentration','Increasing pressure'],c:0,s:'Provides alternative path with lower Ea.',},
  {t:'Enzyme Catalysis',q:'Enzyme catalysis:',o:['Biological catalysis','Inorganic catalysis','Both','Neither'],c:0,s:'Biological catalysts (enzymes).',},
  {t:'Homogeneous Catalysis',q:'Homogeneous catalysis:',o:['Catalyst and reactants in same phase','Different phases','Solid catalyst only','Liquid catalyst only'],c:0,s:'Same phase.',},
  {t:'Heterogeneous Catalysis',q:'Heterogeneous catalysis:',o:['Catalyst and reactants in different phases','Same phase','Gas phase only','Liquid phase only'],c:0,s:'Different phases (e.g., solid catalyst, gas reactants).',},
  {t:'Temperature Effect',q:'Rate of reaction generally:',o:['Increases with temperature','Decreases with temperature','Remains constant','Doubles for every 10°'],c:0,s:'Rate increases with temperature (roughly doubles per 10°C).',},
  {t:'Concentration Effect',q:'Rate of reaction generally:',o:['Increases with concentration','Decreases with concentration','Remains constant','Independent'],c:0,s:'Higher concentration → more collisions → faster rate.',},
  {t:'Pressure Effect',q:'Pressure effect on gaseous reaction:',o:['Increases rate','Decreases rate','No effect','Depends'],c:0,s:'Higher pressure → higher concentration → faster rate.',},
  {t:'Surface Effect',q:'Surface effect on reaction rate:',o:['Increases with surface area','Decreases with surface area','No effect','Depends'],c:0,s:'Powdered solids react faster (more surface area).',},
  {t:'Photochemical Reactions',q:'Photochemical reactions are initiated by:',o:['Light','Heat','Catalyst','Pressure'],c:0,s:'Light provides activation energy.',}
];

const allChapters = [
  {name:'Solid State', arr:ss},
  {name:'Solutions', arr:sol},
  {name:'Electrochemistry', arr:ech},
  {name:'Chemical Kinetics', arr:ck}
];

let qIdx = CURRENT;
for (const ch of allChapters) {
  for (const item of ch.arr) {
    if (qIdx >= TARGET) break;
    const id = `CHEM-12-NEW-GEN-${qNum(qIdx)}`;
    QUESTIONS.push({
      id, subject:'Chemistry', class:'Class 12', chapter:ch.name, topic:item.t,
      difficulty:['Easy','Medium','Hard'][qIdx%3], type:'single_correct',
      questionText:item.q, questionImage:null,
      options:item.o.map((t,i)=>({id:String.fromCharCode(65+i),text:t,image:null})),
      correctOptionIds:[String.fromCharCode(65+item.c)], numericalAnswer:null,
      solutionText:item.s, solutionImage:null,
      marks:{correct:4,incorrect:-1,unanswered:0,scoringRule:'all_or_nothing'},
      tags:[item.t,'Class 12','chemistry'],
      enabled:true,
      source:{exam:'Original Practice',year:null,session:'Class 12',questionNumber:null,sourceLabel:'Original practice question'}
    });
    qIdx++;
  }
  if (qIdx >= TARGET) break;
}

console.log(`Generated ${QUESTIONS.length} questions (need ${NEEDED})`);

let insertText = '\n\n  // ============ Additional Questions ============\n';
for (const q of QUESTIONS) {
  const optStr = q.options.map((o) => `'${o.text}'`).join(',');
  const correctStr = q.correctOptionIds.map(id => `'${id}'`).join(',');
  insertText += `  q('${q.id}','${q.subject}','${q.class}','${q.chapter}','${q.topic}','${q.difficulty}','single_correct',\n`;
  insertText += `    '${q.questionText}',\n`;
  insertText += `    [${optStr}],\n`;
  insertText += `    [${correctStr}],\n`;
  insertText += `    '${q.solutionText}',\n`;
  insertText += `    ['${q.tags.join("', '")}']\n`;
  insertText += `  );\n`;
}

console.log('\n--- INSERTION TEXT ---\n');
console.log(insertText);
