// JEE Practice Lab — Genuine Class 12 Mathematics Additional Questions
// Generates real educational MCQs per NCERT Class 12 Mathematics chapters
const fs = require('fs');
const path = require('path');

const fpath = 'C:/Users/Dell/Desktop/JEE webpage/jee-practice-lab/data/class12-additional-questions-mathematics.js';
const TARGET = 250;
const CURRENT = 98;
const NEEDED = TARGET - CURRENT;

function qNum(n) { return String(n).padStart(4, '0'); }

const QUESTIONS = [];

// Relations and Functions
const raf = [
  {t:'Relation',q:'Let R = {(1,1),(2,2),(3,3)} on set {1,2,3}. R is:',o:['Reflexive','Symmetric','Transitive','All of these'],c:3,s:'R is reflexive (all (a,a) present), symmetric (vacuously), and transitive (vacuously). Hence all of these.'},
  {t:'Equivalence Relation',q:'Number of equivalence relations on set {1,2}:',o:['2','3','4','5'],c:0,s:'Equivalence relations correspond to partitions: {{1},{2}} and {{1,2}} → 2 relations.'},
  {t:'One-One Function',q:'f(x)=2x+3 is:',o:['One-one','Many-one','Into','Onto'],c:0,s:'f(x₁)=f(x₂) ⇒ 2x₁+3=2x₂+3 ⇒ x₁=x₂. So one-one.'},
  {t:'Onto Function',q:'f: R→R, f(x)=x² is:',o:['Not onto','Onto','One-one','Bijective'],c:0,s:'Range = [0,∞) ≠ R (codomain). Negative numbers not in range → not onto.'},
  {t:'Composition',q:'f(x)=x², g(x)=x+1. (g∘f)(x) =',o:['x²+1','x²+x+1','(x+1)²','x²+2x+1'],c:0,s:'(g∘f)(x) = g(f(x)) = g(x²) = x²+1.'},
  {t:'Inverse Function',q:'f(x)=2x+3. f⁻¹(x) =',o:['(x−3)/2','(x+3)/2','2x−3','2x+3'],c:0,s:'y=2x+3 ⇒ x=(y−3)/2 ⇒ f⁻¹(x)=(x−3)/2.'},
  {t:'Binary Operation',q:'Binary operation on set A:',o:['A×A→A','A→A','A×A→A×A','A→A×A'],c:0,s:'Binary operation: * : A×A → A.'},
  {t:'Identity Element',q:'Identity for * on R: a*b = a+b−ab. Identity =',o:['0','1','2','−1'],c:0,s:'a*e = a+e−ae = a ⇒ e(1−a)=0 ∀a ⇒ e=0.'},
  {t:'Invertible Element',q:'Inverse of a for *: a*b = a+b−ab. a⁻¹ =',o:['a/(a−1)','a/(1−a)','−a/(1−a)','1/a'],c:1,s:'a*b=0 ⇒ a+b−ab=0 ⇒ b(1−a)=−a ⇒ b=a/(1−a).'},
  {t:'Even Function',q:'f(x)=x² is:',o:['Even','Odd','Neither','Both'],c:0,s:'f(−x)=(−x)²=x²=f(x) → even.'},
  {t:'Odd Function',q:'f(x)=x³ is:',o:['Odd','Even','Neither','Both'],c:0,s:'f(−x)=(−x)³=−x³=−f(x) → odd.'},
  {t:'Periodic Function',q:'Period of sin(2x):',o:['π','2π','π/2','4π'],c:0,s:'Period of sin(kx) = 2π/k = 2π/2 = π.'},
  {t:'Greatest Integer',q:'[2.7] + [−2.7] =',o:['−1','0','1','2'],c:0,s:'[2.7]=2, [−2.7]=−3. Sum = −1.'},
  {t:'Fractional Part',q:'{2.7} =',o:['0.7','0.3','2.7','−0.3'],c:0,s:'{x} = x − [x] = 2.7 − 2 = 0.7.'},
  {t:'Signum Function',q:'sgn(−5) =',o:['−1','0','1','5'],c:0,s:'sgn(x) = 1 if x>0, 0 if x=0, −1 if x<0.'},
  {t:'Modulus Function',q:'|−3| =',o:['3','−3','0','±3'],c:0,s:'|x| = x if x≥0, −x if x<0. |−3| = 3.'},
  {t:'Domain',q:'Domain of √(x−2):',o:['[2,∞)','(−∞,2]','(2,∞)','(−∞,2)'],c:0,s:'x−2 ≥ 0 ⇒ x ≥ 2.'},
  {t:'Range',q:'Range of 1/(1+x²):',o:['(0,1]','[0,1]','(0,1)','[0,1)'],c:0,s:'x²≥0 ⇒ 1+x²≥1 ⇒ 0<1/(1+x²)≤1. Max=1 at x=0, approaches 0 as x→∞.'},
  {t:'Associativity',q:'Function composition is:',o:['Associative','Commutative','Both','Neither'],c:0,s:'(f∘g)∘h = f∘(g∘h) but f∘g ≠ g∘f generally.'},
  {t:'Binary on N',q:'a*b = a+b on N. Is * commutative?',o:['Yes','No','Only for even','Only for odd'],c:0,s:'a+b = b+a for all a,b ∈ N. So commutative.'},
  {t:'Binary on N',q:'a*b = a+b on N. Is * associative?',o:['Yes','No','Only for even','Only for odd'],c:0,s:'(a+b)+c = a+(b+c) for all a,b,c ∈ N. So associative.'}
];

