// JEE Practice Lab — Class 11 Additional Biology Questions Part 2 (15 questions)
// Digestion and Body Fluids & Circulation
(function(){
  const QS=[];
  function q(id,subject,cls,chapter,topic,difficulty,type,questionText,options,correctOptionIds,solutionText,tags){
    QS.push({id,subject,class:cls,chapter,topic,difficulty,type,questionText,questionImage:null,
      options:options.map((t,i)=>({id:String.fromCharCode(65+i),text:t,image:null}),
      correctOptionIds,numericalAnswer:null,solutionText,solutionImage:null,
      marks:{correct:4,incorrect:-1,unanswered:0,scoringRule:'all_or_nothing'},
      tags:tags||[topic,'Class 11','biology'],enabled:true,
      source:{exam:'Original Practice',year:null,session:'Class 11',questionNumber:null,sourceLabel:'Original practice question'}});
  }
  q('BIO-11-NEW-HP-021','Biology','Class 11','Body Fluids and Circulation','Double Circulation','Medium','single_correct',
    'Double circulation means blood passes through heart:',
    ['Twice per cycle','Once per cycle','Three times','Four times'],['A'],
    'Pulmonary + systemic = passes through heart twice.');
  q('BIO-11-NEW-HP-022','Biology','Class 11','Body Fluids and Circulation','Pulmonary Circulation','Easy','single_correct',
    'Pulmonary circulation is between:',
    ['Heart and lungs','Heart and body','Heart and brain','Heart and liver'],['A'],
    'Heart ↔ lungs.');
  q('BIO-11-NEW-HP-023','Biology','Class 11','Body Fluids and Circulation','Systemic Circulation','Easy','single_correct',
    'Systemic circulation is between:',
    ['Heart and body','Heart and lungs','Heart and brain','Heart and liver'],['A'],
    'Heart ↔ rest of body.');
  q('BIO-11-NEW-HP-024','Biology','Class 11','Body Fluids and Circulation','SA Node','Easy','single_correct',
    'SA node is:',
    ['Pacemaker of heart','Valve','Vein','Artery'],['A'],
    'Sinoatrial node = natural pacemaker.');
  q('BIO-11-NEW-HP-025','Biology','Class 11','Body Fluids and Circulation','Cardiac Output','Medium','single_correct',
    'Cardiac output =',
    ['Stroke volume × heart rate','Stroke volume ÷ heart rate','Heart rate ÷ stroke volume','Blood volume × heart rate'],['A'],
    'CO = SV × HR.');
  q('BIO-11-NEW-DP-001','Biology','Class 11','Digestion and Absorption','Pepsin','Easy','single_correct',
    'Pepsin digests:',
    ['Proteins','Fats','Carbohydrates','Vitamins'],['A'],
    'Pepsin digests proteins.');
  q('BIO-11-NEW-DP-002','Biology','Class 11','Digestion and Absorption','Amylase','Easy','single_correct',
    'Salivary amylase digests:',
    ['Starch','Proteins','Fats','Vitamins'],['A'],
    'Salivary amylase digests starch.');
  q('BIO-11-NEW-DP-003','Biology','Class 11','Digestion and Absorption','Lipase','Easy','single_correct',
    'Lipase digests:',
    ['Fats','Proteins','Carbohydrates','Vitamins'],['A'],
    'Lipase digests fats (lipids).');
  q('BIO-11-NEW-DP-004','Biology','Class 11','Digestion and Absorption','Bile','Easy','single_correct',
    'Bile is produced by:',
    ['Liver','Pancreas','Stomach','Small intestine'],['A'],
    'Liver produces bile.');
  q('BIO-11-NEW-DP-005','Biology','Class 11','Digestion and Absorption','Gallbladder','Easy','single_correct',
    'Gallbladder stores:',
    ['Bile','Pancreatic juice','Gastric juice','Insulin'],['A'],
    'Gallbladder stores bile.');
  q('BIO-11-NEW-DP-006','Biology','Class 11','Digestion and Absorption','Small Intestine','Easy','single_correct',
    'Major absorption in:',
    ['Small intestine','Stomach','Large intestine','Liver'],['A'],
    'Small intestine (villi).');
  q('BIO-11-NEW-DP-007','Biology','Class 11','Digestion and Absorption','Large Intestine','Easy','single_correct',
    'Large intestine absorbs:',
    ['Water','Proteins','Fats','Glucose'],['A'],
    'Water and salts.');
  q('BIO-11-NEW-DP-008','Biology','Class 11','Digestion and Absorption','Villi','Easy','single_correct',
    'Villi increase:',
    ['Absorptive surface area','Enzyme secretion','Stomach acid','Bile'],['A'],
    'Surface area for absorption.');
  q('BIO-11-NEW-DP-009','Biology','Class 11','Digestion and Absorption','Absorption of Glucose','Easy','single_correct',
    'Glucose absorbed in:',
    ['Small intestine','Stomach','Large intestine','Mouth'],['A'],
    'Small intestine.');
  q('BIO-11-NEW-DP-010','Biology','Class 11','Digestion and Absorption','Absorption of Amino Acids','Easy','single_correct',
    'Amino acids absorbed in:',
    ['Small intestine','Stomach','Large intestine','Mouth'],['A'],
    'Amino acids absorbed in.');
  window.__JEE_CLASS11_ADDITIONAL_BIOLOGY_PART2__ = QS;
  console.log('Biology Part 2 loaded:', QS.length, 'questions');
})();
