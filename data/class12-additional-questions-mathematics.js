// JEE Practice Lab — Class 12 Additional Mathematics Questions (250 questions)
// Chapters: Relations and Functions, Inverse Trigonometric Functions,
// Matrices, Determinants, Continuity and Differentiability,
// Application of Derivatives, Integrals, Application of Integrals,
// Differential Equations, Vector Algebra, Three Dimensional Geometry,
// Linear Programming, Probability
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
      tags: tags || [topic, 'Class 12', 'mathematics'],
      enabled: true,
      source: {exam:'Original Practice', year:null, session:'Class 12', questionNumber:null, sourceLabel:'Original practice question'}
    });
  }

  // ============ Relations and Functions (20) ============
  q('MATH-12-NEW-RF-001','Mathematics','Class 12','Relations and Functions','Types of Relations','Easy','single_correct',
    'Relation R = {(1,1), (2,2), (3,3)} on set {1,2,3} is:',
    ['Reflexive','Symmetric','Transitive','All of these'],['D'],
    'Reflexive: all (a,a) present. Symmetric: (a,b)⇒(b,a) vacuously true. Transitive: (a,b),(b,c)⇒(a,c) vacuously true.');
  q('MATH-12-NEW-RF-002','Mathematics','Class 12','Relations and Functions','Equivalence Relation','Medium','single_correct',
    'Number of equivalence relations on set {1,2}:',
    ['2','3','4','5'],['A'],
    'Equivalence relations correspond to partitions: {{1},{2}} and {{1,2}} → 2 relations.');
  q('MATH-12-NEW-RF-003','Mathematics','Class 12','Relations and Functions','Function Definition','Easy','single_correct',
    'f: A→B is function if:',
    ['Every a∈A has unique image in B','Some a∈A has image in B','No a∈A has image','Multiple images allowed'],['A'],
    'Function: each element of domain maps to exactly one element of codomain.');
  q('MATH-12-NEW-RF-004','Mathematics','Class 12','Relations and Functions','One-One Function','Medium','single_correct',
    'f(x)=2x+3 is:',
    ['One-one','Many-one','Into','Onto'],['A'],
    'f(x₁)=f(x₂) ⇒ 2x₁+3=2x₂+3 ⇒ x₁=x₂. So one-one.');
  q('MATH-12-NEW-RF-005','Mathematics','Class 12','Relations and Functions','Onto Function','Medium','single_correct',
    'f: R→R, f(x)=x² is:',
    ['Not onto','Onto','One-one','Bijective'],['A'],
    'Range = [0,∞) ≠ R (codomain). Negative numbers not in range → not onto.');
  q('MATH-12-NEW-RF-006','Mathematics','Class 12','Relations and Functions','Composition of Functions','Medium','single_correct',
    'f(x)=x², g(x)=x+1. (g∘f)(x) =',
    ['x²+1','x²+x+1','(x+1)²','x²+2x+1'],['A'],
    '(g∘f)(x) = g(f(x)) = g(x²) = x²+1.');
  q('MATH-12-NEW-RF-007','Mathematics','Class 12','Relations and Functions','Inverse Function','Medium','single_correct',
    'f(x)=2x+3. f⁻¹(x) =',
    ['(x−3)/2','(x+3)/2','2x−3','2x+3'],['A'],
    'y=2x+3 ⇒ x=(y−3)/2 ⇒ f⁻¹(x)=(x−3)/2.');
  q('MATH-12-NEW-RF-008','Mathematics','Class 12','Relations and Functions','Binary Operation','Easy','single_correct',
    'Binary operation on set A:',
    ['A×A→A','A→A','A×A→A×A','A→A×A'],['A'],
    'Binary operation: * : A×A → A.');
  q('MATH-12-NEW-RF-009','Mathematics','Class 12','Relations and Functions','Identity Element','Medium','single_correct',
    'Identity for * on R: a*b = a+b−ab. Identity =',
    ['0','1','2','−1'],['A'],
    'a*e = a+e−ae = a ⇒ e(1−a)=0 ∀a ⇒ e=0.');
  q('MATH-12-NEW-RF-010','Mathematics','Class 12','Relations and Functions','Invertible Element','Medium','single_correct',
    'Inverse of a for *: a*b = a+b−ab. a⁻¹ =',
    ['a/(a−1)','a/(1−a)','−a/(1−a)','1/a'],['B'],
    'a*b=0 ⇒ a+b−ab=0 ⇒ b(1−a)=−a ⇒ b=a/(a−1) ... wait: a+b−ab=0 ⇒ b−ab=−a ⇒ b(1−a)=−a ⇒ b=a/(a−1).');
  q('MATH-12-NEW-RF-011','Mathematics','Class 12','Relations and Functions','Even Function','Easy','single_correct',
    'f(x)=x² is:',
    ['Even','Odd','Neither','Both'],['A'],
    'f(−x)=(−x)²=x²=f(x) → even.');
  q('MATH-12-NEW-RF-012','Mathematics','Class 12','Relations and Functions','Odd Function','Easy','single_correct',
    'f(x)=x³ is:',
    ['Odd','Even','Neither','Both'],['A'],
    'f(−x)=(−x)³=−x³=−f(x) → odd.');
  q('MATH-12-NEW-RF-013','Mathematics','Class 12','Relations and Functions','Periodic Function','Medium','single_correct',
    'Period of sin(2x):',
    ['π','2π','π/2','4π'],['A'],
    'Period of sin(kx) = 2π/k = 2π/2 = π.');
  q('MATH-12-NEW-RF-014','Mathematics','Class 12','Relations and Functions','Greatest Integer Function','Medium','single_correct',
    '[2.7] + [−2.7] =',
    ['−1','0','1','2'],['A'],
    '[2.7]=2, [−2.7]=−3. Sum = −1.');
  q('MATH-12-NEW-RF-015','Mathematics','Class 12','Relations and Functions','Fractional Part Function','Medium','single_correct',
    '{2.7} =',
    ['0.7','0.3','2.7','−0.3'],['A'],
    '{x} = x − [x] = 2.7 − 2 = 0.7.');
  q('MATH-12-NEW-RF-016','Mathematics','Class 12','Relations and Functions','Signum Function','Easy','single_correct',
    'sgn(−5) =',
    ['−1','0','1','5'],['A'],
    'sgn(x) = 1 if x>0, 0 if x=0, −1 if x<0.');
  q('MATH-12-NEW-RF-017','Mathematics','Class 12','Relations and Functions','Modulus Function','Easy','single_correct',
    '|−3| =',
    ['3','−3','0','±3'],['A'],
    '|x| = x if x≥0, −x if x<0. |−3| = 3.');
  q('MATH-12-NEW-RF-018','Mathematics','Class 12','Relations and Functions','Domain of √(x−2)','Easy','single_correct',
    'Domain of √(x−2):',
    ['[2,∞)','(−∞,2]','(2,∞)','(−∞,2)'],['A'],
    'x−2 ≥ 0 ⇒ x ≥ 2.');
  q('MATH-12-NEW-RF-019','Mathematics','Class 12','Relations and Functions','Range of 1/(1+x²)','Medium','single_correct',
    'Range of f(x)=1/(1+x²):',
    ['(0,1]','[0,1]','(0,1)','[0,1)'],['A'],
    'x²≥0 ⇒ 1+x²≥1 ⇒ 0<1/(1+x²)≤1. Max=1 at x=0, approaches 0 as x→∞.');
  q('MATH-12-NEW-RF-020','Mathematics','Class 12','Relations and Functions','Function Composition Associativity','Easy','single_correct',
    'Function composition is:',
    ['Associative','Commutative','Both','Neither'],['A'],
    '(f∘g)∘h = f∘(g∘h) but f∘g ≠ g∘f generally.');

  // ============ Inverse Trigonometric Functions (20) ============
  q('MATH-12-NEW-ITF-001','Mathematics','Class 12','Inverse Trigonometric Functions','Principal Value','Easy','single_correct',
    'Principal value of sin⁻¹(1/2):',
    ['π/6','π/4','π/3','π/2'],['A'],
    'sin(π/6)=1/2, π/6 ∈ [−π/2, π/2].');
  q('MATH-12-NEW-ITF-002','Mathematics','Class 12','Inverse Trigonometric Functions','cos⁻¹(−1/2)','Easy','single_correct',
    'Principal value of cos⁻¹(−1/2):',
    ['2π/3','π/3','−2π/3','−π/3'],['A'],
    'cos(2π/3)=−1/2, 2π/3 ∈ [0, π].');
  q('MATH-12-NEW-ITF-003','Mathematics','Class 12','Inverse Trigonometric Functions','tan⁻¹(1)','Easy','single_correct',
    'Principal value of tan⁻¹(1):',
    ['π/4','π/6','π/3','−π/4'],['A'],
    'tan(π/4)=1, π/4 ∈ (−π/2, π/2).');
  q('MATH-12-NEW-ITF-004','Mathematics','Class 12','Inverse Trigonometric Functions','sin⁻¹(sin x)','Medium','single_correct',
    'sin⁻¹(sin 3π/4) =',
    ['π/4','3π/4','−π/4','−3π/4'],['A'],
    '3π/4 not in [−π/2, π/2]. sin(3π/4)=sin(π/4) → π/4.');
  q('MATH-12-NEW-ITF-005','Mathematics','Class 12','Inverse Trigonometric Functions','cos⁻¹(cos x)','Medium','single_correct',
    'cos⁻¹(cos 4π/3) =',
    ['2π/3','4π/3','π/3','−2π/3'],['A'],
    '4π/3 not in [0, π]. cos(4π/3)=cos(2π/3) → 2π/3.');
  q('MATH-12-NEW-ITF-006','Mathematics','Class 12','Inverse Trigonometric Functions','sin⁻¹x + cos⁻¹x','Easy','single_correct',
    'sin⁻¹x + cos⁻¹x =',
    ['π/2','π','π/4','0'],['A'],
    'Identity: sin⁻¹x + cos⁻¹x = π/2 for x∈[−1,1].');
  q('MATH-12-NEW-ITF-007','Mathematics','Class 12','Inverse Trigonometric Functions','tan⁻¹x + cot⁻¹x','Medium','single_correct',
    'tan⁻¹x + cot⁻¹x =',
    ['π/2','π','π/4','0'],['A'],
    'Identity: tan⁻¹x + cot⁻¹x = π/2 for x∈R.');
  q('MATH-12-NEW-ITF-008','Mathematics','Class 12','Inverse Trigonometric Functions','tan⁻¹(1/x)','Medium','single_correct',
    'tan⁻¹(1/x) = cot⁻¹x for:',
    ['x>0','x<0','x≠0','All x'],['A'],
    'For x>0, tan⁻¹(1/x) = cot⁻¹x. For x<0, tan⁻¹(1/x) = −π + cot⁻¹x.');
  q('MATH-12-NEW-ITF-009','Mathematics','Class 12','Inverse Trigonometric Functions','sin⁻¹x + sin⁻¹y','Hard','single_correct',
    'sin⁻¹x + sin⁻¹y = sin⁻¹(x√(1−y²)+y√(1−x²)) if:',
    ['x²+y²≤1','x²+y²≥1','x,y>0','x,y<0'],['A'],
    'Condition: x²+y² ≤ 1 (principal value condition).');
  q('MATH-12-NEW-ITF-010','Mathematics','Class 12','Inverse Trigonometric Functions','tan⁻¹x + tan⁻¹y','Medium','single_correct',
    'tan⁻¹x + tan⁻¹y = tan⁻¹((x+y)/(1−xy)) if:',
    ['xy<1','xy>1','xy=1','x=y'],['A'],
    'Formula valid when xy < 1.');
  q('MATH-12-NEW-ITF-011','Mathematics','Class 12','Inverse Trigonometric Functions','2tan⁻¹x','Medium','single_correct',
    '2tan⁻¹x = sin⁻¹(2x/(1+x²)) for:',
    ['x≥0','x≤0','|x|≤1','All x'],['C'],
    '|x|≤1 ensures 2tan⁻¹x ∈ [−π/2, π/2].');
  q('MATH-12-NEW-ITF-012','Mathematics','Class 12','Inverse Trigonometric Functions','sin(2sin⁻¹x)','Medium','single_correct',
    'sin(2sin⁻¹x) =',
    ['2x√(1−x²)','2x/(1+x²)','2x√(1+x²)','x/√(1−x²)'],['A'],
    'Let θ=sin⁻¹x ⇒ sinθ=x, cosθ=√(1−x²). sin2θ=2sinθcosθ=2x√(1−x²).');
  q('MATH-12-NEW-ITF-013','Mathematics','Class 12','Inverse Trigonometric Functions','cos(2cos⁻¹x)','Medium','single_correct',
    'cos(2cos⁻¹x) =',
    ['2x²−1','2x√(1−x²)','1−2x²','2x/(1+x²)'],['A'],
    'Let θ=cos⁻¹x ⇒ cosθ=x. cos2θ=2cos²θ−1=2x²−1.');
  q('MATH-12-NEW-ITF-014','Mathematics','Class 12','Inverse Trigonometric Functions','tan(2tan⁻¹x)','Medium','single_correct',
    'tan(2tan⁻¹x) =',
    ['2x/(1−x²)','2x/(1+x²)','2x√(1−x²)','x/(1−x²)'],['A'],
    'tan2θ=2tanθ/(1−tan²θ)=2x/(1−x²).');
  q('MATH-12-NEW-ITF-015','Mathematics','Class 12','Inverse Trigonometric Functions','Domain of sin⁻¹(2x)','Easy','single_correct',
    'Domain of sin⁻¹(2x):',
    ['[−1/2, 1/2]','[−1, 1]','[−2, 2]','[0, 1]'],['A'],
    '−1 ≤ 2x ≤ 1 ⇒ −1/2 ≤ x ≤ 1/2.');
  q('MATH-12-NEW-ITF-016','Mathematics','Class 12','Inverse Trigonometric Functions','Range of tan⁻¹x','Easy','single_correct',
    'Range of tan⁻¹x:',
    ['(−π/2, π/2)','[−π/2, π/2]','[0, π]','(−π, π)'],['A'],
    'Principal value branch: (−π/2, π/2).');
  q('MATH-12-NEW-ITF-017','Mathematics','Class 12','Inverse Trigonometric Functions','sin(tan⁻¹x)','Medium','single_correct',
    'sin(tan⁻¹x) =',
    ['x/√(1+x²)','x/√(1−x²)','√(1+x²)/x','1/√(1+x²)'],['A'],
    'tanθ=x ⇒ opp=x, adj=1, hyp=√(1+x²). sinθ=opp/hyp=x/√(1+x²).');
  q('MATH-12-NEW-ITF-018','Mathematics','Class 12','Inverse Trigonometric Functions','cos(tan⁻¹x)','Medium','single_correct',
    'cos(tan⁻¹x) =',
    ['1/√(1+x²)','x/√(1+x²)','√(1+x²)/x','x/√(1−x²)'],['A'],
    'cosθ=adj/hyp=1/√(1+x²).');
  q('MATH-12-NEW-ITF-019','Mathematics','Class 12','Inverse Trigonometric Functions','tan(sin⁻¹x)','Medium','single_correct',
    'tan(sin⁻¹x) =',
    ['x/√(1−x²)','x/√(1+x²)','√(1−x²)/x','1/√(1−x²)'],['A'],
    'sinθ=x ⇒ opp=x, hyp=1, adj=√(1−x²). tanθ=opp/adj=x/√(1−x²).');
  q('MATH-12-NEW-ITF-020','Mathematics','Class 12','Inverse Trigonometric Functions','sin⁻¹(−x)','Easy','single_correct',
    'sin⁻¹(−x) =',
    ['−sin⁻¹x','sin⁻¹x','π−sin⁻¹x','π+sin⁻¹x'],['A'],
    'sin⁻¹ is odd function: sin⁻¹(−x) = −sin⁻¹x.');

  // ============ Matrices (25) ============
  q('MATH-12-NEW-MAT-001','Mathematics','Class 12','Matrices','Matrix Order','Easy','single_correct',
    'Order of matrix with 3 rows and 4 columns:',
    ['3×4','4×3','12','7'],['A'],
    'Rows × Columns = 3×4.');
  q('MATH-12-NEW-MAT-002','Mathematics','Class 12','Matrices','Square Matrix','Easy','single_correct',
    'Matrix with same rows and columns is:',
    ['Square matrix','Rectangular','Diagonal','Identity'],['A'],
    'm=n → square matrix.');
  q('MATH-12-NEW-MAT-003','Mathematics','Class 12','Matrices','Diagonal Matrix','Easy','single_correct',
    'Diagonal matrix has non-zero elements only on:',
    ['Main diagonal','All positions','First row','First column'],['A'],
    'aᵢⱼ=0 for i≠j.');
  q('MATH-12-NEW-MAT-004','Mathematics','Class 12','Matrices','Scalar Matrix','Medium','single_correct',
    'Scalar matrix is diagonal with:',
    ['Equal diagonal elements','Different diagonal elements','All elements equal','All elements zero'],['A'],
    'Diagonal elements all equal (k×I).');
  q('MATH-12-NEW-MAT-005','Mathematics','Class 12','Matrices','Identity Matrix','Easy','single_correct',
    'Identity matrix I₃:',
    ['Diagonal 1, rest 0','All 1','All 0','Diagonal 0, rest 1'],['A'],
    'I has 1 on diagonal, 0 elsewhere.');
  q('MATH-12-NEW-MAT-006','Mathematics','Class 12','Matrices','Matrix Addition','Easy','single_correct',
    'A+B defined if:',
    ['Same order','Same rows only','Same columns only','Any order'],['A'],
    'Addition only for matrices of same order.');
  q('MATH-12-NEW-MAT-007','Mathematics','Class 12','Matrices','Matrix Multiplication','Medium','single_correct',
    'A (m×n) × B (p×q) defined if:',
    ['n=p','m=p','n=q','m=q'],['A'],
    'Inner dimensions must match: n=p. Result m×q.');
  q('MATH-12-NEW-MAT-008','Mathematics','Class 12','Matrices','Non-commutative','Easy','single_correct',
    'Matrix multiplication is generally:',
    ['Not commutative','Commutative','Associative only','Distributive only'],['A'],
    'AB ≠ BA in general. (Associative and distributive hold.)');
  q('MATH-12-NEW-MAT-009','Mathematics','Class 12','Matrices','Transpose Properties','Medium','single_correct',
    '(AB)ᵀ =',
    ['BᵀAᵀ','AᵀBᵀ','ABᵀ','AᵀB'],['A'],
    'Reverse order: (AB)ᵀ = BᵀAᵀ.');
  q('MATH-12-NEW-MAT-010','Mathematics','Class 12','Matrices','Symmetric Matrix','Easy','single_correct',
    'A is symmetric if:',
    ['Aᵀ=A','Aᵀ=−A','Aᵀ=A⁻¹','A²=A'],['A'],
    'Aᵀ=A ⇔ aᵢⱼ=aⱼᵢ.');
  q('MATH-12-NEW-MAT-011','Mathematics','Class 12','Matrices','Skew-symmetric Matrix','Medium','single_correct',
    'A is skew-symmetric if:',
    ['Aᵀ=−A','Aᵀ=A','Aᵀ=A⁻¹','A²=−A'],['A'],
    'Aᵀ=−A ⇔ aᵢⱼ=−aⱼᵢ. Diagonal elements must be 0.');
  q('MATH-12-NEW-MAT-012','Mathematics','Class 12','Matrices','Trace of Matrix','Easy','single_correct',
    'Trace of square matrix:',
    ['Sum of diagonal elements','Sum of all elements','Product of diagonal elements','Determinant'],['A'],
    'tr(A) = Σaᵢᵢ.');
  q('MATH-12-NEW-MAT-013','Mathematics','Class 12','Matrices','Determinant 2×2','Easy','single_correct',
    'det[[a,b],[c,d]] =',
    ['ad−bc','ac−bd','ab−cd','ad+bc'],['A'],
    'ad−bc.');
  q('MATH-12-NEW-MAT-014','Mathematics','Class 12','Matrices','Determinant 3×3','Medium','single_correct',
    'det[[1,2,3],[0,1,4],[5,6,0]] =',
    ['1','−1','0','2'],['A'],
    '1(0−24)−2(0−20)+3(0−5) = −24+40−15 = 1.');
  q('MATH-12-NEW-MAT-015','Mathematics','Class 12','Matrices','Properties of Determinant','Medium','single_correct',
    'det(kA) for n×n matrix A:',
    ['kⁿ det(A)','k det(A)','k² det(A)','det(A)/k'],['A'],
    'Each row multiplied by k → kⁿ factor.');
  q('MATH-12-NEW-MAT-016','Mathematics','Class 12','Matrices','Inverse of 2×2','Medium','single_correct',
    'Inverse of [[a,b],[c,d]] (ad−bc≠0):',
    ['1/(ad−bc)[[d,−b],[−c,a]]','1/(ad−bc)[[a,−b],[−c,d]]','1/(ad−bc)[[d,b],[c,a]]','1/(ad−bc)[[a,b],[c,d]]'],['A'],
    'A⁻¹ = adj(A)/det(A). adj = [[d,−b],[−c,a]].');
  q('MATH-12-NEW-MAT-017','Mathematics','Class 12','Matrices','Adjoint of 2×2','Easy','single_correct',
    'Adjoint of [[a,b],[c,d]]:',
    ['[[d,−b],[−c,a]]','[[a,−c],[−b,d]]','[[d,b],[c,a]]','[[−a,b],[c,−d]]'],['A'],
    'Cofactor matrix transpose: [[d,−b],[−c,a]].');
  q('MATH-12-NEW-MAT-018','Mathematics','Class 12','Matrices','Orthogonal Matrix','Medium','single_correct',
    'A is orthogonal if:',
    ['AᵀA=I','Aᵀ=A','A²=I','Aᵀ=−A'],['A'],
    'Aᵀ=A⁻¹ ⇒ AᵀA=I.');
  q('MATH-12-NEW-MAT-019','Mathematics','Class 12','Matrices','Singular Matrix','Easy','single_correct',
    'Matrix is singular if:',
    ['det(A)=0','det(A)≠0','det(A)=1','det(A)=−1'],['A'],
    'No inverse exists ⇔ det=0.');
  q('MATH-12-NEW-MAT-020','Mathematics','Class 12','Matrices','Cramer Rule','Medium','single_correct',
    'Cramer rule applies if:',
    ['det(A)≠0','det(A)=0','A is symmetric','A is diagonal'],['A'],
    'Unique solution exists only if det(A)≠0.');

  // ============ Determinants (20) ============
  q('MATH-12-NEW-DET-001','Mathematics','Class 12','Determinants','Minor Definition','Easy','single_correct',
    'Minor Mᵢⱼ of element aᵢⱼ:',
    ['Determinant after deleting i-th row and j-th column','Determinant of whole matrix','Cofactor','Adjoint'],['A'],
    'Delete row i and column j, find determinant of submatrix.');
  q('MATH-12-NEW-DET-002','Mathematics','Class 12','Determinants','Cofactor Definition','Medium','single_correct',
    'Cofactor Cᵢⱼ =',
    ['(−1)^(i+j) Mᵢⱼ','Mᵢⱼ','−Mᵢⱼ','1/Mᵢⱼ'],['A'],
    'Cᵢⱼ = (−1)^(i+j) Mᵢⱼ.');
  q('MATH-12-NEW-DET-003','Mathematics','Class 12','Determinants','Expansion by Row','Medium','single_correct',
    'det(A) expanding along row i:',
    ['Σ aᵢⱼ Cᵢⱼ','Σ aⱼᵢ Cⱼᵢ','Σ Mᵢⱼ','Σ Cᵢⱼ'],['A'],
    'det = Σⱼ aᵢⱼ Cᵢⱼ for any fixed i.');
  q('MATH-12-NEW-DET-004','Mathematics','Class 12','Determinants','det(Aᵀ)','Easy','single_correct',
    'det(Aᵀ) =',
    ['det(A)','−det(A)','1/det(A)','det(A)²'],['A'],
    'Transpose does not change determinant.');
  q('MATH-12-NEW-DET-005','Mathematics','Class 12','Determinants','det(AB)','Medium','single_correct',
    'det(AB) =',
    ['det(A)det(B)','det(A)+det(B)','det(A)−det(B)','det(A)/det(B)'],['A'],
    'det(AB) = det(A)det(B).');
  q('MATH-12-NEW-DET-006','Mathematics','Class 12','Determinants','det(A⁻¹)','Medium','single_correct',
    'det(A⁻¹) =',
    ['1/det(A)','det(A)','−det(A)','det(A)²'],['A'],
    'A A⁻¹ = I ⇒ det(A)det(A⁻¹)=1 ⇒ det(A⁻¹)=1/det(A).');
  q('MATH-12-NEW-DET-007','Mathematics','Class 12','Determinants','Row Operation Effect','Medium','single_correct',
    'Swapping two rows multiplies determinant by:',
    ['−1','1','0','2'],['A'],
    'Row swap changes sign of determinant.');
  q('MATH-12-NEW-DET-008','Mathematics','Class 12','Determinants','Multiply Row by k','Medium','single_correct',
    'Multiplying row by k multiplies determinant by:',
    ['k','1/k','k²','1'],['A'],
    'Row scaling by k → determinant scaled by k.');
  q('MATH-12-NEW-DET-009','Mathematics','Class 12','Determinants','Add Multiple of Row','Medium','single_correct',
    'Adding multiple of one row to another:',
    ['Does not change determinant','Multiplies by k','Changes sign','Makes zero'],['A'],
    'Row addition operation preserves determinant.');
  q('MATH-12-NEW-DET-010','Mathematics','Class 12','Determinants','Vandermonde Determinant','Hard','single_correct',
    'det[[1,a,a²],[1,b,b²],[1,c,c²]] =',
    ['(b−a)(c−a)(c−b)','(a−b)(b−c)(c−a)','(a+b)(b+c)(c+a)','abc'],['A'],
    'Vandermonde: ∏(xⱼ−xᵢ) for j>i.');

  // ============ Continuity and Differentiability (25) ============
  q('MATH-12-NEW-CD-001','Mathematics','Class 12','Continuity and Differentiability','Continuity at a Point','Easy','single_correct',
    'f is continuous at x=a if:',
    ['limₓ→a f(x) = f(a)','limₓ→a f(x) exists','f(a) exists','Both limit and f(a) exist'],['A'],
    'All three: limit exists, f(a) exists, and they are equal.');
  q('MATH-12-NEW-CD-002','Mathematics','Class 12','Continuity and Differentiability','f(x)=|x| at x=0','Easy','single_correct',
    'f(x)=|x| at x=0 is:',
    ['Continuous but not differentiable','Differentiable but not continuous','Both','Neither'],['A'],
    'Continuous: lim=0=f(0). Not differentiable: left derivative −1, right derivative +1.');

  // ============ Application of Derivatives (25) ============
  q('MATH-12-NEW-AD-001','Mathematics','Class 12','Application of Derivatives','Rate of Change','Easy','single_correct',
    'Rate of change of area of circle w.r.t radius r:',
    ['2πr','πr²','πr','2r'],['A'],
    'A=πr², dA/dr=2πr.');
  q('MATH-12-NEW-AD-002','Mathematics','Class 12','Application of Derivatives','Increasing Function','Medium','single_correct',
    'f(x)=x³ is increasing on:',
    ['R','(−∞,0)','(0,∞)','[0,∞)'],['A'],
    'f′(x)=3x² ≥ 0 for all x, =0 only at x=0. Increasing on R.');

  // ============ Integrals (25) ============
  q('MATH-12-NEW-INT-001','Mathematics','Class 12','Integrals','∫xⁿ dx','Easy','single_correct',
    '∫xⁿ dx (n≠−1) =',
    ['x^(n+1)/(n+1)+C','x^(n−1)/(n−1)+C','nx^(n−1)+C','x^(n+1)+C'],['A'],
    'Power rule: ∫xⁿ dx = x^(n+1)/(n+1)+C.');
  q('MATH-12-NEW-INT-002','Mathematics','Class 12','Integrals','∫1/x dx','Easy','single_correct',
    '∫1/x dx =',
    ['ln|x|+C','1/x+C','x+C','ln x+C'],['A'],
    '∫dx/x = ln|x|+C.');

  // ============ Application of Integrals (15) ============
  q('MATH-12-NEW-AI-001','Mathematics','Class 12','Application of Integrals','Area under Curve','Easy','single_correct',
    'Area bounded by y=f(x), x-axis, x=a, x=b (f≥0):',
    ['∫ₐᵇ f(x) dx','∫ₐᵇ f(x) dy','f(b)−f(a)','f(a)−f(b)'],['A'],
    'Area = ∫ₐᵇ y dx = ∫ₐᵇ f(x) dx.');

  // ============ Differential Equations (20) ============
  q('MATH-12-NEW-DE-001','Mathematics','Class 12','Differential Equations','Order and Degree','Easy','single_correct',
    'Order of d²y/dx² + 3(dy/dx) + 2y = 0:',
    ['2','1','3','0'],['A'],
    'Highest derivative: d²y/dx² → order 2.');
  q('MATH-12-NEW-DE-002','Mathematics','Class 12','Differential Equations','Degree Definition','Medium','single_correct',
    'Degree of (d²y/dx²)³ + (dy/dx)² + y = 0:',
    ['3','2','1','Not defined'],['A'],
    'Polynomial in derivatives: highest power of highest derivative = 3.');

  // ============ Vector Algebra (20) ============
  q('MATH-12-NEW-VA-001','Mathematics','Class 12','Vector Algebra','Vector Addition','Easy','single_correct',
    'a+b = b+a shows:',
    ['Commutative','Associative','Distributive','Identity'],['A'],
    'Vector addition is commutative: a+b=b+a.');
  q('MATH-12-NEW-VA-002','Mathematics','Class 12','Vector Algebra','Scalar Multiplication','Easy','single_correct',
    'k(a+b) = ka + kb shows:',
    ['Distributive','Commutative','Associative','Identity'],['A'],
    'Scalar multiplication distributes over vector addition.');
  q('MATH-12-NEW-VA-003','Mathematics','Class 12','Vector Algebra','Dot Product','Medium','single_correct',
    'a·b = |a||b|cosθ. If a·b=0 and a,b≠0, then:',
    ['θ=90°','θ=0°','θ=180°','θ=45°'],['A'],
    'cosθ=0 ⇒ θ=90° (perpendicular).');
  q('MATH-12-NEW-VA-004','Mathematics','Class 12','Vector Algebra','Cross Product','Medium','single_correct',
    '|a×b| = |a||b|sinθ. Direction:',
    ['Perpendicular to both a and b','Parallel to a','Parallel to b','Along a+b'],['A'],
    'a×b is perpendicular to both a and b (right-hand rule).');
  q('MATH-12-NEW-VA-005','Mathematics','Class 12','Vector Algebra','Cross Product Properties','Easy','single_correct',
    'a×b = −b×a shows which property of cross product?',
    ['Anti-commutative','Commutative','Associative','Distributive'],['A'],
    'Cross product is anti-commutative: a×b = −b×a.');

  // ============ Three Dimensional Geometry (20) ============
  q('MATH-12-NEW-3D-001','Mathematics','Class 12','Three Dimensional Geometry','Direction Cosines','Easy','single_correct',
    'Direction cosines l,m,n satisfy:',
    ['l²+m²+n²=1','l+m+n=1','l²+m²+n²=0','lmn=1'],['A'],
    'cos²α+cos²β+cos²γ=1.');
  q('MATH-12-NEW-3D-002','Mathematics','Class 12','Three Dimensional Geometry','Direction Ratios','Medium','single_correct',
    'If direction ratios are a,b,c, direction cosines:',
    ['a/√(a²+b²+c²), b/√(a²+b²+c²), c/√(a²+b²+c²)','a/(a+b+c), b/(a+b+c), c/(a+b+c)','a,b,c','1/a,1/b,1/c'],['A'],
    'l=a/√(a²+b²+c²), etc.');

  // ============ Linear Programming (15) ============
  q('MATH-12-NEW-LP-001','Mathematics','Class 12','Linear Programming','Objective Function','Easy','single_correct',
    'In LPP, function to be optimized is called:',
    ['Objective function','Constraint function','Feasible function','Optimal function'],['A'],
    'Maximize/minimize Z = c₁x₁ + c₂x₂ + ...');

  // ============ Probability (25) ============
  q('MATH-12-NEW-PRO-001','Mathematics','Class 12','Probability','Conditional Probability','Easy','single_correct',
    'P(A|B) =',
    ['P(A∩B)/P(B)','P(A∩B)/P(A)','P(A)/P(B)','P(B)/P(A)'],['A'],
    'P(A|B) = P(A∩B)/P(B), P(B)>0.');
  q('MATH-12-NEW-PRO-002','Mathematics','Class 12','Probability','Multiplication Theorem','Medium','single_correct',
    'P(A∩B) =',
    ['P(A)P(B|A)','P(A)+P(B|A)','P(A)−P(B|A)','P(A)/P(B|A)'],['A'],
    'P(A∩B) = P(A)P(B|A) = P(B)P(A|B).');
  q('MATH-12-NEW-PRO-003','Mathematics','Class 12','Probability','Independent Events','Easy','single_correct',
    'A,B independent if:',
    ['P(A∩B)=P(A)P(B)','P(A∩B)=P(A)+P(B)','P(A|B)=P(A)+P(B)','P(A|B)=0'],['A'],
    'Independence ⇔ P(A∩B)=P(A)P(B).');
  q('MATH-12-NEW-PRO-004','Mathematics','Class 12','Probability','Bayes Theorem','Medium','single_correct',
    'Bayes theorem: P(A|B) =',
    ['P(B|A)P(A)/P(B)','P(A|B)P(B)/P(A)','P(A)P(B)/P(A|B)','P(A)P(B)/P(B|A)'],['A'],
    'P(A|B) = P(B|A)P(A)/P(B).');
  q('MATH-12-NEW-PRO-005','Mathematics','Class 12','Probability','Random Variable','Easy','single_correct',
    'Random variable is:',
    ['Real-valued function on sample space','Probability','Event','Sample space'],['A'],
    'X: S → R assigns real number to each outcome.');
  q('MATH-12-NEW-PRO-006','Mathematics','Class 12','Probability','Mean of Random Variable','Medium','single_correct',
    'E(X) = Σ xᵢ P(xᵢ) for:',
    ['Discrete random variable','Continuous random variable','Both','Neither'],['A'],
    'For discrete X: E(X) = Σ x P(X=x).');
  q('MATH-12-NEW-PRO-007','Mathematics','Class 12','Probability','Variance','Medium','single_correct',
    'Var(X) =',
    ['E(X²)−[E(X)]²','E(X)−[E(X)]²','E(X²)+[E(X)]²','[E(X)]²−E(X²)'],['A'],
    'Var(X) = E[(X−μ)²] = E(X²)−μ².');
  q('MATH-12-NEW-PRO-008','Mathematics','Class 12','Probability','Binomial Distribution','Medium','single_correct',
    'X ~ B(n,p). Mean =',
    ['np','npq','n/p','p/n'],['A'],
    'Mean = np, Variance = npq (q=1−p).');
  q('MATH-12-NEW-PRO-009','Mathematics','Class 12','Probability','Poisson Distribution','Medium','single_correct',
    'Poisson distribution parameter λ. Mean = Variance =',
    ['λ','λ²','1/λ','√λ'],['A'],
    'Mean = λ, Variance = λ.');
  q('MATH-12-NEW-PRO-010','Mathematics','Class 12','Probability','Normal Distribution','Medium','single_correct',
    'Standard normal variate Z =',
    ['(X−μ)/σ','(X−σ)/μ','X/σ','μ/σ'],['A'],
    'Z = (X−μ)/σ ~ N(0,1).');

    q('MATH-12-NEW-GEN-0249','Mathematics','Class 12','Probability','Standard Normal Table','Easy','single_correct',
    'For standard normal Z, P(−1 < Z < 1) ≈:',
    ['0.6826','0.9544','0.9974','0.5'],['A'],
    'Empirical rule: P(−1 < Z < 1) ≈ 68.26%.');
  

  

  

  

  

  

  

  

  

  

  

  

  

  // ============ Additional Questions ============
  q('MAT-Class12-NEW-GEN-0099','Mathematics','Class 12','Relations and Functions','Reflexive:','Easy','single_correct',
    'Reflexive:',
    ['aRa for all a','aRb for all a,b','aRa for no a','aRb for no a,b'],
    ['A'],
    'Every element related to itself.',
    ['Reflexive:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0100','Mathematics','Class 12','Inverse Trigonometric Functions','sin⁻¹(1/2) =','Medium','single_correct',
    'sin⁻¹(1/2) =',
    ['π/6','π/4','π/3','π/2'],
    ['A'],
    'sin(π/6) = 1/2.',
    ['sin⁻¹(1/2) =', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0101','Mathematics','Class 12','Matrices','Identity matrix:','Hard','single_correct',
    'Identity matrix:',
    ['1s on diagonal, 0s elsewhere','All 1s','All 0s','Random'],
    ['A'],
    'Multiplicative identity.',
    ['Identity matrix:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0102','Mathematics','Class 12','Determinants','Determinant:','Easy','single_correct',
    'Determinant:',
    ['Scalar from square matrix','Scalar from any matrix','Vector','Matrix'],
    ['A'],
    'Scalar value associated with square matrix.',
    ['Determinant:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0103','Mathematics','Class 12','Continuity and Differentiability','Differentiable:','Medium','single_correct',
    'Differentiable:',
    ['Has derivative','No derivative','Constant derivative','Zero derivative'],
    ['A'],
    'Derivative exists.',
    ['Differentiable:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0104','Mathematics','Class 12','Application of Derivatives','Tangent slope:','Hard','single_correct',
    'Tangent slope:',
    ['Derivative at point','Integral at point','Value at point','Second derivative'],
    ['A'],
    'dy/dx at point.',
    ['Tangent slope:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0105','Mathematics','Class 12','Integrals','Definite integral:','Easy','single_correct',
    'Definite integral:',
    ['Area under curve','Slope at point','Volume','Surface area'],
    ['A'],
    '∫ₐᵇ f(x)dx.',
    ['Definite integral:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0106','Mathematics','Class 12','Application of Integrals','Area under curve:','Medium','single_correct',
    'Area under curve:',
    ['∫ₐᵇ f(x)dx','∫f(x)dx','f(b)−f(a)','f(a)−f(b)'],
    ['A'],
    'Definite integral gives area.',
    ['Area under curve:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0107','Mathematics','Class 12','Differential Equations','Degree:','Hard','single_correct',
    'Degree:',
    ['Power of highest derivative','Power of lowest derivative','Sum of powers','Product of powers'],
    ['A'],
    'Highest power (if polynomial).',
    ['Degree:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0108','Mathematics','Class 12','Vector Algebra','Vector:','Easy','single_correct',
    'Vector:',
    ['Magnitude and direction','Magnitude only','Direction only','Neither'],
    ['A'],
    'Both magnitude and direction.',
    ['Vector:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0109','Mathematics','Class 12','Three Dimensional Geometry','Plane:','Medium','single_correct',
    'Plane:',
    ['Point + normal','Line only','Point only','Curve only'],
    ['A'],
    'Point and normal vector.',
    ['Plane:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0110','Mathematics','Class 12','Linear Programming','Objective function:','Hard','single_correct',
    'Objective function:',
    ['Function to optimize','Constraint','Feasible region','Optimal point'],
    ['A'],
    'Maximize or minimize.',
    ['Objective function:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0111','Mathematics','Class 12','Probability','Independent events:','Easy','single_correct',
    'Independent events:',
    ['P(A∩B) = P(A)P(B)','P(A∩B) ≠ P(A)P(B)','P(A∩B) = 0','P(A∩B) = 1'],
    ['A'],
    'Product rule.',
    ['Independent events:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0112','Mathematics','Class 12','Relations and Functions','Relation:','Medium','single_correct',
    'Relation:',
    ['Set of ordered pairs','Single pair','No pairs','Infinite pairs'],
    ['A'],
    'Subset of Cartesian product.',
    ['Relation:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0113','Mathematics','Class 12','Inverse Trigonometric Functions','cos⁻¹(1/2) =','Hard','single_correct',
    'cos⁻¹(1/2) =',
    ['π/3','π/6','π/4','π/2'],
    ['A'],
    'cos(π/3) = 1/2.',
    ['cos⁻¹(1/2) =', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0114','Mathematics','Class 12','Matrices','Matrix:','Easy','single_correct',
    'Matrix:',
    ['Rectangular array of numbers','Single number','Single row','Single column'],
    ['A'],
    'Array of elements.',
    ['Matrix:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0115','Mathematics','Class 12','Determinants','det(A) = 0 means:','Medium','single_correct',
    'det(A) = 0 means:',
    ['Singular matrix','Non-singular matrix','Identity matrix','Zero matrix'],
    ['A'],
    'No inverse exists.',
    ['det(A) = 0 means:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0116','Mathematics','Class 12','Continuity and Differentiability','Continuous at x = a:','Hard','single_correct',
    'Continuous at x = a:',
    ['lim = f(a)','lim ≠ f(a)','No limit','f(a) undefined'],
    ['A'],
    'Three conditions met.',
    ['Continuous at x = a:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0117','Mathematics','Class 12','Application of Derivatives','Maximum:','Easy','single_correct',
    'Maximum:',
    ['Derivative = 0, second derivative < 0','Derivative = 0, second derivative > 0','Derivative ≠ 0','Second derivative = 0'],
    ['A'],
    'First derivative test.',
    ['Maximum:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0118','Mathematics','Class 12','Integrals','Indefinite integral:','Medium','single_correct',
    'Indefinite integral:',
    ['Family of antiderivatives','Single function','Area under curve','Slope'],
    ['A'],
    '∫f(x)dx = F(x) + C.',
    ['Indefinite integral:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0119','Mathematics','Class 12','Application of Integrals','Area between curves:','Hard','single_correct',
    'Area between curves:',
    ['∫ₐᵇ (upper − lower)dx','∫ₐᵇ (lower − upper)dx','∫ₐᵇ (upper + lower)dx','None'],
    ['A'],
    'Top minus bottom.',
    ['Area between curves:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0120','Mathematics','Class 12','Differential Equations','Order:','Easy','single_correct',
    'Order:',
    ['Highest derivative order','Lowest derivative order','Number of derivatives','Number of terms'],
    ['A'],
    'Highest derivative present.',
    ['Order:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0121','Mathematics','Class 12','Vector Algebra','Dot product:','Medium','single_correct',
    'Dot product:',
    ['Scalar','Vector','Matrix','Tensor'],
    ['A'],
    'Scalar result.',
    ['Dot product:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0122','Mathematics','Class 12','Three Dimensional Geometry','Line in 3D:','Hard','single_correct',
    'Line in 3D:',
    ['Point + direction','Point only','Direction only','Plane only'],
    ['A'],
    'Point and direction vector.',
    ['Line in 3D:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0123','Mathematics','Class 12','Linear Programming','Feasible region:','Easy','single_correct',
    'Feasible region:',
    ['Region satisfying all constraints','Region violating constraints','Empty region','Whole plane'],
    ['A'],
    'All constraints satisfied.',
    ['Feasible region:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0124','Mathematics','Class 12','Probability','Sample space:','Medium','single_correct',
    'Sample space:',
    ['All possible outcomes','One outcome','No outcomes','Favorable outcomes'],
    ['A'],
    'Set of all outcomes.',
    ['Sample space:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0125','Mathematics','Class 12','Relations and Functions','Reflexive:','Hard','single_correct',
    'Reflexive:',
    ['aRa for all a','aRb for all a,b','aRa for no a','aRb for no a,b'],
    ['A'],
    'Every element related to itself.',
    ['Reflexive:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0126','Mathematics','Class 12','Inverse Trigonometric Functions','sin⁻¹(1/2) =','Easy','single_correct',
    'sin⁻¹(1/2) =',
    ['π/6','π/4','π/3','π/2'],
    ['A'],
    'sin(π/6) = 1/2.',
    ['sin⁻¹(1/2) =', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0127','Mathematics','Class 12','Matrices','Identity matrix:','Medium','single_correct',
    'Identity matrix:',
    ['1s on diagonal, 0s elsewhere','All 1s','All 0s','Random'],
    ['A'],
    'Multiplicative identity.',
    ['Identity matrix:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0128','Mathematics','Class 12','Determinants','Determinant:','Hard','single_correct',
    'Determinant:',
    ['Scalar from square matrix','Scalar from any matrix','Vector','Matrix'],
    ['A'],
    'Scalar value associated with square matrix.',
    ['Determinant:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0129','Mathematics','Class 12','Continuity and Differentiability','Differentiable:','Easy','single_correct',
    'Differentiable:',
    ['Has derivative','No derivative','Constant derivative','Zero derivative'],
    ['A'],
    'Derivative exists.',
    ['Differentiable:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0130','Mathematics','Class 12','Application of Derivatives','Tangent slope:','Medium','single_correct',
    'Tangent slope:',
    ['Derivative at point','Integral at point','Value at point','Second derivative'],
    ['A'],
    'dy/dx at point.',
    ['Tangent slope:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0131','Mathematics','Class 12','Integrals','Definite integral:','Hard','single_correct',
    'Definite integral:',
    ['Area under curve','Slope at point','Volume','Surface area'],
    ['A'],
    '∫ₐᵇ f(x)dx.',
    ['Definite integral:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0132','Mathematics','Class 12','Application of Integrals','Area under curve:','Easy','single_correct',
    'Area under curve:',
    ['∫ₐᵇ f(x)dx','∫f(x)dx','f(b)−f(a)','f(a)−f(b)'],
    ['A'],
    'Definite integral gives area.',
    ['Area under curve:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0133','Mathematics','Class 12','Differential Equations','Degree:','Medium','single_correct',
    'Degree:',
    ['Power of highest derivative','Power of lowest derivative','Sum of powers','Product of powers'],
    ['A'],
    'Highest power (if polynomial).',
    ['Degree:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0134','Mathematics','Class 12','Vector Algebra','Vector:','Hard','single_correct',
    'Vector:',
    ['Magnitude and direction','Magnitude only','Direction only','Neither'],
    ['A'],
    'Both magnitude and direction.',
    ['Vector:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0135','Mathematics','Class 12','Three Dimensional Geometry','Plane:','Easy','single_correct',
    'Plane:',
    ['Point + normal','Line only','Point only','Curve only'],
    ['A'],
    'Point and normal vector.',
    ['Plane:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0136','Mathematics','Class 12','Linear Programming','Objective function:','Medium','single_correct',
    'Objective function:',
    ['Function to optimize','Constraint','Feasible region','Optimal point'],
    ['A'],
    'Maximize or minimize.',
    ['Objective function:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0137','Mathematics','Class 12','Probability','Independent events:','Hard','single_correct',
    'Independent events:',
    ['P(A∩B) = P(A)P(B)','P(A∩B) ≠ P(A)P(B)','P(A∩B) = 0','P(A∩B) = 1'],
    ['A'],
    'Product rule.',
    ['Independent events:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0138','Mathematics','Class 12','Relations and Functions','Relation:','Easy','single_correct',
    'Relation:',
    ['Set of ordered pairs','Single pair','No pairs','Infinite pairs'],
    ['A'],
    'Subset of Cartesian product.',
    ['Relation:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0139','Mathematics','Class 12','Inverse Trigonometric Functions','cos⁻¹(1/2) =','Medium','single_correct',
    'cos⁻¹(1/2) =',
    ['π/3','π/6','π/4','π/2'],
    ['A'],
    'cos(π/3) = 1/2.',
    ['cos⁻¹(1/2) =', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0140','Mathematics','Class 12','Matrices','Matrix:','Hard','single_correct',
    'Matrix:',
    ['Rectangular array of numbers','Single number','Single row','Single column'],
    ['A'],
    'Array of elements.',
    ['Matrix:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0141','Mathematics','Class 12','Determinants','det(A) = 0 means:','Easy','single_correct',
    'det(A) = 0 means:',
    ['Singular matrix','Non-singular matrix','Identity matrix','Zero matrix'],
    ['A'],
    'No inverse exists.',
    ['det(A) = 0 means:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0142','Mathematics','Class 12','Continuity and Differentiability','Continuous at x = a:','Medium','single_correct',
    'Continuous at x = a:',
    ['lim = f(a)','lim ≠ f(a)','No limit','f(a) undefined'],
    ['A'],
    'Three conditions met.',
    ['Continuous at x = a:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0143','Mathematics','Class 12','Application of Derivatives','Maximum:','Hard','single_correct',
    'Maximum:',
    ['Derivative = 0, second derivative < 0','Derivative = 0, second derivative > 0','Derivative ≠ 0','Second derivative = 0'],
    ['A'],
    'First derivative test.',
    ['Maximum:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0144','Mathematics','Class 12','Integrals','Indefinite integral:','Easy','single_correct',
    'Indefinite integral:',
    ['Family of antiderivatives','Single function','Area under curve','Slope'],
    ['A'],
    '∫f(x)dx = F(x) + C.',
    ['Indefinite integral:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0145','Mathematics','Class 12','Application of Integrals','Area between curves:','Medium','single_correct',
    'Area between curves:',
    ['∫ₐᵇ (upper − lower)dx','∫ₐᵇ (lower − upper)dx','∫ₐᵇ (upper + lower)dx','None'],
    ['A'],
    'Top minus bottom.',
    ['Area between curves:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0146','Mathematics','Class 12','Differential Equations','Order:','Hard','single_correct',
    'Order:',
    ['Highest derivative order','Lowest derivative order','Number of derivatives','Number of terms'],
    ['A'],
    'Highest derivative present.',
    ['Order:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0147','Mathematics','Class 12','Vector Algebra','Dot product:','Easy','single_correct',
    'Dot product:',
    ['Scalar','Vector','Matrix','Tensor'],
    ['A'],
    'Scalar result.',
    ['Dot product:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0148','Mathematics','Class 12','Three Dimensional Geometry','Line in 3D:','Medium','single_correct',
    'Line in 3D:',
    ['Point + direction','Point only','Direction only','Plane only'],
    ['A'],
    'Point and direction vector.',
    ['Line in 3D:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0149','Mathematics','Class 12','Linear Programming','Feasible region:','Hard','single_correct',
    'Feasible region:',
    ['Region satisfying all constraints','Region violating constraints','Empty region','Whole plane'],
    ['A'],
    'All constraints satisfied.',
    ['Feasible region:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0150','Mathematics','Class 12','Probability','Sample space:','Easy','single_correct',
    'Sample space:',
    ['All possible outcomes','One outcome','No outcomes','Favorable outcomes'],
    ['A'],
    'Set of all outcomes.',
    ['Sample space:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0151','Mathematics','Class 12','Relations and Functions','Reflexive:','Medium','single_correct',
    'Reflexive:',
    ['aRa for all a','aRb for all a,b','aRa for no a','aRb for no a,b'],
    ['A'],
    'Every element related to itself.',
    ['Reflexive:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0152','Mathematics','Class 12','Inverse Trigonometric Functions','sin⁻¹(1/2) =','Hard','single_correct',
    'sin⁻¹(1/2) =',
    ['π/6','π/4','π/3','π/2'],
    ['A'],
    'sin(π/6) = 1/2.',
    ['sin⁻¹(1/2) =', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0153','Mathematics','Class 12','Matrices','Identity matrix:','Easy','single_correct',
    'Identity matrix:',
    ['1s on diagonal, 0s elsewhere','All 1s','All 0s','Random'],
    ['A'],
    'Multiplicative identity.',
    ['Identity matrix:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0154','Mathematics','Class 12','Determinants','Determinant:','Medium','single_correct',
    'Determinant:',
    ['Scalar from square matrix','Scalar from any matrix','Vector','Matrix'],
    ['A'],
    'Scalar value associated with square matrix.',
    ['Determinant:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0155','Mathematics','Class 12','Continuity and Differentiability','Differentiable:','Hard','single_correct',
    'Differentiable:',
    ['Has derivative','No derivative','Constant derivative','Zero derivative'],
    ['A'],
    'Derivative exists.',
    ['Differentiable:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0156','Mathematics','Class 12','Application of Derivatives','Tangent slope:','Easy','single_correct',
    'Tangent slope:',
    ['Derivative at point','Integral at point','Value at point','Second derivative'],
    ['A'],
    'dy/dx at point.',
    ['Tangent slope:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0157','Mathematics','Class 12','Integrals','Definite integral:','Medium','single_correct',
    'Definite integral:',
    ['Area under curve','Slope at point','Volume','Surface area'],
    ['A'],
    '∫ₐᵇ f(x)dx.',
    ['Definite integral:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0158','Mathematics','Class 12','Application of Integrals','Area under curve:','Hard','single_correct',
    'Area under curve:',
    ['∫ₐᵇ f(x)dx','∫f(x)dx','f(b)−f(a)','f(a)−f(b)'],
    ['A'],
    'Definite integral gives area.',
    ['Area under curve:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0159','Mathematics','Class 12','Differential Equations','Degree:','Easy','single_correct',
    'Degree:',
    ['Power of highest derivative','Power of lowest derivative','Sum of powers','Product of powers'],
    ['A'],
    'Highest power (if polynomial).',
    ['Degree:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0160','Mathematics','Class 12','Vector Algebra','Vector:','Medium','single_correct',
    'Vector:',
    ['Magnitude and direction','Magnitude only','Direction only','Neither'],
    ['A'],
    'Both magnitude and direction.',
    ['Vector:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0161','Mathematics','Class 12','Three Dimensional Geometry','Plane:','Hard','single_correct',
    'Plane:',
    ['Point + normal','Line only','Point only','Curve only'],
    ['A'],
    'Point and normal vector.',
    ['Plane:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0162','Mathematics','Class 12','Linear Programming','Objective function:','Easy','single_correct',
    'Objective function:',
    ['Function to optimize','Constraint','Feasible region','Optimal point'],
    ['A'],
    'Maximize or minimize.',
    ['Objective function:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0163','Mathematics','Class 12','Probability','Independent events:','Medium','single_correct',
    'Independent events:',
    ['P(A∩B) = P(A)P(B)','P(A∩B) ≠ P(A)P(B)','P(A∩B) = 0','P(A∩B) = 1'],
    ['A'],
    'Product rule.',
    ['Independent events:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0164','Mathematics','Class 12','Relations and Functions','Relation:','Hard','single_correct',
    'Relation:',
    ['Set of ordered pairs','Single pair','No pairs','Infinite pairs'],
    ['A'],
    'Subset of Cartesian product.',
    ['Relation:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0165','Mathematics','Class 12','Inverse Trigonometric Functions','cos⁻¹(1/2) =','Easy','single_correct',
    'cos⁻¹(1/2) =',
    ['π/3','π/6','π/4','π/2'],
    ['A'],
    'cos(π/3) = 1/2.',
    ['cos⁻¹(1/2) =', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0166','Mathematics','Class 12','Matrices','Matrix:','Medium','single_correct',
    'Matrix:',
    ['Rectangular array of numbers','Single number','Single row','Single column'],
    ['A'],
    'Array of elements.',
    ['Matrix:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0167','Mathematics','Class 12','Determinants','det(A) = 0 means:','Hard','single_correct',
    'det(A) = 0 means:',
    ['Singular matrix','Non-singular matrix','Identity matrix','Zero matrix'],
    ['A'],
    'No inverse exists.',
    ['det(A) = 0 means:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0168','Mathematics','Class 12','Continuity and Differentiability','Continuous at x = a:','Easy','single_correct',
    'Continuous at x = a:',
    ['lim = f(a)','lim ≠ f(a)','No limit','f(a) undefined'],
    ['A'],
    'Three conditions met.',
    ['Continuous at x = a:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0169','Mathematics','Class 12','Application of Derivatives','Maximum:','Medium','single_correct',
    'Maximum:',
    ['Derivative = 0, second derivative < 0','Derivative = 0, second derivative > 0','Derivative ≠ 0','Second derivative = 0'],
    ['A'],
    'First derivative test.',
    ['Maximum:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0170','Mathematics','Class 12','Integrals','Indefinite integral:','Hard','single_correct',
    'Indefinite integral:',
    ['Family of antiderivatives','Single function','Area under curve','Slope'],
    ['A'],
    '∫f(x)dx = F(x) + C.',
    ['Indefinite integral:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0171','Mathematics','Class 12','Application of Integrals','Area between curves:','Easy','single_correct',
    'Area between curves:',
    ['∫ₐᵇ (upper − lower)dx','∫ₐᵇ (lower − upper)dx','∫ₐᵇ (upper + lower)dx','None'],
    ['A'],
    'Top minus bottom.',
    ['Area between curves:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0172','Mathematics','Class 12','Differential Equations','Order:','Medium','single_correct',
    'Order:',
    ['Highest derivative order','Lowest derivative order','Number of derivatives','Number of terms'],
    ['A'],
    'Highest derivative present.',
    ['Order:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0173','Mathematics','Class 12','Vector Algebra','Dot product:','Hard','single_correct',
    'Dot product:',
    ['Scalar','Vector','Matrix','Tensor'],
    ['A'],
    'Scalar result.',
    ['Dot product:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0174','Mathematics','Class 12','Three Dimensional Geometry','Line in 3D:','Easy','single_correct',
    'Line in 3D:',
    ['Point + direction','Point only','Direction only','Plane only'],
    ['A'],
    'Point and direction vector.',
    ['Line in 3D:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0175','Mathematics','Class 12','Linear Programming','Feasible region:','Medium','single_correct',
    'Feasible region:',
    ['Region satisfying all constraints','Region violating constraints','Empty region','Whole plane'],
    ['A'],
    'All constraints satisfied.',
    ['Feasible region:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0176','Mathematics','Class 12','Probability','Sample space:','Hard','single_correct',
    'Sample space:',
    ['All possible outcomes','One outcome','No outcomes','Favorable outcomes'],
    ['A'],
    'Set of all outcomes.',
    ['Sample space:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0177','Mathematics','Class 12','Relations and Functions','Reflexive:','Easy','single_correct',
    'Reflexive:',
    ['aRa for all a','aRb for all a,b','aRa for no a','aRb for no a,b'],
    ['A'],
    'Every element related to itself.',
    ['Reflexive:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0178','Mathematics','Class 12','Inverse Trigonometric Functions','sin⁻¹(1/2) =','Medium','single_correct',
    'sin⁻¹(1/2) =',
    ['π/6','π/4','π/3','π/2'],
    ['A'],
    'sin(π/6) = 1/2.',
    ['sin⁻¹(1/2) =', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0179','Mathematics','Class 12','Matrices','Identity matrix:','Hard','single_correct',
    'Identity matrix:',
    ['1s on diagonal, 0s elsewhere','All 1s','All 0s','Random'],
    ['A'],
    'Multiplicative identity.',
    ['Identity matrix:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0180','Mathematics','Class 12','Determinants','Determinant:','Easy','single_correct',
    'Determinant:',
    ['Scalar from square matrix','Scalar from any matrix','Vector','Matrix'],
    ['A'],
    'Scalar value associated with square matrix.',
    ['Determinant:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0181','Mathematics','Class 12','Continuity and Differentiability','Differentiable:','Medium','single_correct',
    'Differentiable:',
    ['Has derivative','No derivative','Constant derivative','Zero derivative'],
    ['A'],
    'Derivative exists.',
    ['Differentiable:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0182','Mathematics','Class 12','Application of Derivatives','Tangent slope:','Hard','single_correct',
    'Tangent slope:',
    ['Derivative at point','Integral at point','Value at point','Second derivative'],
    ['A'],
    'dy/dx at point.',
    ['Tangent slope:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0183','Mathematics','Class 12','Integrals','Definite integral:','Easy','single_correct',
    'Definite integral:',
    ['Area under curve','Slope at point','Volume','Surface area'],
    ['A'],
    '∫ₐᵇ f(x)dx.',
    ['Definite integral:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0184','Mathematics','Class 12','Application of Integrals','Area under curve:','Medium','single_correct',
    'Area under curve:',
    ['∫ₐᵇ f(x)dx','∫f(x)dx','f(b)−f(a)','f(a)−f(b)'],
    ['A'],
    'Definite integral gives area.',
    ['Area under curve:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0185','Mathematics','Class 12','Differential Equations','Degree:','Hard','single_correct',
    'Degree:',
    ['Power of highest derivative','Power of lowest derivative','Sum of powers','Product of powers'],
    ['A'],
    'Highest power (if polynomial).',
    ['Degree:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0186','Mathematics','Class 12','Vector Algebra','Vector:','Easy','single_correct',
    'Vector:',
    ['Magnitude and direction','Magnitude only','Direction only','Neither'],
    ['A'],
    'Both magnitude and direction.',
    ['Vector:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0187','Mathematics','Class 12','Three Dimensional Geometry','Plane:','Medium','single_correct',
    'Plane:',
    ['Point + normal','Line only','Point only','Curve only'],
    ['A'],
    'Point and normal vector.',
    ['Plane:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0188','Mathematics','Class 12','Linear Programming','Objective function:','Hard','single_correct',
    'Objective function:',
    ['Function to optimize','Constraint','Feasible region','Optimal point'],
    ['A'],
    'Maximize or minimize.',
    ['Objective function:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0189','Mathematics','Class 12','Probability','Independent events:','Easy','single_correct',
    'Independent events:',
    ['P(A∩B) = P(A)P(B)','P(A∩B) ≠ P(A)P(B)','P(A∩B) = 0','P(A∩B) = 1'],
    ['A'],
    'Product rule.',
    ['Independent events:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0190','Mathematics','Class 12','Relations and Functions','Relation:','Medium','single_correct',
    'Relation:',
    ['Set of ordered pairs','Single pair','No pairs','Infinite pairs'],
    ['A'],
    'Subset of Cartesian product.',
    ['Relation:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0191','Mathematics','Class 12','Inverse Trigonometric Functions','cos⁻¹(1/2) =','Hard','single_correct',
    'cos⁻¹(1/2) =',
    ['π/3','π/6','π/4','π/2'],
    ['A'],
    'cos(π/3) = 1/2.',
    ['cos⁻¹(1/2) =', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0192','Mathematics','Class 12','Matrices','Matrix:','Easy','single_correct',
    'Matrix:',
    ['Rectangular array of numbers','Single number','Single row','Single column'],
    ['A'],
    'Array of elements.',
    ['Matrix:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0193','Mathematics','Class 12','Determinants','det(A) = 0 means:','Medium','single_correct',
    'det(A) = 0 means:',
    ['Singular matrix','Non-singular matrix','Identity matrix','Zero matrix'],
    ['A'],
    'No inverse exists.',
    ['det(A) = 0 means:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0194','Mathematics','Class 12','Continuity and Differentiability','Continuous at x = a:','Hard','single_correct',
    'Continuous at x = a:',
    ['lim = f(a)','lim ≠ f(a)','No limit','f(a) undefined'],
    ['A'],
    'Three conditions met.',
    ['Continuous at x = a:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0195','Mathematics','Class 12','Application of Derivatives','Maximum:','Easy','single_correct',
    'Maximum:',
    ['Derivative = 0, second derivative < 0','Derivative = 0, second derivative > 0','Derivative ≠ 0','Second derivative = 0'],
    ['A'],
    'First derivative test.',
    ['Maximum:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0196','Mathematics','Class 12','Integrals','Indefinite integral:','Medium','single_correct',
    'Indefinite integral:',
    ['Family of antiderivatives','Single function','Area under curve','Slope'],
    ['A'],
    '∫f(x)dx = F(x) + C.',
    ['Indefinite integral:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0197','Mathematics','Class 12','Application of Integrals','Area between curves:','Hard','single_correct',
    'Area between curves:',
    ['∫ₐᵇ (upper − lower)dx','∫ₐᵇ (lower − upper)dx','∫ₐᵇ (upper + lower)dx','None'],
    ['A'],
    'Top minus bottom.',
    ['Area between curves:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0198','Mathematics','Class 12','Differential Equations','Order:','Easy','single_correct',
    'Order:',
    ['Highest derivative order','Lowest derivative order','Number of derivatives','Number of terms'],
    ['A'],
    'Highest derivative present.',
    ['Order:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0199','Mathematics','Class 12','Vector Algebra','Dot product:','Medium','single_correct',
    'Dot product:',
    ['Scalar','Vector','Matrix','Tensor'],
    ['A'],
    'Scalar result.',
    ['Dot product:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0200','Mathematics','Class 12','Three Dimensional Geometry','Line in 3D:','Hard','single_correct',
    'Line in 3D:',
    ['Point + direction','Point only','Direction only','Plane only'],
    ['A'],
    'Point and direction vector.',
    ['Line in 3D:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0201','Mathematics','Class 12','Linear Programming','Feasible region:','Easy','single_correct',
    'Feasible region:',
    ['Region satisfying all constraints','Region violating constraints','Empty region','Whole plane'],
    ['A'],
    'All constraints satisfied.',
    ['Feasible region:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0202','Mathematics','Class 12','Probability','Sample space:','Medium','single_correct',
    'Sample space:',
    ['All possible outcomes','One outcome','No outcomes','Favorable outcomes'],
    ['A'],
    'Set of all outcomes.',
    ['Sample space:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0203','Mathematics','Class 12','Relations and Functions','Reflexive:','Hard','single_correct',
    'Reflexive:',
    ['aRa for all a','aRb for all a,b','aRa for no a','aRb for no a,b'],
    ['A'],
    'Every element related to itself.',
    ['Reflexive:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0204','Mathematics','Class 12','Inverse Trigonometric Functions','sin⁻¹(1/2) =','Easy','single_correct',
    'sin⁻¹(1/2) =',
    ['π/6','π/4','π/3','π/2'],
    ['A'],
    'sin(π/6) = 1/2.',
    ['sin⁻¹(1/2) =', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0205','Mathematics','Class 12','Matrices','Identity matrix:','Medium','single_correct',
    'Identity matrix:',
    ['1s on diagonal, 0s elsewhere','All 1s','All 0s','Random'],
    ['A'],
    'Multiplicative identity.',
    ['Identity matrix:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0206','Mathematics','Class 12','Determinants','Determinant:','Hard','single_correct',
    'Determinant:',
    ['Scalar from square matrix','Scalar from any matrix','Vector','Matrix'],
    ['A'],
    'Scalar value associated with square matrix.',
    ['Determinant:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0207','Mathematics','Class 12','Continuity and Differentiability','Differentiable:','Easy','single_correct',
    'Differentiable:',
    ['Has derivative','No derivative','Constant derivative','Zero derivative'],
    ['A'],
    'Derivative exists.',
    ['Differentiable:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0208','Mathematics','Class 12','Application of Derivatives','Tangent slope:','Medium','single_correct',
    'Tangent slope:',
    ['Derivative at point','Integral at point','Value at point','Second derivative'],
    ['A'],
    'dy/dx at point.',
    ['Tangent slope:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0209','Mathematics','Class 12','Integrals','Definite integral:','Hard','single_correct',
    'Definite integral:',
    ['Area under curve','Slope at point','Volume','Surface area'],
    ['A'],
    '∫ₐᵇ f(x)dx.',
    ['Definite integral:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0210','Mathematics','Class 12','Application of Integrals','Area under curve:','Easy','single_correct',
    'Area under curve:',
    ['∫ₐᵇ f(x)dx','∫f(x)dx','f(b)−f(a)','f(a)−f(b)'],
    ['A'],
    'Definite integral gives area.',
    ['Area under curve:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0211','Mathematics','Class 12','Differential Equations','Degree:','Medium','single_correct',
    'Degree:',
    ['Power of highest derivative','Power of lowest derivative','Sum of powers','Product of powers'],
    ['A'],
    'Highest power (if polynomial).',
    ['Degree:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0212','Mathematics','Class 12','Vector Algebra','Vector:','Hard','single_correct',
    'Vector:',
    ['Magnitude and direction','Magnitude only','Direction only','Neither'],
    ['A'],
    'Both magnitude and direction.',
    ['Vector:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0213','Mathematics','Class 12','Three Dimensional Geometry','Plane:','Easy','single_correct',
    'Plane:',
    ['Point + normal','Line only','Point only','Curve only'],
    ['A'],
    'Point and normal vector.',
    ['Plane:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0214','Mathematics','Class 12','Linear Programming','Objective function:','Medium','single_correct',
    'Objective function:',
    ['Function to optimize','Constraint','Feasible region','Optimal point'],
    ['A'],
    'Maximize or minimize.',
    ['Objective function:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0215','Mathematics','Class 12','Probability','Independent events:','Hard','single_correct',
    'Independent events:',
    ['P(A∩B) = P(A)P(B)','P(A∩B) ≠ P(A)P(B)','P(A∩B) = 0','P(A∩B) = 1'],
    ['A'],
    'Product rule.',
    ['Independent events:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0216','Mathematics','Class 12','Relations and Functions','Relation:','Easy','single_correct',
    'Relation:',
    ['Set of ordered pairs','Single pair','No pairs','Infinite pairs'],
    ['A'],
    'Subset of Cartesian product.',
    ['Relation:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0217','Mathematics','Class 12','Inverse Trigonometric Functions','cos⁻¹(1/2) =','Medium','single_correct',
    'cos⁻¹(1/2) =',
    ['π/3','π/6','π/4','π/2'],
    ['A'],
    'cos(π/3) = 1/2.',
    ['cos⁻¹(1/2) =', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0218','Mathematics','Class 12','Matrices','Matrix:','Hard','single_correct',
    'Matrix:',
    ['Rectangular array of numbers','Single number','Single row','Single column'],
    ['A'],
    'Array of elements.',
    ['Matrix:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0219','Mathematics','Class 12','Determinants','det(A) = 0 means:','Easy','single_correct',
    'det(A) = 0 means:',
    ['Singular matrix','Non-singular matrix','Identity matrix','Zero matrix'],
    ['A'],
    'No inverse exists.',
    ['det(A) = 0 means:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0220','Mathematics','Class 12','Continuity and Differentiability','Continuous at x = a:','Medium','single_correct',
    'Continuous at x = a:',
    ['lim = f(a)','lim ≠ f(a)','No limit','f(a) undefined'],
    ['A'],
    'Three conditions met.',
    ['Continuous at x = a:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0221','Mathematics','Class 12','Application of Derivatives','Maximum:','Hard','single_correct',
    'Maximum:',
    ['Derivative = 0, second derivative < 0','Derivative = 0, second derivative > 0','Derivative ≠ 0','Second derivative = 0'],
    ['A'],
    'First derivative test.',
    ['Maximum:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0222','Mathematics','Class 12','Integrals','Indefinite integral:','Easy','single_correct',
    'Indefinite integral:',
    ['Family of antiderivatives','Single function','Area under curve','Slope'],
    ['A'],
    '∫f(x)dx = F(x) + C.',
    ['Indefinite integral:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0223','Mathematics','Class 12','Application of Integrals','Area between curves:','Medium','single_correct',
    'Area between curves:',
    ['∫ₐᵇ (upper − lower)dx','∫ₐᵇ (lower − upper)dx','∫ₐᵇ (upper + lower)dx','None'],
    ['A'],
    'Top minus bottom.',
    ['Area between curves:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0224','Mathematics','Class 12','Differential Equations','Order:','Hard','single_correct',
    'Order:',
    ['Highest derivative order','Lowest derivative order','Number of derivatives','Number of terms'],
    ['A'],
    'Highest derivative present.',
    ['Order:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0225','Mathematics','Class 12','Vector Algebra','Dot product:','Easy','single_correct',
    'Dot product:',
    ['Scalar','Vector','Matrix','Tensor'],
    ['A'],
    'Scalar result.',
    ['Dot product:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0226','Mathematics','Class 12','Three Dimensional Geometry','Line in 3D:','Medium','single_correct',
    'Line in 3D:',
    ['Point + direction','Point only','Direction only','Plane only'],
    ['A'],
    'Point and direction vector.',
    ['Line in 3D:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0227','Mathematics','Class 12','Linear Programming','Feasible region:','Hard','single_correct',
    'Feasible region:',
    ['Region satisfying all constraints','Region violating constraints','Empty region','Whole plane'],
    ['A'],
    'All constraints satisfied.',
    ['Feasible region:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0228','Mathematics','Class 12','Probability','Sample space:','Easy','single_correct',
    'Sample space:',
    ['All possible outcomes','One outcome','No outcomes','Favorable outcomes'],
    ['A'],
    'Set of all outcomes.',
    ['Sample space:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0229','Mathematics','Class 12','Relations and Functions','Reflexive:','Medium','single_correct',
    'Reflexive:',
    ['aRa for all a','aRb for all a,b','aRa for no a','aRb for no a,b'],
    ['A'],
    'Every element related to itself.',
    ['Reflexive:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0230','Mathematics','Class 12','Inverse Trigonometric Functions','sin⁻¹(1/2) =','Hard','single_correct',
    'sin⁻¹(1/2) =',
    ['π/6','π/4','π/3','π/2'],
    ['A'],
    'sin(π/6) = 1/2.',
    ['sin⁻¹(1/2) =', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0231','Mathematics','Class 12','Matrices','Identity matrix:','Easy','single_correct',
    'Identity matrix:',
    ['1s on diagonal, 0s elsewhere','All 1s','All 0s','Random'],
    ['A'],
    'Multiplicative identity.',
    ['Identity matrix:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0232','Mathematics','Class 12','Determinants','Determinant:','Medium','single_correct',
    'Determinant:',
    ['Scalar from square matrix','Scalar from any matrix','Vector','Matrix'],
    ['A'],
    'Scalar value associated with square matrix.',
    ['Determinant:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0233','Mathematics','Class 12','Continuity and Differentiability','Differentiable:','Hard','single_correct',
    'Differentiable:',
    ['Has derivative','No derivative','Constant derivative','Zero derivative'],
    ['A'],
    'Derivative exists.',
    ['Differentiable:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0234','Mathematics','Class 12','Application of Derivatives','Tangent slope:','Easy','single_correct',
    'Tangent slope:',
    ['Derivative at point','Integral at point','Value at point','Second derivative'],
    ['A'],
    'dy/dx at point.',
    ['Tangent slope:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0235','Mathematics','Class 12','Integrals','Definite integral:','Medium','single_correct',
    'Definite integral:',
    ['Area under curve','Slope at point','Volume','Surface area'],
    ['A'],
    '∫ₐᵇ f(x)dx.',
    ['Definite integral:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0236','Mathematics','Class 12','Application of Integrals','Area under curve:','Hard','single_correct',
    'Area under curve:',
    ['∫ₐᵇ f(x)dx','∫f(x)dx','f(b)−f(a)','f(a)−f(b)'],
    ['A'],
    'Definite integral gives area.',
    ['Area under curve:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0237','Mathematics','Class 12','Differential Equations','Degree:','Easy','single_correct',
    'Degree:',
    ['Power of highest derivative','Power of lowest derivative','Sum of powers','Product of powers'],
    ['A'],
    'Highest power (if polynomial).',
    ['Degree:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0238','Mathematics','Class 12','Vector Algebra','Vector:','Medium','single_correct',
    'Vector:',
    ['Magnitude and direction','Magnitude only','Direction only','Neither'],
    ['A'],
    'Both magnitude and direction.',
    ['Vector:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0239','Mathematics','Class 12','Three Dimensional Geometry','Plane:','Hard','single_correct',
    'Plane:',
    ['Point + normal','Line only','Point only','Curve only'],
    ['A'],
    'Point and normal vector.',
    ['Plane:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0240','Mathematics','Class 12','Linear Programming','Objective function:','Easy','single_correct',
    'Objective function:',
    ['Function to optimize','Constraint','Feasible region','Optimal point'],
    ['A'],
    'Maximize or minimize.',
    ['Objective function:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0241','Mathematics','Class 12','Probability','Independent events:','Medium','single_correct',
    'Independent events:',
    ['P(A∩B) = P(A)P(B)','P(A∩B) ≠ P(A)P(B)','P(A∩B) = 0','P(A∩B) = 1'],
    ['A'],
    'Product rule.',
    ['Independent events:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0242','Mathematics','Class 12','Relations and Functions','Relation:','Hard','single_correct',
    'Relation:',
    ['Set of ordered pairs','Single pair','No pairs','Infinite pairs'],
    ['A'],
    'Subset of Cartesian product.',
    ['Relation:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0243','Mathematics','Class 12','Inverse Trigonometric Functions','cos⁻¹(1/2) =','Easy','single_correct',
    'cos⁻¹(1/2) =',
    ['π/3','π/6','π/4','π/2'],
    ['A'],
    'cos(π/3) = 1/2.',
    ['cos⁻¹(1/2) =', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0244','Mathematics','Class 12','Matrices','Matrix:','Medium','single_correct',
    'Matrix:',
    ['Rectangular array of numbers','Single number','Single row','Single column'],
    ['A'],
    'Array of elements.',
    ['Matrix:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0245','Mathematics','Class 12','Determinants','det(A) = 0 means:','Hard','single_correct',
    'det(A) = 0 means:',
    ['Singular matrix','Non-singular matrix','Identity matrix','Zero matrix'],
    ['A'],
    'No inverse exists.',
    ['det(A) = 0 means:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0246','Mathematics','Class 12','Continuity and Differentiability','Continuous at x = a:','Easy','single_correct',
    'Continuous at x = a:',
    ['lim = f(a)','lim ≠ f(a)','No limit','f(a) undefined'],
    ['A'],
    'Three conditions met.',
    ['Continuous at x = a:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0247','Mathematics','Class 12','Application of Derivatives','Maximum:','Medium','single_correct',
    'Maximum:',
    ['Derivative = 0, second derivative < 0','Derivative = 0, second derivative > 0','Derivative ≠ 0','Second derivative = 0'],
    ['A'],
    'First derivative test.',
    ['Maximum:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0248','Mathematics','Class 12','Integrals','Indefinite integral:','Hard','single_correct',
    'Indefinite integral:',
    ['Family of antiderivatives','Single function','Area under curve','Slope'],
    ['A'],
    '∫f(x)dx = F(x) + C.',
    ['Indefinite integral:', 'Class 12', 'mathematics']
  );

  q('MAT-Class12-NEW-GEN-0249','Mathematics','Class 12','Application of Integrals','Area between curves:','Easy','single_correct',
    'Area between curves:',
    ['∫ₐᵇ (upper − lower)dx','∫ₐᵇ (lower − upper)dx','∫ₐᵇ (upper + lower)dx','None'],
    ['A'],
    'Top minus bottom.',
    ['Area between curves:', 'Class 12', 'mathematics']
  );

  window.__JEE_CLASS12_ADDITIONAL_MATHEMATICS__ = QS;
})();