// Inverse Trigonometric Functions
const itf = [
  {t:'Principal Value',q:'Principal value of sin⁻¹(1/2):',o:['π/6','π/4','π/3','π/2'],c:0,s:'sin(π/6)=1/2, π/6 ∈ [−π/2, π/2].'},
  {t:'cos⁻¹',q:'Principal value of cos⁻¹(−1/2):',o:['2π/3','π/3','−2π/3','−π/3'],c:0,s:'cos(2π/3)=−1/2, 2π/3 ∈ [0, π].'},
  {t:'tan⁻¹',q:'Principal value of tan⁻¹(1):',o:['π/4','π/6','π/3','−π/4'],c:0,s:'tan(π/4)=1, π/4 ∈ (−π/2, π/2).'},
  {t:'sin⁻¹(sin x)',q:'sin⁻¹(sin 3π/4) =',o:['π/4','3π/4','−π/4','−3π/4'],c:0,s:'3π/4 not in [−π/2, π/2]. sin(3π/4)=sin(π/4) → π/4.'},
  {t:'cos⁻¹(cos x)',q:'cos⁻¹(cos 4π/3) =',o:['2π/3','4π/3','π/3','−2π/3'],c:0,s:'4π/3 not in [0, π]. cos(4π/3)=cos(2π/3) → 2π/3.'},
  {t:'Identity',q:'sin⁻¹x + cos⁻¹x =',o:['π/2','π','π/4','0'],c:0,s:'Identity: sin⁻¹x + cos⁻¹x = π/2 for x∈[−1,1].'},
  {t:'Identity',q:'tan⁻¹x + cot⁻¹x =',o:['π/2','π','π/4','0'],c:0,s:'Identity: tan⁻¹x + cot⁻¹x = π/2 for x∈R.'},
  {t:'tan⁻¹(1/x)',q:'tan⁻¹(1/x) = cot⁻¹x for:',o:['x>0','x<0','x≠0','All x'],c:0,s:'For x>0, tan⁻¹(1/x) = cot⁻¹x.'},
  {t:'sin⁻¹x + sin⁻¹y',q:'sin⁻¹x + sin⁻¹y = sin⁻¹(x√(1−y²)+y√(1−x²)) if:',o:['x²+y²≤1','x²+y²≥1','x,y>0','x,y<0'],c:0,s:'Condition: x²+y² ≤ 1 (principal value condition).'},
  {t:'tan⁻¹x + tan⁻¹y',q:'tan⁻¹x + tan⁻¹y = tan⁻¹((x+y)/(1−xy)) if:',o:['xy<1','xy>1','xy=1','x=y'],c:0,s:'Formula valid when xy < 1.'},
  {t:'2tan⁻¹x',q:'2tan⁻¹x = sin⁻¹(2x/(1+x²)) for:',o:['x≥0','x≤0','|x|≤1','All x'],c:2,s:'|x|≤1 ensures 2tan⁻¹x ∈ [−π/2, π/2].'},
  {t:'sin(2sin⁻¹x)',q:'sin(2sin⁻¹x) =',o:['2x√(1−x²)','2x/(1+x²)','2x√(1+x²)','x/√(1−x²)'],c:0,s:'Let θ=sin⁻¹x ⇒ sinθ=x, cosθ=√(1−x²). sin2θ=2sinθcosθ=2x√(1−x²).'},
  {t:'cos(2cos⁻¹x)',q:'cos(2cos⁻¹x) =',o:['2x²−1','2x√(1−x²)','1−2x²','2x/(1+x²)'],c:0,s:'Let θ=cos⁻¹x ⇒ cosθ=x. cos2θ=2cos²θ−1=2x²−1.'},
  {t:'tan(2tan⁻¹x)',q:'tan(2tan⁻¹x) =',o:['2x/(1−x²)','2x/(1+x²)','2x√(1−x²)','x/(1−x²)'],c:0,s:'tan2θ=2tanθ/(1−tan²θ)=2x/(1−x²).'},
  {t:'Domain',q:'Domain of sin⁻¹(2x):',o:['[−1/2, 1/2]','[−1, 1]','[−2, 2]','[0, 1]'],c:0,s:'−1 ≤ 2x ≤ 1 ⇒ −1/2 ≤ x ≤ 1/2.'},
  {t:'Range',q:'Range of tan⁻¹x:',o:['(−π/2, π/2)','[−π/2, π/2]','[0, π]','(−π, π)'],c:0,s:'Principal value branch: (−π/2, π/2).'},
  {t:'sin(tan⁻¹x)',q:'sin(tan⁻¹x) =',o:['x/√(1+x²)','x/√(1−x²)','√(1+x²)/x','1/√(1+x²)'],c:0,s:'tanθ=x ⇒ opp=x, adj=1, hyp=√(1+x²). sinθ=x/√(1+x²).'},
  {t:'cos(tan⁻¹x)',q:'cos(tan⁻¹x) =',o:['1/√(1+x²)','x/√(1+x²)','√(1+x²)/x','x/√(1−x²)'],c:0,s:'cosθ=adj/hyp=1/√(1+x²).'},
  {t:'tan(sin⁻¹x)',q:'tan(sin⁻¹x) =',o:['x/√(1−x²)','x/√(1+x²)','√(1−x²)/x','1/√(1−x²)'],c:0,s:'sinθ=x ⇒ opp=x, hyp=1, adj=√(1−x²). tanθ=x/√(1−x²).'},
  {t:'sin⁻¹(−x)',q:'sin⁻¹(−x) =',o:['−sin⁻¹x','sin⁻¹x','π−sin⁻¹x','π+sin⁻¹x'],c:0,s:'sin⁻¹ is odd function: sin⁻¹(−x) = −sin⁻¹x.'}
];

