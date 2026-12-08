#!/usr/bin/env node
/*
 * Generate 250 Class 11 Mathematics questions for the JEE Practice Lab expansion.
 * Outputs a JS module setting window.__JEE_CLASS11_EXPANSION_MATHEMATICS__ = QS.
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
    tags: tags || [topic.toLowerCase(), 'Class 11', 'mathematics'],
    enabled: true,
    source: { exam: 'Original Practice', year: null, session: 'Class 11', questionNumber: null, sourceLabel: 'Original practice question' }
  });
}

// ============================================================
// SETS (20 questions)
// ============================================================

q('MAT-11-EXP-SE-001','Mathematics','Class 11','Sets','Set Theory','Easy','single_correct',
  'If A = {a, b, c} and B = {c, d, e}, then A ∪ B =',
  ['{a,b,c,d,e}','{a,b}','{c}','{a,b,c}'],['A'],
  'Union = all distinct elements from both sets = {a,b,c,d,e}.',
  ['Union','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-002','Mathematics','Class 11','Sets','Set Theory','Easy','single_correct',
  'If A = {1, 2, 3} and B = {3, 4, 5}, then A ∩ B =',
  ['{3}','{1,2,4,5}','{1,2,3}','{4,5}'],['A'],
  'Intersection = common elements = {3}.',
  ['Intersection','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-003','Mathematics','Class 11','Sets','Set Theory','Medium','single_correct',
  'If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, then A − B =',
  ['{1,2}','{3,4}','{5,6}','{1,2,3,4}'],['A'],
  'A − B = elements in A not in B = {1,2}.',
  ['Set Difference','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-004','Mathematics','Class 11','Sets','Set Theory','Medium','single_correct',
  'Number of elements in power set of {a, b, c}:',
  ['3','6','8','16'],['C'],
  'Power set size = 2^n = 2^3 = 8.',
  ['Power Set','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-005','Mathematics','Class 11','Sets','Set Theory','Medium','single_correct',
  'If set A has 3 elements, number of subsets is:',
  ['3','6','8','9'],['C'],
  'Subsets = 2^3 = 8.',
  ['Subsets','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-006','Mathematics','Class 11','Sets','Set Theory','Medium','single_correct',
  'A = {1, 2}, B = {3, 4}. A × B =',
  ['{(1,3),(1,4),(2,3),(2,4)}','{(3,1),(3,2),(4,1),(4,2)}','{1,2,3,4}','∅'],['A'],
  'Cartesian product = ordered pairs = {(1,3),(1,4),(2,3),(2,4)}.',
  ['Cartesian Product','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-007','Mathematics','Class 11','Sets','Set Theory','Hard','single_correct',
  'If A ⊂ B and B ⊂ C, then:',
  ['A ⊂ C','C ⊂ A','A = C','None'],['A'],
  'Subset is transitive: A ⊂ C.',
  ['Subset','Transitive','Class 11','mathematics']);

q('MAT-11-EXP-SE-008','Mathematics','Class 11','Sets','Set Theory','Medium','single_correct',
  'Complement of A (A\') in universal set U:',
  ['U − A','A − U','U','A'],['A'],
  "A' = U − A.",
  ['Complement','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-009','Mathematics','Class 11','Sets','Set Theory','Medium','single_correct',
  'If n(A) = 5, n(B) = 7, n(A ∩ B) = 2, then n(A ∪ B) =',
  ['10','12','14','5'],['A'],
  'n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = 5 + 7 − 2 = 10.',
  ['Inclusion Exclusion','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-010','Mathematics','Class 11','Sets','Set Theory','Hard','single_correct',
  'If A = {x : x is a multiple of 2}, B = {x : x is a multiple of 3}, then A ∩ B =',
  ['Multiples of 6','Multiples of 2','Multiples of 3','Multiples of 5'],['A'],
  'Common multiples of 2 and 3 = multiples of 6.',
  ['Intersection','Multiples','Class 11','mathematics']);

q('MAT-11-EXP-SE-011','Mathematics','Class 11','Sets','Set Theory','Medium','single_correct',
  'Empty set is denoted by:',
  ['{}','∅','{∅}','{0}'],['B'],
  'Empty set = ∅ or {}.',
  ['Empty Set','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-012','Mathematics','Class 11','Sets','Set Theory','Hard','single_correct',
  'If A = {1, 2, 3}, number of proper subsets is:',
  ['6','7','8','3'],['B'],
  'Proper subsets = 2^n − 1 = 8 − 1 = 7.',
  ['Proper Subsets','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-013','Mathematics','Class 11','Sets','Set Theory','Medium','single_correct',
  'De Morgan\'s law: (A ∪ B)\' =',
  ["A' ∩ B'","A' ∪ B'","A ∩ B","A ∪ B"],['A'],
  "(A ∪ B)' = A' ∩ B'.",
  ['De Morgan','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-014','Mathematics','Class 11','Sets','Set Theory','Medium','single_correct',
  'De Morgan\'s law: (A ∩ B)\' =',
  ["A' ∪ B'","A' ∩ B'","A ∪ B","A ∩ B"],['A'],
  "(A ∩ B)' = A' ∪ B'.",
  ['De Morgan','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-015','Mathematics','Class 11','Sets','Set Theory','Hard','single_correct',
  'If A and B are disjoint sets, then A ∩ B =',
  ['∅','A','B','U'],['A'],
  'Disjoint → no common elements → A ∩ B = ∅.',
  ['Disjoint Sets','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-016','Mathematics','Class 11','Sets','Set Theory','Medium','single_correct',
  'A ∪ ∅ =',
  ['A','∅','U','{∅}'],['A'],
  'Union with empty set = A.',
  ['Union Empty','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-017','Mathematics','Class 11','Sets','Set Theory','Medium','single_correct',
  'A ∩ U =',
  ['A','∅','U','{∅}'],['A'],
  'Intersection with universal set = A.',
  ['Intersection Universal','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-018','Mathematics','Class 11','Sets','Set Theory','Hard','single_correct',
  'If A = {a, b}, B = {b, c}, C = {c, d}, then (A ∪ B) ∩ C =',
  ['{c}','{b,c}','{a,b,c}','{c,d}'],['A'],
  'A ∪ B = {a,b,c}; (A ∪ B) ∩ C = {c}.',
  ['Union Intersection','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-019','Mathematics','Class 11','Sets','Set Theory','Medium','single_correct',
  'Symmetric difference A Δ B =',
  ['(A − B) ∪ (B − A)','(A − B) ∩ (B − A)','A ∪ B','A ∩ B'],['A'],
  'Symmetric difference = elements in exactly one set.',
  ['Symmetric Difference','Sets','Class 11','mathematics']);

q('MAT-11-EXP-SE-020','Mathematics','Class 11','Sets','Set Theory','Easy','single_correct',
  'Universal set contains:',
  ['All elements under consideration','No elements','Only even numbers','Only prime numbers'],['A'],
  'Universal set = all elements in context.',
  ['Universal Set','Sets','Class 11','mathematics']);

// ============================================================
// RELATIONS AND FUNCTIONS (20 questions)
// ============================================================

q('MAT-11-EXP-RF-001','Mathematics','Class 11','Relations and Functions','Functions','Easy','single_correct',
  'A relation from set A to set B is a subset of:',
  ['A × B','B × A','A ∪ B','A ∩ B'],['A'],
  'Relation ⊆ A × B.',
  ['Relation','Cartesian Product','Class 11','mathematics']);

q('MAT-11-EXP-RF-002','Mathematics','Class 11','Relations and Functions','Functions','Medium','single_correct',
  'If f(x) = 2x + 3, then f(4) =',
  ['8','11','5','7'],['B'],
  'f(4) = 2(4) + 3 = 11.',
  ['Function Evaluation','Functions','Class 11','mathematics']);

q('MAT-11-EXP-RF-003','Mathematics','Class 11','Relations and Functions','Functions','Medium','single_correct',
  'Domain of f(x) = √(x − 3) is:',
  ['[3, ∞)','(−∞, 3]','[−3, ∞)','R'],['A'],
  'x − 3 ≥ 0 → x ≥ 3.',
  ['Domain','Square Root','Class 11','mathematics']);

q('MAT-11-EXP-RF-004','Mathematics','Class 11','Relations and Functions','Functions','Medium','single_correct',
  'Range of f(x) = x² (x ∈ R) is:',
  ['[0, ∞)','(−∞, ∞)','[0, ∞)','R'],['A'],
  'x² ≥ 0 → range [0, ∞).',
  ['Range','Quadratic','Class 11','mathematics']);

q('MAT-11-EXP-RF-005','Mathematics','Class 11','Relations and Functions','Functions','Medium','single_correct',
  'f(x) = x² is:',
  ['One-one','Many-one','Onto','Bijective'],['B'],
  'f(2) = f(−2) = 4 → many-one (not one-one).',
  ['Many One','Functions','Class 11','mathematics']);

q('MAT-11-EXP-RF-006','Mathematics','Class 11','Relations and Functions','Functions','Medium','single_correct',
  'f: R → R, f(x) = 2x is:',
  ['One-one','Many-one','Onto','Both one-one and onto'],['D'],
  'Linear non-constant → one-one and onto (bijective).',
  ['Bijective','Functions','Class 11','mathematics']);

q('MAT-11-EXP-RF-007','Mathematics','Class 11','Relations and Functions','Functions','Hard','single_correct',
  'If f(x) = x + 1 and g(x) = x², then (g ∘ f)(x) =',
  ['(x + 1)²','x² + 1','x² + 2x + 1','x + 1'],['A'],
  'g(f(x)) = g(x+1) = (x+1)².',
  ['Composite Function','Functions','Class 11','mathematics']);

q('MAT-11-EXP-RF-008','Mathematics','Class 11','Relations and Functions','Functions','Medium','single_correct',
  'Inverse of f(x) = 2x is:',
  ['f⁻¹(x) = x/2','f⁻¹(x) = 2x','f⁻¹(x) = x²','f⁻¹(x) = x − 2'],['A'],
  'y = 2x → x = y/2 → f⁻¹(x) = x/2.',
  ['Inverse Function','Functions','Class 11','mathematics']);

q('MAT-11-EXP-RF-009','Mathematics','Class 11','Relations and Functions','Functions','Hard','single_correct',
  'If f(x) = (x − 1)/(x + 1), f(f(x)) =',
  ['x','1/x','−x','−1/x'],['A'],
  'f(f(x)) = x (involution).',
  ['Composite Function','Involution','Class 11','mathematics']);

q('MAT-11-EXP-RF-010','Mathematics','Class 11','Relations and Functions','Functions','Easy','single_correct',
  'f(x) = |x| is:',
  ['One-one','Many-one','Onto','Bijective'],['B'],
  'f(2) = f(−2) → many-one.',
  ['Absolute Value','Many One','Class 11','mathematics']);

q('MAT-11-EXP-RF-011','Mathematics','Class 11','Relations and Functions','Functions','Medium','single_correct',
  'Domain of f(x) = 1/(x − 2) is:',
  ['R − {2}','R','[2, ∞)','(−∞, 2]'],['A'],
  'Denominator ≠ 0 → x ≠ 2.',
  ['Domain','Rational Function','Class 11','mathematics']);

q('MAT-11-EXP-RF-012','Mathematics','Class 11','Relations and Functions','Functions','Medium','single_correct',
  'Range of f(x) = |x| is:',
  ['[0, ∞)','R','(−∞, 0]','{0}'],['A'],
  '|x| ≥ 0 → range [0, ∞).',
  ['Range','Absolute Value','Class 11','mathematics']);

q('MAT-11-EXP-RF-013','Mathematics','Class 11','Relations and Functions','Functions','Hard','single_correct',
  'If f(x) = x² and g(x) = √x, then (f ∘ g)(x) =',
  ['x','√x','x²','|x|'],['A'],
  'f(g(x)) = (√x)² = x (x ≥ 0).',
  ['Composite Function','Functions','Class 11','mathematics']);

q('MAT-11-EXP-RF-014','Mathematics','Class 11','Relations and Functions','Functions','Medium','single_correct',
  'A function is one-one if:',
  ['Each x has unique y','Each y has unique x','x₁ = x₂ → f(x₁) = f(x₂)','f(x₁) = f(x₂) → x₁ = x₂'],['D'],
  'One-one (injective): distinct inputs give distinct outputs.',
  ['One One','Injective','Class 11','mathematics']);

q('MAT-11-EXP-RF-015','Mathematics','Class 11','Relations and Functions','Functions','Medium','single_correct',
  'A function is onto if:',
  ['Range = codomain','Domain = codomain','Range = ∅','Domain = ∅'],['A'],
  'Onto (surjective): every codomain element has pre-image.',
  ['Onto','Surjective','Class 11','mathematics']);

q('MAT-11-EXP-RF-016','Mathematics','Class 11','Relations and Functions','Functions','Medium','single_correct',
  'f(x) = x³ is:',
  ['One-one','Many-one','Neither','Constant'],['A'],
  'x³ is strictly increasing → one-one.',
  ['Cubic','One One','Class 11','mathematics']);

q('MAT-11-EXP-RF-017','Mathematics','Class 11','Relations and Functions','Functions','Medium','single_correct',
  'f(x) = sin x is:',
  ['One-one','Many-one','Onto','Bijective'],['B'],
  'sin x repeats → many-one.',
  ['Sine','Many One','Class 11','mathematics']);

q('MAT-11-EXP-RF-018','Mathematics','Class 11','Relations and Functions','Functions','Medium','single_correct',
  'Domain of f(x) = √(9 − x²) is:',
  ['[−3, 3]','[−∞, ∞)','[0, 9]','[3, ∞)'],['A'],
  '9 − x² ≥ 0 → x² ≤ 9 → −3 ≤ x ≤ 3.',
  ['Domain','Square Root','Class 11','mathematics']);

q('MAT-11-EXP-RF-019','Mathematics','Class 11','Relations and Functions','Functions','Hard','single_correct',
  'If f(x) = (x+1)/(x−1), f(f(x)) =',
  ['x','−x','1/x','−1/x'],['A'],
  'f(f(x)) = x (involution).',
  ['Composite Function','Involution','Class 11','mathematics']);

q('MAT-11-EXP-RF-020','Mathematics','Class 11','Relations and Functions','Functions','Medium','single_correct',
  'Number of functions from set A (m elements) to set B (n elements):',
  ['n^m','m^n','m × n','m + n'],['A'],
  'Each of m elements maps to n choices → n^m.',
  ['Number of Functions','Functions','Class 11','mathematics']);

// ============================================================
// TRIGONOMETRIC FUNCTIONS (20 questions)
// ============================================================

q('MAT-11-EXP-TR-001','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Easy','single_correct',
  'What is the value of sin²θ + cos²θ for any angle θ?',
  ['1','0','−1','2'],['A'],
  'By the Pythagorean identity, sin²θ + cos²θ = 1 for any angle.',
  ['Pythagorean Identity','Trigonometry','Class 11','mathematics']);

q('MAT-11-EXP-TR-002','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Easy','single_correct',
  'sin 30° =',
  ['1/2','√3/2','1/√2','0'],['A'],
  'sin 30° = 1/2.',
  ['Trigonometric Values','30°','Class 11','mathematics']);

q('MAT-11-EXP-TR-003','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Easy','single_correct',
  'cos 60° =',
  ['1/2','√3/2','1/√2','0'],['A'],
  'cos 60° = 1/2.',
  ['Trigonometric Values','60°','Class 11','mathematics']);

q('MAT-11-EXP-TR-004','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Easy','single_correct',
  'tan 45° =',
  ['1','0','√3','1/√3'],['A'],
  'tan 45° = 1.',
  ['Trigonometric Values','45°','Class 11','mathematics']);

q('MAT-11-EXP-TR-005','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Medium','single_correct',
  'sin(A + B) =',
  ['sin A cos B + cos A sin B','sin A cos B − cos A sin B','cos A cos B − sin A sin B','cos A cos B + sin A sin B'],['A'],
  'Addition formula: sin(A+B) = sin A cos B + cos A sin B.',
  ['Addition Formula','Trigonometry','Class 11','mathematics']);

q('MAT-11-EXP-TR-006','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Medium','single_correct',
  'cos(A + B) =',
  ['cos A cos B − sin A sin B','cos A cos B + sin A sin B','sin A cos B + cos A sin B','sin A cos B − cos A sin B'],['A'],
  'cos(A+B) = cos A cos B − sin A sin B.',
  ['Addition Formula','Trigonometry','Class 11','mathematics']);

q('MAT-11-EXP-TR-007','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Medium','single_correct',
  'sin 2θ =',
  ['2 sin θ cos θ','sin²θ − cos²θ','2 cos²θ − 1','1 − 2 sin²θ'],['A'],
  'Double angle: sin 2θ = 2 sin θ cos θ.',
  ['Double Angle','Trigonometry','Class 11','mathematics']);

q('MAT-11-EXP-TR-008','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Medium','single_correct',
  'cos 2θ =',
  ['cos²θ − sin²θ','2 sin θ cos θ','sin²θ + cos²θ','1'],['A'],
  'cos 2θ = cos²θ − sin²θ.',
  ['Double Angle','Trigonometry','Class 11','mathematics']);

q('MAT-11-EXP-TR-009','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Medium','single_correct',
  'sin(−θ) =',
  ['−sin θ','sin θ','cos θ','−cos θ'],['A'],
  'Sine is odd: sin(−θ) = −sin θ.',
  ['Odd Function','Trigonometry','Class 11','mathematics']);

q('MAT-11-EXP-TR-010','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Medium','single_correct',
  'cos(−θ) =',
  ['cos θ','−cos θ','sin θ','−sin θ'],['A'],
  'Cosine is even: cos(−θ) = cos θ.',
  ['Even Function','Trigonometry','Class 11','mathematics']);

q('MAT-11-EXP-TR-011','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Medium','single_correct',
  '1 + tan²θ =',
  ['sec²θ','cosec²θ','1','tan²θ'],['A'],
  'Identity: 1 + tan²θ = sec²θ.',
  ['Identity','Trigonometry','Class 11','mathematics']);

q('MAT-11-EXP-TR-012','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Medium','single_correct',
  '1 + cot²θ =',
  ['cosec²θ','sec²θ','1','cot²θ'],['A'],
  'Identity: 1 + cot²θ = cosec²θ.',
  ['Identity','Trigonometry','Class 11','mathematics']);

q('MAT-11-EXP-TR-013','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Hard','single_correct',
  'sin(A − B) =',
  ['sin A cos B − cos A sin B','sin A cos B + cos A sin B','cos A cos B − sin A sin B','cos A cos B + sin A sin B'],['A'],
  'sin(A−B) = sin A cos B − cos A sin B.',
  ['Subtraction Formula','Trigonometry','Class 11','mathematics']);

q('MAT-11-EXP-TR-014','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Hard','single_correct',
  'cos(A − B) =',
  ['cos A cos B + sin A sin B','cos A cos B − sin A sin B','sin A cos B + cos A sin B','sin A cos B − cos A sin B'],['A'],
  'cos(A−B) = cos A cos B + sin A sin B.',
  ['Subtraction Formula','Trigonometry','Class 11','mathematics']);

q('MAT-11-EXP-TR-015','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Medium','single_correct',
  'Period of sin x is:',
  ['2π','π','π/2','4π'],['A'],
  'sin x period = 2π.',
  ['Period','Sine','Class 11','mathematics']);

q('MAT-11-EXP-TR-016','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Medium','single_correct',
  'Period of tan x is:',
  ['π','2π','π/2','4π'],['A'],
  'tan x period = π.',
  ['Period','Tangent','Class 11','mathematics']);

q('MAT-11-EXP-TR-017','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Medium','single_correct',
  'sin 90° =',
  ['1','0','−1','1/2'],['A'],
  'sin 90° = 1.',
  ['Trigonometric Values','90°','Class 11','mathematics']);

q('MAT-11-EXP-TR-018','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Medium','single_correct',
  'cos 90° =',
  ['0','1','−1','1/2'],['A'],
  'cos 90° = 0.',
  ['Trigonometric Values','90°','Class 11','mathematics']);

q('MAT-11-EXP-TR-019','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Hard','single_correct',
  'tan 2θ =',
  ['2 tan θ/(1 − tan²θ)','2 tan θ/(1 + tan²θ)','tan²θ/(1 − tan²θ)','2 tan θ/(1 − tan θ)'],['A'],
  'tan 2θ = 2 tan θ/(1 − tan²θ).',
  ['Double Angle','Tangent','Class 11','mathematics']);

q('MAT-11-EXP-TR-020','Mathematics','Class 11','Trigonometric Functions','Trigonometry','Medium','single_correct',
  'sin(90° − θ) =',
  ['cos θ','sin θ','−cos θ','−sin θ'],['A'],
  'Cofunction: sin(90°−θ) = cos θ.',
  ['Cofunction','Trigonometry','Class 11','mathematics']);

// ============================================================
// COMPLEX NUMBERS AND QUADRATIC EQUATIONS (20 questions)
// ============================================================

q('MAT-11-EXP-CN-001','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Complex Numbers','Easy','single_correct',
  'What is the value of i² where i is the imaginary unit?',
  ['−1','1','0','i'],['A'],
  'By definition, i = √−1, so i² = −1.',
  ['Imaginary Unit','Complex Numbers','Class 11','mathematics']);

q('MAT-11-EXP-CN-002','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Complex Numbers','Easy','single_correct',
  '√−1 =',
  ['i','−i','1','−1'],['A'],
  '√−1 = i.',
  ['Imaginary Unit','Complex Numbers','Class 11','mathematics']);

q('MAT-11-EXP-CN-003','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Complex Numbers','Medium','single_correct',
  'Conjugate of 3 + 4i is:',
  ['3 − 4i','−3 + 4i','−3 − 4i','3 + 4i'],['A'],
  'Conjugate changes sign of imaginary part: 3 − 4i.',
  ['Conjugate','Complex Numbers','Class 11','mathematics']);

q('MAT-11-EXP-CN-004','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Complex Numbers','Medium','single_correct',
  'Modulus of 3 + 4i is:',
  ['5','7','1','25'],['A'],
  '|3 + 4i| = √(9 + 16) = 5.',
  ['Modulus','Complex Numbers','Class 11','mathematics']);

q('MAT-11-EXP-CN-005','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Complex Numbers','Medium','single_correct',
  'i + i² + i³ + i⁴ =',
  ['0','1','−1','i'],['A'],
  'i − 1 − i + 1 = 0.',
  ['Powers of i','Complex Numbers','Class 11','mathematics']);

q('MAT-11-EXP-CN-006','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Quadratic Equations','Medium','single_correct',
  'x² + 1 = 0 has roots:',
  ['±i','±1','0','No real roots'],['A'],
  'x² = −1 → x = ±i.',
  ['Quadratic Roots','Complex Roots','Class 11','mathematics']);

q('MAT-11-EXP-CN-007','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Quadratic Equations','Medium','single_correct',
  'Sum of roots of ax² + bx + c = 0 is:',
  ['−b/a','b/a','−c/a','c/a'],['A'],
  'By Vieta: sum = −b/a.',
  ['Vieta','Quadratic Equations','Class 11','mathematics']);

q('MAT-11-EXP-CN-008','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Quadratic Equations','Medium','single_correct',
  'Product of roots of ax² + bx + c = 0 is:',
  ['c/a','−c/a','b/a','−b/a'],['A'],
  'By Vieta: product = c/a.',
  ['Vieta','Quadratic Equations','Class 11','mathematics']);

q('MAT-11-EXP-CN-009','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Quadratic Equations','Hard','single_correct',
  'Discriminant of ax² + bx + c = 0 is:',
  ['b² − 4ac','4ac − b²','b² + 4ac','b − 4ac'],['A'],
  'D = b² − 4ac.',
  ['Discriminant','Quadratic Equations','Class 11','mathematics']);

q('MAT-11-EXP-CN-010','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Quadratic Equations','Medium','single_correct',
  'If D < 0, roots are:',
  ['Real and equal','Real and distinct','Complex conjugates','No roots'],['C'],
  'D < 0 → complex conjugate roots.',
  ['Complex Roots','Discriminant','Class 11','mathematics']);

q('MAT-11-EXP-CN-011','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Quadratic Equations','Medium','single_correct',
  'If D = 0, roots are:',
  ['Real and equal','Real and distinct','Complex','No real roots'],['A'],
  'D = 0 → real and equal roots.',
  ['Real Roots','Discriminant','Class 11','mathematics']);

q('MAT-11-EXP-CN-012','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Complex Numbers','Medium','single_correct',
  'Polar form of z = r(cos θ + i sin θ):',
  ['r cis θ','r(cos θ − i sin θ)','r(cos θ + i sin θ)','r tan θ'],['C'],
  'Polar form: z = r(cos θ + i sin θ).',
  ['Polar Form','Complex Numbers','Class 11','mathematics']);

q('MAT-11-EXP-CN-013','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Complex Numbers','Hard','single_correct',
  'Argument of z = 1 + i is:',
  ['π/4','π/2','π','0'],['A'],
  'arg(1+i) = tan⁻¹(1/1) = π/4.',
  ['Argument','Complex Numbers','Class 11','mathematics']);

q('MAT-11-EXP-CN-014','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Quadratic Equations','Hard','numerical',
  'Roots of x² − 5x + 6 = 0:',
  null,null,
  '(x−2)(x−3) = 0 → x = 2, 3.',
  ['Quadratic Roots','Factorization','Class 11','mathematics'],
  { value: 2, tolerance: 0.01, acceptedMin: null, acceptedMax: null, unit: '' });

q('MAT-11-EXP-CN-015','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Complex Numbers','Medium','single_correct',
  'Multiplicative inverse of z = a + ib (z ≠ 0) is:',
  ['(a − ib)/(a² + b²)','(a + ib)/(a² + b²)','a − ib','a + ib'],['A'],
  '1/z = (a − ib)/(a² + b²).',
  ['Multiplicative Inverse','Complex Numbers','Class 11','mathematics']);

q('MAT-11-EXP-CN-016','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Complex Numbers','Medium','single_correct',
  'z₁ + z₂ = z₂ + z₁ is:',
  ['Commutative law','Associative law','Distributive law','None'],['A'],
  'Addition of complex numbers is commutative.',
  ['Commutative Law','Complex Numbers','Class 11','mathematics']);

q('MAT-11-EXP-CN-017','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Quadratic Equations','Medium','single_correct',
  'Quadratic equation with roots 2 and 3 is:',
  ['x² − 5x + 6 = 0','x² + 5x + 6 = 0','x² − 5x − 6 = 0','x² + 5x − 6 = 0'],['A'],
  'Sum = 5, product = 6 → x² − 5x + 6 = 0.',
  ['Quadratic Equation','Roots','Class 11','mathematics']);

q('MAT-11-EXP-CN-018','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Complex Numbers','Hard','single_correct',
  'Cube roots of unity are:',
  ['1, ω, ω²','1, i, −i','1, −1','0, 1, −1'],['A'],
  'Cube roots of unity: 1, ω, ω² where ω = e^(2πi/3).',
  ['Cube Roots of Unity','Complex Numbers','Class 11','mathematics']);

q('MAT-11-EXP-CN-019','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Complex Numbers','Medium','single_correct',
  '1 + ω + ω² =',
  ['0','1','−1','3'],['A'],
  'Sum of cube roots of unity = 0.',
  ['Cube Roots of Unity','Complex Numbers','Class 11','mathematics']);

q('MAT-11-EXP-CN-020','Mathematics','Class 11','Complex Numbers and Quadratic Equations','Complex Numbers','Hard','single_correct',
  'Modulus of z₁z₂ is:',
  ['|z₁||z₂|','|z₁| + |z₂|','|z₁|/|z₂|','|z₁| − |z₂|'],['A'],
  '|z₁z₂| = |z₁||z₂|.',
  ['Modulus Property','Complex Numbers','Class 11','mathematics']);

// ============================================================
// LINEAR INEQUALITIES (15 questions)
// ============================================================

q('MAT-11-EXP-LI-001','Mathematics','Class 11','Linear Inequalities','Inequalities','Easy','single_correct',
  'Solve: x + 3 > 7',
  ['x > 4','x < 4','x > 7','x < 7'],['A'],
  'x > 7 − 3 → x > 4.',
  ['Linear Inequality','Addition','Class 11','mathematics']);

q('MAT-11-EXP-LI-002','Mathematics','Class 11','Linear Inequalities','Inequalities','Easy','single_correct',
  'Solve: 2x < 10',
  ['x < 5','x > 5','x < 10','x > 10'],['A'],
  'x < 10/2 → x < 5.',
  ['Linear Inequality','Division','Class 11','mathematics']);

q('MAT-11-EXP-LI-003','Mathematics','Class 11','Linear Inequalities','Inequalities','Medium','single_correct',
  'Solve: −3x > 6',
  ['x < −2','x > −2','x < 6','x > 6'],['A'],
  'Dividing by negative flips sign: x < −2.',
  ['Linear Inequality','Negative Coefficient','Class 11','mathematics']);

q('MAT-11-EXP-LI-004','Mathematics','Class 11','Linear Inequalities','Inequalities','Medium','single_correct',
  'Solve: 3x − 5 ≥ 7',
  ['x ≥ 4','x ≥ 12/3','x ≤ 4','x ≤ 4'],['A'],
  '3x ≥ 12 → x ≥ 4.',
  ['Linear Inequality','Class 11','mathematics']);

q('MAT-11-EXP-LI-005','Mathematics','Class 11','Linear Inequalities','Inequalities','Hard','single_correct',
  'Solve: |x| < 3',
  ['−3 < x < 3','x < 3','x > −3','x < −3 or x > 3'],['A'],
  '|x| < 3 → −3 < x < 3.',
  ['Absolute Inequality','Class 11','mathematics']);

q('MAT-11-EXP-LI-006','Mathematics','Class 11','Linear Inequalities','Inequalities','Medium','single_correct',
  'Solve: |x| > 3',
  ['x < −3 or x > 3','−3 < x < 3','x > 3','x < −3'],['A'],
  '|x| > 3 → x < −3 or x > 3.',
  ['Absolute Inequality','Class 11','mathematics']);

q('MAT-11-EXP-LI-007','Mathematics','Class 11','Linear Inequalities','Inequalities','Hard','single_correct',
  'Solve: |x − 2| < 5',
  ['−3 < x < 7','−5 < x < 5','x < 5','x > −5'],['A'],
  '−5 < x − 2 < 5 → −3 < x < 7.',
  ['Absolute Inequality','Class 11','mathematics']);

q('MAT-11-EXP-LI-008','Mathematics','Class 11','Linear Inequalities','Inequalities','Medium','single_correct',
  'Solve: 2x + 3 ≤ 7 and x ≥ 0:',
  ['0 ≤ x ≤ 2','x ≤ 2','x ≥ 0','x ≤ 7'],['A'],
  '2x ≤ 4 → x ≤ 2; with x ≥ 0 → 0 ≤ x ≤ 2.',
  ['System of Inequalities','Class 11','mathematics']);

q('MAT-11-EXP-LI-009','Mathematics','Class 11','Linear Inequalities','Inequalities','Medium','single_correct',
  'x > 2 on number line:',
  ['Open circle at 2, shade right','Closed circle at 2','Open circle at 2, shade left','No circle'],['A'],
  'Strict inequality → open circle at 2, shade right.',
  ['Number Line','Inequality','Class 11','mathematics']);

q('MAT-11-EXP-LI-010','Mathematics','Class 11','Linear Inequalities','Inequalities','Medium','single_correct',
  'x ≥ −1 on number line:',
  ['Closed circle at −1, shade right','Open circle at −1','Closed circle at −1, shade left','Open circle at −1, shade left'],['A'],
  'Inclusive → closed circle at −1, shade right.',
  ['Number Line','Inequality','Class 11','mathematics']);

q('MAT-11-EXP-LI-011','Mathematics','Class 11','Linear Inequalities','Inequalities','Hard','numerical',
  'Solve: 4x − 1 < 7 and 3x + 2 > −1. Solution for x:',
  null,null,
  '4x < 8 → x < 2; 3x > −3 → x > −1. So −1 < x < 2.',
  ['System of Inequalities','Class 11','mathematics'],
  { value: 0, tolerance: 0.01, acceptedMin: null, acceptedMax: null, unit: '' });

q('MAT-11-EXP-LI-012','Mathematics','Class 11','Linear Inequalities','Inequalities','Hard','single_correct',
  'Solve: x² − 4 < 0',
  ['−2 < x < 2','x < −2 or x > 2','x < 2','x > −2'],['A'],
  '(x−2)(x+2) < 0 → −2 < x < 2.',
  ['Quadratic Inequality','Class 11','mathematics']);

q('MAT-11-EXP-LI-013','Mathematics','Class 11','Linear Inequalities','Inequalities','Medium','single_correct',
  'Graph of x > 3:',
  ['Open circle at 3, right side','Closed circle at 3','Open circle at 3, left side','No shading'],['A'],
  'Open circle at 3, shade right side.',
  ['Graph','Inequality','Class 11','mathematics']);

q('MAT-11-EXP-LI-014','Mathematics','Class 11','Linear Inequalities','Inequalities','Hard','single_correct',
  'Solve: −2 ≤ (3x − 4)/2 ≤ 4',
  ['0 ≤ x ≤ 4','−2 ≤ x ≤ 4','0 ≤ x ≤ 8','−2 ≤ x ≤ 8'],['A'],
  '−4 ≤ 3x − 4 ≤ 8 → 0 ≤ 3x ≤ 12 → 0 ≤ x ≤ 4.',
  ['Compound Inequality','Class 11','mathematics']);

q('MAT-11-EXP-LI-015','Mathematics','Class 11','Linear Inequalities','Inequalities','Medium','single_correct',
  'If x > y and z > 0, then:',
  ['xz > yz','xz < yz','x/z < y/z','x − z < y − z'],['A'],
  'Multiply by positive z: xz > yz.',
  ['Inequality Properties','Multiplication','Class 11','mathematics']);

// ============================================================
// PERMUTATIONS AND COMBINATIONS (20 questions)
// ============================================================

q('MAT-11-EXP-PC-001','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Easy','single_correct',
  'What is the value of 5! (5 factorial)?',
  ['120','24','60','5'],['A'],
  '5! = 5 × 4 × 3 × 2 × 1 = 120.',
  ['Factorial','Permutations','Class 11','mathematics']);

q('MAT-11-EXP-PC-002','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Easy','single_correct',
  'What is the value of 0! (zero factorial)?',
  ['1','0','Undefined','2'],['A'],
  'By convention, 0! = 1.',
  ['Factorial','Permutations','Class 11','mathematics']);

q('MAT-11-EXP-PC-003','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Medium','single_correct',
  '⁵P₃ =',
  ['60','20','10','120'],['A'],
  '⁵P₃ = 5!/(5−3)! = 120/2 = 60.',
  ['Permutation','Formula','Class 11','mathematics']);

q('MAT-11-EXP-PC-004','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Medium','single_correct',
  '⁵C₃ =',
  ['10','20','60','120'],['A'],
  '⁵C₃ = 5!/(3!2!) = 10.',
  ['Combination','Formula','Class 11','mathematics']);

q('MAT-11-EXP-PC-005','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Hard','single_correct',
  'ⁿCᵣ = ⁿC_(n−r) is:',
  ['True','False','Sometimes','Never'],['A'],
  'Symmetry property of combinations.',
  ['Combination','Symmetry','Class 11','mathematics']);

q('MAT-11-EXP-PC-006','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Medium','single_correct',
  'ⁿPᵣ = n!/(n−r)! is:',
  ['True','False','Sometimes','Never'],['A'],
  'Permutation formula.',
  ['Permutation','Formula','Class 11','mathematics']);

q('MAT-11-EXP-PC-007','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Medium','single_correct',
  'Number of ways to arrange 4 distinct books on a shelf:',
  ['24','12','4','4!'],['A'],
  '4! = 24.',
  ['Permutation','Arrangement','Class 11','mathematics']);

q('MAT-11-EXP-PC-008','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Medium','single_correct',
  'Number of ways to select 3 students from 10:',
  ['¹⁰C₃','¹⁰P₃','10 × 3','10³'],['A'],
  'Selection → ¹⁰C₃ = 120.',
  ['Combination','Selection','Class 11','mathematics']);

q('MAT-11-EXP-PC-009','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Hard','single_correct',
  'ⁿCᵣ + ⁿC_(r+1) =',
  ['⁽ⁿ⁺¹⁾C_(r+1)','ⁿC_(r+1)','⁽ⁿ⁺¹⁾Cᵣ','ⁿCᵣ'],['A'],
  'Pascal\'s identity.',
  ['Pascal Identity','Combinations','Class 11','mathematics']);

q('MAT-11-EXP-PC-010','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Hard','single_correct',
  'Number of diagonals in hexagon:',
  ['9','6','12','18'],['A'],
  'n(n−3)/2 = 6(3)/2 = 9.',
  ['Diagonals','Polygon','Class 11','mathematics']);

q('MAT-11-EXP-PC-011','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Medium','single_correct',
  'Words from "MISSISSIPPI":',
  ['11!/(4!4!2!)','11!','11!/(4!4!)','11!/(2!)'],['A'],
  '11 letters: 4 I, 4 S, 2 P → 11!/(4!4!2!).',
  ['Permutation','Multiset','Class 11','mathematics']);

q('MAT-11-EXP-PC-012','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Medium','single_correct',
  'ⁿP₁ =',
  ['n','1','n!','0'],['A'],
  'ⁿP₁ = n!/(n−1)! = n.',
  ['Permutation','Class 11','mathematics']);

q('MAT-11-EXP-PC-013','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Medium','single_correct',
  'ⁿPₙ =',
  ['n!','1','n','0'],['A'],
  'ⁿPₙ = n!/0! = n!.',
  ['Permutation','Class 11','mathematics']);

q('MAT-11-EXP-PC-014','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Medium','single_correct',
  'ⁿC₁ =',
  ['n','1','n!','0'],['A'],
  'ⁿC₁ = n.',
  ['Combination','Class 11','mathematics']);

q('MAT-11-EXP-PC-015','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Medium','single_correct',
  'ⁿCₙ =',
  ['1','n','n!','0'],['A'],
  'ⁿCₙ = 1.',
  ['Combination','Class 11','mathematics']);

q('MAT-11-EXP-PC-016','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Hard','single_correct',
  'Round trip: 5 ways from A to B, 4 ways back. Total:',
  ['20','9','5','4'],['A'],
  '5 × 4 = 20.',
  ['Multiplication Principle','Counting','Class 11','mathematics']);

q('MAT-11-EXP-PC-017','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Medium','single_correct',
  '³C₀ + ³C₁ + ³C₂ + ³C₃ =',
  ['8','4','3','16'],['A'],
  'Sum of row n = 2^n = 2³ = 8.',
  ['Binomial Sum','Combinations','Class 11','mathematics']);

q('MAT-11-EXP-PC-018','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Hard','single_correct',
  'Arrange 5 boys and 3 girls so no two girls together:',
  ['5! × ⁶P₃','5! × ³P₅','5! × 3!','5! + 3!'],['A'],
  'Arrange 5 boys (5!), place 3 girls in 6 gaps (⁶P₃).',
  ['Gap Method','Permutation','Class 11','mathematics']);

q('MAT-11-EXP-PC-019','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Hard','single_correct',
  'ⁿPᵣ / ⁿCᵣ =',
  ['r!','n!','1','r'],['A'],
  'ⁿPᵣ/ⁿCᵣ = (n!/(n−r)!)/(n!/(r!(n−r)!)) = r!.',
  ['Permutation Combination','Ratio','Class 11','mathematics']);

q('MAT-11-EXP-PC-020','Mathematics','Class 11','Permutations and Combinations','Permutations Combinations','Medium','single_correct',
  'Select committee of 3 from 6 men and 4 women with at least 1 woman:',
  ['¹⁰C₃ − ⁶C₃','¹⁰C₃','⁴C₁ × ⁶C₂','⁴C₃'],['A'],
  'Total − all men = ¹⁰C₃ − ⁶C₃.',
  ['Combination','At Least','Class 11','mathematics']);

// ============================================================
// BINOMIAL THEOREM (15 questions)
// ============================================================

q('MAT-11-EXP-BT-001','Mathematics','Class 11','Binomial Theorem','Binomial Theorem','Easy','single_correct',
  'ⁿC₀ =',
  ['1','n','0','n!'],['A'],
  'ⁿC₀ = 1.',
  ['Binomial Coefficient','Class 11','mathematics']);

q('MAT-11-EXP-BT-002','Mathematics','Class 11','Binomial Theorem','Binomial Theorem','Easy','single_correct',
  '(a + b)⁰ =',
  ['1','0','a + b','a⁰ + b⁰'],['A'],
  'Anything to power 0 = 1.',
  ['Binomial Theorem','Power Zero','Class 11','mathematics']);

q('MAT-11-EXP-BT-003','Mathematics','Class 11','Binomial Theorem','Binomial Theorem','Medium','single_correct',
  '(a + b)¹ =',
  ['a + b','a + 2b + b²','a² + b²','a² + 2ab + b²'],['A'],
  '(a+b)¹ = a + b.',
  ['Binomial Theorem','Power One','Class 11','mathematics']);

q('MAT-11-EXP-BT-004','Mathematics','Class 11','Binomial Theorem','Binomial Theorem','Medium','single_correct',
  'Expand (x + y)² using binomial theorem:',
  ['x² + 2xy + y²','x² + y²','x² − 2xy + y²','2x² + 2y²'],['A'],
  '(x+y)² = x² + 2xy + y².',
  ['Binomial Expansion','Square','Class 11','mathematics']);

q('MAT-11-EXP-BT-005','Mathematics','Class 11','Binomial Theorem','Binomial Theorem','Medium','single_correct',
  'General term in (a + b)ⁿ:',
  ['ⁿCᵣ a^(n−r) bʳ','ⁿCᵣ aʳ b^(n−r)','ⁿCᵣ aⁿ bʳ','ⁿCᵣ aᵣ bⁿ'],['A'],
  'T_(r+1) = ⁿCᵣ a^(n−r) bʳ.',
  ['General Term','Binomial Theorem','Class 11','mathematics']);

q('MAT-11-EXP-BT-006','Mathematics','Class 11','Binomial Theorem','Binomial Theorem','Medium','single_correct',
  'Middle term in (a + b)⁶ is:',
  ['⁶C₃ a³b³','⁶C₃ a⁴b²','⁶C₂ a⁴b²','⁶C₄ a²b⁴'],['A'],
  'n = 6 even → middle term = (6/2 + 1)th = 4th term = ⁶C₃ a³b³.',
  ['Middle Term','Binomial Theorem','Class 11','mathematics']);

q('MAT-11-EXP-BT-007','Mathematics','Class 11','Binomial Theorem','Binomial Theorem','Hard','single_correct',
  'Term independent of x in (x + 1/x)⁶ is:',
  ['⁶C₃','⁶C₂','⁶C₃ × 1','1'],['A'],
  'Term where powers cancel: r = 3 → ⁶C₃ x³(1/x)³ = ⁶C₃ = 20.',
  ['Independent Term','Binomial Theorem','Class 11','mathematics']);

q('MAT-11-EXP-BT-008','Mathematics','Class 11','Binomial Theorem','Binomial Theorem','Hard','single_correct',
  'Sum of all coefficients in (1 + x)ⁿ:',
  ['2ⁿ','2ⁿ⁻¹','n²','1'],['A'],
  'Put x = 1 → 2ⁿ.',
  ['Sum of Coefficients','Binomial Theorem','Class 11','mathematics']);

q('MAT-11-EXP-BT-009','Mathematics','Class 11','Binomial Theorem','Binomial Theorem','Medium','single_correct',
  'ⁿC₀ + ⁿC₁ + ... + ⁿCₙ =',
  ['2ⁿ','2ⁿ⁻¹','n','n!'],['A'],
  'Sum of binomial coefficients = 2ⁿ.',
  ['Sum of Coefficients','Binomial Theorem','Class 11','mathematics']);

q('MAT-11-EXP-BT-010','Mathematics','Class 11','Binomial Theorem','Binomial Theorem','Hard','single_correct',
  'ⁿC₀ − ⁿC₁ + ⁿC₂ − ... + (−1)ⁿ ⁿCₙ =',
  ['0','2ⁿ','1','n'],['A'],
  'Put x = −1 in (1+x)ⁿ → 0ⁿ = 0 (n > 0).',
  ['Alternating Sum','Binomial Theorem','Class 11','mathematics']);

q('MAT-11-EXP-BT-011','Mathematics','Class 11','Binomial Theorem','Binomial Theorem','Medium','single_correct',
  'Number of terms in (a + b)ⁿ:',
  ['n + 1','n','2ⁿ','n − 1'],['A'],
  'Terms = n + 1.',
  ['Number of Terms','Binomial Theorem','Class 11','mathematics']);

q('MAT-11-EXP-BT-012','Mathematics','Class 11','Binomial Theorem','Binomial Theorem','Hard','single_correct',
  'Coefficient of x³ in (1 + x)⁷:',
  ['⁷C₃','⁷C₄','⁷C₂','⁷C₅'],['A'],
  'Coefficient = ⁷C₃ = 35.',
  ['Coefficient','Binomial Theorem','Class 11','mathematics']);

q('MAT-11-EXP-BT-013','Mathematics','Class 11','Binomial Theorem','Binomial Theorem','Hard','single_correct',
  'Greatest coefficient in (1 + x)⁴:',
  ['⁴C₂','⁴C₁','⁴C₀','⁴C₄'],['A'],
  'n=4 even → greatest at middle: ⁴C₂ = 6.',
  ['Greatest Coefficient','Binomial Theorem','Class 11','mathematics']);

q('MAT-11-EXP-BT-014','Mathematics','Class 11','Binomial Theorem','Binomial Theorem','Medium','single_correct',
  '(a − b)² =',
  ['a² − 2ab + b²','a² + 2ab + b²','a² − b²','a² + b²'],['A'],
  '(a−b)² = a² − 2ab + b².',
  ['Binomial Expansion','Square','Class 11','mathematics']);

q('MAT-11-EXP-BT-015','Mathematics','Class 11','Binomial Theorem','Binomial Theorem','Hard','single_correct',
  'ⁿCᵣ is maximum when r =',
  ['n/2 (n even)','n','0','1'],['A'],
  'Max at middle term r = n/2 for even n.',
  ['Maximum Coefficient','Binomial Theorem','Class 11','mathematics']);

// ============================================================
// SEQUENCES AND SERIES (20 questions)
// ============================================================

q('MAT-11-EXP-SS-001','Mathematics','Class 11','Sequences and Series','Sequences Series','Easy','single_correct',
  'nth term of AP: a + (n−1)d is:',
  ['a + (n−1)d','a + nd','a − (n−1)d','a/(n−1)d'],['A'],
  'AP nth term = a + (n−1)d.',
  ['Arithmetic Progression','Nth Term','Class 11','mathematics']);

q('MAT-11-EXP-SS-002','Mathematics','Class 11','Sequences and Series','Sequences Series','Easy','single_correct',
  'Sum of first n natural numbers:',
  ['n(n+1)/2','n(n−1)/2','n²','n(n+1)'],['A'],
  'S = n(n+1)/2.',
  ['Sum','Natural Numbers','Class 11','mathematics']);

q('MAT-11-EXP-SS-003','Mathematics','Class 11','Sequences and Series','Sequences Series','Medium','single_correct',
  'Sum of AP: n/2 [2a + (n−1)d] is:',
  ['n/2 [2a + (n−1)d]','n/2 [a + l]','Both','None'],['C'],
  'Both formulas valid for AP sum.',
  ['Arithmetic Progression','Sum','Class 11','mathematics']);

q('MAT-11-EXP-SS-004','Mathematics','Class 11','Sequences and Series','Sequences Series','Medium','single_correct',
  'nth term of GP: ar^(n−1) is:',
  ['ar^(n−1)','ar^n','a/n^(n−1)','a + (n−1)r'],['A'],
  'GP nth term = ar^(n−1).',
  ['Geometric Progression','Nth Term','Class 11','mathematics']);

q('MAT-11-EXP-SS-005','Mathematics','Class 11','Sequences and Series','Sequences Series','Medium','single_correct',
  'Sum of infinite GP (|r| < 1): a/(1 − r) is:',
  ['a/(1 − r)','a/(1 + r)','ar/(1 − r)','a/(r − 1)'],['A'],
  'S∞ = a/(1 − r), |r| < 1.',
  ['Geometric Series','Infinite Sum','Class 11','mathematics']);

q('MAT-11-EXP-SS-006','Mathematics','Class 11','Sequences and Series','Sequences Series','Medium','single_correct',
  'Arithmetic mean of a and b:',
  ['(a+b)/2','√ab','2ab/(a+b)','(a+b)/2'],['A'],
  'AM = (a+b)/2.',
  ['Arithmetic Mean','Class 11','mathematics']);

q('MAT-11-EXP-SS-007','Mathematics','Class 11','Sequences and Series','Sequences Series','Medium','single_correct',
  'Geometric mean of a and b:',
  ['√ab','(a+b)/2','2ab/(a+b)','ab'],['A'],
  'GM = √ab.',
  ['Geometric Mean','Class 11','mathematics']);

q('MAT-11-EXP-SS-008','Mathematics','Class 11','Sequences and Series','Sequences Series','Medium','single_correct',
  'Harmonic mean of a and b:',
  ['2ab/(a+b)','(a+b)/2','√ab','ab/(a+b)'],['A'],
  'HM = 2ab/(a+b).',
  ['Harmonic Mean','Class 11','mathematics']);

q('MAT-11-EXP-SS-009','Mathematics','Class 11','Sequences and Series','Sequences Series','Hard','single_correct',
  'AM ≥ GM ≥ HM is:',
  ['True','False','Sometimes','Never'],['A'],
  'AM-GM-HM inequality for positive numbers.',
  ['AM GM HM','Inequality','Class 11','mathematics']);

q('MAT-11-EXP-SS-010','Mathematics','Class 11','Sequences and Series','Sequences Series','Medium','single_correct',
  '1 + 2 + 3 + ... + n =',
  ['n(n+1)/2','n²','n(n−1)/2','n(n+1)'],['A'],
  'Sum = n(n+1)/2.',
  ['Sum','Natural Numbers','Class 11','mathematics']);

q('MAT-11-EXP-SS-011','Mathematics','Class 11','Sequences and Series','Sequences Series','Medium','single_correct',
  '1² + 2² + ... + n² =',
  ['n(n+1)(2n+1)/6','[n(n+1)/2]²','n(n+1)/2','n²(n+1)²/4'],['A'],
  'Sum of squares formula.',
  ['Sum of Squares','Class 11','mathematics']);

q('MAT-11-EXP-SS-012','Mathematics','Class 11','Sequences and Series','Sequences Series','Medium','single_correct',
  '1³ + 2³ + ... + n³ =',
  ['[n(n+1)/2]²','n(n+1)(2n+1)/6','n²(n+1)','n(n+1)'],['A'],
  'Sum of cubes = [n(n+1)/2]².',
  ['Sum of Cubes','Class 11','mathematics']);

q('MAT-11-EXP-SS-013','Mathematics','Class 11','Sequences and Series','Sequences Series','Medium','single_correct',
  'Common difference of AP: 2, 5, 8, 11 is:',
  ['3','2','5','1'],['A'],
  'd = 5 − 2 = 3.',
  ['Common Difference','AP','Class 11','mathematics']);

q('MAT-11-EXP-SS-014','Mathematics','Class 11','Sequences and Series','Sequences Series','Medium','single_correct',
  'Common ratio of GP: 3, 6, 12, 24 is:',
  ['2','3','4','6'],['A'],
  'r = 6/3 = 2.',
  ['Common Ratio','GP','Class 11','mathematics']);

q('MAT-11-EXP-SS-015','Mathematics','Class 11','Sequences and Series','Sequences Series','Hard','single_correct',
  'Sum of first n odd natural numbers:',
  ['n²','n(n+1)','n(n+1)/2','2n − 1'],['A'],
  '1 + 3 + ... + (2n−1) = n².',
  ['Sum of Odds','Class 11','mathematics']);

q('MAT-11-EXP-SS-016','Mathematics','Class 11','Sequences and Series','Sequences Series','Medium','single_correct',
  'Sum of first n even natural numbers:',
  ['n(n+1)','n²','n(n+1)/2','2n'],['A'],
  '2 + 4 + ... + 2n = n(n+1).',
  ['Sum of Evens','Class 11','mathematics']);

q('MAT-11-EXP-SS-017','Mathematics','Class 11','Sequences and Series','Sequences Series','Medium','single_correct',
  'If a, b, c are in AP, then b =',
  ['(a+c)/2','√ac','2ac/(a+c)','(a+c)'],['A'],
  'AP middle term = arithmetic mean.',
  ['Arithmetic Mean','AP','Class 11','mathematics']);

q('MAT-11-EXP-SS-018','Mathematics','Class 11','Sequences and Series','Sequences Series','Medium','single_correct',
  'If a, b, c are in GP, then b =',
  ['√ac','(a+c)/2','2ac/(a+c)','(a+c)'],['A'],
  'GP middle term = geometric mean.',
  ['Geometric Mean','GP','Class 11','mathematics']);

q('MAT-11-EXP-SS-019','Mathematics','Class 11','Sequences and Series','Sequences Series','Hard','single_correct',
  'Sum of first n terms of AP where a = 2, d = 3:',
  ['n/2 [4 + (n−1)3]','n/2 [2 + (n−1)3]','n[4 + (n−1)3]','n[2 + (n−1)3]'],['A'],
  'S_n = n/2 [2(2) + (n−1)3] = n/2 [4 + 3(n−1)].',
  ['AP Sum','Class 11','mathematics']);

q('MAT-11-EXP-SS-020','Mathematics','Class 11','Sequences and Series','Sequences Series','Medium','single_correct',
  '1 + 1/2 + 1/4 + ... to infinity:',
  ['2','1','3','1/2'],['A'],
  'GP: a = 1, r = 1/2 → S∞ = 1/(1 − 1/2) = 2.',
  ['Infinite GP','Class 11','mathematics']);

// ============================================================
// STRAIGHT LINES (20 questions)
// ============================================================

q('MAT-11-EXP-SL-001','Mathematics','Class 11','Straight Lines','Straight Lines','Easy','single_correct',
  'Slope of line y = mx + c is:',
  ['m','c','m/c','c/m'],['A'],
  'Slope = m.',
  ['Slope','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-002','Mathematics','Class 11','Straight Lines','Straight Lines','Easy','single_correct',
  'Slope of line joining (x₁,y₁) and (x₂,y₂):',
  ['(y₂ − y₁)/(x₂ − x₁),(x₁−y₁)/(x₂−x₂)','(x₂ − x₁)/(y₂ − y₁),(y₂ − y₁)/(x₂ − x₁)','(y₂ − y₁)/(x₂ − x₁)','(x₂ − x₁)/(y₂ − y₁)'],['C'],
  'Slope = (y₂−y₁)/(x₂−x₁).',
  ['Slope Formula','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-003','Mathematics','Class 11','Straight Lines','Straight Lines','Medium','single_correct',
  'Equation of line with slope m and y-intercept c:',
  ['y = mx + c','y = mx − c','y = c/m','y = m/x'],['A'],
  'Slope-intercept form: y = mx + c.',
  ['Slope Intercept','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-004','Mathematics','Class 11','Straight Lines','Straight Lines','Medium','single_correct',
  'Equation of line through origin with slope m:',
  ['y = mx','y = mx + c','y = c','x = 0'],['A'],
  'Through origin → c = 0 → y = mx.',
  ['Line Through Origin','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-005','Mathematics','Class 11','Straight Lines','Straight Lines','Medium','single_correct',
  'Two lines are parallel if slopes are:',
  ['Equal','Negative reciprocal','Zero','Undefined'],['A'],
  'Parallel → m₁ = m₂.',
  ['Parallel Lines','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-006','Mathematics','Class 11','Straight Lines','Straight Lines','Medium','single_correct',
  'Two lines are perpendicular if m₁m₂ =',
  ['−1','1','0','Undefined'],['A'],
  'Perpendicular → m₁m₂ = −1.',
  ['Perpendicular Lines','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-007','Mathematics','Class 11','Straight Lines','Straight Lines','Hard','single_correct',
  'Distance of point (x₁,y₁) from line Ax + By + C = 0 is:',
  ['|Ax₁ + By₁ + C|/√(A² + B²)','(Ax₁ + By₁ + C)/√(A² + B²)','|Ax₁ + By₁ − C|/√(A² + B²)','|Ax₁ − By₁ + C|/√(A² + B²)'],['A'],
  'Perpendicular distance formula.',
  ['Distance from Point to Line','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-008','Mathematics','Class 11','Straight Lines','Straight Lines','Medium','single_correct',
  'x-intercept of line 2x + 3y = 6:',
  ['3','2','−3','−2'],['A'],
  'Set y = 0 → 2x = 6 → x = 3.',
  ['X Intercept','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-009','Mathematics','Class 11','Straight Lines','Straight Lines','Medium','single_correct',
  'y-intercept of line 2x + 3y = 6:',
  ['2','3','−2','−3'],['A'],
  'Set x = 0 → 3y = 6 → y = 2.',
  ['Y Intercept','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-010','Mathematics','Class 11','Straight Lines','Straight Lines','Hard','single_correct',
  'Angle θ between lines with slopes m₁ and m₂:',
  ['tan θ = |(m₂ − m₁)/(1 + m₁m₂)|','tan θ = |(m₁ + m₂)/(1 − m₁m₂)|','tan θ = |(m₁ − m₂)/(1 + m₁m₂)|','tan θ = |m₁m₂|'],['A'],
  'Angle formula between two lines.',
  ['Angle Between Lines','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-011','Mathematics','Class 11','Straight Lines','Straight Lines','Medium','single_correct',
  'Horizontal line equation:',
  ['y = c','x = c','y = mx + c','x = 0'],['A'],
  'Horizontal → y = constant.',
  ['Horizontal Line','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-012','Mathematics','Class 11','Straight Lines','Straight Lines','Medium','single_correct',
  'Vertical line equation:',
  ['x = c','y = c','y = mx + c','y = 0'],['A'],
  'Vertical → x = constant.',
  ['Vertical Line','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-013','Mathematics','Class 11','Straight Lines','Straight Lines','Medium','single_correct',
  'Line through (x₁,y₁) with slope m:',
  ['y − y₁ = m(x − x₁)','y + y₁ = m(x + x₁)','y = mx + c','y = c'],['A'],
  'Point-slope form: y − y₁ = m(x − x₁).',
  ['Point Slope Form','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-014','Mathematics','Class 11','Straight Lines','Straight Lines','Hard','single_correct',
  'Line through (x₁,y₁) and (x₂,y₂):',
  ['(y − y₁)/(x − x₁) = (y₂ − y₁)/(x₂ − x₁)','(y − y₁)/(x − x₁) = (x₂ − x₁)/(y₂ − y₁)','y = mx + c','y = c'],['A'],
  'Two-point form.',
  ['Two Point Form','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-015','Mathematics','Class 11','Straight Lines','Straight Lines','Hard','single_correct',
  'Line making equal intercepts on axes:',
  ['x + y = a','x − y = a','x/a + y/b = 1','y = mx + c'],['A'],
  'Equal intercepts → x + y = a.',
  ['Equal Intercepts','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-016','Mathematics','Class 11','Straight Lines','Straight Lines','Medium','single_correct',
  'Perpendicular distance of origin from Ax + By + C = 0:',
  ['|C|/√(A² + B²)','C/√(A² + B²)','|A + B + C|/√(A² + B²)','0'],['A'],
  'Origin (0,0): |C|/√(A²+B²).',
  ['Distance','Origin','Class 11','mathematics']);

q('MAT-11-EXP-SL-017','Mathematics','Class 11','Straight Lines','Straight Lines','Medium','single_correct',
  'Slope of line 3x − 4y + 5 = 0:',
  ['3/4','−3/4','4/3','−4/3'],['A'],
  'y = (3/4)x + 5/4 → m = 3/4.',
  ['Slope','General Equation','Class 11','mathematics']);

q('MAT-11-EXP-SL-018','Mathematics','Class 11','Straight Lines','Straight Lines','Hard','single_correct',
  'Concurrent lines:',
  ['Pass through one point','Parallel','Perpendicular','Equal slopes'],['A'],
  'Concurrent = all pass through common point.',
  ['Concurrent Lines','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-019','Mathematics','Class 11','Straight Lines','Straight Lines','Medium','single_correct',
  'Normal form of line:',
  ['x cos α + y sin α = p','y = mx + c','x/a + y/b = 1','Ax + By + C = 0'],['A'],
  'Normal form: x cos α + y sin α = p.',
  ['Normal Form','Straight Line','Class 11','mathematics']);

q('MAT-11-EXP-SL-020','Mathematics','Class 11','Straight Lines','Straight Lines','Medium','single_correct',
  'Intercept form of line:',
  ['x/a + y/b = 1','y = mx + c','x cos α + y sin α = p','Ax + By + C = 0'],['A'],
  'Intercept form: x/a + y/b = 1.',
  ['Intercept Form','Straight Line','Class 11','mathematics']);

// ============================================================
// CONIC SECTIONS (20 questions)
// ============================================================

q('MAT-11-EXP-CS-001','Mathematics','Class 11','Conic Sections','Conic Sections','Easy','single_correct',
  'Circle: center (h,k), radius r:',
  ['(x − h)² + (y − k)² = r²','(x + h)² + (y + k)² = r²','x² + y² = r²','(x − h) + (y − k) = r'],['A'],
  'Circle equation.',
  ['Circle','Conic Section','Class 11','mathematics']);

q('MAT-11-EXP-CS-002','Mathematics','Class 11','Conic Sections','Conic Sections','Easy','single_correct',
  'Circle centered at origin radius r:',
  ['x² + y² = r²','x² − y² = r²','x + y = r','x² + y² = r'],['A'],
  'x² + y² = r².',
  ['Circle','Origin','Class 11','mathematics']);

q('MAT-11-EXP-CS-003','Mathematics','Class 11','Conic Sections','Conic Sections','Medium','single_correct',
  'Parabola y² = 4ax: focus is:',
  ['(a, 0)','(−a, 0)','(0, a)','(0, −a)'],['A'],
  'Focus = (a, 0).',
  ['Parabola','Focus','Class 11','mathematics']);

q('MAT-11-EXP-CS-004','Mathematics','Class 11','Conic Sections','Conic Sections','Medium','single_correct',
  'Parabola y² = 4ax: directrix is:',
  ['x = −a','x = a','y = −a','y = a'],['A'],
  'Directrix x = −a.',
  ['Parabola','Directrix','Class 11','mathematics']);

q('MAT-11-EXP-CS-005','Mathematics','Class 11','Conic Sections','Conic Sections','Medium','single_correct',
  'Ellipse x²/a² + y²/b² = 1 (a > b): foci are:',
  ['(±ae, 0)','(0, ±ae)','(±a, 0)','(0, ±b)'],['A'],
  'Foci = (±ae, 0).',
  ['Ellipse','Foci','Class 11','mathematics']);

q('MAT-11-EXP-CS-006','Mathematics','Class 11','Conic Sections','Conic Sections','Medium','single_correct',
  'Hyperbola x²/a² − y²/b² = 1: foci are:',
  ['(±ae, 0)','(0, ±ae)','(±a, 0)','(0, ±b)'],['A'],
  'Foci = (±ae, 0).',
  ['Hyperbola','Foci','Class 11','mathematics']);

q('MAT-11-EXP-CS-007','Mathematics','Class 11','Conic Sections','Conic Sections','Medium','single_correct',
  'Eccentricity of circle is:',
  ['0','1','>1','<1'],['A'],
  'Circle e = 0.',
  ['Eccentricity','Circle','Class 11','mathematics']);

q('MAT-11-EXP-CS-008','Mathematics','Class 11','Conic Sections','Conic Sections','Medium','single_correct',
  'Eccentricity of parabola is:',
  ['1','0','>1','<1'],['A'],
  'Parabola e = 1.',
  ['Eccentricity','Parabola','Class 11','mathematics']);

q('MAT-11-EXP-CS-009','Mathematics','Class 11','Conic Sections','Conic Sections','Medium','single_correct',
  'Eccentricity of ellipse is:',
  ['0 < e < 1','e = 1','e > 1','e = 0'],['A'],
  'Ellipse: 0 < e < 1.',
  ['Eccentricity','Ellipse','Class 11','mathematics']);

q('MAT-11-EXP-CS-010','Mathematics','Class 11','Conic Sections','Conic Sections','Medium','single_correct',
  'Eccentricity of hyperbola is:',
  ['e > 1','e = 1','0 < e < 1','e = 0'],['A'],
  'Hyperbola: e > 1.',
  ['Eccentricity','Hyperbola','Class 11','mathematics']);

q('MAT-11-EXP-CS-011','Mathematics','Class 11','Conic Sections','Conic Sections','Medium','single_correct',
  'Ellipse x²/a² + y²/b² = 1: major axis length is:',
  ['2a','a','2b','b'],['A'],
  'Major axis = 2a (a > b).',
  ['Ellipse','Major Axis','Class 11','mathematics']);

q('MAT-11-EXP-CS-012','Mathematics','Class 11','Conic Sections','Conic Sections','Medium','single_correct',
  'Hyperbola x²/a² − y²/b² = 1: transverse axis length is:',
  ['2a','a','2b','b'],['A'],
  'Transverse axis = 2a.',
  ['Hyperbola','Transverse Axis','Class 11','mathematics']);

q('MAT-11-EXP-CS-013','Mathematics','Class 11','Conic Sections','Conic Sections','Hard','single_correct',
  'Latus rectum of parabola y² = 4ax:',
  ['4a','2a','a','8a'],['A'],
  'LR = 4a.',
  ['Latus Rectum','Parabola','Class 11','mathematics']);

q('MAT-11-EXP-CS-014','Mathematics','Class 11','Conic Sections','Conic Sections','Hard','single_correct',
  'Latus rectum of ellipse x²/a² + y²/b² = 1:',
  ['2b²/a','2a²/b','b²/a','a²/b'],['A'],
  'LR = 2b²/a.',
  ['Latus Rectum','Ellipse','Class 11','mathematics']);

q('MAT-11-EXP-CS-015','Mathematics','Class 11','Conic Sections','Conic Sections','Medium','single_correct',
  'Ellipse x²/25 + y²/16 = 1: a =',
  ['5','4','25','16'],['A'],
  'a² = 25 → a = 5.',
  ['Ellipse','Semi Major Axis','Class 11','mathematics']);

q('MAT-11-EXP-CS-016','Mathematics','Class 11','Conic Sections','Conic Sections','Medium','single_correct',
  'Ellipse x²/25 + y²/16 = 1: b =',
  ['4','5','25','16'],['A'],
  'b² = 16 → b = 4.',
  ['Ellipse','Semi Minor Axis','Class 11','mathematics']);

q('MAT-11-EXP-CS-017','Mathematics','Class 11','Conic Sections','Conic Sections','Hard','single_correct',
  'Hyperbola x²/9 − y²/16 = 1: e =',
  ['5/3','3/4','4/3','5/4'],['A'],
  'a²=9, b²=16 → e² = 1 + b²/a² = 1 + 16/9 = 25/9 → e = 5/3.',
  ['Hyperbola','Eccentricity','Class 11','mathematics']);

q('MAT-11-EXP-CS-018','Mathematics','Class 11','Conic Sections','Conic Sections','Medium','single_correct',
  'Parabola x² = 4ay: focus is:',
  ['(0, a)','(a, 0)','(0, −a)','(−a, 0)'],['A'],
  'Focus = (0, a).',
  ['Parabola','Focus','Class 11','mathematics']);

q('MAT-11-EXP-CS-019','Mathematics','Class 11','Conic Sections','Conic Sections','Medium','single_correct',
  'Parabola y² = −4ax opens:',
  ['Left','Right','Up','Down'],['A'],
  'Negative coefficient → opens left.',
  ['Parabola','Direction','Class 11','mathematics']);

q('MAT-11-EXP-CS-020','Mathematics','Class 11','Conic Sections','Conic Sections','Medium','single_correct',
  'Circle (x − 3)² + (y + 4)² = 25: center is:',
  ['(3, −4)','(−3, 4)','(3, 4)','(−3, −4)'],['A'],
  'Center = (h,k) = (3, −4).',
  ['Circle','Center','Class 11','mathematics']);

// ============================================================
// INTRODUCTION TO THREE DIMENSIONAL GEOMETRY (10 questions)
// ============================================================

q('MAT-11-EXP-3D-001','Mathematics','Class 11','Introduction to Three Dimensional Geometry','3D Geometry','Easy','single_correct',
  'Distance between (x₁,y₁,z₁) and (x₂,y₂,z₂):',
  ['√[(x₂−x₁)²+(y₂−y₁)²+(z₂−z₁)²]','(x₂−x₁)+(y₂−y₁)+(z₂−z₁)','√[(x₂−x₁)+(y₂−y₁)+(z₂−z₁)]','(x₂−x₁)²+(y₂−y₁)²+(z₂−z₁)²'],['A'],
  '3D distance formula.',
  ['Distance Formula','3D Geometry','Class 11','mathematics']);

q('MAT-11-EXP-3D-002','Mathematics','Class 11','Introduction to Three Dimensional Geometry','3D Geometry','Easy','single_correct',
  'Distance of point (x, y, z) from origin:',
  ['√(x² + y² + z²)','x + y + z','√(x + y + z)','x² + y² + z²'],['A'],
  '√(x²+y²+z²).',
  ['Distance from Origin','3D Geometry','Class 11','mathematics']);

q('MAT-11-EXP-3D-003','Mathematics','Class 11','Introduction to Three Dimensional Geometry','3D Geometry','Medium','single_correct',
  'Midpoint of (x₁,y₁,z₁) and (x₂,y₂,z₂):',
  ['((x₁+x₂)/2,(y₁+y₂)/2,(z₁+z₂)/2)','((x₂−x₁)/2,(y₂−y₁)/2,(z₂−z₁)/2)','(x₁+x₂,y₁+y₂,z₁+z₂)','None'],['A'],
  'Midpoint formula.',
  ['Midpoint','3D Geometry','Class 11','mathematics']);

q('MAT-11-EXP-3D-004','Mathematics','Class 11','Introduction to Three Dimensional Geometry','3D Geometry','Medium','single_correct',
  'Octants in 3D space:',
  ['8','4','6','3'],['A'],
  '3 coordinate planes divide space into 8 octants.',
  ['Octants','3D Geometry','Class 11','mathematics']);

q('MAT-11-EXP-3D-005','Mathematics','Class 11','Introduction to Three Dimensional Geometry','3D Geometry','Hard','single_correct',
  'Centroid of triangle with vertices (x₁,y₁,z₁),(x₂,y₂,z₂),(x₃,y₃,z₃):',
  ['((x₁+x₂+x₃)/3,(y₁+y₂+y₃)/3,(z₁+z₂+z₃)/3)','((x₁+x₂+x₃)/2,...),(x₁+x₂+x₃,...),None'],['A'],
  'Centroid = average of coordinates.',
  ['Centroid','3D Geometry','Class 11','mathematics']);

q('MAT-11-EXP-3D-006','Mathematics','Class 11','Introduction to Three Dimensional Geometry','3D Geometry','Medium','single_correct',
  'Point (1, −2, 3) lies in octant:',
  ['IV','I','II','III'],['A'],
  'x>0,y<0,z>0 → Octant IV.',
  ['Octant','3D Geometry','Class 11','mathematics']);

q('MAT-11-EXP-3D-007','Mathematics','Class 11','Introduction to Three Dimensional Geometry','3D Geometry','Medium','single_correct',
  'Direction cosines l, m, n satisfy:',
  ['l² + m² + n² = 1','l + m + n = 1','l² + m² + n² = 0','lmn = 1'],['A'],
  'l² + m² + n² = 1.',
  ['Direction Cosines','3D Geometry','Class 11','mathematics']);

q('MAT-11-EXP-3D-008','Mathematics','Class 11','Introduction to Three Dimensional Geometry','3D Geometry','Medium','single_correct',
  'Direction ratios of line joining (x₁,y₁,z₁),(x₂,y₂,z₂):',
  ['(x₂−x₁, y₂−y₁, z₂−z₁)','(x₁+x₂,y₁+y₂,z₁+z₂),(x₂−x₁,y₂−y₁,z₂−z₁),(x₁−x₂,y₁−y₂,z₁−z₂)'],['A'],
  'Direction ratios = differences of coordinates.',
  ['Direction Ratios','3D Geometry','Class 11','mathematics']);

q('MAT-11-EXP-3D-009','Mathematics','Class 11','Introduction to Three Dimensional Geometry','3D Geometry','Hard','numerical',
  'Distance between (1,2,3) and (4,6,8):',
  null,null,
  '√[(4−1)²+(6−2)²+(8−3)²] = √(9+16+25) = √50 ≈ 7.07.',
  ['Distance','3D Geometry','Class 11','mathematics'],
  { value: 7.07, tolerance: 0.01, acceptedMin: null, acceptedMax: null, unit: '' });

q('MAT-11-EXP-3D-010','Mathematics','Class 11','Introduction to Three Dimensional Geometry','3D Geometry','Medium','single_correct',
  'Section formula: point dividing (x₁,y₁,z₁),(x₂,y₂,z₂) in ratio m:n internally:',
  ['((mx₂+nx₁)/(m+n),(my₂+ny₁)/(m+n),(mz₂+nz₁)/(m+n))','((mx₂−nx₁)/(m−n),...),(mx₂+nx₁)/(m−n),None'],['A'],
  'Section formula (internal).',
  ['Section Formula','3D Geometry','Class 11','mathematics']);

// ============================================================
// LIMITS AND DERIVATIVES (25 questions)
// ============================================================

q('MAT-11-EXP-LD-001','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Easy','single_correct',
  'lim(x→2) x =',
  ['2','0','1','∞'],['A'],
  'lim(x→2) x = 2.',
  ['Limit','Constant','Class 11','mathematics']);

q('MAT-11-EXP-LD-002','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Easy','single_correct',
  'lim(x→a) c =',
  ['c','0','a','∞'],['A'],
  'Limit of constant = constant.',
  ['Limit','Constant','Class 11','mathematics']);

q('MAT-11-EXP-LD-003','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Medium','single_correct',
  'lim(x→0) sin x / x =',
  ['1','0','∞','Does not exist'],['A'],
  'Standard limit = 1.',
  ['Limit','Sine','Class 11','mathematics']);

q('MAT-11-EXP-LD-004','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Medium','single_correct',
  'lim(x→0) (1 − cos x)/x =',
  ['0','1','∞','Does not exist'],['A'],
  'Standard limit = 0.',
  ['Limit','Cosine','Class 11','mathematics']);

q('MAT-11-EXP-LD-005','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Hard','single_correct',
  'd/dx (xⁿ) =',
  ['n x^(n−1)','x^(n−1)','n xⁿ','xⁿ'],['A'],
  'Power rule.',
  ['Derivative','Power Rule','Class 11','mathematics']);

q('MAT-11-EXP-LD-006','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Medium','single_correct',
  'd/dx (sin x) =',
  ['cos x','−sin x','−cos x','sin x'],['A'],
  'Derivative of sin x = cos x.',
  ['Derivative','Sine','Class 11','mathematics']);

q('MAT-11-EXP-LD-007','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Medium','single_correct',
  'd/dx (cos x) =',
  ['−sin x','sin x','cos x','−cos x'],['A'],
  'Derivative of cos x = −sin x.',
  ['Derivative','Cosine','Class 11','mathematics']);

q('MAT-11-EXP-LD-008','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Medium','single_correct',
  'd/dx (eˣ) =',
  ['eˣ','eˣ⁻¹','xeˣ','eˣ/x'],['A'],
  'Derivative of eˣ = eˣ.',
  ['Derivative','Exponential','Class 11','mathematics']);

q('MAT-11-EXP-LD-009','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Medium','single_correct',
  'd/dx (ln x) =',
  ['1/x','x','ln x','1/x²'],['A'],
  'Derivative of ln x = 1/x.',
  ['Derivative','Logarithm','Class 11','mathematics']);

q('MAT-11-EXP-LD-010','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Hard','single_correct',
  'd/dx (tan x) =',
  ['sec²x','sec x tan x','cosec²x','tan x sec x'],['A'],
  'Derivative of tan x = sec²x.',
  ['Derivative','Tangent','Class 11','mathematics']);

q('MAT-11-EXP-LD-011','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Medium','single_correct',
  'Sum rule: d/dx (u + v) =',
  ['du/dx + dv/dx','du/dx − dv/dx','du/dx · dv/dx','du/dx / dv/dx'],['A'],
  'Derivative of sum = sum of derivatives.',
  ['Sum Rule','Derivative','Class 11','mathematics']);

q('MAT-11-EXP-LD-012','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Medium','single_correct',
  'Product rule: d/dx (uv) =',
  ['u dv/dx + v du/dx','u dv/dx − v du/dx','du/dx · dv/dx','u + v'],['A'],
  'Product rule: u′v + uv′.',
  ['Product Rule','Derivative','Class 11','mathematics']);

q('MAT-11-EXP-LD-013','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Hard','single_correct',
  'Quotient rule: d/dx (u/v) =',
  ['(v du/dx − u dv/dx)/v²','(u dv/dx − v du/dx)/v²','du/dx · dv/dx','u/v'],['A'],
  'Quotient rule.',
  ['Quotient Rule','Derivative','Class 11','mathematics']);

q('MAT-11-EXP-LD-014','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Medium','single_correct',
  'Chain rule: d/dx f(g(x)) =',
  ['f′(g(x)) · g′(x)','f′(x) · g′(x)','f′(g(x)) / g′(x)','f′(g(x)) + g′(x)'],['A'],
  'Chain rule.',
  ['Chain Rule','Derivative','Class 11','mathematics']);

q('MAT-11-EXP-LD-015','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Medium','single_correct',
  'd/dx (constant) =',
  ['0','1','constant','x'],['A'],
  'Derivative of constant = 0.',
  ['Derivative','Constant','Class 11','mathematics']);

q('MAT-11-EXP-LD-016','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Medium','single_correct',
  'd/dx (x) =',
  ['1','0','x','x²'],['A'],
  'd/dx x = 1.',
  ['Derivative','Identity','Class 11','mathematics']);

q('MAT-11-EXP-LD-017','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Hard','single_correct',
  'lim(x→0) (eˣ − 1)/x =',
  ['1','0','∞','e'],['A'],
  'Standard limit = 1.',
  ['Limit','Exponential','Class 11','mathematics']);

q('MAT-11-EXP-LD-018','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Hard','single_correct',
  'lim(x→0) log(1 + x)/x =',
  ['1','0','∞','Does not exist'],['A'],
  'Standard limit = 1.',
  ['Limit','Logarithm','Class 11','mathematics']);

q('MAT-11-EXP-LD-019','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Medium','single_correct',
  'd/dx (x² + 3x + 2) =',
  ['2x + 3','2x + 2','2x','3'],['A'],
  '2x + 3.',
  ['Derivative','Polynomial','Class 11','mathematics']);

q('MAT-11-EXP-LD-020','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Hard','single_correct',
  'd/dx (sin²x) =',
  ['2 sin x cos x','sin x cos x','2 cos²x','sin x'],['A'],
  'Chain rule: 2 sin x · cos x = sin 2x.',
  ['Derivative','Chain Rule','Class 11','mathematics']);

q('MAT-11-EXP-LD-021','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Hard','single_correct',
  'd/dx (e^(2x)) =',
  ['2e^(2x)','e^(2x)','2e^x','e^(2x)/2'],['A'],
  'Chain rule: 2e^(2x).',
  ['Derivative','Exponential','Class 11','mathematics']);

q('MAT-11-EXP-LD-022','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Medium','single_correct',
  'd/dx (1/x) =',
  ['−1/x²','1/x²','−1/x','1/x'],['A'],
  'd/dx (x⁻¹) = −x⁻² = −1/x².',
  ['Derivative','Reciprocal','Class 11','mathematics']);

q('MAT-11-EXP-LD-023','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Medium','single_correct',
  'd/dx (√x) =',
  ['1/(2√x)','√x','1/√x','2√x'],['A'],
  'd/dx (x^(1/2)) = (1/2)x^(−1/2) = 1/(2√x).',
  ['Derivative','Square Root','Class 11','mathematics']);

q('MAT-11-EXP-LD-024','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Hard','single_correct',
  'd/dx (log₁₀ x) =',
  ['1/(x ln 10)','1/x','ln 10/x','1/(x log₁₀ e)'],['A'],
  'd/dx (log₁₀ x) = 1/(x ln 10).',
  ['Derivative','Logarithm','Class 11','mathematics']);

q('MAT-11-EXP-LD-025','Mathematics','Class 11','Limits and Derivatives','Limits Derivatives','Medium','single_correct',
  'Second derivative d²y/dx² means:',
  ['Derivative of derivative','Derivative of function','Integral','Limit'],['A'],
  'Second derivative = derivative of first derivative.',
  ['Second Derivative','Derivative','Class 11','mathematics']);

// ============================================================
// STATISTICS (15 questions)
// ============================================================

q('MAT-11-EXP-ST-001','Mathematics','Class 11','Statistics','Statistics','Easy','single_correct',
  'Mean of 2, 4, 6, 8 is:',
  ['5','4','6','20'],['A'],
  '(2+4+6+8)/4 = 20/4 = 5.',
  ['Mean','Statistics','Class 11','mathematics']);

q('MAT-11-EXP-ST-002','Mathematics','Class 11','Statistics','Statistics','Medium','single_correct',
  'Median of 2, 4, 6, 8, 10 is:',
  ['6','4','8','5'],['A'],
  'Middle value = 6.',
  ['Median','Statistics','Class 11','mathematics']);

q('MAT-11-EXP-ST-003','Mathematics','Class 11','Statistics','Statistics','Medium','single_correct',
  'Mode of 2, 2, 4, 4, 4, 6 is:',
  ['4','2','6','4 and 2'],['A'],
  'Most frequent = 4.',
  ['Mode','Statistics','Class 11','mathematics']);

q('MAT-11-EXP-ST-004','Mathematics','Class 11','Statistics','Statistics','Medium','single_correct',
  'Range of 2, 4, 6, 8, 10 is:',
  ['8','10','6','4'],['A'],
  'Max − min = 10 − 2 = 8.',
  ['Range','Statistics','Class 11','mathematics']);

q('MAT-11-EXP-ST-005','Mathematics','Class 11','Statistics','Statistics','Medium','single_correct',
  'Variance is:',
  ['Average of squared deviations from mean','Average of deviations','Square root of variance','Max − min'],['A'],
  'Variance = mean of squared deviations.',
  ['Variance','Statistics','Class 11','mathematics']);

q('MAT-11-EXP-ST-006','Mathematics','Class 11','Statistics','Statistics','Medium','single_correct',
  'Standard deviation is:',
  ['√variance','variance','mean deviation','range'],['A'],
  'SD = √variance.',
  ['Standard Deviation','Statistics','Class 11','mathematics']);

q('MAT-11-EXP-ST-007','Mathematics','Class 11','Statistics','Statistics','Hard','single_correct',
  'If all values are same, variance =',
  ['0','1','Same value','Undefined'],['A'],
  'No deviation → variance = 0.',
  ['Variance','Constant','Class 11','mathematics']);

q('MAT-11-EXP-ST-008','Mathematics','Class 11','Statistics','Statistics','Medium','single_correct',
  'Coefficient of variation =',
  ['SD/mean × 100%','mean/SD × 100%','SD × mean','SD + mean'],['A'],
  'CV = (SD/mean) × 100%.',
  ['Coefficient of Variation','Statistics','Class 11','mathematics']);

q('MAT-11-EXP-ST-009','Mathematics','Class 11','Statistics','Statistics','Medium','single_correct',
  'Mean deviation about mean is:',
  ['Σ|x − mean|/n','Σ(x − mean)/n','Σ|x − mean|','Σ(x − mean)²/n'],['A'],
  'Mean deviation = Σ|x − x̄|/n.',
  ['Mean Deviation','Statistics','Class 11','mathematics']);

q('MAT-11-EXP-ST-010','Mathematics','Class 11','Statistics','Statistics','Hard','single_correct',
  'Variance of 2, 4, 6, 8:',
  ['5','4','5','2'],['A'],
  'mean = 5. Deviations: −3,−1,1,3. Squared: 9,1,1,9. Mean = 20/4 = 5.',
  ['Variance','Calculation','Class 11','mathematics']);

q('MAT-11-EXP-ST-011','Mathematics','Class 11','Statistics','Statistics','Hard','single_correct',
  'Standard deviation of 2, 4, 6, 8:',
  ['√5','5','2','4'],['A'],
  'SD = √5.',
  ['Standard Deviation','Calculation','Class 11','mathematics']);

q('MAT-11-EXP-ST-012','Mathematics','Class 11','Statistics','Statistics','Medium','single_correct',
  'For symmetrical distribution, mean = median = mode:',
  ['True','False','Sometimes','Never'],['A'],
  'Perfectly symmetric → all equal.',
  ['Symmetrical Distribution','Statistics','Class 11','mathematics']);

q('MAT-11-EXP-ST-013','Mathematics','Class 11','Statistics','Statistics','Medium','single_correct',
  'If each value increased by 5, mean:',
  ['Increases by 5','Decreases by 5','Same','Doubles'],['A'],
  'Adding constant shifts mean by same amount.',
  ['Mean','Shift','Class 11','mathematics']);

q('MAT-11-EXP-ST-014','Mathematics','Class 11','Statistics','Statistics','Medium','single_correct',
  'If each value multiplied by 2, SD:',
  ['Doubles','Halves','Same','Quadruples'],['A'],
  'Scaling scales SD by |factor|.',
  ['Standard Deviation','Scaling','Class 11','mathematics']);

q('MAT-11-EXP-ST-015','Mathematics','Class 11','Statistics','Statistics','Hard','single_correct',
  'If each value multiplied by 2, variance:',
  ['Quadruples','Doubles','Same','Halves'],['A'],
  'Variance scales by factor² = 4.',
  ['Variance','Scaling','Class 11','mathematics']);

// ============================================================
// PROBABILITY (20 questions)
// ============================================================

q('MAT-11-EXP-PR-001','Mathematics','Class 11','Probability','Probability','Easy','single_correct',
  'Probability of sure event is:',
  ['1','0','1/2','Undefined'],['A'],
  'Sure event P = 1.',
  ['Probability','Sure Event','Class 11','mathematics']);

q('MAT-11-EXP-PR-002','Mathematics','Class 11','Probability','Probability','Easy','single_correct',
  'Probability of impossible event is:',
  ['0','1','1/2','Undefined'],['A'],
  'Impossible event P = 0.',
  ['Probability','Impossible','Class 11','mathematics']);

q('MAT-11-EXP-PR-003','Mathematics','Class 11','Probability','Probability','Medium','single_correct',
  'P(E) =',
  ['Number of favourable outcomes / Total outcomes','Total / Favourable','Favourable × Total','Total − Favourable'],['A'],
  'Classical probability definition.',
  ['Probability','Definition','Class 11','mathematics']);

q('MAT-11-EXP-PR-004','Mathematics','Class 11','Probability','Probability','Medium','single_correct',
  '0 ≤ P(E) ≤ 1 is:',
  ['True','False','Sometimes','Never'],['A'],
  'Probability range.',
  ['Probability','Range','Class 11','mathematics']);

q('MAT-11-EXP-PR-005','Mathematics','Class 11','Probability','Probability','Medium','single_correct',
  'P(not E) =',
  ['1 − P(E)','P(E) − 1','1 + P(E)','P(E)'],['A'],
  'Complement rule.',
  ['Complement','Probability','Class 11','mathematics']);

q('MAT-11-EXP-PR-006','Mathematics','Class 11','Probability','Probability','Medium','single_correct',
  'P(A ∪ B) = P(A) + P(B) − P(A ∩ B) is:',
  ['Addition theorem','Multiplication theorem','Complement rule','Conditional probability'],['A'],
  'Addition theorem of probability.',
  ['Addition Theorem','Probability','Class 11','mathematics']);

q('MAT-11-EXP-PR-007','Mathematics','Class 11','Probability','Probability','Medium','single_correct',
  'If A and B are mutually exclusive, P(A ∩ B) =',
  ['0','P(A)P(B)','P(A)+P(B)','1'],['A'],
  'Mutually exclusive → cannot occur together → P(A∩B) = 0.',
  ['Mutually Exclusive','Probability','Class 11','mathematics']);

q('MAT-11-EXP-PR-008','Mathematics','Class 11','Probability','Probability','Medium','single_correct',
  'P(A/B) =',
  ['P(A ∩ B)/P(B)','P(A ∩ B)/P(A)','P(A)P(B)','P(A)+P(B)'],['A'],
  'Conditional probability formula.',
  ['Conditional Probability','Probability','Class 11','mathematics']);

q('MAT-11-EXP-PR-009','Mathematics','Class 11','Probability','Probability','Hard','single_correct',
  'P(A ∩ B) = P(A) · P(B/A) is:',
  ['Multiplication theorem','Addition theorem','Complement rule','Bayes theorem'],['A'],
  'Multiplication theorem.',
  ['Multiplication Theorem','Probability','Class 11','mathematics']);

q('MAT-11-EXP-PR-010','Mathematics','Class 11','Probability','Probability','Hard','single_correct',
  'If A and B independent, P(A ∩ B) =',
  ['P(A)P(B)','P(A)+P(B)','0','1'],['A'],
  'Independent → product rule.',
  ['Independent Events','Probability','Class 11','mathematics']);

q('MAT-11-EXP-PR-011','Mathematics','Class 11','Probability','Probability','Medium','single_correct',
  'P(S) = 1 where S is sample space:',
  ['True','False','Sometimes','Never'],['A'],
  'Sample space always occurs → P(S) = 1.',
  ['Sample Space','Probability','Class 11','mathematics']);

q('MAT-11-EXP-PR-012','Mathematics','Class 11','Probability','Probability','Medium','single_correct',
  'Probability of getting head in coin toss:',
  ['1/2','1','1/4','0'],['A'],
  'P(H) = 1/2.',
  ['Coin Toss','Probability','Class 11','mathematics']);

q('MAT-11-EXP-PR-013','Mathematics','Class 11','Probability','Probability','Medium','single_correct',
  'Probability of getting 6 in die throw:',
  ['1/6','1','1/3','1/2'],['A'],
  'P(6) = 1/6.',
  ['Die Throw','Probability','Class 11','mathematics']);

q('MAT-11-EXP-PR-014','Mathematics','Class 11','Probability','Probability','Medium','single_correct',
  'Probability of getting even number in die:',
  ['1/2','1/6','1/3','2/3'],['A'],
  'Even: 2,4,6 → 3/6 = 1/2.',
  ['Die Throw','Even','Class 11','mathematics']);

q('MAT-11-EXP-PR-015','Mathematics','Class 11','Probability','Probability','Hard','single_correct',
  'Two dice thrown. Probability of sum = 7:',
  ['1/6','1/36','1/12','1/3'],['A'],
  'Favorable: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6. Total = 36. P = 6/36 = 1/6.',
  ['Two Dice','Sum','Class 11','mathematics']);

q('MAT-11-EXP-PR-016','Mathematics','Class 11','Probability','Probability','Medium','single_correct',
  'Two coins tossed. Probability of at least one head:',
  ['3/4','1/4','1/2','1'],['A'],
  'Outcomes: HH,HT,TH,TT. At least one H: HH,HT,TH = 3/4.',
  ['Two Coins','At Least One','Class 11','mathematics']);

q('MAT-11-EXP-PR-017','Mathematics','Class 11','Probability','Probability','Hard','single_correct',
  'Bayes\' theorem: P(A/B) =',
  ['P(B/A)P(A)/P(B)','P(A/B)P(B)/P(A)','P(A)P(B)/P(A/B)','P(A)+P(B)'],['A'],
  "P(A|B) = P(B|A)P(A)/P(B).",
  ['Bayes Theorem','Conditional Probability','Class 11','mathematics']);

q('MAT-11-EXP-PR-018','Mathematics','Class 11','Probability','Probability','Medium','single_correct',
  'If P(A) = 0.4, P(B) = 0.5, P(A ∩ B) = 0.2, then P(A ∪ B) =',
  ['0.7','0.9','0.3','0.1'],['A'],
  'P(A∪B) = 0.4 + 0.5 − 0.2 = 0.7.',
  ['Addition Theorem','Calculation','Class 11','mathematics']);

q('MAT-11-EXP-PR-019','Mathematics','Class 11','Probability','Probability','Medium','single_correct',
  'If P(A) = 0.5, P(not A) =',
  ['0.5','0','1','0.25'],['A'],
  "P(not A) = 1 − 0.5 = 0.5.",
  ['Complement','Probability','Class 11','mathematics']);

q('MAT-11-EXP-PR-020','Mathematics','Class 11','Probability','Probability','Hard','single_correct',
  'Draw one card from 52. Probability it is an ace:',
  ['1/13','1/52','4/52','1/4'],['A'],
  '4 aces / 52 cards = 1/13.',
  ['Card','Ace','Class 11','mathematics']);

console.log(`Mathematics questions generated: ${QS.length}`);

// Count by difficulty
const diffCounts = {};
for (const q of QS) diffCounts[q.difficulty] = (diffCounts[q.difficulty] || 0) + 1;
console.log('Difficulty distribution:', diffCounts);

// Count by chapter
const chapCounts = {};
for (const q of QS) chapCounts[q.chapter] = (chapCounts[q.chapter] || 0) + 1;
console.log('Chapter distribution:', JSON.stringify(chapCounts, null, 2));

const bank = { schemaVersion: 1, kind: 'question-bank', exportedAt: new Date().toISOString(), questions: QS };

const outPath = path.join('data', 'class11-expansion-questions-mathematics.js');
const header = `// JEE Practice Lab — Class 11 Expansion Mathematics Questions (${QS.length} questions)\n(function(){\n  const QS = [];\n  function q(id, subject, cls, chapter, topic, difficulty, type, questionText, options, correctOptionIds, solutionText, tags, numericalAnswer){\n    QS.push({id, subject, class: cls, chapter, topic, difficulty, type, questionText, questionImage: null, options: options ? options.map((t,i)=>({id:String.fromCharCode(65+i),text:t,image:null})):null, correctOptionIds, numericalAnswer: numericalAnswer||null, solutionText, solutionImage: null, marks: {correct:4, incorrect:-1, unanswered:0, scoringRule:'all_or_nothing'}, tags: tags||[topic.toLowerCase(),'Class 11','mathematics'], enabled: true, source: {exam:'Original Practice', year:null, session:'Class 11', questionNumber:null, sourceLabel:'Original practice question'}});\n  }\n`;
const body = QS.map(qobj => {
  const opts = qobj.options ? JSON.stringify(qobj.options.map(o => o.text)) : 'null';
  const correct = JSON.stringify(qobj.correctOptionIds);
  const sol = JSON.stringify(qobj.solutionText);
  const tags = JSON.stringify(qobj.tags);
  const na = qobj.numericalAnswer ? JSON.stringify(qobj.numericalAnswer) : 'null';
  return `  q(${JSON.stringify(qobj.id)},${JSON.stringify(qobj.subject)},${JSON.stringify(qobj.class)},${JSON.stringify(qobj.chapter)},${JSON.stringify(qobj.topic)},${JSON.stringify(qobj.difficulty)},${JSON.stringify(qobj.type)},${JSON.stringify(qobj.questionText)},${opts},${correct},${sol},${tags},${na});`;
}).join('\n');
const footer = `\n\n  window.__JEE_CLASS11_EXPANSION_MATHEMATICS__ = QS;\n})();\n`;

fs.writeFileSync(outPath, header + body + footer);
console.log('Written to', outPath);