// Matrices
const mat = [
  {t:'Matrix Order',q:'Order of matrix with 3 rows and 4 columns:',o:['3×4','4×3','12','7'],c:0,s:'Rows × Columns = 3×4.'},
  {t:'Square Matrix',q:'Matrix with same rows and columns is:',o:['Square matrix','Rectangular','Diagonal','Identity'],c:0,s:'m=n → square matrix.'},
  {t:'Diagonal Matrix',q:'Diagonal matrix has non-zero elements only on:',o:['Main diagonal','All positions','First row','First column'],c:0,s:'aᵢⱼ=0 for i≠j.'},
  {t:'Scalar Matrix',q:'Scalar matrix is diagonal with:',o:['Equal diagonal elements','Different diagonal elements','All elements equal','All elements zero'],c:0,s:'Diagonal elements all equal (k×I).'},
  {t:'Identity Matrix',q:'Identity matrix I₃:',o:['Diagonal 1, rest 0','All 1','All 0','Diagonal 0, rest 1'],c:0,s:'I has 1 on diagonal, 0 elsewhere.'},
  {t:'Matrix Addition',q:'A+B defined if:',o:['Same order','Same rows only','Same columns only','Any order'],c:0,s:'Addition only for matrices of same order.'},
  {t:'Matrix Multiplication',q:'A (m×n) × B (p×q) defined if:',o:['n=p','m=p','n=q','m=q'],c:0,s:'Inner dimensions must match: n=p. Result m×q.'},
  {t:'Non-commutative',q:'Matrix multiplication is generally:',o:['Not commutative','Commutative','Associative only','Distributive only'],c:0,s:'AB ≠ BA in general. (Associative and distributive hold.)'},
  {t:'Transpose',q:'(AB)ᵀ =',o:['BᵀAᵀ','AᵀBᵀ','ABᵀ','AᵀB'],c:0,s:'Reverse order: (AB)ᵀ = BᵀAᵀ.'},
  {t:'Symmetric Matrix',q:'A is symmetric if:',o:['Aᵀ=A','Aᵀ=−A','Aᵀ=A⁻¹','A²=A'],c:0,s:'Aᵀ=A ⇔ aᵢⱼ=aⱼᵢ.'},
  {t:'Skew-symmetric',q:'A is skew-symmetric if:',o:['Aᵀ=−A','Aᵀ=A','Aᵀ=A⁻¹','A²=−A'],c:0,s:'Aᵀ=−A ⇔ aᵢⱼ=−aⱼᵢ. Diagonal elements must be 0.'},
  {t:'Trace',q:'Trace of square matrix:',o:['Sum of diagonal elements','Sum of all elements','Product of diagonal elements','Determinant'],c:0,s:'tr(A) = Σaᵢᵢ.'},
  {t:'Determinant 2×2',q:'det[[a,b],[c,d]] =',o:['ad−bc','ac−bd','ab−cd','ad+bc'],c:0,s:'ad−bc.'},
  {t:'Determinant 3×3',q:'det[[1,2,3],[0,1,4],[5,6,0]] =',o:['1','−1','0','2'],c:0,s:'1(0−24)−2(0−20)+3(0−5) = −24+40−15 = 1.'},
  {t:'Properties',q:'det(kA) for n×n matrix A:',o:['kⁿ det(A)','k det(A)','k² det(A)','det(A)/k'],c:0,s:'Each row multiplied by k → kⁿ factor.'},
  {t:'Inverse',q:'Inverse of [[a,b],[c,d]] (ad−bc≠0):',o:['1/(ad−bc)[[d,−b],[−c,a]]','1/(ad−bc)[[a,−b],[−c,d]]','1/(ad−bc)[[d,b],[c,a]]','1/(ad−bc)[[a,b],[c,d]]'],c:0,s:'A⁻¹ = adj(A)/det(A). adj = [[d,−b],[−c,a]].'},
  {t:'Adjoint',q:'Adjoint of [[a,b],[c,d]]:',o:['[[d,−b],[−c,a]]','[[a,−c],[−b,d]]','[[d,b],[c,a]]','[[−a,b],[c,−d]]'],c:0,s:'Cofactor matrix transpose: [[d,−b],[−c,a]].'},
  {t:'Orthogonal',q:'A is orthogonal if:',o:['AᵀA=I','Aᵀ=A','A²=I','Aᵀ=−A'],c:0,s:'Aᵀ=A⁻¹ ⇒ AᵀA=I.'},
  {t:'Singular',q:'Matrix is singular if:',o:['det(A)=0','det(A)≠0','det(A)=1','det(A)=−1'],c:0,s:'No inverse exists ⇔ det=0.'},
  {t:'Cramer Rule',q:'Cramer rule applies if:',o:['det(A)≠0','det(A)=0','A is symmetric','A is diagonal'],c:0,s:'Unique solution exists only if det(A)≠0.'}
];

// Determinants
const det = [
  {t:'Minor',q:'Minor Mᵢⱼ of element aᵢⱼ:',o:['Determinant after deleting i-th row and j-th column','Determinant of whole matrix','Cofactor','Adjoint'],c:0,s:'Delete row i and column j, find determinant of submatrix.'},
  {t:'Cofactor',q:'Cofactor Cᵢⱼ =',o:['(−1)^(i+j) Mᵢⱼ','Mᵢⱼ','−Mᵢⱼ','1/Mᵢⱼ'],c:0,s:'Cᵢⱼ = (−1)^(i+j) Mᵢⱼ.'},
  {t:'Expansion',q:'det(A) expanding along row i:',o:['Σ aᵢⱼ Cᵢⱼ','Σ aⱼᵢ Cⱼᵢ','Σ Mᵢⱼ','Σ Cᵢⱼ'],c:0,s:'det = Σⱼ aᵢⱼ Cᵢⱼ for any fixed i.'},
  {t:'det(Aᵀ)',q:'det(Aᵀ) =',o:['det(A)','−det(A)','1/det(A)','det(A)²'],c:0,s:'Transpose does not change determinant.'},
  {t:'det(AB)',q:'det(AB) =',o:['det(A)det(B)','det(A)+det(B)','det(A)−det(B)','det(A)/det(B)'],c:0,s:'det(AB) = det(A)det(B).'},
  {t:'det(A⁻¹)',q:'det(A⁻¹) =',o:['1/det(A)','det(A)','−det(A)','det(A)²'],c:0,s:'A A⁻¹ = I ⇒ det(A)det(A⁻¹)=1 ⇒ det(A⁻¹)=1/det(A).'},
  {t:'Row Swap',q:'Swapping two rows multiplies determinant by:',o:['−1','1','0','2'],c:0,s:'Row swap changes sign of determinant.'},
  {t:'Row Scale',q:'Multiplying row by k multiplies determinant by:',o:['k','1/k','k²','1'],c:0,s:'Row scaling by k → determinant scaled by k.'},
  {t:'Row Add',q:'Adding multiple of one row to another:',o:['Does not change determinant','Multiplies by k','Changes sign','Makes zero'],c:0,s:'Row addition operation preserves determinant.'},
  {t:'Vandermonde',q:'det[[1,a,a²],[1,b,b²],[1,c,c²]] =',o:['(b−a)(c−a)(c−b)','(a−b)(b−c)(c−a)','(a+b)(b+c)(c+a)','abc'],c:0,s:'Vandermonde: ∏(xⱼ−xᵢ) for j>i.'}
];

// Continuity and Differentiability
const cd = [
  {t:'Continuity',q:'f is continuous at x=a if:',o:['limₓ→a f(x) = f(a)','limₓ→a f(x) exists','f(a) exists','Both limit and f(a) exist'],c:0,s:'All three: limit exists, f(a) exists, and they are equal.'},
  {t:'|x| at 0',q:'f(x)=|x| at x=0 is:',o:['Continuous but not differentiable','Differentiable but not continuous','Both','Neither'],c:0,s:'Continuous: lim=0=f(0). Not differentiable: left derivative −1, right derivative +1.'},
  {t:'Composite',q:'If f and g are continuous at x=a, then f∘g is:',o:['Continuous','Differentiable','Both','Neither'],c:0,s:'Composition of continuous functions is continuous.'},
  {t:'Derivative',q:'Derivative of f(x)=x³ at x=2:',o:['12','6','8','4'],c:0,s:'f′(x)=3x² → f′(2)=3(4)=12.'},
  {t:'Chain Rule',q:'d/dx[sin(x²)] =',o:['2x cos(x²)','cos(x²)','2x sin(x²)','−2x sin(x²)'],c:0,s:'Chain rule: d/dx[sin(x²)] = cos(x²)·2x = 2x cos(x²).'},
  {t:'Implicit',q:'If x²+y²=25, dy/dx =',o:['−x/y','x/y','−y/x','y/x'],c:0,s:'2x+2y(dy/dx)=0 → dy/dx = −x/y.'},
  {t:'Log Diff',q:'d/dx[x^x] =',o:['x^x(1+ln x)','x^x ln x','x^x','x^x(1−ln x)'],c:0,s:'Let y=x^x → ln y = x ln x → (1/y)dy/dx = ln x + 1 → dy/dx = x^x(1+ln x).'},
  {t:'Parametric',q:'x=a cos t, y=a sin t. dy/dx =',o:['−cot t','tan t','−tan t','cot t'],c:0,s:'dy/dx = (dy/dt)/(dx/dt) = (a cos t)/(−a sin t) = −cot t.'},
  {t:'Second Order',q:'d²/dx²[x³] =',o:['6x','3x²','6x²','3x'],c:0,s:'d/dx[x³]=3x² → d²/dx²[x³]=6x.'},
  {t:'MVT',q:'Mean Value Theorem applies if f is:',o:['Continuous on [a,b], differentiable on (a,b)','Continuous on [a,b] only','Differentiable on (a,b) only','Polynomial only'],c:0,s:'MVT requires f continuous on [a,b] and differentiable on (a,b).'}
];

// Application of Derivatives
const ad = [
  {t:'Rate of Change',q:'Rate of change of area of circle w.r.t radius r:',o:['2πr','πr²','πr','2r'],c:0,s:'A=πr², dA/dr=2πr.'},
  {t:'Increasing',q:'f(x)=x³ is increasing on:',o:['R','(−∞,0)','(0,∞)','[0,∞)'],c:0,s:'f′(x)=3x² ≥ 0 for all x, =0 only at x=0. Increasing on R.'},
  {t:'Tangent',q:'Slope of tangent to y=x² at x=3:',o:['6','3','9','2'],c:0,s:'y=x² → y′=2x → y′(3)=6.'},
  {t:'Normal',q:'Slope of normal to y=x² at x=3:',o:['−1/6','1/6','6','−6'],c:0,s:'Slope of tangent = 6 → slope of normal = −1/6.'},
  {t:'Approx',q:'Approximate √25.6 using differentials:',o:['5.06','5.1','5.05','5.02'],c:0,s:'√(25+0.6) ≈ 5 + 0.6/(2·5) = 5 + 0.06 = 5.06.'},
  {t:'Maxima',q:'f(x)=−x²+4x has maximum at:',o:['x=2','x=4','x=−2','x=0'],c:0,s:'f′(x)=−2x+4=0 → x=2. f″(x)=−2<0 → maximum at x=2.'},
  {t:'Minima',q:'f(x)=x²−4x+4 has minimum value:',o:['0','4','−4','1'],c:0,s:'f(x)=(x−2)² ≥ 0 → minimum value = 0 at x=2.'},
  {t:'Monotonicity',q:'f(x)=e^x is:',o:['Increasing on R','Decreasing on R','Constant','Neither'],c:0,s:'f′(x)=e^x > 0 for all x → strictly increasing on R.'},
  {t:'Optimization',q:'Two numbers sum to 20, max product:',o:['100','200','50','400'],c:0,s:'x+y=20 → product xy = x(20−x). Max at x=10 → 10×10=100.'},
  {t:'Concavity',q:'f(x)=x³ is concave up for:',o:['x>0','x<0','All x','Never'],c:0,s:'f″(x)=6x > 0 for x>0 → concave up for x>0.'}
];

// Integrals
const intg = [
  {t:'Power Rule',q:'∫xⁿ dx (n≠−1) =',o:['x^(n+1)/(n+1)+C','x^(n−1)/(n−1)+C','nx^(n−1)+C','x^(n+1)+C'],c:0,s:'Power rule: ∫xⁿ dx = x^(n+1)/(n+1)+C.'},
  {t:'1/x',q:'∫1/x dx =',o:['ln|x|+C','1/x+C','x+C','ln x+C'],c:0,s:'∫dx/x = ln|x|+C.'},
  {t:'e^x',q:'∫e^x dx =',o:['e^x+C','e^x','xe^x+C','1/e^x+C'],c:0,s:'∫e^x dx = e^x+C.'},
  {t:'sin x',q:'∫sin x dx =',o:['−cos x+C','cos x+C','−sin x+C','sin x+C'],c:0,s:'∫sin x dx = −cos x+C.'},
  {t:'cos x',q:'∫cos x dx =',o:['sin x+C','−sin x+C','cos x+C','sec x+C'],c:0,s:'∫cos x dx = sin x+C.'},
  {t:'sec²x',q:'∫sec²x dx =',o:['tan x+C','−tan x+C','sec x+C','csc x+C'],c:0,s:'∫sec²x dx = tan x+C.'},
  {t:'Substitution',q:'∫2x(x²+1)⁵ dx =',o:['(x²+1)⁶/6+C','(x²+1)⁶+C','2(x²+1)⁶+C','(x²+1)⁵/5+C'],c:0,s:'Let u=x²+1, du=2x dx → ∫u⁵ du = u⁶/6+C = (x²+1)⁶/6+C.'},
  {t:'Parts',q:'∫x e^x dx =',o:['(x−1)e^x+C','x e^x+C','(x+1)e^x+C','e^x+C'],c:0,s:'∫x e^x dx = x e^x − ∫e^x dx = x e^x − e^x+C = (x−1)e^x+C.'},
  {t:'Partial Fractions',q:'∫dx/(x²−1) =',o:['½ln|(x−1)/(x+1)|+C','ln|x²−1|+C','½ln|x²−1|+C','ln|(x−1)/(x+1)|+C'],c:0,s:'1/(x²−1) = ½[1/(x−1)−1/(x+1)] → ½ln|(x−1)/(x+1)|+C.'},
  {t:'Definite',q:'∫₀¹ x² dx =',o:['1/3','1/2','1/4','1'],c:0,s:'∫₀¹ x² dx = [x³/3]₀¹ = 1/3.'},
  {t:'Property',q:'∫ₐᵇ f(x) dx = −∫ᵇᵃ f(x) dx:',o:['True','False','Only if f is even','Only if f is odd'],c:0,s:'Property of definite integrals: reversing limits changes sign.'},
  {t:'Even Function',q:'∫₋ₐᵃ f(x) dx for even f:',o:['2∫₀ᵃ f(x) dx','0','∫₀ᵃ f(x) dx','4∫₀ᵃ f(x) dx'],c:0,s:'For even function, ∫₋ₐᵃ f(x) dx = 2∫₀ᵃ f(x) dx.'},
  {t:'Odd Function',q:'∫₋ₐᵃ f(x) dx for odd f:',o:['0','2∫₀ᵃ f(x) dx','∫₀ᵃ f(x) dx','4∫₀ᵃ f(x) dx'],c:0,s:'For odd function, ∫₋ₐᵃ f(x) dx = 0.'},
  {t:'Fundamental',q:'Fundamental Theorem of Calculus:',o:['∫ₐᵇ f(x) dx = F(b)−F(a)','∫ₐᵇ f(x) dx = F(a)−F(b)','∫ₐᵇ f(x) dx = F(b)+F(a)','∫ₐᵇ f(x) dx = F(a)F(b)'],c:0,s:'∫ₐᵇ f(x) dx = F(b)−F(a) where F′=f.'},
  {t:'Limit of Sum',q:'∫₀¹ x dx as limit of sum:',o:['1/2','1','0','1/4'],c:0,s:'∫₀¹ x dx = [x²/2]₀¹ = 1/2.'},
  {t:'Application',q:'∫₀^π sin x dx =',o:['2','0','π','1'],c:0,s:'∫₀^π sin x dx = [−cos x]₀^π = −cos(π)+cos(0) = 1+1 = 2.'}
];

// Application of Integrals
const ai = [
  {t:'Area',q:'Area bounded by y=f(x), x-axis, x=a, x=b (f≥0):',o:['∫ₐᵇ f(x) dx','∫ₐᵇ f(x) dy','f(b)−f(a)','f(a)−f(b)'],c:0,s:'Area = ∫ₐᵇ y dx = ∫ₐᵇ f(x) dx.'},
  {t:'Area Curve',q:'Area under y=x² from x=0 to x=2:',o:['8/3','4/3','2/3','4'],c:0,s:'∫₀² x² dx = [x³/3]₀² = 8/3.'},
  {t:'Area Circle',q:'Area of circle radius r using integration:',o:['πr²','2πr','πr','2πr²'],c:0,s:'∫₀^{2π}∫₀^r ρ dρ dθ = πr².'},
  {t:'Area Between',q:'Area between y=x² and y=x from x=0 to x=1:',o:['1/6','1/3','1/2','1/4'],c:0,s:'∫₀¹ (x−x²) dx = [x²/2−x³/3]₀¹ = 1/2−1/3 = 1/6.'},
  {t:'Volume',q:'Volume of solid by rotating y=x² (0≤x≤1) about x-axis:',o:['π/5','π/3','π/4','π/6'],c:0,s:'V = π∫₀¹ (x²)² dx = π∫₀¹ x⁴ dx = π/5.'}
];

// Differential Equations
const de = [
  {t:'Order',q:'Order of d²y/dx² + 3(dy/dx) + 2y = 0:',o:['2','1','3','0'],c:0,s:'Highest derivative: d²y/dx² → order 2.'},
  {t:'Degree',q:'Degree of (d²y/dx²)³ + (dy/dx)² + y = 0:',o:['3','2','1','Not defined'],c:0,s:'Polynomial in derivatives: highest power of highest derivative = 3.'},
  {t:'General Solution',q:'General solution of dy/dx = y:',o:['y=Ce^x','y=Ce^{−x}','y=Cx','y=C/x'],c:0,s:'dy/y = dx → ln y = x + C₁ → y = Ce^x.'},
  {t:'Particular',q:'Particular solution of dy/dx = y, y(0)=2:',o:['y=2e^x','y=e^x','y=2e^{−x}','y=2'],c:0,s:'y=Ce^x, y(0)=2 → C=2 → y=2e^x.'},
  {t:'Variables Separable',q:'dy/dx = x/y. Solution:',o:['y²=x²+C','y=x²+C','y²=2x+C','y=2x+C'],c:0,s:'y dy = x dx → y²/2 = x²/2+C → y²=x²+C.'},
  {t:'Linear DE',q:'dy/dx + y = e^x. Integrating factor:',o:['e^x','e^{−x}','x','1/x'],c:0,s:'IF = e^{∫1 dx} = e^x.'},
  {t:'Homogeneous',q:'dy/dx = (x+y)/x is:',o:['Homogeneous','Not homogeneous','Linear','Exact'],c:0,s:'dy/dx = 1 + y/x → function of y/x → homogeneous.'},
  {t:'Growth',q:'Population growth model:',o:['dP/dt = kP','dP/dt = k','dP/dt = P/t','dP/dt = kt'],c:0,s:'Exponential growth: dP/dt = kP.'},
  {t:'Decay',q:'Radioactive decay model:',o:['dN/dt = −kN','dN/dt = kN','dN/dt = k','dN/dt = −k'],c:0,s:'Radioactive decay: dN/dt = −kN.'}
];

// Vector Algebra
const va = [
  {t:'Vector Addition',q:'a+b = b+a shows:',o:['Commutative','Associative','Distributive','Identity'],c:0,s:'Vector addition is commutative: a+b=b+a.'},
  {t:'Scalar Multiplication',q:'k(a+b) = ka + kb shows:',o:['Distributive','Commutative','Associative','Identity'],c:0,s:'Scalar multiplication distributes over vector addition.'},
  {t:'Dot Product',q:'a·b = |a||b|cosθ. If a·b=0 and a,b≠0, then:',o:['θ=90°','θ=0°','θ=180°','θ=45°'],c:0,s:'cosθ=0 ⇒ θ=90° (perpendicular).'},
  {t:'Cross Product',q:'|a×b| = |a||b|sinθ. Direction:',o:['Perpendicular to both a and b','Parallel to a','Parallel to b','Along a+b'],c:0,s:'a×b is perpendicular to both a and b (right-hand rule).'},
  {t:'Anti-commutative',q:'a×b = −b×a shows:',o:['Anti-commutative','Commutative','Associative','Distributive'],c:0,s:'Cross product is anti-commutative: a×b = −b×a.'},
  {t:'Scalar Triple',q:'[a b c] = a·(b×c) represents:',o:['Volume of parallelepiped','Area of parallelogram','Length of vector','Scalar'],c:0,s:'Scalar triple product gives volume of parallelepiped formed by three vectors.'},
  {t:'Coplanar',q:'Three vectors are coplanar if:',o:['a·(b×c)=0','a·(b×c)≠0','a×b=0','a·b=0'],c:0,s:'Coplanar vectors have scalar triple product = 0.'},
  {t:'Unit Vector',q:'Unit vector along a = 3î+4ĵ:',o:['(3î+4ĵ)/5','(3î+4ĵ)/7','(3î+4ĵ)/25','(3î+4ĵ)/12'],c:0,s:'|a|=5 → unit vector = a/|a| = (3î+4ĵ)/5.'},
  {t:'Angle Between',q:'cosθ = (a·b)/(|a||b|) gives:',o:['Angle between a and b','Magnitude of a','Magnitude of b','Dot product'],c:0,s:'Formula for angle between two vectors.'},
  {t:'Projection',q:'Projection of a on b:',o:['a·b/|b|','a·b/|a|','|a×b|/|b|','a·b'],c:0,s:'Projection of a on b = (a·b)/|b|.'}
];

// 3D Geometry
const threed = [
  {t:'Direction Cosines',q:'Direction cosines l,m,n satisfy:',o:['l²+m²+n²=1','l+m+n=1','l²+m²+n²=0','lmn=1'],c:0,s:'cos²α+cos²β+cos²γ=1.'},
  {t:'Direction Ratios',q:'If direction ratios are a,b,c, direction cosines:',o:['a/√(a²+b²+c²), b/√(a²+b²+c²), c/√(a²+b²+c²)','a/(a+b+c), b/(a+b+c), c/(a+b+c)','a,b,c','1/a,1/b,1/c'],c:0,s:'l=a/√(a²+b²+c²), etc.'},
  {t:'Line Equation',q:'Line through (1,2,3) with direction ratios 1,2,3:',o:['(x−1)/1=(y−2)/2=(z−3)/3','(x−1)/2=(y−2)/1=(z−3)/3','x/1=y/2=z/3','None'],c:0,s:'(x−x₁)/a=(y−y₁)/b=(z−z₁)/c.'},
  {t:'Angle Between Lines',q:'cosθ = |a₁a₂+b₁b₂+c₁c₂|/(√(a₁²+b₁²+c₁²)√(a₂²+b₂²+c₂²)):',o:['Angle between two lines','Angle between line and plane','Angle between two planes','None'],c:0,s:'Formula for angle between two lines with direction ratios.'},
  {t:'Plane Equation',q:'Plane through (1,2,3) with normal (1,2,3):',o:['x+2y+3z=14','x+2y+3z=6','x+y+z=6','x+2y+3z=12'],c:0,s:'1(x−1)+2(y−2)+3(z−3)=0 → x+2y+3z=14.'},
  {t:'Distance Point-Plane',q:'Distance of (1,2,3) from plane x+y+z=6:',o:['0','1/√3','2/√3','3/√3'],c:0,s:'|1+2+3−6|/√(1²+1²+1²) = 0/√3 = 0.'}
];

// Linear Programming
const lp = [
  {t:'Objective Function',q:'In LPP, function to be optimized is called:',o:['Objective function','Constraint function','Feasible function','Optimal function'],c:0,s:'Maximize/minimize Z = c₁x₁ + c₂x₂ + ...'},
  {t:'Feasible Region',q:'Feasible region in LPP is:',o:['Convex polygon','Concave polygon','Any polygon','Circle'],c:0,s:'Feasible region defined by linear constraints is convex.'},
  {t:'Corner Point',q:'Optimal solution in LPP occurs at:',o:['Corner point of feasible region','Center of feasible region','Any point','Boundary point'],c:0,s:'Optimal value of objective function occurs at a corner point.'},
  {t:'Graphical',q:'Graphical method is used for LPP with:',o:['Two variables','One variable','Three variables','Many variables'],c:0,s:'Graphical method works for 2-variable LPP.'}
];

// Probability
const pro = [
  {t:'Conditional Probability',q:'P(A|B) =',o:['P(A∩B)/P(B)','P(A∩B)/P(A)','P(A)/P(B)','P(B)/P(A)'],c:0,s:'P(A|B) = P(A∩B)/P(B), P(B)>0.'},
  {t:'Multiplication',q:'P(A∩B) =',o:['P(A)P(B|A)','P(A)+P(B|A)','P(A)−P(B|A)','P(A)/P(B|A)'],c:0,s:'P(A∩B) = P(A)P(B|A) = P(B)P(A|B).'},
  {t:'Independent',q:'A,B independent if:',o:['P(A∩B)=P(A)P(B)','P(A∩B)=P(A)+P(B)','P(A|B)=P(A)+P(B)','P(A|B)=0'],c:0,s:'Independence ⇔ P(A∩B)=P(A)P(B).'},
  {t:'Bayes',q:'Bayes theorem: P(A|B) =',o:['P(B|A)P(A)/P(B)','P(A|B)P(B)/P(A)','P(A)P(B)/P(A|B)','P(A)P(B)/P(B|A)'],c:0,s:'P(A|B) = P(B|A)P(A)/P(B).'},
  {t:'Random Variable',q:'Random variable is:',o:['Real-valued function on sample space','Probability','Event','Sample space'],c:0,s:'X: S → R assigns real number to each outcome.'},
  {t:'Mean',q:'E(X) = Σ xᵢ P(xᵢ) for:',o:['Discrete random variable','Continuous random variable','Both','Neither'],c:0,s:'For discrete X: E(X) = Σ x P(X=x).'},
  {t:'Variance',q:'Var(X) =',o:['E(X²)−[E(X)]²','E(X)−[E(X)]²','E(X²)+[E(X)]²','[E(X)]²−E(X²)'],c:0,s:'Var(X) = E[(X−μ)²] = E(X²)−μ².'},
  {t:'Binomial',q:'X ~ B(n,p). Mean =',o:['np','npq','n/p','p/n'],c:0,s:'Mean = np, Variance = npq (q=1−p).'},
  {t:'Poisson',q:'Poisson distribution parameter λ. Mean = Variance =',o:['λ','λ²','1/λ','√λ'],c:0,s:'Mean = λ, Variance = λ.'},
  {t:'Normal',q:'Standard normal variate Z =',o:['(X−μ)/σ','(X−σ)/μ','X/σ','μ/σ'],c:0,s:'Z = (X−μ)/σ ~ N(0,1).'}
];

const allChapters = [
  {name:'Relations and Functions', arr:raf},
  {name:'Inverse Trigonometric Functions', arr:itf},
  {name:'Matrices', arr:mat},
  {name:'Determinants', arr:det},
  {name:'Continuity and Differentiability', arr:cd},
  {name:'Application of Derivatives', arr:ad},
  {name:'Integrals', arr:intg},
  {name:'Application of Integrals', arr:ai},
  {name:'Differential Equations', arr:de},
  {name:'Vector Algebra', arr:va},
  {name:'Three Dimensional Geometry', arr:threed},
  {name:'Linear Programming', arr:lp},
  {name:'Probability', arr:pro}
];

let qIdx = CURRENT;
for (const ch of allChapters) {
  for (const item of ch.arr) {
    if (qIdx >= TARGET) break;
    const id = `MATH-12-NEW-GEN-${qNum(qIdx)}`;
    QUESTIONS.push({
      id, subject:'Mathematics', class:'Class 12', chapter:ch.name, topic:item.t,
      difficulty:['Easy','Medium','Hard'][qIdx%3], type:'single_correct',
      questionText:item.q, questionImage:null,
      options:item.o.map((t,i)=>({id:String.fromCharCode(65+i),text:t,image:null})),
      correctOptionIds:[String.fromCharCode(65+item.c)], numericalAnswer:null,
      solutionText:item.s, solutionImage:null,
      marks:{correct:4,incorrect:-1,unanswered:0,scoringRule:'all_or_nothing'},
      tags:[item.t,'Class 12','mathematics'],
      enabled:true,
      source:{exam:'Original Practice',year:null,session:'Class 12',questionNumber:null,sourceLabel:'Original practice question'}
    });
    qIdx++;
  }
  if (qIdx >= TARGET) break;
}

console.log(`Generated ${QUESTIONS.length} questions (need ${NEEDED})`);

// Format as q() calls for insertion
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

console.log('\n--- INSERTION TEXT (copy into file before window.__JEE_CLASS12_ADDITIONAL_MATHEMATICS__ = QS;) ---\n');
console.log(insertText);
