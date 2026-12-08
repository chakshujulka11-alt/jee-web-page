// JEE Practice Lab — Mathematics Questions (833 questions)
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

  q('JEE-STYLE-MAT-00001', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^1 dx.",
    ["-0.5","0.5","2.5","1.5"],
    ["B"],
    "∫₀¹ x^1 dx = [x^2/(2)]₀¹ = 1/2 = 0.5.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00002', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[1, 0], [0, 2]].",
    ["4","2","3","1"],
    ["B"],
    "Det = 1×2 − 0 = 2.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00003', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 2, common difference 2, and 4 terms. Find the sum of all terms.",
    ["20","24","28","16"],
    ["A"],
    "Sₙ = n/2[2a+(n−1)d] = 4/2[2×2+(4−1)×2] = 20.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00004', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 3 terms of the GP 1, 2, 4, … .",
    ["9.8","7","8.4","5.6"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (2^3−1)/(2−1) = 7.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00005', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 1x² + (-2)x + 6 = 0, find the sum of its roots.",
    ["3","4","1","2"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-2)/1 = 2.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00006', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (1, 2) and (2, 1).",
    ["2.41","3.41","0.41","1.41"],
    ["D"],
    "d = √[(2−1)²+(1−2)²] = 1.41.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00007', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 1i + 2j and b = 1i + 2j, calculate a·b.",
    ["7","6","5","4"],
    ["C"],
    "a·b = 1×1 + 2×2 = 5.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00008', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/2 and P(B)=1/3. Find P(A∩B).",
    ["1.17","-0.83","2.17","0.17"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/2×1/3=1/6 = 0.17.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00009', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(1x)/x, where x is measured in radians.",
    ["4","1","3","2"],
    ["D"],
    "Write it as 1×[sin(1x)/(1x)]. The standard limit is 1, so the value is 1.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00010', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 2x² + 3x, find the slope of the tangent at x = 1.",
    ["4","6","7","5"],
    ["D"],
    "dy/dx = 2(2)x + 3. At x=1, slope = 4+3 = 5.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00011', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 2 units. Express your answer in terms of π.",
    ["4π","4π − 1","2×(4π)","4π + 1"],
    ["A"],
    "A = πr² = π×2² = 4π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00012', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[2, 1], [1, 1]].",
    ["3","2","1","0"],
    ["C"],
    "Det = ac − b² = 2×1 − 1² = 1.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00013', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Medium', 'single_correct',
    "How many ways can 2 objects be selected from 5 distinct objects?",
    ["8","10","14","12"],
    ["B"],
    "The number of selections is ⁿCᵣ = 5!/[2!(3)!] = 10.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00014', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 2x³ + 1x² − 5x + 2, find f′(2).",
    ["27.6","32.2","18.4","23"],
    ["D"],
    "f′(x) = 3(2)x² + 2(1)x − 5. Substituting x = 2 gives 3×2×2² + 2×1×2 − 5 = 23.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00015', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^2 dx.",
    ["2.33","0.33","1.33","-0.67"],
    ["B"],
    "∫₀¹ x^2 dx = [x^3/(3)]₀¹ = 1/3 = 0.33.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00016', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[2, 0], [0, 3]].",
    ["6","7.2","8.4","4.8"],
    ["A"],
    "Det = 2×3 − 0 = 6.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00017', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 3, common difference 3, and 5 terms. Find the sum of all terms.",
    ["54","45","36","63"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 5/2[2×3+(5−1)×3] = 45.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00018', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 4 terms of the GP 1, 3, 9, … .",
    ["40","56","32","48"],
    ["A"],
    "Sₙ = (rⁿ−1)/(r−1) = (3^4−1)/(3−1) = 40.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00019', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 2x² + (-3)x + 6 = 0, find the sum of its roots.",
    ["2.5","1.5","3.5","0.5"],
    ["B"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-3)/2 = 1.5.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00020', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (2, 3) and (4, 2).",
    ["4.24","1.24","3.24","2.24"],
    ["D"],
    "d = √[(4−2)²+(2−3)²] = 2.24.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00021', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 2i + 3j and b = 2i + 3j, calculate a·b.",
    ["15.6","13","18.2","10.4"],
    ["B"],
    "a·b = 2×2 + 3×3 = 13.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00022', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/3 and P(B)=1/4. Find P(A∩B).",
    ["0.08","2.08","-0.92","1.08"],
    ["A"],
    "For independent events, P(A∩B)=P(A)P(B)=1/3×1/4=1/12 = 0.08.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00023', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(2x)/x, where x is measured in radians.",
    ["3","5","4","6"],
    ["C"],
    "Write it as 2×[sin(2x)/(2x)]. The standard limit is 1, so the value is 2.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00024', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 3x² + 4x, find the slope of the tangent at x = 2.",
    ["10","14","8","12"],
    ["A"],
    "dy/dx = 2(3)x + 4. At x=2, slope = 12+4 = 10.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00025', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 3 units. Express your answer in terms of π.",
    ["9π − 1","2×(9π)","9π","9π + 1"],
    ["C"],
    "A = πr² = π×3² = 9π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00026', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Medium', 'single_correct',
    "Calculate the determinant of [[3, 2], [2, 2]].",
    ["3","1","4","2"],
    ["D"],
    "Det = ac − b² = 3×2 − 2² = 2.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00027', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 6 distinct objects?",
    ["20","24","16","28"],
    ["A"],
    "The number of selections is ⁿCᵣ = 6!/[3!(3)!] = 20.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00028', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 3x³ + 2x² − 5x + 2, find f′(3).",
    ["105.6","88","123.2","70.4"],
    ["B"],
    "f′(x) = 3(3)x² + 2(2)x − 5. Substituting x = 3 gives 3×3×3² + 2×2×3 − 5 = 88.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00029', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^3 dx.",
    ["2.25","0.25","-0.75","1.25"],
    ["B"],
    "∫₀¹ x^3 dx = [x^4/(4)]₀¹ = 1/4 = 0.25.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00030', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[3, 0], [0, 4]].",
    ["12","16.8","14.4","9.6"],
    ["A"],
    "Det = 3×4 − 0 = 12.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00031', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 4, common difference 4, and 6 terms. Find the sum of all terms.",
    ["67.2","117.6","100.8","84"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 6/2[2×4+(6−1)×4] = 84.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00032', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 5 terms of the GP 1, 4, 16, … .",
    ["272.8","341","409.2","477.4"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (4^5−1)/(4−1) = 341.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00033', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 3x² + (-4)x + 6 = 0, find the sum of its roots.",
    ["1.33","0.33","3.33","2.33"],
    ["A"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-4)/3 = 1.33.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00034', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (3, 4) and (6, 3).",
    ["4.16","5.16","2.16","3.16"],
    ["D"],
    "d = √[(6−3)²+(3−4)²] = 3.16.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00035', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 3i + 4j and b = 3i + 4j, calculate a·b.",
    ["20","25","30","35"],
    ["B"],
    "a·b = 3×3 + 4×4 = 25.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00036', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/4 and P(B)=1/5. Find P(A∩B).",
    ["0.05","2.05","1.05","-0.95"],
    ["A"],
    "For independent events, P(A∩B)=P(A)P(B)=1/4×1/5=1/20 = 0.05.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00037', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(3x)/x, where x is measured in radians.",
    ["4.8","7.2","6","8.4"],
    ["C"],
    "Write it as 3×[sin(3x)/(3x)]. The standard limit is 1, so the value is 3.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00038', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 4x² + 5x, find the slope of the tangent at x = 3.",
    ["23.8","17","20.4","13.6"],
    ["B"],
    "dy/dx = 2(4)x + 5. At x=3, slope = 24+5 = 17.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00039', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 4 units. Express your answer in terms of π.",
    ["2×(16π)","16π","16π + 1","16π − 1"],
    ["B"],
    "A = πr² = π×4² = 16π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00040', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Medium', 'single_correct',
    "Calculate the determinant of [[4, 3], [3, 3]].",
    ["4","5","3","2"],
    ["C"],
    "Det = ac − b² = 4×3 − 3² = 3.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00041', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Medium', 'single_correct',
    "How many ways can 4 objects be selected from 7 distinct objects?",
    ["42","35","28","49"],
    ["B"],
    "The number of selections is ⁿCᵣ = 7!/[4!(3)!] = 35.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00042', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 4x³ + 3x² − 5x + 2, find f′(4).",
    ["253.2","168.8","295.4","211"],
    ["D"],
    "f′(x) = 3(4)x² + 2(3)x − 5. Substituting x = 4 gives 3×4×4² + 2×3×4 − 5 = 211.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00043', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^4 dx.",
    ["1.2","-0.8","0.2","2.2"],
    ["C"],
    "∫₀¹ x^4 dx = [x^5/(5)]₀¹ = 1/5 = 0.2.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00044', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[4, 0], [0, 5]].",
    ["24","16","20","28"],
    ["C"],
    "Det = 4×5 − 0 = 20.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00045', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 5, common difference 5, and 7 terms. Find the sum of all terms.",
    ["196","112","168","140"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 7/2[2×5+(7−1)×5] = 140.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00046', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 6 terms of the GP 1, 5, 25, … .",
    ["4687.2","3124.8","3906","5468.4"],
    ["C"],
    "Sₙ = (rⁿ−1)/(r−1) = (5^6−1)/(5−1) = 3906.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00047', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 4x² + (-5)x + 6 = 0, find the sum of its roots.",
    ["2.25","0.25","1.25","3.25"],
    ["C"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-5)/4 = 1.25.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00048', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (4, 5) and (8, 4).",
    ["6.12","5.12","3.12","4.12"],
    ["D"],
    "d = √[(8−4)²+(4−5)²] = 4.12.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00049', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 4i + 5j and b = 4i + 5j, calculate a·b.",
    ["57.4","32.8","49.2","41"],
    ["D"],
    "a·b = 4×4 + 5×5 = 41.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00050', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/5 and P(B)=1/6. Find P(A∩B).",
    ["1.03","-0.97","2.03","0.03"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/5×1/6=1/30 = 0.03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00051', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(4x)/x, where x is measured in radians.",
    ["8","9.6","11.2","6.4"],
    ["A"],
    "Write it as 4×[sin(4x)/(4x)]. The standard limit is 1, so the value is 4.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00052', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 5x² + 6x, find the slope of the tangent at x = 4.",
    ["36.4","20.8","31.2","26"],
    ["D"],
    "dy/dx = 2(5)x + 6. At x=4, slope = 40+6 = 26.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00053', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 5 units. Express your answer in terms of π.",
    ["2×(25π)","25π","25π − 1","25π + 1"],
    ["B"],
    "A = πr² = π×5² = 25π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00054', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[5, 4], [4, 4]].",
    ["3","4","5","6"],
    ["B"],
    "Det = ac − b² = 5×4 − 4² = 4.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00055', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Medium', 'single_correct',
    "How many ways can 2 objects be selected from 8 distinct objects?",
    ["28","39.2","22.4","33.6"],
    ["A"],
    "The number of selections is ⁿCᵣ = 8!/[2!(6)!] = 28.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00056', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 5x³ + 0x² − 5x + 2, find f′(5).",
    ["574","410","328","492"],
    ["B"],
    "f′(x) = 3(5)x² + 2(0)x − 5. Substituting x = 5 gives 3×5×5² + 2×0×5 − 5 = 410.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00057', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^5 dx.",
    ["-0.83","2.17","1.17","0.17"],
    ["D"],
    "∫₀¹ x^5 dx = [x^6/(6)]₀¹ = 1/6 = 0.17.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00058', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[5, 0], [0, 6]].",
    ["42","24","30","36"],
    ["C"],
    "Det = 5×6 − 0 = 30.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00059', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 6, common difference 6, and 8 terms. Find the sum of all terms.",
    ["216","172.8","259.2","302.4"],
    ["A"],
    "Sₙ = n/2[2a+(n−1)d] = 8/2[2×6+(8−1)×6] = 216.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00060', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 7 terms of the GP 1, 6, 36, … .",
    ["55987","78381.8","67184.4","44789.6"],
    ["A"],
    "Sₙ = (rⁿ−1)/(r−1) = (6^7−1)/(6−1) = 55987.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00061', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 5x² + (-6)x + 6 = 0, find the sum of its roots.",
    ["2.2","0.2","1.2","3.2"],
    ["C"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-6)/5 = 1.2.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00062', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (5, 6) and (10, 5).",
    ["7.14","6.12","4.08","5.1"],
    ["D"],
    "d = √[(10−5)²+(5−6)²] = 5.1.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00063', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 5i + 6j and b = 5i + 6j, calculate a·b.",
    ["73.2","85.4","48.8","61"],
    ["D"],
    "a·b = 5×5 + 6×6 = 61.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00064', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/6 and P(B)=1/7. Find P(A∩B).",
    ["-0.98","2.02","1.02","0.02"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/6×1/7=1/42 = 0.02.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00065', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(5x)/x, where x is measured in radians.",
    ["12","14","10","8"],
    ["C"],
    "Write it as 5×[sin(5x)/(5x)]. The standard limit is 1, so the value is 5.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00066', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 6x² + 7x, find the slope of the tangent at x = 5.",
    ["29.6","37","51.8","44.4"],
    ["B"],
    "dy/dx = 2(6)x + 7. At x=5, slope = 60+7 = 37.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00067', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 6 units. Express your answer in terms of π.",
    ["36π − 1","2×(36π)","36π","36π + 1"],
    ["C"],
    "A = πr² = π×6² = 36π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00068', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Medium', 'single_correct',
    "Calculate the determinant of [[6, 5], [5, 5]].",
    ["6","7","4","5"],
    ["D"],
    "Det = ac − b² = 6×5 − 5² = 5.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00069', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 9 distinct objects?",
    ["117.6","100.8","67.2","84"],
    ["D"],
    "The number of selections is ⁿCᵣ = 9!/[3!(6)!] = 84.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00070', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 6x³ + 1x² − 5x + 2, find f′(6).",
    ["562.4","703","843.6","984.2"],
    ["B"],
    "f′(x) = 3(6)x² + 2(1)x − 5. Substituting x = 6 gives 3×6×6² + 2×1×6 − 5 = 703.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00071', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^6 dx.",
    ["2.14","0.14","1.14","-0.86"],
    ["B"],
    "∫₀¹ x^6 dx = [x^7/(7)]₀¹ = 1/7 = 0.14.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00072', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[6, 0], [0, 7]].",
    ["42","50.4","58.8","33.6"],
    ["A"],
    "Det = 6×7 − 0 = 42.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00073', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 7, common difference 7, and 9 terms. Find the sum of all terms.",
    ["441","315","378","252"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 9/2[2×7+(9−1)×7] = 315.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00074', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 3 terms of the GP 1, 7, 49, … .",
    ["57","45.6","68.4","79.8"],
    ["A"],
    "Sₙ = (rⁿ−1)/(r−1) = (7^3−1)/(7−1) = 57.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00075', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 6x² + (-7)x + 6 = 0, find the sum of its roots.",
    ["0.17","3.17","1.17","2.17"],
    ["C"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-7)/6 = 1.17.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00076', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (6, 7) and (12, 6).",
    ["4.87","8.52","7.3","6.08"],
    ["D"],
    "d = √[(12−6)²+(6−7)²] = 6.08.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00077', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 6i + 7j and b = 6i + 7j, calculate a·b.",
    ["119","85","68","102"],
    ["B"],
    "a·b = 6×6 + 7×7 = 85.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00078', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/7 and P(B)=1/8. Find P(A∩B).",
    ["0.02","2.02","1.02","-0.98"],
    ["A"],
    "For independent events, P(A∩B)=P(A)P(B)=1/7×1/8=1/56 = 0.02.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00079', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(6x)/x, where x is measured in radians.",
    ["12","9.6","14.4","16.8"],
    ["A"],
    "Write it as 6×[sin(6x)/(6x)]. The standard limit is 1, so the value is 6.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00080', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 7x² + 8x, find the slope of the tangent at x = 6.",
    ["60","40","50","70"],
    ["C"],
    "dy/dx = 2(7)x + 8. At x=6, slope = 84+8 = 50.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00081', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 7 units. Express your answer in terms of π.",
    ["49π − 1","2×(49π)","49π","49π + 1"],
    ["C"],
    "A = πr² = π×7² = 49π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00082', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Medium', 'single_correct',
    "Calculate the determinant of [[7, 6], [6, 1]].",
    ["-34.8","-23.2","-17.4","-29"],
    ["D"],
    "Det = ac − b² = 7×1 − 6² = -29.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00083', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Medium', 'single_correct',
    "How many ways can 4 objects be selected from 10 distinct objects?",
    ["252","168","294","210"],
    ["D"],
    "The number of selections is ⁿCᵣ = 10!/[4!(6)!] = 210.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00084', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 7x³ + 2x² − 5x + 2, find f′(7).",
    ["1329.6","886.4","1551.2","1108"],
    ["D"],
    "f′(x) = 3(7)x² + 2(2)x − 5. Substituting x = 7 gives 3×7×7² + 2×2×7 − 5 = 1108.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00085', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^7 dx.",
    ["2.12","0.12","-0.88","1.12"],
    ["B"],
    "∫₀¹ x^7 dx = [x^8/(8)]₀¹ = 1/8 = 0.12.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00086', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[7, 0], [0, 8]].",
    ["44.8","67.2","78.4","56"],
    ["D"],
    "Det = 7×8 − 0 = 56.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00087', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 8, common difference 8, and 10 terms. Find the sum of all terms.",
    ["352","528","440","616"],
    ["C"],
    "Sₙ = n/2[2a+(n−1)d] = 10/2[2×8+(10−1)×8] = 440.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00088', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 4 terms of the GP 1, 8, 64, … .",
    ["819","702","585","468"],
    ["C"],
    "Sₙ = (rⁿ−1)/(r−1) = (8^4−1)/(8−1) = 585.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00089', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 7x² + (-8)x + 6 = 0, find the sum of its roots.",
    ["2.14","0.14","1.14","3.14"],
    ["C"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-8)/7 = 1.14.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00090', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (7, 8) and (14, 1).",
    ["7.92","13.86","9.9","11.88"],
    ["C"],
    "d = √[(14−7)²+(1−8)²] = 9.9.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00091', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 7i + 8j and b = 7i + 8j, calculate a·b.",
    ["90.4","135.6","158.2","113"],
    ["D"],
    "a·b = 7×7 + 8×8 = 113.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00092', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/8 and P(B)=1/9. Find P(A∩B).",
    ["1.01","-0.99","0.01","2.01"],
    ["C"],
    "For independent events, P(A∩B)=P(A)P(B)=1/8×1/9=1/72 = 0.01.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00093', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(7x)/x, where x is measured in radians.",
    ["19.6","11.2","14","16.8"],
    ["C"],
    "Write it as 7×[sin(7x)/(7x)]. The standard limit is 1, so the value is 7.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00094', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 8x² + 3x, find the slope of the tangent at x = 7.",
    ["59","47.2","82.6","70.8"],
    ["A"],
    "dy/dx = 2(8)x + 3. At x=7, slope = 112+3 = 59.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00095', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 8 units. Express your answer in terms of π.",
    ["64π","64π + 1","64π − 1","2×(64π)"],
    ["A"],
    "A = πr² = π×8² = 64π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00096', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[8, 1], [1, 2]].",
    ["12","18","15","21"],
    ["C"],
    "Det = ac − b² = 8×2 − 1² = 15.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00097', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Medium', 'single_correct',
    "How many ways can 2 objects be selected from 11 distinct objects?",
    ["77","44","55","66"],
    ["C"],
    "The number of selections is ⁿCᵣ = 11!/[2!(9)!] = 55.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00098', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 8x³ + 3x² − 5x + 2, find f′(8).",
    ["1837.2","2143.4","1224.8","1531"],
    ["D"],
    "f′(x) = 3(8)x² + 2(3)x − 5. Substituting x = 8 gives 3×8×8² + 2×3×8 − 5 = 1531.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00099', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^8 dx.",
    ["2.11","-0.89","0.11","1.11"],
    ["C"],
    "∫₀¹ x^8 dx = [x^9/(9)]₀¹ = 1/9 = 0.11.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00100', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[8, 0], [0, 9]].",
    ["72","100.8","86.4","57.6"],
    ["A"],
    "Det = 8×9 − 0 = 72.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00101', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 9, common difference 9, and 11 terms. Find the sum of all terms.",
    ["831.6","475.2","712.8","594"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 11/2[2×9+(11−1)×9] = 594.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00102', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 5 terms of the GP 1, 9, 81, … .",
    ["8857.2","10333.4","7381","5904.8"],
    ["C"],
    "Sₙ = (rⁿ−1)/(r−1) = (9^5−1)/(9−1) = 7381.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00103', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 8x² + (-9)x + 6 = 0, find the sum of its roots.",
    ["2.12","0.12","1.12","3.12"],
    ["C"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-9)/8 = 1.12.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00104', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (8, 2) and (16, 2).",
    ["8","11.2","6.4","9.6"],
    ["A"],
    "d = √[(16−8)²+(2−2)²] = 8.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00105', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 8i + 9j and b = 8i + 9j, calculate a·b.",
    ["203","174","116","145"],
    ["D"],
    "a·b = 8×8 + 9×9 = 145.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00106', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/9 and P(B)=1/10. Find P(A∩B).",
    ["2.01","-0.99","1.01","0.01"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/9×1/10=1/90 = 0.01.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00107', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(8x)/x, where x is measured in radians.",
    ["19.2","22.4","12.8","16"],
    ["D"],
    "Write it as 8×[sin(8x)/(8x)]. The standard limit is 1, so the value is 8.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00108', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 9x² + 4x, find the slope of the tangent at x = 1.",
    ["10.4","13","18.2","15.6"],
    ["B"],
    "dy/dx = 2(9)x + 4. At x=1, slope = 18+4 = 13.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00109', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 9 units. Express your answer in terms of π.",
    ["81π − 1","81π + 1","2×(81π)","81π"],
    ["D"],
    "A = πr² = π×9² = 81π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00110', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Medium', 'single_correct',
    "Calculate the determinant of [[9, 2], [2, 3]].",
    ["18.4","32.2","23","27.6"],
    ["C"],
    "Det = ac − b² = 9×3 − 2² = 23.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00111', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 12 distinct objects?",
    ["308","264","220","176"],
    ["C"],
    "The number of selections is ⁿCᵣ = 12!/[3!(9)!] = 220.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00112', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 9x³ + 0x² − 5x + 2, find f′(9).",
    ["2200","3080","2640","1760"],
    ["A"],
    "f′(x) = 3(9)x² + 2(0)x − 5. Substituting x = 9 gives 3×9×9² + 2×0×9 − 5 = 2200.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00113', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^9 dx.",
    ["-0.9","2.1","0.1","1.1"],
    ["C"],
    "∫₀¹ x^9 dx = [x^10/(10)]₀¹ = 1/10 = 0.1.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00114', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[9, 0], [0, 10]].",
    ["108","126","72","90"],
    ["D"],
    "Det = 9×10 − 0 = 90.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00115', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 10, common difference 10, and 12 terms. Find the sum of all terms.",
    ["780","624","1092","936"],
    ["A"],
    "Sₙ = n/2[2a+(n−1)d] = 12/2[2×10+(12−1)×10] = 780.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00116', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 6 terms of the GP 1, 10, 100, … .",
    ["88888.8","133333.2","111111","155555.4"],
    ["C"],
    "Sₙ = (rⁿ−1)/(r−1) = (10^6−1)/(10−1) = 111111.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00117', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 9x² + (-10)x + 6 = 0, find the sum of its roots.",
    ["2.11","1.11","0.11","3.11"],
    ["B"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-10)/9 = 1.11.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00118', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (9, 3) and (18, 3).",
    ["7.2","10.8","12.6","9"],
    ["D"],
    "d = √[(18−9)²+(3−3)²] = 9.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00119', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 9i + 10j and b = 1i + 10j, calculate a·b.",
    ["87.2","152.6","109","130.8"],
    ["C"],
    "a·b = 9×1 + 10×10 = 109.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00120', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/10 and P(B)=1/11. Find P(A∩B).",
    ["7.27e-03","5.45e-03","9.09e-03","0.01"],
    ["C"],
    "For independent events, P(A∩B)=P(A)P(B)=1/10×1/11=1/110 = 9.09e-03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00121', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(9x)/x, where x is measured in radians.",
    ["14.4","18","21.6","25.2"],
    ["B"],
    "Write it as 9×[sin(9x)/(9x)]. The standard limit is 1, so the value is 9.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00122', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 10x² + 5x, find the slope of the tangent at x = 2.",
    ["30","35","25","20"],
    ["C"],
    "dy/dx = 2(10)x + 5. At x=2, slope = 40+5 = 25.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00123', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 10 units. Express your answer in terms of π.",
    ["100π","100π − 1","2×(100π)","100π + 1"],
    ["A"],
    "A = πr² = π×10² = 100π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00124', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Medium', 'single_correct',
    "Calculate the determinant of [[10, 3], [3, 4]].",
    ["43.4","24.8","31","37.2"],
    ["C"],
    "Det = ac − b² = 10×4 − 3² = 31.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00125', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Medium', 'single_correct',
    "How many ways can 4 objects be selected from 13 distinct objects?",
    ["1001","715","572","858"],
    ["B"],
    "The number of selections is ⁿCᵣ = 13!/[4!(9)!] = 715.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00126', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 10x³ + 1x² − 5x + 2, find f′(1).",
    ["40.6","23.2","29","34.8"],
    ["C"],
    "f′(x) = 3(10)x² + 2(1)x − 5. Substituting x = 1 gives 3×10×1² + 2×1×1 − 5 = 29.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00127', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^10 dx.",
    ["-0.91","2.09","0.09","1.09"],
    ["C"],
    "∫₀¹ x^10 dx = [x^11/(11)]₀¹ = 1/11 = 0.09.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00128', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[10, 0], [0, 11]].",
    ["132","88","110","154"],
    ["C"],
    "Det = 10×11 − 0 = 110.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00129', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 11, common difference 11, and 13 terms. Find the sum of all terms.",
    ["1201.2","1001","800.8","1401.4"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 13/2[2×11+(13−1)×11] = 1001.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00130', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 7 terms of the GP 1, 11, 121, … .",
    ["1558973.6","2338460.4","1948717","2728203.8"],
    ["C"],
    "Sₙ = (rⁿ−1)/(r−1) = (11^7−1)/(11−1) = 1948717.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00131', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 10x² + (-11)x + 6 = 0, find the sum of its roots.",
    ["3.1","0.1","1.1","2.1"],
    ["C"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-11)/10 = 1.1.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00132', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (10, 4) and (20, 4).",
    ["10","12","14","8"],
    ["A"],
    "d = √[(20−10)²+(4−4)²] = 10.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00133', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 10i + 11j and b = 2i + 2j, calculate a·b.",
    ["33.6","42","50.4","58.8"],
    ["B"],
    "a·b = 10×2 + 11×2 = 42.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00134', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/11 and P(B)=1/12. Find P(A∩B).",
    ["0.01","7.58e-03","9.09e-03","6.06e-03"],
    ["B"],
    "For independent events, P(A∩B)=P(A)P(B)=1/11×1/12=1/132 = 7.58e-03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00135', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(10x)/x, where x is measured in radians.",
    ["28","24","20","16"],
    ["C"],
    "Write it as 10×[sin(10x)/(10x)]. The standard limit is 1, so the value is 10.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00136', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 11x² + 6x, find the slope of the tangent at x = 3.",
    ["46.8","54.6","31.2","39"],
    ["D"],
    "dy/dx = 2(11)x + 6. At x=3, slope = 66+6 = 39.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00137', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 11 units. Express your answer in terms of π.",
    ["121π","2×(121π)","121π − 1","121π + 1"],
    ["A"],
    "A = πr² = π×11² = 121π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00138', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[11, 4], [4, 5]].",
    ["54.6","46.8","31.2","39"],
    ["D"],
    "Det = ac − b² = 11×5 − 4² = 39.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00139', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Medium', 'single_correct',
    "How many ways can 2 objects be selected from 14 distinct objects?",
    ["91","72.8","127.4","109.2"],
    ["A"],
    "The number of selections is ⁿCᵣ = 14!/[2!(12)!] = 91.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00140', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 11x³ + 2x² − 5x + 2, find f′(2).",
    ["139","194.6","111.2","166.8"],
    ["A"],
    "f′(x) = 3(11)x² + 2(2)x − 5. Substituting x = 2 gives 3×11×2² + 2×2×2 − 5 = 139.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00141', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^11 dx.",
    ["2.08","0.08","-0.92","1.08"],
    ["B"],
    "∫₀¹ x^11 dx = [x^12/(12)]₀¹ = 1/12 = 0.08.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00142', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[11, 0], [0, 12]].",
    ["105.6","184.8","132","158.4"],
    ["C"],
    "Det = 11×12 − 0 = 132.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00143', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 12, common difference 12, and 4 terms. Find the sum of all terms.",
    ["96","168","120","144"],
    ["C"],
    "Sₙ = n/2[2a+(n−1)d] = 4/2[2×12+(4−1)×12] = 120.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00144', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 3 terms of the GP 1, 12, 144, … .",
    ["125.6","157","188.4","219.8"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (12^3−1)/(12−1) = 157.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00145', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 11x² + (-12)x + 6 = 0, find the sum of its roots.",
    ["1.09","0.09","3.09","2.09"],
    ["A"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-12)/11 = 1.09.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00146', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (11, 5) and (22, 5).",
    ["11","15.4","8.8","13.2"],
    ["A"],
    "d = √[(22−11)²+(5−5)²] = 11.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00147', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 11i + 12j and b = 3i + 3j, calculate a·b.",
    ["82.8","96.6","69","55.2"],
    ["C"],
    "a·b = 11×3 + 12×3 = 69.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00148', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/12 and P(B)=1/13. Find P(A∩B).",
    ["8.97e-03","7.69e-03","6.41e-03","5.13e-03"],
    ["C"],
    "For independent events, P(A∩B)=P(A)P(B)=1/12×1/13=1/156 = 6.41e-03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00149', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(11x)/x, where x is measured in radians.",
    ["30.8","26.4","17.6","22"],
    ["D"],
    "Write it as 11×[sin(11x)/(11x)]. The standard limit is 1, so the value is 11.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00150', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 12x² + 7x, find the slope of the tangent at x = 4.",
    ["55","77","66","44"],
    ["A"],
    "dy/dx = 2(12)x + 7. At x=4, slope = 96+7 = 55.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00151', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 12 units. Express your answer in terms of π.",
    ["144π + 1","2×(144π)","144π","144π − 1"],
    ["C"],
    "A = πr² = π×12² = 144π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00152', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Medium', 'single_correct',
    "Calculate the determinant of [[12, 5], [5, 1]].",
    ["-13","-15.6","-7.8","-10.4"],
    ["A"],
    "Det = ac − b² = 12×1 − 5² = -13.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00153', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 15 distinct objects?",
    ["546","637","364","455"],
    ["D"],
    "The number of selections is ⁿCᵣ = 15!/[3!(12)!] = 455.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00154', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 1x³ + 3x² − 5x + 2, find f′(3).",
    ["46","36.8","64.4","55.2"],
    ["A"],
    "f′(x) = 3(1)x² + 2(3)x − 5. Substituting x = 3 gives 3×1×3² + 2×3×3 − 5 = 46.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00155', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^12 dx.",
    ["0.08","2.08","-0.92","1.08"],
    ["A"],
    "∫₀¹ x^12 dx = [x^13/(13)]₀¹ = 1/13 = 0.08.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00156', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[12, 0], [0, 13]].",
    ["218.4","187.2","124.8","156"],
    ["D"],
    "Det = 12×13 − 0 = 156.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00157', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 13, common difference 13, and 5 terms. Find the sum of all terms.",
    ["156","195","273","234"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 5/2[2×13+(5−1)×13] = 195.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00158', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 4 terms of the GP 1, 13, 169, … .",
    ["1904","2856","2380","3332"],
    ["C"],
    "Sₙ = (rⁿ−1)/(r−1) = (13^4−1)/(13−1) = 2380.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00159', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 12x² + (-13)x + 6 = 0, find the sum of its roots.",
    ["1.08","0.08","3.08","2.08"],
    ["A"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-13)/12 = 1.08.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00160', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (12, 6) and (24, 6).",
    ["9.6","14.4","12","16.8"],
    ["C"],
    "d = √[(24−12)²+(6−6)²] = 12.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00161', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 12i + 13j and b = 4i + 4j, calculate a·b.",
    ["120","100","140","80"],
    ["B"],
    "a·b = 12×4 + 13×4 = 100.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00162', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/13 and P(B)=1/3. Find P(A∩B).",
    ["2.03","-0.97","1.03","0.03"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/13×1/3=1/39 = 0.03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00163', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(12x)/x, where x is measured in radians.",
    ["28.8","19.2","33.6","24"],
    ["D"],
    "Write it as 12×[sin(12x)/(12x)]. The standard limit is 1, so the value is 12.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00164', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 13x² + 8x, find the slope of the tangent at x = 5.",
    ["87.6","102.2","58.4","73"],
    ["D"],
    "dy/dx = 2(13)x + 8. At x=5, slope = 130+8 = 73.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00165', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 13 units. Express your answer in terms of π.",
    ["169π − 1","169π","169π + 1","2×(169π)"],
    ["B"],
    "A = πr² = π×13² = 169π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00166', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Medium', 'single_correct',
    "Calculate the determinant of [[13, 6], [6, 2]].",
    ["-6","-8","-10","-12"],
    ["C"],
    "Det = ac − b² = 13×2 − 6² = -10.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00167', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Medium', 'single_correct',
    "How many ways can 4 objects be selected from 16 distinct objects?",
    ["1820","2548","2184","1456"],
    ["A"],
    "The number of selections is ⁿCᵣ = 16!/[4!(12)!] = 1820.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00168', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 2x³ + 0x² − 5x + 2, find f′(4).",
    ["157.2","104.8","183.4","131"],
    ["D"],
    "f′(x) = 3(2)x² + 2(0)x − 5. Substituting x = 4 gives 3×2×4² + 2×0×4 − 5 = 131.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00169', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^13 dx.",
    ["1.07","0.07","-0.93","2.07"],
    ["B"],
    "∫₀¹ x^13 dx = [x^14/(14)]₀¹ = 1/14 = 0.07.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00170', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[13, 0], [0, 14]].",
    ["218.4","182","145.6","254.8"],
    ["B"],
    "Det = 13×14 − 0 = 182.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00171', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 14, common difference 14, and 6 terms. Find the sum of all terms.",
    ["235.2","294","411.6","352.8"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 6/2[2×14+(6−1)×14] = 294.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00172', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 5 terms of the GP 1, 14, 196, … .",
    ["57919.4","41371","33096.8","49645.2"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (14^5−1)/(14−1) = 41371.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00173', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 13x² + (-14)x + 6 = 0, find the sum of its roots.",
    ["0.08","1.08","3.08","2.08"],
    ["B"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-14)/13 = 1.08.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00174', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (13, 7) and (26, 1).",
    ["17.18","20.04","11.45","14.32"],
    ["D"],
    "d = √[(26−13)²+(1−7)²] = 14.32.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00175', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 13i + 14j and b = 5i + 5j, calculate a·b.",
    ["162","189","135","108"],
    ["C"],
    "a·b = 13×5 + 14×5 = 135.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00176', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/14 and P(B)=1/4. Find P(A∩B).",
    ["2.02","1.02","0.02","-0.98"],
    ["C"],
    "For independent events, P(A∩B)=P(A)P(B)=1/14×1/4=1/56 = 0.02.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00177', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(13x)/x, where x is measured in radians.",
    ["31.2","20.8","26","36.4"],
    ["C"],
    "Write it as 13×[sin(13x)/(13x)]. The standard limit is 1, so the value is 13.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00178', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 14x² + 3x, find the slope of the tangent at x = 6.",
    ["69.6","104.4","87","121.8"],
    ["C"],
    "dy/dx = 2(14)x + 3. At x=6, slope = 168+3 = 87.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00179', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 14 units. Express your answer in terms of π.",
    ["196π − 1","2×(196π)","196π + 1","196π"],
    ["D"],
    "A = πr² = π×14² = 196π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00180', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[14, 1], [1, 3]].",
    ["57.4","41","32.8","49.2"],
    ["B"],
    "Det = ac − b² = 14×3 − 1² = 41.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00181', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Medium', 'single_correct',
    "How many ways can 2 objects be selected from 17 distinct objects?",
    ["163.2","190.4","136","108.8"],
    ["C"],
    "The number of selections is ⁿCᵣ = 17!/[2!(15)!] = 136.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00182', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 3x³ + 1x² − 5x + 2, find f′(5).",
    ["336","280","224","392"],
    ["B"],
    "f′(x) = 3(3)x² + 2(1)x − 5. Substituting x = 5 gives 3×3×5² + 2×1×5 − 5 = 280.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00183', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^14 dx.",
    ["2.07","-0.93","1.07","0.07"],
    ["D"],
    "∫₀¹ x^14 dx = [x^15/(15)]₀¹ = 1/15 = 0.07.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00184', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[14, 0], [0, 15]].",
    ["168","252","210","294"],
    ["C"],
    "Det = 14×15 − 0 = 210.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00185', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 15, common difference 2, and 7 terms. Find the sum of all terms.",
    ["117.6","176.4","205.8","147"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 7/2[2×15+(7−1)×2] = 147.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00186', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 6 terms of the GP 1, 15, 225, … .",
    ["813616","1139062.4","976339.2","650892.8"],
    ["A"],
    "Sₙ = (rⁿ−1)/(r−1) = (15^6−1)/(15−1) = 813616.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00187', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 14x² + (-2)x + 6 = 0, find the sum of its roots.",
    ["2.14","0.14","1.14","-0.86"],
    ["B"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-2)/14 = 0.14.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00188', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (14, 8) and (28, 2).",
    ["21.32","12.19","15.23","18.28"],
    ["C"],
    "d = √[(28−14)²+(2−8)²] = 15.23.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00189', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 14i + 2j and b = 6i + 6j, calculate a·b.",
    ["115.2","96","134.4","76.8"],
    ["B"],
    "a·b = 14×6 + 2×6 = 96.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00190', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/15 and P(B)=1/5. Find P(A∩B).",
    ["1.01","-0.99","0.01","2.01"],
    ["C"],
    "For independent events, P(A∩B)=P(A)P(B)=1/15×1/5=1/75 = 0.01.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00191', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(14x)/x, where x is measured in radians.",
    ["28","33.6","22.4","39.2"],
    ["A"],
    "Write it as 14×[sin(14x)/(14x)]. The standard limit is 1, so the value is 14.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00192', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 15x² + 4x, find the slope of the tangent at x = 7.",
    ["109","152.6","130.8","87.2"],
    ["A"],
    "dy/dx = 2(15)x + 4. At x=7, slope = 210+4 = 109.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00193', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 15 units. Express your answer in terms of π.",
    ["225π","225π − 1","225π + 1","2×(225π)"],
    ["A"],
    "A = πr² = π×15² = 225π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00194', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Medium', 'single_correct',
    "Calculate the determinant of [[15, 2], [2, 4]].",
    ["67.2","78.4","56","44.8"],
    ["C"],
    "Det = ac − b² = 15×4 − 2² = 56.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00195', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 18 distinct objects?",
    ["979.2","652.8","1142.4","816"],
    ["D"],
    "The number of selections is ⁿCᵣ = 18!/[3!(15)!] = 816.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00196', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 4x³ + 2x² − 5x + 2, find f′(6).",
    ["597.8","341.6","427","512.4"],
    ["C"],
    "f′(x) = 3(4)x² + 2(2)x − 5. Substituting x = 6 gives 3×4×6² + 2×2×6 − 5 = 427.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00197', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^15 dx.",
    ["-0.94","2.06","0.06","1.06"],
    ["C"],
    "∫₀¹ x^15 dx = [x^16/(16)]₀¹ = 1/16 = 0.06.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00198', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[15, 0], [0, 16]].",
    ["288","336","192","240"],
    ["D"],
    "Det = 15×16 − 0 = 240.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00199', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 16, common difference 3, and 8 terms. Find the sum of all terms.",
    ["296.8","169.6","212","254.4"],
    ["C"],
    "Sₙ = n/2[2a+(n−1)d] = 8/2[2×16+(8−1)×3] = 212.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00200', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 7 terms of the GP 1, 16, 256, … .",
    ["21474836.4","25053975.8","14316557.6","17895697"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (16^7−1)/(16−1) = 17895697.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00201', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 15x² + (-3)x + 6 = 0, find the sum of its roots.",
    ["2.2","0.2","1.2","-0.8"],
    ["B"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-3)/15 = 0.2.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00202', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (15, 2) and (30, 3).",
    ["12.03","18.04","15.03","21.05"],
    ["C"],
    "d = √[(30−15)²+(3−2)²] = 15.03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00203', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 15i + 3j and b = 7i + 7j, calculate a·b.",
    ["100.8","151.2","126","176.4"],
    ["C"],
    "a·b = 15×7 + 3×7 = 126.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00204', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/16 and P(B)=1/6. Find P(A∩B).",
    ["-0.99","1.01","0.01","2.01"],
    ["C"],
    "For independent events, P(A∩B)=P(A)P(B)=1/16×1/6=1/96 = 0.01.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00205', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(15x)/x, where x is measured in radians.",
    ["24","30","36","42"],
    ["B"],
    "Write it as 15×[sin(15x)/(15x)]. The standard limit is 1, so the value is 15.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00206', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 16x² + 5x, find the slope of the tangent at x = 1.",
    ["16.8","29.4","25.2","21"],
    ["D"],
    "dy/dx = 2(16)x + 5. At x=1, slope = 32+5 = 21.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00207', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 16 units. Express your answer in terms of π.",
    ["256π − 1","256π + 1","256π","2×(256π)"],
    ["C"],
    "A = πr² = π×16² = 256π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00208', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Medium', 'single_correct',
    "Calculate the determinant of [[16, 3], [3, 5]].",
    ["56.8","99.4","71","85.2"],
    ["C"],
    "Det = ac − b² = 16×5 − 3² = 71.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00209', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Medium', 'single_correct',
    "How many ways can 4 objects be selected from 19 distinct objects?",
    ["5426.4","4651.2","3876","3100.8"],
    ["C"],
    "The number of selections is ⁿCᵣ = 19!/[4!(15)!] = 3876.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00210', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 5x³ + 3x² − 5x + 2, find f′(7).",
    ["595.2","892.8","744","1041.6"],
    ["C"],
    "f′(x) = 3(5)x² + 2(3)x − 5. Substituting x = 7 gives 3×5×7² + 2×3×7 − 5 = 744.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00211', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^16 dx.",
    ["0.06","2.06","1.06","-0.94"],
    ["A"],
    "∫₀¹ x^16 dx = [x^17/(17)]₀¹ = 1/17 = 0.06.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00212', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[16, 0], [0, 17]].",
    ["326.4","217.6","380.8","272"],
    ["D"],
    "Det = 16×17 − 0 = 272.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00213', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 17, common difference 4, and 9 terms. Find the sum of all terms.",
    ["297","415.8","356.4","237.6"],
    ["A"],
    "Sₙ = n/2[2a+(n−1)d] = 9/2[2×17+(9−1)×4] = 297.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00214', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 3 terms of the GP 1, 17, 289, … .",
    ["307","368.4","429.8","245.6"],
    ["A"],
    "Sₙ = (rⁿ−1)/(r−1) = (17^3−1)/(17−1) = 307.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00215', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 16x² + (-4)x + 6 = 0, find the sum of its roots.",
    ["0.25","-0.75","1.25","2.25"],
    ["A"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-4)/16 = 0.25.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00216', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (16, 3) and (32, 4).",
    ["22.44","12.82","19.24","16.03"],
    ["D"],
    "d = √[(32−16)²+(4−3)²] = 16.03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00217', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 16i + 4j and b = 8i + 8j, calculate a·b.",
    ["128","192","160","224"],
    ["C"],
    "a·b = 16×8 + 4×8 = 160.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00218', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/17 and P(B)=1/7. Find P(A∩B).",
    ["5.04e-03","0.01","6.72e-03","8.40e-03"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/17×1/7=1/119 = 8.40e-03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00219', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(16x)/x, where x is measured in radians.",
    ["25.6","32","44.8","38.4"],
    ["B"],
    "Write it as 16×[sin(16x)/(16x)]. The standard limit is 1, so the value is 16.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00220', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 17x² + 6x, find the slope of the tangent at x = 2.",
    ["56","48","40","32"],
    ["C"],
    "dy/dx = 2(17)x + 6. At x=2, slope = 68+6 = 40.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00221', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 17 units. Express your answer in terms of π.",
    ["2×(289π)","289π − 1","289π + 1","289π"],
    ["D"],
    "A = πr² = π×17² = 289π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00222', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[17, 4], [4, 1]].",
    ["2","3","0","1"],
    ["D"],
    "Det = ac − b² = 17×1 − 4² = 1.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00223', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Medium', 'single_correct',
    "How many ways can 2 objects be selected from 20 distinct objects?",
    ["190","228","266","152"],
    ["A"],
    "The number of selections is ⁿCᵣ = 20!/[2!(18)!] = 190.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00224', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 6x³ + 0x² − 5x + 2, find f′(8).",
    ["1179","943.2","1650.6","1414.8"],
    ["A"],
    "f′(x) = 3(6)x² + 2(0)x − 5. Substituting x = 8 gives 3×6×8² + 2×0×8 − 5 = 1179.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00225', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^17 dx.",
    ["2.06","-0.94","1.06","0.06"],
    ["D"],
    "∫₀¹ x^17 dx = [x^18/(18)]₀¹ = 1/18 = 0.06.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00226', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[17, 0], [0, 18]].",
    ["367.2","306","428.4","244.8"],
    ["B"],
    "Det = 17×18 − 0 = 306.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00227', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 18, common difference 5, and 10 terms. Find the sum of all terms.",
    ["567","324","405","486"],
    ["C"],
    "Sₙ = n/2[2a+(n−1)d] = 10/2[2×18+(10−1)×5] = 405.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00228', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 4 terms of the GP 1, 18, 324, … .",
    ["8645","4940","7410","6175"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (18^4−1)/(18−1) = 6175.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00229', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 17x² + (-5)x + 6 = 0, find the sum of its roots.",
    ["0.29","2.29","1.29","-0.71"],
    ["A"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-5)/17 = 0.29.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00230', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (17, 4) and (34, 5).",
    ["23.84","17.03","13.62","20.44"],
    ["B"],
    "d = √[(34−17)²+(5−4)²] = 17.03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00231', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 17i + 5j and b = 1i + 9j, calculate a·b.",
    ["86.8","49.6","62","74.4"],
    ["C"],
    "a·b = 17×1 + 5×9 = 62.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00232', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/18 and P(B)=1/8. Find P(A∩B).",
    ["5.56e-03","8.33e-03","6.94e-03","9.72e-03"],
    ["C"],
    "For independent events, P(A∩B)=P(A)P(B)=1/18×1/8=1/144 = 6.94e-03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00233', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(17x)/x, where x is measured in radians.",
    ["27.2","40.8","34","47.6"],
    ["C"],
    "Write it as 17×[sin(17x)/(17x)]. The standard limit is 1, so the value is 17.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00234', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 18x² + 7x, find the slope of the tangent at x = 3.",
    ["48.8","73.2","61","85.4"],
    ["C"],
    "dy/dx = 2(18)x + 7. At x=3, slope = 108+7 = 61.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00235', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 18 units. Express your answer in terms of π.",
    ["324π","2×(324π)","324π − 1","324π + 1"],
    ["A"],
    "A = πr² = π×18² = 324π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00236', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Medium', 'single_correct',
    "Calculate the determinant of [[18, 5], [5, 2]].",
    ["13.2","15.4","11","8.8"],
    ["C"],
    "Det = ac − b² = 18×2 − 5² = 11.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00237', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 21 distinct objects?",
    ["1596","1064","1330","1862"],
    ["C"],
    "The number of selections is ⁿCᵣ = 21!/[3!(18)!] = 1330.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00238', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 7x³ + 1x² − 5x + 2, find f′(9).",
    ["2450","1750","2100","1400"],
    ["B"],
    "f′(x) = 3(7)x² + 2(1)x − 5. Substituting x = 9 gives 3×7×9² + 2×1×9 − 5 = 1750.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00239', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^18 dx.",
    ["-0.95","1.05","0.05","2.05"],
    ["C"],
    "∫₀¹ x^18 dx = [x^19/(19)]₀¹ = 1/19 = 0.05.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00240', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[18, 0], [0, 2]].",
    ["50.4","43.2","36","28.8"],
    ["C"],
    "Det = 18×2 − 0 = 36.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00241', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 19, common difference 6, and 11 terms. Find the sum of all terms.",
    ["539","754.6","431.2","646.8"],
    ["A"],
    "Sₙ = n/2[2a+(n−1)d] = 11/2[2×19+(11−1)×6] = 539.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00242', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 5 terms of the GP 1, 19, 361, … .",
    ["165073.2","137561","192585.4","110048.8"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (19^5−1)/(19−1) = 137561.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00243', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 18x² + (-6)x + 6 = 0, find the sum of its roots.",
    ["2.33","0.33","1.33","-0.67"],
    ["B"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-6)/18 = 0.33.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00244', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (18, 5) and (36, 6).",
    ["21.63","18.03","14.42","25.24"],
    ["B"],
    "d = √[(36−18)²+(6−5)²] = 18.03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00245', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 18i + 6j and b = 2i + 10j, calculate a·b.",
    ["76.8","96","115.2","134.4"],
    ["B"],
    "a·b = 18×2 + 6×10 = 96.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00246', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/19 and P(B)=1/9. Find P(A∩B).",
    ["8.19e-03","7.02e-03","5.85e-03","4.68e-03"],
    ["C"],
    "For independent events, P(A∩B)=P(A)P(B)=1/19×1/9=1/171 = 5.85e-03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00247', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(18x)/x, where x is measured in radians.",
    ["36","43.2","50.4","28.8"],
    ["A"],
    "Write it as 18×[sin(18x)/(18x)]. The standard limit is 1, so the value is 18.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00248', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 19x² + 8x, find the slope of the tangent at x = 4.",
    ["84","100.8","117.6","67.2"],
    ["A"],
    "dy/dx = 2(19)x + 8. At x=4, slope = 152+8 = 84.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00249', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 19 units. Express your answer in terms of π.",
    ["361π + 1","361π","361π − 1","2×(361π)"],
    ["B"],
    "A = πr² = π×19² = 361π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00250', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Medium', 'single_correct',
    "Calculate the determinant of [[19, 6], [6, 3]].",
    ["16.8","25.2","21","29.4"],
    ["C"],
    "Det = ac − b² = 19×3 − 6² = 21.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00251', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Medium', 'single_correct',
    "How many ways can 4 objects be selected from 22 distinct objects?",
    ["8778","5852","7315","10241"],
    ["C"],
    "The number of selections is ⁿCᵣ = 22!/[4!(18)!] = 7315.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00252', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 8x³ + 2x² − 5x + 2, find f′(1).",
    ["32.4","37.8","21.6","27"],
    ["D"],
    "f′(x) = 3(8)x² + 2(2)x − 5. Substituting x = 1 gives 3×8×1² + 2×2×1 − 5 = 27.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00253', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^19 dx.",
    ["1.05","-0.95","0.05","2.05"],
    ["C"],
    "∫₀¹ x^19 dx = [x^20/(20)]₀¹ = 1/20 = 0.05.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00254', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[19, 0], [0, 3]].",
    ["68.4","45.6","57","79.8"],
    ["C"],
    "Det = 19×3 − 0 = 57.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00255', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 20, common difference 7, and 12 terms. Find the sum of all terms.",
    ["561.6","842.4","982.8","702"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 12/2[2×20+(12−1)×7] = 702.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00256', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 6 terms of the GP 1, 20, 400, … .",
    ["4042105.2","2694736.8","4715789.4","3368421"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (20^6−1)/(20−1) = 3368421.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00257', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 19x² + (-7)x + 6 = 0, find the sum of its roots.",
    ["2.37","0.37","-0.63","1.37"],
    ["B"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-7)/19 = 0.37.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00258', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (19, 6) and (38, 1).",
    ["15.72","19.65","27.51","23.58"],
    ["B"],
    "d = √[(38−19)²+(1−6)²] = 19.65.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00259', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 19i + 7j and b = 3i + 2j, calculate a·b.",
    ["85.2","56.8","99.4","71"],
    ["D"],
    "a·b = 19×3 + 7×2 = 71.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00260', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/20 and P(B)=1/10. Find P(A∩B).",
    ["5.00e-03","7.00e-03","4.00e-03","6.00e-03"],
    ["A"],
    "For independent events, P(A∩B)=P(A)P(B)=1/20×1/10=1/200 = 5.00e-03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00261', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(19x)/x, where x is measured in radians.",
    ["38","45.6","30.4","53.2"],
    ["A"],
    "Write it as 19×[sin(19x)/(19x)]. The standard limit is 1, so the value is 19.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00262', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 20x² + 3x, find the slope of the tangent at x = 5.",
    ["103","144.2","82.4","123.6"],
    ["A"],
    "dy/dx = 2(20)x + 3. At x=5, slope = 200+3 = 103.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00263', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 20 units. Express your answer in terms of π.",
    ["400π − 1","400π + 1","2×(400π)","400π"],
    ["D"],
    "A = πr² = π×20² = 400π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00264', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[20, 1], [1, 4]].",
    ["94.8","79","63.2","110.6"],
    ["B"],
    "Det = ac − b² = 20×4 − 1² = 79.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00265', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Medium', 'single_correct',
    "How many ways can 2 objects be selected from 23 distinct objects?",
    ["202.4","253","303.6","354.2"],
    ["B"],
    "The number of selections is ⁿCᵣ = 23!/[2!(21)!] = 253.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00266', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 9x³ + 3x² − 5x + 2, find f′(2).",
    ["123","147.6","172.2","98.4"],
    ["A"],
    "f′(x) = 3(9)x² + 2(3)x − 5. Substituting x = 2 gives 3×9×2² + 2×3×2 − 5 = 123.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00267', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^20 dx.",
    ["2.05","1.05","0.05","-0.95"],
    ["C"],
    "∫₀¹ x^20 dx = [x^21/(21)]₀¹ = 1/21 = 0.05.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00268', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[20, 0], [0, 4]].",
    ["80","112","64","96"],
    ["A"],
    "Det = 20×4 − 0 = 80.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00269', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 21, common difference 8, and 13 terms. Find the sum of all terms.",
    ["1076.4","1255.8","897","717.6"],
    ["C"],
    "Sₙ = n/2[2a+(n−1)d] = 13/2[2×21+(13−1)×8] = 897.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00270', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 7 terms of the GP 1, 21, 441, … .",
    ["90054427","72043541.6","126076197.8","108065312.4"],
    ["A"],
    "Sₙ = (rⁿ−1)/(r−1) = (21^7−1)/(21−1) = 90054427.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00271', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 20x² + (-8)x + 6 = 0, find the sum of its roots.",
    ["-0.6","2.4","0.4","1.4"],
    ["C"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-8)/20 = 0.4.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00272', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (20, 7) and (40, 2).",
    ["28.86","20.62","24.74","16.49"],
    ["B"],
    "d = √[(40−20)²+(2−7)²] = 20.62.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00273', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 20i + 8j and b = 4i + 3j, calculate a·b.",
    ["145.6","104","124.8","83.2"],
    ["B"],
    "a·b = 20×4 + 8×3 = 104.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00274', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/21 and P(B)=1/11. Find P(A∩B).",
    ["6.06e-03","3.46e-03","5.19e-03","4.33e-03"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/21×1/11=1/231 = 4.33e-03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00275', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(20x)/x, where x is measured in radians.",
    ["32","48","56","40"],
    ["D"],
    "Write it as 20×[sin(20x)/(20x)]. The standard limit is 1, so the value is 20.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00276', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 21x² + 4x, find the slope of the tangent at x = 6.",
    ["104","130","156","182"],
    ["B"],
    "dy/dx = 2(21)x + 4. At x=6, slope = 252+4 = 130.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00277', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 21 units. Express your answer in terms of π.",
    ["441π + 1","2×(441π)","441π − 1","441π"],
    ["D"],
    "A = πr² = π×21² = 441π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00278', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Medium', 'single_correct',
    "Calculate the determinant of [[21, 2], [2, 5]].",
    ["141.4","80.8","121.2","101"],
    ["D"],
    "Det = ac − b² = 21×5 − 2² = 101.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00279', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 24 distinct objects?",
    ["2024","2833.6","1619.2","2428.8"],
    ["A"],
    "The number of selections is ⁿCᵣ = 24!/[3!(21)!] = 2024.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00280', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 10x³ + 0x² − 5x + 2, find f′(3).",
    ["240.8","361.2","421.4","301"],
    ["D"],
    "f′(x) = 3(10)x² + 2(0)x − 5. Substituting x = 3 gives 3×10×3² + 2×0×3 − 5 = 301.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00281', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^21 dx.",
    ["1.05","2.05","0.05","-0.95"],
    ["C"],
    "∫₀¹ x^21 dx = [x^22/(22)]₀¹ = 1/22 = 0.05.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00282', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[21, 0], [0, 5]].",
    ["105","84","126","147"],
    ["A"],
    "Det = 21×5 − 0 = 105.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00283', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 22, common difference 9, and 4 terms. Find the sum of all terms.",
    ["142","113.6","198.8","170.4"],
    ["A"],
    "Sₙ = n/2[2a+(n−1)d] = 4/2[2×22+(4−1)×9] = 142.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00284', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 3 terms of the GP 1, 22, 484, … .",
    ["709.8","405.6","608.4","507"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (22^3−1)/(22−1) = 507.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00285', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 21x² + (-9)x + 6 = 0, find the sum of its roots.",
    ["0.43","-0.57","1.43","2.43"],
    ["A"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-9)/21 = 0.43.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00286', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (21, 8) and (42, 3).",
    ["25.9","17.27","21.59","30.22"],
    ["C"],
    "d = √[(42−21)²+(3−8)²] = 21.59.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00287', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 21i + 9j and b = 5i + 4j, calculate a·b.",
    ["112.8","197.4","141","169.2"],
    ["C"],
    "a·b = 21×5 + 9×4 = 141.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00288', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/22 and P(B)=1/12. Find P(A∩B).",
    ["3.03e-03","4.55e-03","5.30e-03","3.79e-03"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/22×1/12=1/264 = 3.79e-03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00289', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(21x)/x, where x is measured in radians.",
    ["58.8","50.4","33.6","42"],
    ["D"],
    "Write it as 21×[sin(21x)/(21x)]. The standard limit is 1, so the value is 21.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00290', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 22x² + 5x, find the slope of the tangent at x = 7.",
    ["222.6","190.8","127.2","159"],
    ["D"],
    "dy/dx = 2(22)x + 5. At x=7, slope = 308+5 = 159.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00291', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 22 units. Express your answer in terms of π.",
    ["484π − 1","484π + 1","484π","2×(484π)"],
    ["C"],
    "A = πr² = π×22² = 484π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00292', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Medium', 'single_correct',
    "Calculate the determinant of [[22, 3], [3, 1]].",
    ["15.6","18.2","10.4","13"],
    ["D"],
    "Det = ac − b² = 22×1 − 3² = 13.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00293', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Medium', 'single_correct',
    "How many ways can 4 objects be selected from 25 distinct objects?",
    ["12650","17710","10120","15180"],
    ["A"],
    "The number of selections is ⁿCᵣ = 25!/[4!(21)!] = 12650.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00294', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 11x³ + 1x² − 5x + 2, find f′(4).",
    ["523","418.4","732.2","627.6"],
    ["A"],
    "f′(x) = 3(11)x² + 2(1)x − 5. Substituting x = 4 gives 3×11×4² + 2×1×4 − 5 = 523.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00295', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^22 dx.",
    ["1.04","-0.96","2.04","0.04"],
    ["D"],
    "∫₀¹ x^22 dx = [x^23/(23)]₀¹ = 1/23 = 0.04.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00296', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[22, 0], [0, 6]].",
    ["158.4","132","184.8","105.6"],
    ["B"],
    "Det = 22×6 − 0 = 132.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00297', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 23, common difference 10, and 5 terms. Find the sum of all terms.",
    ["172","215","258","301"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 5/2[2×23+(5−1)×10] = 215.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00298', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 4 terms of the GP 1, 23, 529, … .",
    ["10176","15264","17808","12720"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (23^4−1)/(23−1) = 12720.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00299', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 22x² + (-10)x + 6 = 0, find the sum of its roots.",
    ["0.45","-0.55","1.45","2.45"],
    ["A"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-10)/22 = 0.45.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00300', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (22, 2) and (44, 4).",
    ["26.51","30.93","22.09","17.67"],
    ["C"],
    "d = √[(44−22)²+(4−2)²] = 22.09.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00301', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 22i + 10j and b = 6i + 5j, calculate a·b.",
    ["182","218.4","254.8","145.6"],
    ["A"],
    "a·b = 22×6 + 10×5 = 182.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00302', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/23 and P(B)=1/13. Find P(A∩B).",
    ["4.68e-03","3.34e-03","2.68e-03","4.01e-03"],
    ["B"],
    "For independent events, P(A∩B)=P(A)P(B)=1/23×1/13=1/299 = 3.34e-03.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00303', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(22x)/x, where x is measured in radians.",
    ["35.2","44","61.6","52.8"],
    ["B"],
    "Write it as 22×[sin(22x)/(22x)]. The standard limit is 1, so the value is 22.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00304', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 23x² + 6x, find the slope of the tangent at x = 1.",
    ["23.2","40.6","29","34.8"],
    ["C"],
    "dy/dx = 2(23)x + 6. At x=1, slope = 46+6 = 29.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00305', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 23 units. Express your answer in terms of π.",
    ["529π − 1","2×(529π)","529π + 1","529π"],
    ["D"],
    "A = πr² = π×23² = 529π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00306', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[23, 4], [4, 2]].",
    ["30","36","24","42"],
    ["A"],
    "Det = ac − b² = 23×2 − 4² = 30.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00307', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Medium', 'single_correct',
    "How many ways can 2 objects be selected from 26 distinct objects?",
    ["390","260","325","455"],
    ["C"],
    "The number of selections is ⁿCᵣ = 26!/[2!(24)!] = 325.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00308', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 1x³ + 2x² − 5x + 2, find f′(5).",
    ["112","80","64","96"],
    ["B"],
    "f′(x) = 3(1)x² + 2(2)x − 5. Substituting x = 5 gives 3×1×5² + 2×2×5 − 5 = 80.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00309', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^23 dx.",
    ["0.04","2.04","-0.96","1.04"],
    ["A"],
    "∫₀¹ x^23 dx = [x^24/(24)]₀¹ = 1/24 = 0.04.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00310', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Medium', 'single_correct',
    "Find the determinant of the matrix [[23, 0], [0, 7]].",
    ["193.2","225.4","161","128.8"],
    ["C"],
    "Det = 23×7 − 0 = 161.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00311', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 24, common difference 11, and 6 terms. Find the sum of all terms.",
    ["370.8","309","432.6","247.2"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 6/2[2×24+(6−1)×11] = 309.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00312', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 5 terms of the GP 1, 24, 576, … .",
    ["276960.8","346201","484681.4","415441.2"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (24^5−1)/(24−1) = 346201.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00313', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Medium', 'single_correct',
    "For the quadratic equation 23x² + (-11)x + 6 = 0, find the sum of its roots.",
    ["0.48","2.48","-0.52","1.48"],
    ["A"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-11)/23 = 0.48.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00314', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (23, 3) and (46, 5).",
    ["32.32","23.09","27.7","18.47"],
    ["B"],
    "d = √[(46−23)²+(5−3)²] = 23.09.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00315', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 23i + 11j and b = 7i + 6j, calculate a·b.",
    ["227","181.6","317.8","272.4"],
    ["A"],
    "a·b = 23×7 + 11×6 = 227.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00316', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Medium', 'single_correct',
    "Events A and B are independent with P(A)=1/24 and P(B)=1/3. Find P(A∩B).",
    ["2.01","0.01","1.01","-0.99"],
    ["B"],
    "For independent events, P(A∩B)=P(A)P(B)=1/24×1/3=1/72 = 0.01.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00317', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(23x)/x, where x is measured in radians.",
    ["55.2","64.4","46","36.8"],
    ["C"],
    "Write it as 23×[sin(23x)/(23x)]. The standard limit is 1, so the value is 23.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00318', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 24x² + 7x, find the slope of the tangent at x = 2.",
    ["55","44","66","77"],
    ["A"],
    "dy/dx = 2(24)x + 7. At x=2, slope = 96+7 = 55.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00319', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Medium', 'single_correct',
    "Find the area of a circle of radius 24 units. Express your answer in terms of π.",
    ["576π + 1","576π − 1","576π","2×(576π)"],
    ["C"],
    "A = πr² = π×24² = 576π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00320', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Medium', 'single_correct',
    "Calculate the determinant of [[24, 5], [5, 3]].",
    ["65.8","47","37.6","56.4"],
    ["B"],
    "Det = ac − b² = 24×3 − 5² = 47.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00321', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 27 distinct objects?",
    ["2925","4095","2340","3510"],
    ["A"],
    "The number of selections is ⁿCᵣ = 27!/[3!(24)!] = 2925.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00322', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Medium', 'single_correct',
    "If f(x) = 2x³ + 3x² − 5x + 2, find f′(6).",
    ["282","188","329","235"],
    ["D"],
    "f′(x) = 3(2)x² + 2(3)x − 5. Substituting x = 6 gives 3×2×6² + 2×3×6 − 5 = 235.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00323', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Medium', 'single_correct',
    "Evaluate ∫₀¹ x^24 dx.",
    ["0.04","2.04","-0.96","1.04"],
    ["A"],
    "∫₀¹ x^24 dx = [x^25/(25)]₀¹ = 1/25 = 0.04.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00324', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[24, 0], [0, 8]].",
    ["268.8","192","230.4","153.6"],
    ["B"],
    "Det = 24×8 − 0 = 192.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00325', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Medium', 'single_correct',
    "An AP has first term 25, common difference 12, and 7 terms. Find the sum of all terms.",
    ["341.6","427","512.4","597.8"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 7/2[2×25+(7−1)×12] = 427.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00326', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Medium', 'single_correct',
    "Find the sum of the first 6 terms of the GP 1, 25, 625, … .",
    ["10172526","14241536.4","12207031.2","8138020.8"],
    ["A"],
    "Sₙ = (rⁿ−1)/(r−1) = (25^6−1)/(25−1) = 10172526.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00327', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 24x² + (-12)x + 6 = 0, find the sum of its roots.",
    ["1.5","2.5","-0.5","0.5"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-12)/24 = 0.5.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00328', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Medium', 'single_correct',
    "Find the distance between points (24, 4) and (48, 6).",
    ["33.72","28.9","24.08","19.27"],
    ["C"],
    "d = √[(48−24)²+(6−4)²] = 24.08.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00329', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Medium', 'single_correct',
    "For vectors a = 24i + 12j and b = 8i + 7j, calculate a·b.",
    ["220.8","331.2","276","386.4"],
    ["C"],
    "a·b = 24×8 + 12×7 = 276.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00330', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/25 and P(B)=1/4. Find P(A∩B).",
    ["2.01","1.01","-0.99","0.01"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/25×1/4=1/100 = 0.01.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00331', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Medium', 'single_correct',
    "Evaluate limₓ→₀ sin(24x)/x, where x is measured in radians.",
    ["57.6","38.4","67.2","48"],
    ["D"],
    "Write it as 24×[sin(24x)/(24x)]. The standard limit is 1, so the value is 24.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00332', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Medium', 'single_correct',
    "For y = 25x² + 8x, find the slope of the tangent at x = 3.",
    ["99.6","66.4","83","116.2"],
    ["C"],
    "dy/dx = 2(25)x + 8. At x=3, slope = 150+8 = 83.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:moderate","format:single_correct"]
  );

  q('JEE-STYLE-MAT-00333', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 25 units. Express your answer in terms of π.",
    ["625π − 1","625π + 1","2×(625π)","625π"],
    ["D"],
    "A = πr² = π×25² = 625π square units.",
    ["exam:jee_main_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00001', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 72i + 8j and b = 8i + 10j, calculate a·b. Refer to the accompanying schematic.",
    ["787.2","918.4","524.8","656"],
    ["D"],
    "a·b = 72×8 + 8×10 = 656.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00002', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/73 and P(B)=1/8. Find P(A∩B).",
    ["2.05e-03","2.40e-03","1.37e-03","1.71e-03"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/73×1/8=1/584 = 1.71e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00003', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(72x)/x, where x is measured in radians.",
    ["201.6","144","115.2","172.8"],
    ["B"],
    "Write it as 72×[sin(72x)/(72x)]. The standard limit is 1, so the value is 72.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00004', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 73x² + 8x, find the slope of the tangent at x = 2.",
    ["215.6","154","123.2","184.8"],
    ["B"],
    "dy/dx = 2(73)x + 8. At x=2, slope = 292+8 = 154.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00005', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 73 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["5329π","2×(5329π)","5329π − 1","5329π + 1"],
    ["A"],
    "A = πr² = π×73² = 5329π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00006', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[73, 6], [6, 2]]. Refer to the accompanying schematic.",
    ["88","154","132","110"],
    ["D"],
    "Det = ac − b² = 73×2 − 6² = 110.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00007', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 4 objects be selected from 76 distinct objects?",
    ["1282975","1796165","1026380","1539570"],
    ["A"],
    "The number of selections is ⁿCᵣ = 76!/[4!(72)!] = 1282975.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00008', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 7x³ + 0x² − 5x + 2, find f′(1).",
    ["24","20","16","28"],
    ["B"],
    "f′(x) = 3(7)x² + 2(0)x − 5. Substituting x = 1 gives 3×7×1² + 2×0×1 − 5 = 20.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00009', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^73 dx. Refer to the accompanying schematic.",
    ["2.01","1.01","-0.99","0.01"],
    ["D"],
    "∫₀¹ x^73 dx = [x^74/(74)]₀¹ = 1/74 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00010', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[73, 0], [0, 6]].",
    ["350.4","613.2","438","525.6"],
    ["C"],
    "Det = 73×6 − 0 = 438.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00011', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 74, common difference 9, and 6 terms. Find the sum of all terms.",
    ["810.6","463.2","579","694.8"],
    ["C"],
    "Sₙ = n/2[2a+(n−1)d] = 6/2[2×74+(6−1)×9] = 579.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00012', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 5 terms of the GP 1, 74, 5476, … .",
    ["42556291.4","24317880.8","36476821.2","30397351"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (74^5−1)/(74−1) = 30397351.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00013', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 73x² + (-9)x + 6 = 0, find the sum of its roots.",
    ["0.12","-0.88","1.12","2.12"],
    ["A"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-9)/73 = 0.12.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00014', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (73, 4) and (146, 1).",
    ["73.06","87.67","58.45","102.29"],
    ["A"],
    "d = √[(146−73)²+(1−4)²] = 73.06.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00015', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 73i + 9j and b = 1i + 2j, calculate a·b. Refer to the accompanying schematic.",
    ["91","127.4","109.2","72.8"],
    ["A"],
    "a·b = 73×1 + 9×2 = 91.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00016', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/74 and P(B)=1/9. Find P(A∩B).",
    ["2.10e-03","1.80e-03","1.20e-03","1.50e-03"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/74×1/9=1/666 = 1.50e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00017', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(73x)/x, where x is measured in radians.",
    ["204.4","146","116.8","175.2"],
    ["B"],
    "Write it as 73×[sin(73x)/(73x)]. The standard limit is 1, so the value is 73.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00018', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 74x² + 3x, find the slope of the tangent at x = 3.",
    ["180","315","270","225"],
    ["D"],
    "dy/dx = 2(74)x + 3. At x=3, slope = 444+3 = 225.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00019', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 74 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["5476π − 1","5476π + 1","5476π","2×(5476π)"],
    ["C"],
    "A = πr² = π×74² = 5476π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00020', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[74, 1], [1, 3]]. Refer to the accompanying schematic.",
    ["176.8","265.2","221","309.4"],
    ["C"],
    "Det = ac − b² = 74×3 − 1² = 221.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00021', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 2 objects be selected from 77 distinct objects?",
    ["3511.2","4096.4","2926","2340.8"],
    ["C"],
    "The number of selections is ⁿCᵣ = 77!/[2!(75)!] = 2926.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00022', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 8x³ + 1x² − 5x + 2, find f′(2).",
    ["123.6","103","144.2","82.4"],
    ["B"],
    "f′(x) = 3(8)x² + 2(1)x − 5. Substituting x = 2 gives 3×8×2² + 2×1×2 − 5 = 103.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00023', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^74 dx. Refer to the accompanying schematic.",
    ["2.01","0.01","-0.99","1.01"],
    ["B"],
    "∫₀¹ x^74 dx = [x^75/(75)]₀¹ = 1/75 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00024', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[74, 0], [0, 7]].",
    ["725.2","414.4","518","621.6"],
    ["C"],
    "Det = 74×7 − 0 = 518.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00025', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 75, common difference 10, and 7 terms. Find the sum of all terms.",
    ["735","588","882","1029"],
    ["A"],
    "Sₙ = n/2[2a+(n−1)d] = 7/2[2×75+(7−1)×10] = 735.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00026', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 6 terms of the GP 1, 75, 5625, … .",
    ["2886138091.2","1924092060.8","2405115076","3367161106.4"],
    ["C"],
    "Sₙ = (rⁿ−1)/(r−1) = (75^6−1)/(75−1) = 2405115076.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00027', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 74x² + (-10)x + 6 = 0, find the sum of its roots.",
    ["0.14","-0.86","2.14","1.14"],
    ["A"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-10)/74 = 0.14.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00028', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (74, 5) and (148, 2).",
    ["74.06","103.69","59.25","88.87"],
    ["A"],
    "d = √[(148−74)²+(2−5)²] = 74.06.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00029', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 74i + 10j and b = 2i + 3j, calculate a·b. Refer to the accompanying schematic.",
    ["178","249.2","213.6","142.4"],
    ["A"],
    "a·b = 74×2 + 10×3 = 178.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00030', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/75 and P(B)=1/10. Find P(A∩B).",
    ["1.33e-03","1.60e-03","1.87e-03","1.07e-03"],
    ["A"],
    "For independent events, P(A∩B)=P(A)P(B)=1/75×1/10=1/750 = 1.33e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00031', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(74x)/x, where x is measured in radians.",
    ["207.2","118.4","148","177.6"],
    ["C"],
    "Write it as 74×[sin(74x)/(74x)]. The standard limit is 1, so the value is 74.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00032', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 75x² + 4x, find the slope of the tangent at x = 4.",
    ["243.2","304","425.6","364.8"],
    ["B"],
    "dy/dx = 2(75)x + 4. At x=4, slope = 600+4 = 304.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00033', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 75 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["5625π + 1","2×(5625π)","5625π − 1","5625π"],
    ["D"],
    "A = πr² = π×75² = 5625π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00034', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[75, 2], [2, 4]]. Refer to the accompanying schematic.",
    ["296","355.2","236.8","414.4"],
    ["A"],
    "Det = ac − b² = 75×4 − 2² = 296.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00035', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 78 distinct objects?",
    ["91291.2","106506.4","60860.8","76076"],
    ["D"],
    "The number of selections is ⁿCᵣ = 78!/[3!(75)!] = 76076.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00036', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 9x³ + 2x² − 5x + 2, find f′(3).",
    ["262","314.4","366.8","209.6"],
    ["A"],
    "f′(x) = 3(9)x² + 2(2)x − 5. Substituting x = 3 gives 3×9×3² + 2×2×3 − 5 = 262.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00037', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^75 dx. Refer to the accompanying schematic.",
    ["-0.99","2.01","1.01","0.01"],
    ["D"],
    "∫₀¹ x^75 dx = [x^76/(76)]₀¹ = 1/76 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00038', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[75, 0], [0, 8]].",
    ["720","480","600","840"],
    ["C"],
    "Det = 75×8 − 0 = 600.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00039', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 76, common difference 11, and 8 terms. Find the sum of all terms.",
    ["1282.4","916","1099.2","732.8"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 8/2[2×76+(8−1)×11] = 916.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00040', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 7 terms of the GP 1, 76, 5776, … .",
    ["273376965339.8","156215408765.6","234323113148.4","195269260957"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (76^7−1)/(76−1) = 195269260957.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00041', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 75x² + (-11)x + 6 = 0, find the sum of its roots.",
    ["-0.85","0.15","1.15","2.15"],
    ["B"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-11)/75 = 0.15.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00042', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (75, 6) and (150, 3).",
    ["60.05","90.07","105.08","75.06"],
    ["D"],
    "d = √[(150−75)²+(3−6)²] = 75.06.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00043', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 75i + 11j and b = 3i + 4j, calculate a·b. Refer to the accompanying schematic.",
    ["215.2","322.8","269","376.6"],
    ["C"],
    "a·b = 75×3 + 11×4 = 269.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00044', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/76 and P(B)=1/11. Find P(A∩B).",
    ["1.20e-03","1.67e-03","1.44e-03","9.57e-04"],
    ["A"],
    "For independent events, P(A∩B)=P(A)P(B)=1/76×1/11=1/836 = 1.20e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00045', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(75x)/x, where x is measured in radians.",
    ["120","210","180","150"],
    ["D"],
    "Write it as 75×[sin(75x)/(75x)]. The standard limit is 1, so the value is 75.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00046', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 76x² + 5x, find the slope of the tangent at x = 5.",
    ["385","462","308","539"],
    ["A"],
    "dy/dx = 2(76)x + 5. At x=5, slope = 760+5 = 385.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00047', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 76 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["5776π + 1","5776π − 1","2×(5776π)","5776π"],
    ["D"],
    "A = πr² = π×76² = 5776π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00048', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[76, 3], [3, 5]]. Refer to the accompanying schematic.",
    ["296.8","445.2","371","519.4"],
    ["C"],
    "Det = ac − b² = 76×5 − 3² = 371.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00049', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 4 objects be selected from 79 distinct objects?",
    ["2103501.4","1803001.2","1502501","1202000.8"],
    ["C"],
    "The number of selections is ⁿCᵣ = 79!/[4!(75)!] = 1502501.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00050', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 10x³ + 3x² − 5x + 2, find f′(4).",
    ["412","721","618","515"],
    ["D"],
    "f′(x) = 3(10)x² + 2(3)x − 5. Substituting x = 4 gives 3×10×4² + 2×3×4 − 5 = 515.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00051', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^76 dx. Refer to the accompanying schematic.",
    ["0.01","1.01","2.01","-0.99"],
    ["A"],
    "∫₀¹ x^76 dx = [x^77/(77)]₀¹ = 1/77 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00052', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[76, 0], [0, 9]].",
    ["957.6","684","820.8","547.2"],
    ["B"],
    "Det = 76×9 − 0 = 684.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00053', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 77, common difference 12, and 9 terms. Find the sum of all terms.",
    ["1575","900","1350","1125"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 9/2[2×77+(9−1)×12] = 1125.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00054', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 3 terms of the GP 1, 77, 5929, … .",
    ["4805.6","8409.8","7208.4","6007"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (77^3−1)/(77−1) = 6007.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00055', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 76x² + (-12)x + 6 = 0, find the sum of its roots.",
    ["1.16","-0.84","2.16","0.16"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-12)/76 = 0.16.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00056', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (76, 7) and (152, 4).",
    ["76.06","60.85","106.48","91.27"],
    ["A"],
    "d = √[(152−76)²+(4−7)²] = 76.06.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00057', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 76i + 12j and b = 4i + 5j, calculate a·b. Refer to the accompanying schematic.",
    ["436.8","509.6","364","291.2"],
    ["C"],
    "a·b = 76×4 + 12×5 = 364.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00058', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/77 and P(B)=1/12. Find P(A∩B).",
    ["8.66e-04","1.08e-03","1.30e-03","1.52e-03"],
    ["B"],
    "For independent events, P(A∩B)=P(A)P(B)=1/77×1/12=1/924 = 1.08e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00059', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(76x)/x, where x is measured in radians.",
    ["182.4","121.6","212.8","152"],
    ["D"],
    "Write it as 76×[sin(76x)/(76x)]. The standard limit is 1, so the value is 76.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00060', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 77x² + 6x, find the slope of the tangent at x = 6.",
    ["468","561.6","374.4","655.2"],
    ["A"],
    "dy/dx = 2(77)x + 6. At x=6, slope = 924+6 = 468.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00061', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 77 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["5929π + 1","5929π","2×(5929π)","5929π − 1"],
    ["B"],
    "A = πr² = π×77² = 5929π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00062', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[77, 4], [4, 1]]. Refer to the accompanying schematic.",
    ["61","85.4","48.8","73.2"],
    ["A"],
    "Det = ac − b² = 77×1 − 4² = 61.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00063', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 2 objects be selected from 80 distinct objects?",
    ["3792","3160","2528","4424"],
    ["B"],
    "The number of selections is ⁿCᵣ = 80!/[2!(78)!] = 3160.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00064', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 11x³ + 0x² − 5x + 2, find f′(5).",
    ["1232","1056","704","880"],
    ["D"],
    "f′(x) = 3(11)x² + 2(0)x − 5. Substituting x = 5 gives 3×11×5² + 2×0×5 − 5 = 880.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00065', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^77 dx. Refer to the accompanying schematic.",
    ["0.01","2.01","1.01","-0.99"],
    ["A"],
    "∫₀¹ x^77 dx = [x^78/(78)]₀¹ = 1/78 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00066', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[77, 0], [0, 10]].",
    ["616","770","1078","924"],
    ["B"],
    "Det = 77×10 − 0 = 770.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00067', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 78, common difference 13, and 10 terms. Find the sum of all terms.",
    ["1911","1365","1092","1638"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 10/2[2×78+(10−1)×13] = 1365.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00068', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 4 terms of the GP 1, 78, 6084, … .",
    ["673001","384572","576858","480715"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (78^4−1)/(78−1) = 480715.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00069', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 77x² + (-13)x + 6 = 0, find the sum of its roots.",
    ["-0.83","2.17","1.17","0.17"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-13)/77 = 0.17.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00070', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (77, 8) and (154, 5).",
    ["107.88","77.06","61.65","92.47"],
    ["B"],
    "d = √[(154−77)²+(5−8)²] = 77.06.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00071', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 77i + 13j and b = 5i + 6j, calculate a·b. Refer to the accompanying schematic.",
    ["648.2","370.4","555.6","463"],
    ["D"],
    "a·b = 77×5 + 13×6 = 463.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00072', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/78 and P(B)=1/13. Find P(A∩B).",
    ["1.18e-03","1.38e-03","9.86e-04","7.89e-04"],
    ["C"],
    "For independent events, P(A∩B)=P(A)P(B)=1/78×1/13=1/1014 = 9.86e-04.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00073', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(77x)/x, where x is measured in radians.",
    ["123.2","184.8","215.6","154"],
    ["D"],
    "Write it as 77×[sin(77x)/(77x)]. The standard limit is 1, so the value is 77.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00074', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 78x² + 7x, find the slope of the tangent at x = 7.",
    ["553","663.6","774.2","442.4"],
    ["A"],
    "dy/dx = 2(78)x + 7. At x=7, slope = 1092+7 = 553.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00075', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 78 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["2×(6084π)","6084π","6084π − 1","6084π + 1"],
    ["B"],
    "A = πr² = π×78² = 6084π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00076', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[78, 5], [5, 2]]. Refer to the accompanying schematic.",
    ["131","157.2","104.8","183.4"],
    ["A"],
    "Det = ac − b² = 78×2 − 5² = 131.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00077', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 81 distinct objects?",
    ["102384","68256","85320","119448"],
    ["C"],
    "The number of selections is ⁿCᵣ = 81!/[3!(78)!] = 85320.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00078', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 1x³ + 1x² − 5x + 2, find f′(6).",
    ["144.2","82.4","123.6","103"],
    ["D"],
    "f′(x) = 3(1)x² + 2(1)x − 5. Substituting x = 6 gives 3×1×6² + 2×1×6 − 5 = 103.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00079', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^78 dx. Refer to the accompanying schematic.",
    ["2.01","0.01","-0.99","1.01"],
    ["B"],
    "∫₀¹ x^78 dx = [x^79/(79)]₀¹ = 1/79 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00080', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[78, 0], [0, 11]].",
    ["686.4","1201.2","1029.6","858"],
    ["D"],
    "Det = 78×11 − 0 = 858.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00081', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 79, common difference 14, and 11 terms. Find the sum of all terms.",
    ["1639","1311.2","2294.6","1966.8"],
    ["A"],
    "Sₙ = n/2[2a+(n−1)d] = 11/2[2×79+(11−1)×14] = 1639.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00082', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 5 terms of the GP 1, 79, 6241, … .",
    ["55229217.4","39449441","31559552.8","47339329.2"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (79^5−1)/(79−1) = 39449441.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00083', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 78x² + (-14)x + 6 = 0, find the sum of its roots.",
    ["2.18","-0.82","0.18","1.18"],
    ["C"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-14)/78 = 0.18.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00084', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (78, 2) and (156, 6).",
    ["93.72","109.34","78.1","62.48"],
    ["C"],
    "d = √[(156−78)²+(6−2)²] = 78.1.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00085', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 78i + 14j and b = 6i + 7j, calculate a·b. Refer to the accompanying schematic.",
    ["452.8","566","792.4","679.2"],
    ["B"],
    "a·b = 78×6 + 14×7 = 566.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00086', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/79 and P(B)=1/3. Find P(A∩B).",
    ["5.06e-03","4.22e-03","5.91e-03","3.38e-03"],
    ["B"],
    "For independent events, P(A∩B)=P(A)P(B)=1/79×1/3=1/237 = 4.22e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00087', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(78x)/x, where x is measured in radians.",
    ["124.8","218.4","156","187.2"],
    ["C"],
    "Write it as 78×[sin(78x)/(78x)]. The standard limit is 1, so the value is 78.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00088', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 79x² + 8x, find the slope of the tangent at x = 1.",
    ["87","69.6","104.4","121.8"],
    ["A"],
    "dy/dx = 2(79)x + 8. At x=1, slope = 158+8 = 87.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00089', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 79 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["6241π","6241π − 1","2×(6241π)","6241π + 1"],
    ["A"],
    "A = πr² = π×79² = 6241π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00090', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[79, 6], [6, 3]]. Refer to the accompanying schematic.",
    ["160.8","241.2","201","281.4"],
    ["C"],
    "Det = ac − b² = 79×3 − 6² = 201.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00091', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 4 objects be selected from 82 distinct objects?",
    ["1749060","2448684","1399248","2098872"],
    ["A"],
    "The number of selections is ⁿCᵣ = 82!/[4!(78)!] = 1749060.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00092', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 2x³ + 2x² − 5x + 2, find f′(7).",
    ["363.6","303","242.4","424.2"],
    ["B"],
    "f′(x) = 3(2)x² + 2(2)x − 5. Substituting x = 7 gives 3×2×7² + 2×2×7 − 5 = 303.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00093', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^79 dx. Refer to the accompanying schematic.",
    ["-0.99","2.01","0.01","1.01"],
    ["C"],
    "∫₀¹ x^79 dx = [x^80/(80)]₀¹ = 1/80 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00094', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[79, 0], [0, 12]].",
    ["1327.2","758.4","1137.6","948"],
    ["D"],
    "Det = 79×12 − 0 = 948.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00095', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 80, common difference 2, and 12 terms. Find the sum of all terms.",
    ["1092","1528.8","873.6","1310.4"],
    ["A"],
    "Sₙ = n/2[2a+(n−1)d] = 12/2[2×80+(12−1)×2] = 1092.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00096', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 6 terms of the GP 1, 80, 6400, … .",
    ["3981934177.2","4645589873.4","3318278481","2654622784.8"],
    ["C"],
    "Sₙ = (rⁿ−1)/(r−1) = (80^6−1)/(80−1) = 3318278481.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00097', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 79x² + (-2)x + 6 = 0, find the sum of its roots.",
    ["2.03","1.03","-0.97","0.03"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-2)/79 = 0.03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00098', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (79, 3) and (158, 1).",
    ["63.22","110.64","79.03","94.83"],
    ["C"],
    "d = √[(158−79)²+(1−3)²] = 79.03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00099', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 79i + 2j and b = 7i + 8j, calculate a·b. Refer to the accompanying schematic.",
    ["682.8","455.2","569","796.6"],
    ["C"],
    "a·b = 79×7 + 2×8 = 569.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00100', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/80 and P(B)=1/4. Find P(A∩B).",
    ["2.50e-03","4.38e-03","3.75e-03","3.13e-03"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/80×1/4=1/320 = 3.13e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00101', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(79x)/x, where x is measured in radians.",
    ["189.6","221.2","126.4","158"],
    ["D"],
    "Write it as 79×[sin(79x)/(79x)]. The standard limit is 1, so the value is 79.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00102', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 80x² + 3x, find the slope of the tangent at x = 2.",
    ["163","130.4","228.2","195.6"],
    ["A"],
    "dy/dx = 2(80)x + 3. At x=2, slope = 320+3 = 163.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00103', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 80 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["6400π − 1","2×(6400π)","6400π","6400π + 1"],
    ["C"],
    "A = πr² = π×80² = 6400π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00104', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[80, 1], [1, 4]]. Refer to the accompanying schematic.",
    ["255.2","319","382.8","446.6"],
    ["B"],
    "Det = ac − b² = 80×4 − 1² = 319.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00105', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 2 objects be selected from 83 distinct objects?",
    ["4083.6","2722.4","3403","4764.2"],
    ["C"],
    "The number of selections is ⁿCᵣ = 83!/[2!(81)!] = 3403.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00106', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 3x³ + 3x² − 5x + 2, find f′(8).",
    ["844.2","482.4","723.6","603"],
    ["D"],
    "f′(x) = 3(3)x² + 2(3)x − 5. Substituting x = 8 gives 3×3×8² + 2×3×8 − 5 = 603.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00107', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^80 dx. Refer to the accompanying schematic.",
    ["0.01","-0.99","1.01","2.01"],
    ["A"],
    "∫₀¹ x^80 dx = [x^81/(81)]₀¹ = 1/81 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00108', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[80, 0], [0, 13]].",
    ["832","1248","1040","1456"],
    ["C"],
    "Det = 80×13 − 0 = 1040.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00109', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 81, common difference 3, and 13 terms. Find the sum of all terms.",
    ["1544.4","1287","1029.6","1801.8"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 13/2[2×81+(13−1)×3] = 1287.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00110', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 7 terms of the GP 1, 81, 6561, … .",
    ["343151886824.4","285959905687","228767924549.6","400343867961.8"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (81^7−1)/(81−1) = 285959905687.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00111', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 80x² + (-3)x + 6 = 0, find the sum of its roots.",
    ["1.04","0.04","-0.96","2.04"],
    ["B"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-3)/80 = 0.04.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00112', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (80, 4) and (160, 2).",
    ["112.03","64.02","80.02","96.03"],
    ["C"],
    "d = √[(160−80)²+(2−4)²] = 80.02.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00113', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 80i + 3j and b = 8i + 9j, calculate a·b. Refer to the accompanying schematic.",
    ["667","533.6","933.8","800.4"],
    ["A"],
    "a·b = 80×8 + 3×9 = 667.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00114', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/81 and P(B)=1/5. Find P(A∩B).",
    ["1.98e-03","2.47e-03","2.96e-03","3.46e-03"],
    ["B"],
    "For independent events, P(A∩B)=P(A)P(B)=1/81×1/5=1/405 = 2.47e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00115', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(80x)/x, where x is measured in radians.",
    ["160","224","192","128"],
    ["A"],
    "Write it as 80×[sin(80x)/(80x)]. The standard limit is 1, so the value is 80.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00116', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 81x² + 4x, find the slope of the tangent at x = 3.",
    ["247","296.4","345.8","197.6"],
    ["A"],
    "dy/dx = 2(81)x + 4. At x=3, slope = 486+4 = 247.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00117', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 81 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["2×(6561π)","6561π − 1","6561π + 1","6561π"],
    ["D"],
    "A = πr² = π×81² = 6561π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00118', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[81, 2], [2, 5]]. Refer to the accompanying schematic.",
    ["320.8","481.2","561.4","401"],
    ["D"],
    "Det = ac − b² = 81×5 − 2² = 401.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00119', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 84 distinct objects?",
    ["95284","114340.8","133397.6","76227.2"],
    ["A"],
    "The number of selections is ⁿCᵣ = 84!/[3!(81)!] = 95284.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00120', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 4x³ + 0x² − 5x + 2, find f′(9).",
    ["1225.2","1429.4","816.8","1021"],
    ["D"],
    "f′(x) = 3(4)x² + 2(0)x − 5. Substituting x = 9 gives 3×4×9² + 2×0×9 − 5 = 1021.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00121', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^81 dx. Refer to the accompanying schematic.",
    ["1.01","2.01","-0.99","0.01"],
    ["D"],
    "∫₀¹ x^81 dx = [x^82/(82)]₀¹ = 1/82 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00122', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[81, 0], [0, 14]].",
    ["1587.6","907.2","1360.8","1134"],
    ["D"],
    "Det = 81×14 − 0 = 1134.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00123', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 82, common difference 4, and 4 terms. Find the sum of all terms.",
    ["281.6","492.8","422.4","352"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 4/2[2×82+(4−1)×4] = 352.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00124', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 3 terms of the GP 1, 82, 6724, … .",
    ["8168.4","6807","9529.8","5445.6"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (82^3−1)/(82−1) = 6807.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00125', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 81x² + (-4)x + 6 = 0, find the sum of its roots.",
    ["0.05","2.05","-0.95","1.05"],
    ["A"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-4)/81 = 0.05.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00126', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (81, 5) and (162, 3).",
    ["113.43","64.82","97.23","81.02"],
    ["D"],
    "d = √[(162−81)²+(3−5)²] = 81.02.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00127', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 81i + 4j and b = 1i + 10j, calculate a·b. Refer to the accompanying schematic.",
    ["121","96.8","145.2","169.4"],
    ["A"],
    "a·b = 81×1 + 4×10 = 121.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00128', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/82 and P(B)=1/6. Find P(A∩B).",
    ["2.44e-03","1.63e-03","2.85e-03","2.03e-03"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/82×1/6=1/492 = 2.03e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00129', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(81x)/x, where x is measured in radians.",
    ["226.8","129.6","194.4","162"],
    ["D"],
    "Write it as 81×[sin(81x)/(81x)]. The standard limit is 1, so the value is 81.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00130', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 82x² + 5x, find the slope of the tangent at x = 4.",
    ["266.4","333","466.2","399.6"],
    ["B"],
    "dy/dx = 2(82)x + 5. At x=4, slope = 656+5 = 333.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00131', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 82 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["6724π","2×(6724π)","6724π + 1","6724π − 1"],
    ["A"],
    "A = πr² = π×82² = 6724π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00132', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[82, 3], [3, 1]]. Refer to the accompanying schematic.",
    ["87.6","58.4","102.2","73"],
    ["D"],
    "Det = ac − b² = 82×1 − 3² = 73.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00133', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 4 objects be selected from 85 distinct objects?",
    ["2834699","2429742","2024785","1619828"],
    ["C"],
    "The number of selections is ⁿCᵣ = 85!/[4!(81)!] = 2024785.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00134', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 5x³ + 1x² − 5x + 2, find f′(1).",
    ["18","21.6","14.4","25.2"],
    ["A"],
    "f′(x) = 3(5)x² + 2(1)x − 5. Substituting x = 1 gives 3×5×1² + 2×1×1 − 5 = 18.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00135', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^82 dx. Refer to the accompanying schematic.",
    ["2.01","0.01","-0.99","1.01"],
    ["B"],
    "∫₀¹ x^82 dx = [x^83/(83)]₀¹ = 1/83 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00136', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[82, 0], [0, 15]].",
    ["1722","1476","984","1230"],
    ["D"],
    "Det = 82×15 − 0 = 1230.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00137', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 83, common difference 5, and 5 terms. Find the sum of all terms.",
    ["372","465","651","558"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 5/2[2×83+(5−1)×5] = 465.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00138', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 4 terms of the GP 1, 83, 6889, … .",
    ["463008","578760","810264","694512"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (83^4−1)/(83−1) = 578760.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00139', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 82x² + (-5)x + 6 = 0, find the sum of its roots.",
    ["0.06","1.06","2.06","-0.94"],
    ["A"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-5)/82 = 0.06.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00140', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (82, 6) and (164, 4).",
    ["98.43","82.02","114.83","65.62"],
    ["B"],
    "d = √[(164−82)²+(4−6)²] = 82.02.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00141', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 82i + 5j and b = 2i + 2j, calculate a·b. Refer to the accompanying schematic.",
    ["139.2","174","208.8","243.6"],
    ["B"],
    "a·b = 82×2 + 5×2 = 174.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00142', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/83 and P(B)=1/7. Find P(A∩B).",
    ["1.72e-03","2.41e-03","1.38e-03","2.07e-03"],
    ["A"],
    "For independent events, P(A∩B)=P(A)P(B)=1/83×1/7=1/581 = 1.72e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00143', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(82x)/x, where x is measured in radians.",
    ["164","131.2","196.8","229.6"],
    ["A"],
    "Write it as 82×[sin(82x)/(82x)]. The standard limit is 1, so the value is 82.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00144', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 83x² + 6x, find the slope of the tangent at x = 5.",
    ["589.4","421","336.8","505.2"],
    ["B"],
    "dy/dx = 2(83)x + 6. At x=5, slope = 830+6 = 421.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00145', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 83 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["6889π − 1","6889π + 1","2×(6889π)","6889π"],
    ["D"],
    "A = πr² = π×83² = 6889π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00146', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[83, 4], [4, 2]]. Refer to the accompanying schematic.",
    ["150","210","120","180"],
    ["A"],
    "Det = ac − b² = 83×2 − 4² = 150.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00147', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 2 objects be selected from 86 distinct objects?",
    ["2924","4386","3655","5117"],
    ["C"],
    "The number of selections is ⁿCᵣ = 86!/[2!(84)!] = 3655.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00148', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 6x³ + 2x² − 5x + 2, find f′(2).",
    ["69.6","87","121.8","104.4"],
    ["B"],
    "f′(x) = 3(6)x² + 2(2)x − 5. Substituting x = 2 gives 3×6×2² + 2×2×2 − 5 = 87.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00149', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^83 dx. Refer to the accompanying schematic.",
    ["2.01","0.01","1.01","-0.99"],
    ["B"],
    "∫₀¹ x^83 dx = [x^84/(84)]₀¹ = 1/84 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00150', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[83, 0], [0, 16]].",
    ["1593.6","1859.2","1062.4","1328"],
    ["D"],
    "Det = 83×16 − 0 = 1328.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00151', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 84, common difference 6, and 6 terms. Find the sum of all terms.",
    ["831.6","475.2","712.8","594"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 6/2[2×84+(6−1)×6] = 594.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00152', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 5 terms of the GP 1, 84, 7056, … .",
    ["50386981","60464377.2","70541773.4","40309584.8"],
    ["A"],
    "Sₙ = (rⁿ−1)/(r−1) = (84^5−1)/(84−1) = 50386981.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00153', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 83x² + (-6)x + 6 = 0, find the sum of its roots.",
    ["2.07","0.07","1.07","-0.93"],
    ["B"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-6)/83 = 0.07.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00154', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (83, 7) and (166, 5).",
    ["66.42","99.63","116.23","83.02"],
    ["D"],
    "d = √[(166−83)²+(5−7)²] = 83.02.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00155', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 83i + 6j and b = 3i + 3j, calculate a·b. Refer to the accompanying schematic.",
    ["213.6","320.4","373.8","267"],
    ["D"],
    "a·b = 83×3 + 6×3 = 267.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00156', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/84 and P(B)=1/8. Find P(A∩B).",
    ["1.19e-03","1.49e-03","2.08e-03","1.79e-03"],
    ["B"],
    "For independent events, P(A∩B)=P(A)P(B)=1/84×1/8=1/672 = 1.49e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00157', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(83x)/x, where x is measured in radians.",
    ["132.8","232.4","166","199.2"],
    ["C"],
    "Write it as 83×[sin(83x)/(83x)]. The standard limit is 1, so the value is 83.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00158', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 84x² + 7x, find the slope of the tangent at x = 6.",
    ["715.4","408.8","613.2","511"],
    ["D"],
    "dy/dx = 2(84)x + 7. At x=6, slope = 1008+7 = 511.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00159', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 84 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["7056π + 1","7056π","7056π − 1","2×(7056π)"],
    ["B"],
    "A = πr² = π×84² = 7056π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00160', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[84, 5], [5, 3]]. Refer to the accompanying schematic.",
    ["272.4","181.6","227","317.8"],
    ["C"],
    "Det = ac − b² = 84×3 − 5² = 227.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00161', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 87 distinct objects?",
    ["148393","105995","127194","84796"],
    ["B"],
    "The number of selections is ⁿCᵣ = 87!/[3!(84)!] = 105995.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00162', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 7x³ + 3x² − 5x + 2, find f′(3).",
    ["220","264","308","176"],
    ["A"],
    "f′(x) = 3(7)x² + 2(3)x − 5. Substituting x = 3 gives 3×7×3² + 2×3×3 − 5 = 220.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00163', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^84 dx. Refer to the accompanying schematic.",
    ["1.01","-0.99","0.01","2.01"],
    ["C"],
    "∫₀¹ x^84 dx = [x^85/(85)]₀¹ = 1/85 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00164', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[84, 0], [0, 17]].",
    ["1999.2","1142.4","1428","1713.6"],
    ["C"],
    "Det = 84×17 − 0 = 1428.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00165', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 85, common difference 7, and 7 terms. Find the sum of all terms.",
    ["742","890.4","593.6","1038.8"],
    ["A"],
    "Sₙ = n/2[2a+(n−1)d] = 7/2[2×85+(7−1)×7] = 742.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00166', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 6 terms of the GP 1, 85, 7225, … .",
    ["4489875186","6285825260.4","5387850223.2","3591900148.8"],
    ["A"],
    "Sₙ = (rⁿ−1)/(r−1) = (85^6−1)/(85−1) = 4489875186.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00167', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 84x² + (-7)x + 6 = 0, find the sum of its roots.",
    ["1.08","2.08","-0.92","0.08"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-7)/84 = 0.08.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00168', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (84, 8) and (168, 6).",
    ["117.63","67.22","100.83","84.02"],
    ["D"],
    "d = √[(168−84)²+(6−8)²] = 84.02.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00169', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 84i + 7j and b = 4i + 4j, calculate a·b. Refer to the accompanying schematic.",
    ["291.2","364","509.6","436.8"],
    ["B"],
    "a·b = 84×4 + 7×4 = 364.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00170', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/85 and P(B)=1/9. Find P(A∩B).",
    ["1.83e-03","1.05e-03","1.31e-03","1.57e-03"],
    ["C"],
    "For independent events, P(A∩B)=P(A)P(B)=1/85×1/9=1/765 = 1.31e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00171', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(84x)/x, where x is measured in radians.",
    ["201.6","235.2","168","134.4"],
    ["C"],
    "Write it as 84×[sin(84x)/(84x)]. The standard limit is 1, so the value is 84.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00172', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 85x² + 8x, find the slope of the tangent at x = 7.",
    ["844.2","603","723.6","482.4"],
    ["B"],
    "dy/dx = 2(85)x + 8. At x=7, slope = 1190+8 = 603.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00173', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 85 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["2×(7225π)","7225π","7225π − 1","7225π + 1"],
    ["B"],
    "A = πr² = π×85² = 7225π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00174', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[85, 6], [6, 4]]. Refer to the accompanying schematic.",
    ["364.8","304","425.6","243.2"],
    ["B"],
    "Det = ac − b² = 85×4 − 6² = 304.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00175', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 4 objects be selected from 88 distinct objects?",
    ["3264646","2331890","2798268","1865512"],
    ["B"],
    "The number of selections is ⁿCᵣ = 88!/[4!(84)!] = 2331890.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00176', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 8x³ + 0x² − 5x + 2, find f′(4).",
    ["379","454.8","530.6","303.2"],
    ["A"],
    "f′(x) = 3(8)x² + 2(0)x − 5. Substituting x = 4 gives 3×8×4² + 2×0×4 − 5 = 379.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00177', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^85 dx. Refer to the accompanying schematic.",
    ["2.01","-0.99","0.01","1.01"],
    ["C"],
    "∫₀¹ x^85 dx = [x^86/(86)]₀¹ = 1/86 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00178', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[85, 0], [0, 18]].",
    ["1530","1836","1224","2142"],
    ["A"],
    "Det = 85×18 − 0 = 1530.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00179', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 86, common difference 8, and 8 terms. Find the sum of all terms.",
    ["1276.8","1094.4","912","729.6"],
    ["C"],
    "Sₙ = n/2[2a+(n−1)d] = 8/2[2×86+(8−1)×8] = 912.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00180', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 7 terms of the GP 1, 86, 7396, … .",
    ["327461479733.6","409326849667","491192219600.4","573057589533.8"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (86^7−1)/(86−1) = 409326849667.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00181', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 85x² + (-8)x + 6 = 0, find the sum of its roots.",
    ["1.09","-0.91","2.09","0.09"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-8)/85 = 0.09.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00182', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (85, 2) and (170, 1).",
    ["85.01","102.01","68","119.01"],
    ["A"],
    "d = √[(170−85)²+(1−2)²] = 85.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00183', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 85i + 8j and b = 5i + 5j, calculate a·b. Refer to the accompanying schematic.",
    ["465","651","372","558"],
    ["A"],
    "a·b = 85×5 + 8×5 = 465.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00184', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/86 and P(B)=1/10. Find P(A∩B).",
    ["9.30e-04","1.16e-03","1.40e-03","1.63e-03"],
    ["B"],
    "For independent events, P(A∩B)=P(A)P(B)=1/86×1/10=1/860 = 1.16e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00185', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(85x)/x, where x is measured in radians.",
    ["136","238","170","204"],
    ["C"],
    "Write it as 85×[sin(85x)/(85x)]. The standard limit is 1, so the value is 85.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00186', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 86x² + 3x, find the slope of the tangent at x = 1.",
    ["124.6","71.2","106.8","89"],
    ["D"],
    "dy/dx = 2(86)x + 3. At x=1, slope = 172+3 = 89.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00187', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 86 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["7396π","7396π − 1","7396π + 1","2×(7396π)"],
    ["A"],
    "A = πr² = π×86² = 7396π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00188', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[86, 1], [1, 5]]. Refer to the accompanying schematic.",
    ["343.2","429","514.8","600.6"],
    ["B"],
    "Det = ac − b² = 86×5 − 1² = 429.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00189', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 2 objects be selected from 89 distinct objects?",
    ["4699.2","3132.8","3916","5482.4"],
    ["C"],
    "The number of selections is ⁿCᵣ = 89!/[2!(87)!] = 3916.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00190', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 9x³ + 1x² − 5x + 2, find f′(5).",
    ["680","952","816","544"],
    ["A"],
    "f′(x) = 3(9)x² + 2(1)x − 5. Substituting x = 5 gives 3×9×5² + 2×1×5 − 5 = 680.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00191', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^86 dx. Refer to the accompanying schematic.",
    ["1.01","0.01","2.01","-0.99"],
    ["B"],
    "∫₀¹ x^86 dx = [x^87/(87)]₀¹ = 1/87 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00192', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[86, 0], [0, 2]].",
    ["206.4","172","240.8","137.6"],
    ["B"],
    "Det = 86×2 − 0 = 172.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00193', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 87, common difference 9, and 9 terms. Find the sum of all terms.",
    ["885.6","1328.4","1549.8","1107"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 9/2[2×87+(9−1)×9] = 1107.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00194', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 3 terms of the GP 1, 87, 7569, … .",
    ["9188.4","6125.6","10719.8","7657"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (87^3−1)/(87−1) = 7657.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00195', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 86x² + (-9)x + 6 = 0, find the sum of its roots.",
    ["-0.9","2.1","0.1","1.1"],
    ["C"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-9)/86 = 0.1.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00196', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (86, 3) and (172, 2).",
    ["86.01","103.21","120.41","68.8"],
    ["A"],
    "d = √[(172−86)²+(2−3)²] = 86.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00197', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 86i + 9j and b = 6i + 6j, calculate a·b. Refer to the accompanying schematic.",
    ["684","570","798","456"],
    ["B"],
    "a·b = 86×6 + 9×6 = 570.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00198', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/87 and P(B)=1/11. Find P(A∩B).",
    ["1.25e-03","1.46e-03","8.36e-04","1.04e-03"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/87×1/11=1/957 = 1.04e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00199', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(86x)/x, where x is measured in radians.",
    ["206.4","137.6","172","240.8"],
    ["C"],
    "Write it as 86×[sin(86x)/(86x)]. The standard limit is 1, so the value is 86.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00200', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 87x² + 4x, find the slope of the tangent at x = 2.",
    ["249.2","142.4","178","213.6"],
    ["C"],
    "dy/dx = 2(87)x + 4. At x=2, slope = 348+4 = 178.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00201', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 87 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["7569π + 1","2×(7569π)","7569π","7569π − 1"],
    ["C"],
    "A = πr² = π×87² = 7569π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00202', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[87, 2], [2, 1]]. Refer to the accompanying schematic.",
    ["116.2","99.6","66.4","83"],
    ["D"],
    "Det = ac − b² = 87×1 − 2² = 83.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00203', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 90 distinct objects?",
    ["117480","140976","164472","93984"],
    ["A"],
    "The number of selections is ⁿCᵣ = 90!/[3!(87)!] = 117480.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00204', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 10x³ + 2x² − 5x + 2, find f′(6).",
    ["1318.8","1099","1538.6","879.2"],
    ["B"],
    "f′(x) = 3(10)x² + 2(2)x − 5. Substituting x = 6 gives 3×10×6² + 2×2×6 − 5 = 1099.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00205', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^87 dx. Refer to the accompanying schematic.",
    ["2.01","0.01","-0.99","1.01"],
    ["B"],
    "∫₀¹ x^87 dx = [x^88/(88)]₀¹ = 1/88 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00206', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[87, 0], [0, 3]].",
    ["365.4","208.8","313.2","261"],
    ["D"],
    "Det = 87×3 − 0 = 261.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00207', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 88, common difference 10, and 10 terms. Find the sum of all terms.",
    ["1064","1596","1862","1330"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 10/2[2×88+(10−1)×10] = 1330.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00208', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 4 terms of the GP 1, 88, 7744, … .",
    ["965027","689305","551444","827166"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (88^4−1)/(88−1) = 689305.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00209', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 87x² + (-10)x + 6 = 0, find the sum of its roots.",
    ["0.11","-0.89","2.11","1.11"],
    ["A"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-10)/87 = 0.11.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00210', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (87, 4) and (174, 3).",
    ["69.6","87.01","104.41","121.81"],
    ["B"],
    "d = √[(174−87)²+(3−4)²] = 87.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00211', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 87i + 10j and b = 7i + 7j, calculate a·b. Refer to the accompanying schematic.",
    ["950.6","543.2","679","814.8"],
    ["C"],
    "a·b = 87×7 + 10×7 = 679.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00212', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/88 and P(B)=1/12. Find P(A∩B).",
    ["1.14e-03","1.33e-03","7.58e-04","9.47e-04"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/88×1/12=1/1056 = 9.47e-04.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00213', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(87x)/x, where x is measured in radians.",
    ["243.6","139.2","174","208.8"],
    ["C"],
    "Write it as 87×[sin(87x)/(87x)]. The standard limit is 1, so the value is 87.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00214', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 88x² + 5x, find the slope of the tangent at x = 3.",
    ["376.6","215.2","269","322.8"],
    ["C"],
    "dy/dx = 2(88)x + 5. At x=3, slope = 528+5 = 269.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00215', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 88 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["7744π + 1","7744π","2×(7744π)","7744π − 1"],
    ["B"],
    "A = πr² = π×88² = 7744π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00216', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[88, 3], [3, 2]]. Refer to the accompanying schematic.",
    ["233.8","133.6","167","200.4"],
    ["C"],
    "Det = ac − b² = 88×2 − 3² = 167.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00217', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 4 objects be selected from 91 distinct objects?",
    ["2672670","3741738","2138136","3207204"],
    ["A"],
    "The number of selections is ⁿCᵣ = 91!/[4!(87)!] = 2672670.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00218', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 11x³ + 3x² − 5x + 2, find f′(7).",
    ["1323.2","1654","2315.6","1984.8"],
    ["B"],
    "f′(x) = 3(11)x² + 2(3)x − 5. Substituting x = 7 gives 3×11×7² + 2×3×7 − 5 = 1654.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00219', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^88 dx. Refer to the accompanying schematic.",
    ["1.01","-0.99","0.01","2.01"],
    ["C"],
    "∫₀¹ x^88 dx = [x^89/(89)]₀¹ = 1/89 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00220', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[88, 0], [0, 4]].",
    ["492.8","422.4","281.6","352"],
    ["D"],
    "Det = 88×4 − 0 = 352.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00221', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 89, common difference 11, and 11 terms. Find the sum of all terms.",
    ["1584","2217.6","1267.2","1900.8"],
    ["A"],
    "Sₙ = n/2[2a+(n−1)d] = 11/2[2×89+(11−1)×11] = 1584.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00222', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 5 terms of the GP 1, 89, 7921, … .",
    ["50764176.8","63455221","88837309.4","76146265.2"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (89^5−1)/(89−1) = 63455221.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00223', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 88x² + (-11)x + 6 = 0, find the sum of its roots.",
    ["1.12","2.12","-0.88","0.12"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-11)/88 = 0.12.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00224', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (88, 5) and (176, 4).",
    ["70.4","105.61","123.21","88.01"],
    ["D"],
    "d = √[(176−88)²+(4−5)²] = 88.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00225', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 88i + 11j and b = 8i + 8j, calculate a·b. Refer to the accompanying schematic.",
    ["792","950.4","1108.8","633.6"],
    ["A"],
    "a·b = 88×8 + 11×8 = 792.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00226', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/89 and P(B)=1/13. Find P(A∩B).",
    ["1.04e-03","8.64e-04","6.91e-04","1.21e-03"],
    ["B"],
    "For independent events, P(A∩B)=P(A)P(B)=1/89×1/13=1/1157 = 8.64e-04.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00227', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(88x)/x, where x is measured in radians.",
    ["176","211.2","140.8","246.4"],
    ["A"],
    "Write it as 88×[sin(88x)/(88x)]. The standard limit is 1, so the value is 88.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00228', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 89x² + 6x, find the slope of the tangent at x = 4.",
    ["289.6","434.4","506.8","362"],
    ["D"],
    "dy/dx = 2(89)x + 6. At x=4, slope = 712+6 = 362.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00229', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 89 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["2×(7921π)","7921π","7921π + 1","7921π − 1"],
    ["B"],
    "A = πr² = π×89² = 7921π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00230', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[89, 4], [4, 3]]. Refer to the accompanying schematic.",
    ["301.2","351.4","251","200.8"],
    ["C"],
    "Det = ac − b² = 89×3 − 4² = 251.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00231', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 2 objects be selected from 92 distinct objects?",
    ["5860.4","3348.8","5023.2","4186"],
    ["D"],
    "The number of selections is ⁿCᵣ = 92!/[2!(90)!] = 4186.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00232', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 1x³ + 0x² − 5x + 2, find f′(8).",
    ["251","200.8","301.2","351.4"],
    ["A"],
    "f′(x) = 3(1)x² + 2(0)x − 5. Substituting x = 8 gives 3×1×8² + 2×0×8 − 5 = 251.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00233', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^89 dx. Refer to the accompanying schematic.",
    ["-0.99","2.01","1.01","0.01"],
    ["D"],
    "∫₀¹ x^89 dx = [x^90/(90)]₀¹ = 1/90 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00234', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[89, 0], [0, 5]].",
    ["623","356","534","445"],
    ["D"],
    "Det = 89×5 − 0 = 445.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00235', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 90, common difference 12, and 12 terms. Find the sum of all terms.",
    ["2620.8","1872","2246.4","1497.6"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 12/2[2×90+(12−1)×12] = 1872.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00236', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 6 terms of the GP 1, 90, 8100, … .",
    ["4776997752.8","8359746067.4","5971247191","7165496629.2"],
    ["C"],
    "Sₙ = (rⁿ−1)/(r−1) = (90^6−1)/(90−1) = 5971247191.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00237', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 89x² + (-12)x + 6 = 0, find the sum of its roots.",
    ["1.13","2.13","-0.87","0.13"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-12)/89 = 0.13.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00238', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (89, 6) and (178, 5).",
    ["89.01","124.61","106.81","71.2"],
    ["A"],
    "d = √[(178−89)²+(5−6)²] = 89.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00239', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 89i + 12j and b = 1i + 9j, calculate a·b. Refer to the accompanying schematic.",
    ["157.6","236.4","197","275.8"],
    ["C"],
    "a·b = 89×1 + 12×9 = 197.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00240', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/90 and P(B)=1/3. Find P(A∩B).",
    ["3.70e-03","2.96e-03","4.44e-03","5.19e-03"],
    ["A"],
    "For independent events, P(A∩B)=P(A)P(B)=1/90×1/3=1/270 = 3.70e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00241', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(89x)/x, where x is measured in radians.",
    ["249.2","142.4","213.6","178"],
    ["D"],
    "Write it as 89×[sin(89x)/(89x)]. The standard limit is 1, so the value is 89.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00242', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 90x² + 7x, find the slope of the tangent at x = 5.",
    ["457","548.4","365.6","639.8"],
    ["A"],
    "dy/dx = 2(90)x + 7. At x=5, slope = 900+7 = 457.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00243', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 90 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["2×(8100π)","8100π − 1","8100π","8100π + 1"],
    ["C"],
    "A = πr² = π×90² = 8100π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00244', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[90, 5], [5, 4]]. Refer to the accompanying schematic.",
    ["335","469","268","402"],
    ["A"],
    "Det = ac − b² = 90×4 − 5² = 335.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00245', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 93 distinct objects?",
    ["181672.4","129766","103812.8","155719.2"],
    ["B"],
    "The number of selections is ⁿCᵣ = 93!/[3!(90)!] = 129766.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00246', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 2x³ + 1x² − 5x + 2, find f′(9).",
    ["456.8","571","685.2","799.4"],
    ["B"],
    "f′(x) = 3(2)x² + 2(1)x − 5. Substituting x = 9 gives 3×2×9² + 2×1×9 − 5 = 571.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00247', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^90 dx. Refer to the accompanying schematic.",
    ["1.01","-0.99","0.01","2.01"],
    ["C"],
    "∫₀¹ x^90 dx = [x^91/(91)]₀¹ = 1/91 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00248', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[90, 0], [0, 6]].",
    ["432","648","540","756"],
    ["C"],
    "Det = 90×6 − 0 = 540.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00249', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 91, common difference 13, and 13 terms. Find the sum of all terms.",
    ["2636.4","1757.6","2197","3075.8"],
    ["C"],
    "Sₙ = n/2[2a+(n−1)d] = 13/2[2×91+(13−1)×13] = 2197.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00250', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 7 terms of the GP 1, 91, 8281, … .",
    ["689014692476.4","459343128317.6","803850474555.8","574178910397"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (91^7−1)/(91−1) = 574178910397.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00251', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 90x² + (-13)x + 6 = 0, find the sum of its roots.",
    ["0.14","-0.86","1.14","2.14"],
    ["A"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-13)/90 = 0.14.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00252', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (90, 7) and (180, 6).",
    ["90.01","72","126.01","108.01"],
    ["A"],
    "d = √[(180−90)²+(6−7)²] = 90.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00253', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 90i + 13j and b = 2i + 10j, calculate a·b. Refer to the accompanying schematic.",
    ["434","372","248","310"],
    ["D"],
    "a·b = 90×2 + 13×10 = 310.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00254', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/91 and P(B)=1/4. Find P(A∩B).",
    ["2.75e-03","3.30e-03","2.20e-03","3.85e-03"],
    ["A"],
    "For independent events, P(A∩B)=P(A)P(B)=1/91×1/4=1/364 = 2.75e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00255', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(90x)/x, where x is measured in radians.",
    ["180","144","252","216"],
    ["A"],
    "Write it as 90×[sin(90x)/(90x)]. The standard limit is 1, so the value is 90.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00256', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 91x² + 8x, find the slope of the tangent at x = 6.",
    ["775.6","443.2","664.8","554"],
    ["D"],
    "dy/dx = 2(91)x + 8. At x=6, slope = 1092+8 = 554.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00257', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 91 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["2×(8281π)","8281π − 1","8281π + 1","8281π"],
    ["D"],
    "A = πr² = π×91² = 8281π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00258', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[91, 6], [6, 5]]. Refer to the accompanying schematic.",
    ["502.8","419","586.6","335.2"],
    ["B"],
    "Det = ac − b² = 91×5 − 6² = 419.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00259', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 4 objects be selected from 94 distinct objects?",
    ["3659401.2","3049501","4269301.4","2439600.8"],
    ["B"],
    "The number of selections is ⁿCᵣ = 94!/[4!(90)!] = 3049501.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00260', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 3x³ + 2x² − 5x + 2, find f′(1).",
    ["22.4","19.2","16","12.8"],
    ["C"],
    "f′(x) = 3(3)x² + 2(2)x − 5. Substituting x = 1 gives 3×3×1² + 2×2×1 − 5 = 16.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00261', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^91 dx. Refer to the accompanying schematic.",
    ["-0.99","2.01","0.01","1.01"],
    ["C"],
    "∫₀¹ x^91 dx = [x^92/(92)]₀¹ = 1/92 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00262', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[91, 0], [0, 7]].",
    ["764.4","891.8","637","509.6"],
    ["C"],
    "Det = 91×7 − 0 = 637.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00263', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 92, common difference 14, and 4 terms. Find the sum of all terms.",
    ["361.6","632.8","542.4","452"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 4/2[2×92+(4−1)×14] = 452.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00264', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 3 terms of the GP 1, 92, 8464, … .",
    ["10268.4","6845.6","11979.8","8557"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (92^3−1)/(92−1) = 8557.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00265', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 91x² + (-14)x + 6 = 0, find the sum of its roots.",
    ["1.15","-0.85","0.15","2.15"],
    ["C"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-14)/91 = 0.15.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00266', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (91, 8) and (182, 1).",
    ["91.27","109.52","73.02","127.78"],
    ["A"],
    "d = √[(182−91)²+(1−8)²] = 91.27.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00267', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 91i + 14j and b = 3i + 2j, calculate a·b. Refer to the accompanying schematic.",
    ["421.4","361.2","301","240.8"],
    ["C"],
    "a·b = 91×3 + 14×2 = 301.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00268', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/92 and P(B)=1/5. Find P(A∩B).",
    ["1.74e-03","3.04e-03","2.61e-03","2.17e-03"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/92×1/5=1/460 = 2.17e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00269', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(91x)/x, where x is measured in radians.",
    ["182","218.4","254.8","145.6"],
    ["A"],
    "Write it as 91×[sin(91x)/(91x)]. The standard limit is 1, so the value is 91.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00270', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 92x² + 3x, find the slope of the tangent at x = 7.",
    ["647","776.4","517.6","905.8"],
    ["A"],
    "dy/dx = 2(92)x + 3. At x=7, slope = 1288+3 = 647.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00271', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 92 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["8464π","2×(8464π)","8464π − 1","8464π + 1"],
    ["A"],
    "A = πr² = π×92² = 8464π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00272', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[92, 1], [1, 1]]. Refer to the accompanying schematic.",
    ["72.8","109.2","127.4","91"],
    ["D"],
    "Det = ac − b² = 92×1 − 1² = 91.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00273', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 2 objects be selected from 95 distinct objects?",
    ["4465","3572","5358","6251"],
    ["A"],
    "The number of selections is ⁿCᵣ = 95!/[2!(93)!] = 4465.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00274', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 4x³ + 3x² − 5x + 2, find f′(2).",
    ["51.6","34.4","43","60.2"],
    ["C"],
    "f′(x) = 3(4)x² + 2(3)x − 5. Substituting x = 2 gives 3×4×2² + 2×3×2 − 5 = 43.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00275', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^92 dx. Refer to the accompanying schematic.",
    ["2.01","1.01","0.01","-0.99"],
    ["C"],
    "∫₀¹ x^92 dx = [x^93/(93)]₀¹ = 1/93 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00276', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[92, 0], [0, 8]].",
    ["588.8","736","883.2","1030.4"],
    ["B"],
    "Det = 92×8 − 0 = 736.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00277', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 93, common difference 2, and 5 terms. Find the sum of all terms.",
    ["582","485","679","388"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 5/2[2×93+(5−1)×2] = 485.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00278', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 4 terms of the GP 1, 93, 8649, … .",
    ["813100","1138340","650480","975720"],
    ["A"],
    "Sₙ = (rⁿ−1)/(r−1) = (93^4−1)/(93−1) = 813100.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00279', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 92x² + (-2)x + 6 = 0, find the sum of its roots.",
    ["-0.98","0.02","1.02","2.02"],
    ["B"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-2)/92 = 0.02.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00280', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (92, 2) and (184, 2).",
    ["73.6","128.8","92","110.4"],
    ["C"],
    "d = √[(184−92)²+(2−2)²] = 92.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00281', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 92i + 2j and b = 4i + 3j, calculate a·b. Refer to the accompanying schematic.",
    ["523.6","448.8","299.2","374"],
    ["D"],
    "a·b = 92×4 + 2×3 = 374.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00282', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/93 and P(B)=1/6. Find P(A∩B).",
    ["2.15e-03","1.79e-03","2.51e-03","1.43e-03"],
    ["B"],
    "For independent events, P(A∩B)=P(A)P(B)=1/93×1/6=1/558 = 1.79e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00283', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(92x)/x, where x is measured in radians.",
    ["257.6","147.2","220.8","184"],
    ["D"],
    "Write it as 92×[sin(92x)/(92x)]. The standard limit is 1, so the value is 92.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00284', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 93x² + 4x, find the slope of the tangent at x = 1.",
    ["135.8","97","77.6","116.4"],
    ["B"],
    "dy/dx = 2(93)x + 4. At x=1, slope = 186+4 = 97.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00285', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 93 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["8649π + 1","8649π − 1","2×(8649π)","8649π"],
    ["D"],
    "A = πr² = π×93² = 8649π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00286', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[93, 2], [2, 2]]. Refer to the accompanying schematic.",
    ["254.8","218.4","182","145.6"],
    ["C"],
    "Det = ac − b² = 93×2 − 2² = 182.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00287', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 96 distinct objects?",
    ["171456","142880","114304","200032"],
    ["B"],
    "The number of selections is ⁿCᵣ = 96!/[3!(93)!] = 142880.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00288', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 5x³ + 0x² − 5x + 2, find f′(3).",
    ["136","163.2","108.8","190.4"],
    ["A"],
    "f′(x) = 3(5)x² + 2(0)x − 5. Substituting x = 3 gives 3×5×3² + 2×0×3 − 5 = 136.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00289', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^93 dx. Refer to the accompanying schematic.",
    ["0.01","-0.99","2.01","1.01"],
    ["A"],
    "∫₀¹ x^93 dx = [x^94/(94)]₀¹ = 1/94 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00290', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[93, 0], [0, 9]].",
    ["837","669.6","1171.8","1004.4"],
    ["A"],
    "Det = 93×9 − 0 = 837.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00291', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 94, common difference 3, and 6 terms. Find the sum of all terms.",
    ["609","730.8","852.6","487.2"],
    ["A"],
    "Sₙ = n/2[2a+(n−1)d] = 6/2[2×94+(6−1)×3] = 609.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00292', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 5 terms of the GP 1, 94, 8836, … .",
    ["63131528.8","110480175.4","78914411","94697293.2"],
    ["C"],
    "Sₙ = (rⁿ−1)/(r−1) = (94^5−1)/(94−1) = 78914411.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00293', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 93x² + (-3)x + 6 = 0, find the sum of its roots.",
    ["2.03","-0.97","1.03","0.03"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-3)/93 = 0.03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00294', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (93, 3) and (186, 3).",
    ["74.4","130.2","111.6","93"],
    ["D"],
    "d = √[(186−93)²+(3−3)²] = 93.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00295', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 93i + 3j and b = 5i + 4j, calculate a·b. Refer to the accompanying schematic.",
    ["667.8","477","572.4","381.6"],
    ["B"],
    "a·b = 93×5 + 3×4 = 477.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00296', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/94 and P(B)=1/7. Find P(A∩B).",
    ["1.52e-03","2.13e-03","1.22e-03","1.82e-03"],
    ["A"],
    "For independent events, P(A∩B)=P(A)P(B)=1/94×1/7=1/658 = 1.52e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00297', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(93x)/x, where x is measured in radians.",
    ["260.4","186","223.2","148.8"],
    ["B"],
    "Write it as 93×[sin(93x)/(93x)]. The standard limit is 1, so the value is 93.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00298', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 94x² + 5x, find the slope of the tangent at x = 2.",
    ["270.2","231.6","193","154.4"],
    ["C"],
    "dy/dx = 2(94)x + 5. At x=2, slope = 376+5 = 193.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00299', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 94 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["2×(8836π)","8836π − 1","8836π + 1","8836π"],
    ["D"],
    "A = πr² = π×94² = 8836π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00300', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[94, 3], [3, 3]]. Refer to the accompanying schematic.",
    ["327.6","218.4","273","382.2"],
    ["C"],
    "Det = ac − b² = 94×3 − 3² = 273.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00301', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 4 objects be selected from 97 distinct objects?",
    ["3464840","2771872","4850776","4157808"],
    ["A"],
    "The number of selections is ⁿCᵣ = 97!/[4!(93)!] = 3464840.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00302', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 6x³ + 1x² − 5x + 2, find f′(4).",
    ["299","418.6","239.2","358.8"],
    ["A"],
    "f′(x) = 3(6)x² + 2(1)x − 5. Substituting x = 4 gives 3×6×4² + 2×1×4 − 5 = 299.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00303', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^94 dx. Refer to the accompanying schematic.",
    ["-0.99","1.01","0.01","2.01"],
    ["C"],
    "∫₀¹ x^94 dx = [x^95/(95)]₀¹ = 1/95 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00304', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[94, 0], [0, 10]].",
    ["1316","940","1128","752"],
    ["B"],
    "Det = 94×10 − 0 = 940.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00305', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 95, common difference 4, and 7 terms. Find the sum of all terms.",
    ["898.8","599.2","749","1048.6"],
    ["C"],
    "Sₙ = n/2[2a+(n−1)d] = 7/2[2×95+(7−1)×4] = 749.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00306', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 6 terms of the GP 1, 95, 9025, … .",
    ["9384151795.2","6256101196.8","10948177094.4","7820126496"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (95^6−1)/(95−1) = 7820126496.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00307', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 94x² + (-4)x + 6 = 0, find the sum of its roots.",
    ["0.04","1.04","-0.96","2.04"],
    ["A"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-4)/94 = 0.04.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00308', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (94, 4) and (188, 4).",
    ["131.6","94","75.2","112.8"],
    ["B"],
    "d = √[(188−94)²+(4−4)²] = 94.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00309', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 94i + 4j and b = 6i + 5j, calculate a·b. Refer to the accompanying schematic.",
    ["467.2","584","700.8","817.6"],
    ["B"],
    "a·b = 94×6 + 4×5 = 584.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00310', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/95 and P(B)=1/8. Find P(A∩B).",
    ["1.58e-03","1.32e-03","1.05e-03","1.84e-03"],
    ["B"],
    "For independent events, P(A∩B)=P(A)P(B)=1/95×1/8=1/760 = 1.32e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00311', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(94x)/x, where x is measured in radians.",
    ["150.4","225.6","188","263.2"],
    ["C"],
    "Write it as 94×[sin(94x)/(94x)]. The standard limit is 1, so the value is 94.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00312', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 95x² + 6x, find the slope of the tangent at x = 3.",
    ["291","407.4","232.8","349.2"],
    ["A"],
    "dy/dx = 2(95)x + 6. At x=3, slope = 570+6 = 291.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00313', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 95 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["9025π − 1","9025π","9025π + 1","2×(9025π)"],
    ["B"],
    "A = πr² = π×95² = 9025π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00314', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[95, 4], [4, 4]]. Refer to the accompanying schematic.",
    ["436.8","291.2","364","509.6"],
    ["C"],
    "Det = ac − b² = 95×4 − 4² = 364.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00315', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 2 objects be selected from 98 distinct objects?",
    ["6654.2","5703.6","3802.4","4753"],
    ["D"],
    "The number of selections is ⁿCᵣ = 98!/[2!(96)!] = 4753.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00316', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 7x³ + 2x² − 5x + 2, find f′(5).",
    ["660","550","770","440"],
    ["B"],
    "f′(x) = 3(7)x² + 2(2)x − 5. Substituting x = 5 gives 3×7×5² + 2×2×5 − 5 = 550.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00317', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^95 dx. Refer to the accompanying schematic.",
    ["1.01","0.01","-0.99","2.01"],
    ["B"],
    "∫₀¹ x^95 dx = [x^96/(96)]₀¹ = 1/96 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00318', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[95, 0], [0, 11]].",
    ["1045","1463","836","1254"],
    ["A"],
    "Det = 95×11 − 0 = 1045.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00319', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 96, common difference 5, and 8 terms. Find the sum of all terms.",
    ["1089.6","908","726.4","1271.2"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 8/2[2×96+(8−1)×5] = 908.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00320', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 7 terms of the GP 1, 96, 9216, … .",
    ["1107396283527.8","790997345377","632797876301.6","949196814452.4"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (96^7−1)/(96−1) = 790997345377.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00321', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 95x² + (-5)x + 6 = 0, find the sum of its roots.",
    ["2.05","-0.95","1.05","0.05"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-5)/95 = 0.05.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00322', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (95, 5) and (190, 5).",
    ["76","95","114","133"],
    ["B"],
    "d = √[(190−95)²+(5−5)²] = 95.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00323', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 95i + 5j and b = 7i + 6j, calculate a·b. Refer to the accompanying schematic.",
    ["834","973","695","556"],
    ["C"],
    "a·b = 95×7 + 5×6 = 695.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00324', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/96 and P(B)=1/9. Find P(A∩B).",
    ["1.16e-03","9.26e-04","1.39e-03","1.62e-03"],
    ["A"],
    "For independent events, P(A∩B)=P(A)P(B)=1/96×1/9=1/864 = 1.16e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00325', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(95x)/x, where x is measured in radians.",
    ["266","190","228","152"],
    ["B"],
    "Write it as 95×[sin(95x)/(95x)]. The standard limit is 1, so the value is 95.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00326', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 96x² + 7x, find the slope of the tangent at x = 4.",
    ["312.8","391","469.2","547.4"],
    ["B"],
    "dy/dx = 2(96)x + 7. At x=4, slope = 768+7 = 391.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00327', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 96 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["2×(9216π)","9216π","9216π − 1","9216π + 1"],
    ["B"],
    "A = πr² = π×96² = 9216π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00328', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[96, 5], [5, 5]]. Refer to the accompanying schematic.",
    ["546","364","637","455"],
    ["D"],
    "Det = ac − b² = 96×5 − 5² = 455.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00329', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 99 distinct objects?",
    ["125479.2","219588.6","188218.8","156849"],
    ["D"],
    "The number of selections is ⁿCᵣ = 99!/[3!(96)!] = 156849.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00330', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 8x³ + 3x² − 5x + 2, find f′(6).",
    ["907","1269.8","725.6","1088.4"],
    ["A"],
    "f′(x) = 3(8)x² + 2(3)x − 5. Substituting x = 6 gives 3×8×6² + 2×3×6 − 5 = 907.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00331', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^96 dx. Refer to the accompanying schematic.",
    ["1.01","-0.99","0.01","2.01"],
    ["C"],
    "∫₀¹ x^96 dx = [x^97/(97)]₀¹ = 1/97 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00332', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[96, 0], [0, 12]].",
    ["1382.4","1612.8","1152","921.6"],
    ["C"],
    "Det = 96×12 − 0 = 1152.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00333', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 97, common difference 6, and 9 terms. Find the sum of all terms.",
    ["871.2","1524.6","1306.8","1089"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 9/2[2×97+(9−1)×6] = 1089.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00334', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 3 terms of the GP 1, 97, 9409, … .",
    ["9507","11408.4","13309.8","7605.6"],
    ["A"],
    "Sₙ = (rⁿ−1)/(r−1) = (97^3−1)/(97−1) = 9507.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00335', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 96x² + (-6)x + 6 = 0, find the sum of its roots.",
    ["1.06","0.06","-0.94","2.06"],
    ["B"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-6)/96 = 0.06.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00336', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (96, 6) and (192, 6).",
    ["115.2","96","134.4","76.8"],
    ["B"],
    "d = √[(192−96)²+(6−6)²] = 96.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00337', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 96i + 6j and b = 8i + 7j, calculate a·b. Refer to the accompanying schematic.",
    ["648","972","810","1134"],
    ["C"],
    "a·b = 96×8 + 6×7 = 810.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00338', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/97 and P(B)=1/10. Find P(A∩B).",
    ["1.24e-03","1.03e-03","8.25e-04","1.44e-03"],
    ["B"],
    "For independent events, P(A∩B)=P(A)P(B)=1/97×1/10=1/970 = 1.03e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00339', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(96x)/x, where x is measured in radians.",
    ["153.6","192","268.8","230.4"],
    ["B"],
    "Write it as 96×[sin(96x)/(96x)]. The standard limit is 1, so the value is 96.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00340', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 97x² + 8x, find the slope of the tangent at x = 5.",
    ["690.2","591.6","493","394.4"],
    ["C"],
    "dy/dx = 2(97)x + 8. At x=5, slope = 970+8 = 493.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00341', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 97 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["2×(9409π)","9409π + 1","9409π","9409π − 1"],
    ["C"],
    "A = πr² = π×97² = 9409π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00342', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[97, 6], [6, 1]]. Refer to the accompanying schematic.",
    ["73.2","61","48.8","85.4"],
    ["B"],
    "Det = ac − b² = 97×1 − 6² = 61.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00343', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 4 objects be selected from 100 distinct objects?",
    ["4705470","5489715","3921225","3136980"],
    ["C"],
    "The number of selections is ⁿCᵣ = 100!/[4!(96)!] = 3921225.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00344', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 9x³ + 0x² − 5x + 2, find f′(7).",
    ["1388","1665.6","1110.4","1943.2"],
    ["A"],
    "f′(x) = 3(9)x² + 2(0)x − 5. Substituting x = 7 gives 3×9×7² + 2×0×7 − 5 = 1388.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00345', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^97 dx. Refer to the accompanying schematic.",
    ["0.01","2.01","1.01","-0.99"],
    ["A"],
    "∫₀¹ x^97 dx = [x^98/(98)]₀¹ = 1/98 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00346', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[97, 0], [0, 13]].",
    ["1261","1513.2","1765.4","1008.8"],
    ["A"],
    "Det = 97×13 − 0 = 1261.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00347', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 98, common difference 7, and 10 terms. Find the sum of all terms.",
    ["1036","1554","1813","1295"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 10/2[2×98+(10−1)×7] = 1295.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00348', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 4 terms of the GP 1, 98, 9604, … .",
    ["950895","1141074","760716","1331253"],
    ["A"],
    "Sₙ = (rⁿ−1)/(r−1) = (98^4−1)/(98−1) = 950895.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00349', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 97x² + (-7)x + 6 = 0, find the sum of its roots.",
    ["2.07","-0.93","1.07","0.07"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-7)/97 = 0.07.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00350', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (97, 7) and (194, 1).",
    ["97.19","136.06","77.75","116.62"],
    ["A"],
    "d = √[(194−97)²+(1−7)²] = 97.19.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00351', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 97i + 7j and b = 1i + 8j, calculate a·b. Refer to the accompanying schematic.",
    ["122.4","183.6","153","214.2"],
    ["C"],
    "a·b = 97×1 + 7×8 = 153.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00352', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/98 and P(B)=1/11. Find P(A∩B).",
    ["9.28e-04","1.30e-03","7.42e-04","1.11e-03"],
    ["A"],
    "For independent events, P(A∩B)=P(A)P(B)=1/98×1/11=1/1078 = 9.28e-04.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00353', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(97x)/x, where x is measured in radians.",
    ["232.8","271.6","155.2","194"],
    ["D"],
    "Write it as 97×[sin(97x)/(97x)]. The standard limit is 1, so the value is 97.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00354', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 98x² + 3x, find the slope of the tangent at x = 6.",
    ["472.8","827.4","591","709.2"],
    ["C"],
    "dy/dx = 2(98)x + 3. At x=6, slope = 1176+3 = 591.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00355', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 98 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["2×(9604π)","9604π","9604π + 1","9604π − 1"],
    ["B"],
    "A = πr² = π×98² = 9604π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00356', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[98, 1], [1, 2]]. Refer to the accompanying schematic.",
    ["234","195","273","156"],
    ["B"],
    "Det = ac − b² = 98×2 − 1² = 195.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00357', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 2 objects be selected from 101 distinct objects?",
    ["6060","7070","4040","5050"],
    ["D"],
    "The number of selections is ⁿCᵣ = 101!/[2!(99)!] = 5050.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00358', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 10x³ + 1x² − 5x + 2, find f′(8).",
    ["2815.4","1608.8","2011","2413.2"],
    ["C"],
    "f′(x) = 3(10)x² + 2(1)x − 5. Substituting x = 8 gives 3×10×8² + 2×1×8 − 5 = 2011.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00359', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^98 dx. Refer to the accompanying schematic.",
    ["1.01","-0.99","0.01","2.01"],
    ["C"],
    "∫₀¹ x^98 dx = [x^99/(99)]₀¹ = 1/99 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00360', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[98, 0], [0, 14]].",
    ["1372","1920.8","1097.6","1646.4"],
    ["A"],
    "Det = 98×14 − 0 = 1372.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00361', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 99, common difference 8, and 11 terms. Find the sum of all terms.",
    ["2140.6","1223.2","1834.8","1529"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 11/2[2×99+(11−1)×8] = 1529.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00362', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 5 terms of the GP 1, 99, 9801, … .",
    ["116447761.2","135855721.4","97039801","77631840.8"],
    ["C"],
    "Sₙ = (rⁿ−1)/(r−1) = (99^5−1)/(99−1) = 97039801.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00363', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 98x² + (-8)x + 6 = 0, find the sum of its roots.",
    ["-0.92","1.08","2.08","0.08"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-8)/98 = 0.08.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00364', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (98, 8) and (196, 2).",
    ["78.55","98.18","117.82","137.46"],
    ["B"],
    "d = √[(196−98)²+(2−8)²] = 98.18.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00365', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 98i + 8j and b = 2i + 9j, calculate a·b. Refer to the accompanying schematic.",
    ["268","375.2","214.4","321.6"],
    ["A"],
    "a·b = 98×2 + 8×9 = 268.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00366', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/99 and P(B)=1/12. Find P(A∩B).",
    ["1.18e-03","6.73e-04","8.42e-04","1.01e-03"],
    ["C"],
    "For independent events, P(A∩B)=P(A)P(B)=1/99×1/12=1/1188 = 8.42e-04.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00367', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(98x)/x, where x is measured in radians.",
    ["274.4","156.8","235.2","196"],
    ["D"],
    "Write it as 98×[sin(98x)/(98x)]. The standard limit is 1, so the value is 98.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00368', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 99x² + 4x, find the slope of the tangent at x = 7.",
    ["557.6","975.8","697","836.4"],
    ["C"],
    "dy/dx = 2(99)x + 4. At x=7, slope = 1386+4 = 697.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00369', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 99 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["2×(9801π)","9801π + 1","9801π","9801π − 1"],
    ["C"],
    "A = πr² = π×99² = 9801π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00370', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[99, 2], [2, 3]]. Refer to the accompanying schematic.",
    ["351.6","410.2","234.4","293"],
    ["D"],
    "Det = ac − b² = 99×3 − 2² = 293.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00371', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 102 distinct objects?",
    ["240380","206040","171700","137360"],
    ["C"],
    "The number of selections is ⁿCᵣ = 102!/[3!(99)!] = 171700.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00372', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 11x³ + 2x² − 5x + 2, find f′(9).",
    ["3735.2","2134.4","2668","3201.6"],
    ["C"],
    "f′(x) = 3(11)x² + 2(2)x − 5. Substituting x = 9 gives 3×11×9² + 2×2×9 − 5 = 2668.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00373', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^99 dx. Refer to the accompanying schematic.",
    ["2.01","1.01","0.01","-0.99"],
    ["C"],
    "∫₀¹ x^99 dx = [x^100/(100)]₀¹ = 1/100 = 0.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00374', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[99, 0], [0, 15]].",
    ["1188","1782","1485","2079"],
    ["C"],
    "Det = 99×15 − 0 = 1485.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00375', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 100, common difference 9, and 12 terms. Find the sum of all terms.",
    ["2511.6","2152.8","1794","1435.2"],
    ["C"],
    "Sₙ = n/2[2a+(n−1)d] = 12/2[2×100+(12−1)×9] = 1794.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00376', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 6 terms of the GP 1, 100, 10000, … .",
    ["10101010101","8080808080.8","12121212121.2","14141414141.4"],
    ["A"],
    "Sₙ = (rⁿ−1)/(r−1) = (100^6−1)/(100−1) = 10101010101.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00377', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 99x² + (-9)x + 6 = 0, find the sum of its roots.",
    ["2.09","1.09","-0.91","0.09"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-9)/99 = 0.09.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00378', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (99, 2) and (198, 3).",
    ["99.01","118.81","138.61","79.2"],
    ["A"],
    "d = √[(198−99)²+(3−2)²] = 99.01.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00379', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 99i + 9j and b = 3i + 10j, calculate a·b. Refer to the accompanying schematic.",
    ["387","464.4","309.6","541.8"],
    ["A"],
    "a·b = 99×3 + 9×10 = 387.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00380', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/100 and P(B)=1/13. Find P(A∩B).",
    ["9.23e-04","1.08e-03","6.15e-04","7.69e-04"],
    ["D"],
    "For independent events, P(A∩B)=P(A)P(B)=1/100×1/13=1/1300 = 7.69e-04.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00381', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(99x)/x, where x is measured in radians.",
    ["158.4","237.6","277.2","198"],
    ["D"],
    "Write it as 99×[sin(99x)/(99x)]. The standard limit is 1, so the value is 99.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00382', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 100x² + 5x, find the slope of the tangent at x = 1.",
    ["105","84","147","126"],
    ["A"],
    "dy/dx = 2(100)x + 5. At x=1, slope = 200+5 = 105.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00383', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 100 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["10000π","10000π − 1","10000π + 1","2×(10000π)"],
    ["A"],
    "A = πr² = π×100² = 10000π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00384', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[100, 3], [3, 4]]. Refer to the accompanying schematic.",
    ["391","469.2","312.8","547.4"],
    ["A"],
    "Det = ac − b² = 100×4 − 3² = 391.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00385', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 4 objects be selected from 103 distinct objects?",
    ["3537020","6189785","5305530","4421275"],
    ["D"],
    "The number of selections is ⁿCᵣ = 103!/[4!(99)!] = 4421275.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00386', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 1x³ + 3x² − 5x + 2, find f′(1).",
    ["-1.00e-06","1.00e-06","2.00e-06","0"],
    ["D"],
    "f′(x) = 3(1)x² + 2(3)x − 5. Substituting x = 1 gives 3×1×1² + 2×3×1 − 5 = 0.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00387', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^100 dx. Refer to the accompanying schematic.",
    ["5.94e-03","9.90e-03","0.01","7.92e-03"],
    ["B"],
    "∫₀¹ x^100 dx = [x^101/(101)]₀¹ = 1/101 = 9.90e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00388', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[100, 0], [0, 16]].",
    ["1600","2240","1280","1920"],
    ["A"],
    "Det = 100×16 − 0 = 1600.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00389', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 101, common difference 10, and 13 terms. Find the sum of all terms.",
    ["1674.4","2511.6","2093","2930.2"],
    ["C"],
    "Sₙ = n/2[2a+(n−1)d] = 13/2[2×101+(13−1)×10] = 2093.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00390', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 7 terms of the GP 1, 101, 10201, … .",
    ["1072135352107","1500989492949.8","857708281685.6","1286562422528.4"],
    ["A"],
    "Sₙ = (rⁿ−1)/(r−1) = (101^7−1)/(101−1) = 1072135352107.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00391', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 100x² + (-10)x + 6 = 0, find the sum of its roots.",
    ["1.1","2.1","-0.9","0.1"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-10)/100 = 0.1.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00392', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (100, 3) and (200, 4).",
    ["140.01","120.01","100","80"],
    ["C"],
    "d = √[(200−100)²+(4−3)²] = 100.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00393', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 100i + 10j and b = 4i + 2j, calculate a·b. Refer to the accompanying schematic.",
    ["504","420","336","588"],
    ["B"],
    "a·b = 100×4 + 10×2 = 420.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00394', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/101 and P(B)=1/3. Find P(A∩B).",
    ["3.30e-03","3.96e-03","2.64e-03","4.62e-03"],
    ["A"],
    "For independent events, P(A∩B)=P(A)P(B)=1/101×1/3=1/303 = 3.30e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00395', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(100x)/x, where x is measured in radians.",
    ["240","280","200","160"],
    ["C"],
    "Write it as 100×[sin(100x)/(100x)]. The standard limit is 1, so the value is 100.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00396', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 101x² + 6x, find the slope of the tangent at x = 2.",
    ["166.4","208","249.6","291.2"],
    ["B"],
    "dy/dx = 2(101)x + 6. At x=2, slope = 404+6 = 208.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00397', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 101 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["2×(10201π)","10201π + 1","10201π − 1","10201π"],
    ["D"],
    "A = πr² = π×101² = 10201π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00398', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[101, 4], [4, 5]]. Refer to the accompanying schematic.",
    ["391.2","586.8","489","684.6"],
    ["C"],
    "Det = ac − b² = 101×5 − 4² = 489.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00399', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 2 objects be selected from 104 distinct objects?",
    ["7498.4","6427.2","4284.8","5356"],
    ["D"],
    "The number of selections is ⁿCᵣ = 104!/[2!(102)!] = 5356.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00400', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 2x³ + 0x² − 5x + 2, find f′(2).",
    ["32.4","21.6","37.8","27"],
    ["D"],
    "f′(x) = 3(2)x² + 2(0)x − 5. Substituting x = 2 gives 3×2×2² + 2×0×2 − 5 = 27.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00401', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^101 dx. Refer to the accompanying schematic.",
    ["7.84e-03","5.88e-03","0.01","9.80e-03"],
    ["D"],
    "∫₀¹ x^101 dx = [x^102/(102)]₀¹ = 1/102 = 9.80e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00402', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[101, 0], [0, 17]].",
    ["1373.6","2060.4","1717","2403.8"],
    ["C"],
    "Det = 101×17 − 0 = 1717.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00403', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 102, common difference 11, and 4 terms. Find the sum of all terms.",
    ["568.8","474","663.6","379.2"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 4/2[2×102+(4−1)×11] = 474.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00404', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 3 terms of the GP 1, 102, 10404, … .",
    ["8405.6","10507","14709.8","12608.4"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (102^3−1)/(102−1) = 10507.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00405', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 101x² + (-11)x + 6 = 0, find the sum of its roots.",
    ["2.11","0.11","1.11","-0.89"],
    ["B"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-11)/101 = 0.11.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00406', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (101, 4) and (202, 5).",
    ["121.21","141.41","80.8","101"],
    ["D"],
    "d = √[(202−101)²+(5−4)²] = 101.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00407', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 101i + 11j and b = 5i + 3j, calculate a·b. Refer to the accompanying schematic.",
    ["538","645.6","753.2","430.4"],
    ["A"],
    "a·b = 101×5 + 11×3 = 538.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00408', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/102 and P(B)=1/4. Find P(A∩B).",
    ["2.45e-03","2.94e-03","1.96e-03","3.43e-03"],
    ["A"],
    "For independent events, P(A∩B)=P(A)P(B)=1/102×1/4=1/408 = 2.45e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00409', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(101x)/x, where x is measured in radians.",
    ["282.8","202","161.6","242.4"],
    ["B"],
    "Write it as 101×[sin(101x)/(101x)]. The standard limit is 1, so the value is 101.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00410', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 102x² + 7x, find the slope of the tangent at x = 3.",
    ["313","438.2","375.6","250.4"],
    ["A"],
    "dy/dx = 2(102)x + 7. At x=3, slope = 612+7 = 313.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00411', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 102 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["10404π + 1","10404π","2×(10404π)","10404π − 1"],
    ["B"],
    "A = πr² = π×102² = 10404π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00412', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[102, 5], [5, 1]]. Refer to the accompanying schematic.",
    ["61.6","77","107.8","92.4"],
    ["B"],
    "Det = ac − b² = 102×1 − 5² = 77.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00413', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 105 distinct objects?",
    ["224952","187460","149968","262444"],
    ["B"],
    "The number of selections is ⁿCᵣ = 105!/[3!(102)!] = 187460.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00414', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 3x³ + 1x² − 5x + 2, find f′(3).",
    ["94","131.6","112.8","75.2"],
    ["A"],
    "f′(x) = 3(3)x² + 2(1)x − 5. Substituting x = 3 gives 3×3×3² + 2×1×3 − 5 = 94.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00415', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^102 dx. Refer to the accompanying schematic.",
    ["0.01","5.83e-03","9.71e-03","7.77e-03"],
    ["C"],
    "∫₀¹ x^102 dx = [x^103/(103)]₀¹ = 1/103 = 9.71e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00416', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[102, 0], [0, 18]].",
    ["2570.4","1468.8","1836","2203.2"],
    ["C"],
    "Det = 102×18 − 0 = 1836.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00417', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 103, common difference 12, and 5 terms. Find the sum of all terms.",
    ["889","635","762","508"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 5/2[2×103+(5−1)×12] = 635.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00418', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 4 terms of the GP 1, 103, 10609, … .",
    ["882752","1103440","1544816","1324128"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (103^4−1)/(103−1) = 1103440.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00419', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 102x² + (-12)x + 6 = 0, find the sum of its roots.",
    ["1.12","2.12","-0.88","0.12"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-12)/102 = 0.12.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00420', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (102, 5) and (204, 6).",
    ["102","81.6","142.81","122.41"],
    ["A"],
    "d = √[(204−102)²+(6−5)²] = 102.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00421', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 102i + 12j and b = 6i + 4j, calculate a·b. Refer to the accompanying schematic.",
    ["924","660","792","528"],
    ["B"],
    "a·b = 102×6 + 12×4 = 660.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00422', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/103 and P(B)=1/5. Find P(A∩B).",
    ["2.72e-03","1.94e-03","1.55e-03","2.33e-03"],
    ["B"],
    "For independent events, P(A∩B)=P(A)P(B)=1/103×1/5=1/515 = 1.94e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00423', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(102x)/x, where x is measured in radians.",
    ["204","285.6","163.2","244.8"],
    ["A"],
    "Write it as 102×[sin(102x)/(102x)]. The standard limit is 1, so the value is 102.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00424', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 103x² + 8x, find the slope of the tangent at x = 4.",
    ["504","336","420","588"],
    ["C"],
    "dy/dx = 2(103)x + 8. At x=4, slope = 824+8 = 420.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00425', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 103 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["10609π + 1","10609π","10609π − 1","2×(10609π)"],
    ["B"],
    "A = πr² = π×103² = 10609π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00426', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[103, 6], [6, 2]]. Refer to the accompanying schematic.",
    ["136","238","204","170"],
    ["D"],
    "Det = ac − b² = 103×2 − 6² = 170.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00427', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 4 objects be selected from 106 distinct objects?",
    ["3974152","5961228","6954766","4967690"],
    ["D"],
    "The number of selections is ⁿCᵣ = 106!/[4!(102)!] = 4967690.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00428', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 4x³ + 2x² − 5x + 2, find f′(4).",
    ["306.6","219","175.2","262.8"],
    ["B"],
    "f′(x) = 3(4)x² + 2(2)x − 5. Substituting x = 4 gives 3×4×4² + 2×2×4 − 5 = 219.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00429', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^103 dx. Refer to the accompanying schematic.",
    ["0.01","9.62e-03","5.77e-03","7.69e-03"],
    ["B"],
    "∫₀¹ x^103 dx = [x^104/(104)]₀¹ = 1/104 = 9.62e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00430', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[103, 0], [0, 2]].",
    ["206","247.2","288.4","164.8"],
    ["A"],
    "Det = 103×2 − 0 = 206.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00431', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 104, common difference 13, and 6 terms. Find the sum of all terms.",
    ["982.8","1146.6","819","655.2"],
    ["C"],
    "Sₙ = n/2[2a+(n−1)d] = 6/2[2×104+(6−1)×13] = 819.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00432', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 5 terms of the GP 1, 104, 10816, … .",
    ["94497312.8","165370297.4","141745969.2","118121641"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (104^5−1)/(104−1) = 118121641.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00433', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 103x² + (-13)x + 6 = 0, find the sum of its roots.",
    ["1.13","-0.87","2.13","0.13"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-13)/103 = 0.13.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00434', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (103, 6) and (206, 1).",
    ["82.5","103.12","144.37","123.75"],
    ["B"],
    "d = √[(206−103)²+(1−6)²] = 103.12.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00435', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 103i + 13j and b = 7i + 5j, calculate a·b. Refer to the accompanying schematic.",
    ["628.8","1100.4","786","943.2"],
    ["C"],
    "a·b = 103×7 + 13×5 = 786.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00436', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/104 and P(B)=1/6. Find P(A∩B).",
    ["2.24e-03","1.28e-03","1.60e-03","1.92e-03"],
    ["C"],
    "For independent events, P(A∩B)=P(A)P(B)=1/104×1/6=1/624 = 1.60e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00437', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(103x)/x, where x is measured in radians.",
    ["206","288.4","247.2","164.8"],
    ["A"],
    "Write it as 103×[sin(103x)/(103x)]. The standard limit is 1, so the value is 103.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00438', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 104x² + 3x, find the slope of the tangent at x = 5.",
    ["732.2","627.6","523","418.4"],
    ["C"],
    "dy/dx = 2(104)x + 3. At x=5, slope = 1040+3 = 523.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00439', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 104 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["10816π","10816π + 1","10816π − 1","2×(10816π)"],
    ["A"],
    "A = πr² = π×104² = 10816π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00440', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[104, 1], [1, 3]]. Refer to the accompanying schematic.",
    ["373.2","435.4","311","248.8"],
    ["C"],
    "Det = ac − b² = 104×3 − 1² = 311.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00441', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 2 objects be selected from 107 distinct objects?",
    ["5671","6805.2","4536.8","7939.4"],
    ["A"],
    "The number of selections is ⁿCᵣ = 107!/[2!(105)!] = 5671.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00442', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 5x³ + 3x² − 5x + 2, find f′(5).",
    ["420","504","336","588"],
    ["A"],
    "f′(x) = 3(5)x² + 2(3)x − 5. Substituting x = 5 gives 3×5×5² + 2×3×5 − 5 = 420.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00443', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^104 dx. Refer to the accompanying schematic.",
    ["5.71e-03","7.62e-03","0.01","9.52e-03"],
    ["D"],
    "∫₀¹ x^104 dx = [x^105/(105)]₀¹ = 1/105 = 9.52e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00444', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[104, 0], [0, 3]].",
    ["249.6","436.8","312","374.4"],
    ["C"],
    "Det = 104×3 − 0 = 312.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00445', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 105, common difference 14, and 7 terms. Find the sum of all terms.",
    ["1440.6","823.2","1029","1234.8"],
    ["C"],
    "Sₙ = n/2[2a+(n−1)d] = 7/2[2×105+(7−1)×14] = 1029.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00446', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 6 terms of the GP 1, 105, 11025, … .",
    ["10308428004.8","12885535006","18039749008.4","15462642007.2"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (105^6−1)/(105−1) = 12885535006.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00447', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 104x² + (-14)x + 6 = 0, find the sum of its roots.",
    ["2.13","1.13","-0.87","0.13"],
    ["D"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-14)/104 = 0.13.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00448', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (104, 7) and (208, 2).",
    ["124.94","83.3","145.77","104.12"],
    ["D"],
    "d = √[(208−104)²+(2−7)²] = 104.12.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00449', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 104i + 14j and b = 8i + 6j, calculate a·b. Refer to the accompanying schematic.",
    ["732.8","1099.2","916","1282.4"],
    ["C"],
    "a·b = 104×8 + 14×6 = 916.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00450', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/105 and P(B)=1/7. Find P(A∩B).",
    ["1.90e-03","1.36e-03","1.63e-03","1.09e-03"],
    ["B"],
    "For independent events, P(A∩B)=P(A)P(B)=1/105×1/7=1/735 = 1.36e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00451', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(104x)/x, where x is measured in radians.",
    ["291.2","249.6","166.4","208"],
    ["D"],
    "Write it as 104×[sin(104x)/(104x)]. The standard limit is 1, so the value is 104.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00452', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 105x² + 4x, find the slope of the tangent at x = 6.",
    ["634","507.2","887.6","760.8"],
    ["A"],
    "dy/dx = 2(105)x + 4. At x=6, slope = 1260+4 = 634.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00453', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 105 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["11025π − 1","11025π + 1","2×(11025π)","11025π"],
    ["D"],
    "A = πr² = π×105² = 11025π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00454', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[105, 2], [2, 4]]. Refer to the accompanying schematic.",
    ["582.4","332.8","416","499.2"],
    ["C"],
    "Det = ac − b² = 105×4 − 2² = 416.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00455', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 108 distinct objects?",
    ["285818.4","163324.8","204156","244987.2"],
    ["C"],
    "The number of selections is ⁿCᵣ = 108!/[3!(105)!] = 204156.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00456', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 6x³ + 0x² − 5x + 2, find f′(6).",
    ["715","572","858","1001"],
    ["A"],
    "f′(x) = 3(6)x² + 2(0)x − 5. Substituting x = 6 gives 3×6×6² + 2×0×6 − 5 = 715.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00457', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^105 dx. Refer to the accompanying schematic.",
    ["0.01","7.55e-03","9.43e-03","5.66e-03"],
    ["C"],
    "∫₀¹ x^105 dx = [x^106/(106)]₀¹ = 1/106 = 9.43e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00458', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[105, 0], [0, 4]].",
    ["420","336","588","504"],
    ["A"],
    "Det = 105×4 − 0 = 420.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00459', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 106, common difference 2, and 8 terms. Find the sum of all terms.",
    ["723.2","1084.8","1265.6","904"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 8/2[2×106+(8−1)×2] = 904.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00460', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 7 terms of the GP 1, 106, 11236, … .",
    ["2004840345321.8","1718434581704.4","1145623054469.6","1432028818087"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (106^7−1)/(106−1) = 1432028818087.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00461', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 105x² + (-2)x + 6 = 0, find the sum of its roots.",
    ["1.02","-0.98","0.02","2.02"],
    ["C"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-2)/105 = 0.02.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00462', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (105, 8) and (210, 3).",
    ["126.14","105.12","147.17","84.1"],
    ["B"],
    "d = √[(210−105)²+(3−8)²] = 105.12.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00463', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 105i + 2j and b = 1i + 7j, calculate a·b. Refer to the accompanying schematic.",
    ["119","95.2","166.6","142.8"],
    ["A"],
    "a·b = 105×1 + 2×7 = 119.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00464', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/106 and P(B)=1/8. Find P(A∩B).",
    ["1.65e-03","9.43e-04","1.18e-03","1.42e-03"],
    ["C"],
    "For independent events, P(A∩B)=P(A)P(B)=1/106×1/8=1/848 = 1.18e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00465', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(105x)/x, where x is measured in radians.",
    ["294","210","168","252"],
    ["B"],
    "Write it as 105×[sin(105x)/(105x)]. The standard limit is 1, so the value is 105.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00466', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 106x² + 5x, find the slope of the tangent at x = 7.",
    ["896.4","747","1045.8","597.6"],
    ["B"],
    "dy/dx = 2(106)x + 5. At x=7, slope = 1484+5 = 747.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00467', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 106 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["2×(11236π)","11236π + 1","11236π","11236π − 1"],
    ["C"],
    "A = πr² = π×106² = 11236π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00468', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[106, 3], [3, 5]]. Refer to the accompanying schematic.",
    ["729.4","416.8","521","625.2"],
    ["C"],
    "Det = ac − b² = 106×5 − 3² = 521.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00469', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 4 objects be selected from 109 distinct objects?",
    ["5563251","7788551.4","6675901.2","4450600.8"],
    ["A"],
    "The number of selections is ⁿCᵣ = 109!/[4!(105)!] = 5563251.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00470', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 7x³ + 1x² − 5x + 2, find f′(7).",
    ["819.2","1228.8","1433.6","1024"],
    ["D"],
    "f′(x) = 3(7)x² + 2(1)x − 5. Substituting x = 7 gives 3×7×7² + 2×1×7 − 5 = 1024.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00471', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^106 dx. Refer to the accompanying schematic.",
    ["5.61e-03","0.01","9.35e-03","7.48e-03"],
    ["C"],
    "∫₀¹ x^106 dx = [x^107/(107)]₀¹ = 1/107 = 9.35e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00472', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[106, 0], [0, 5]].",
    ["424","530","742","636"],
    ["B"],
    "Det = 106×5 − 0 = 530.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00473', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 107, common difference 3, and 9 terms. Find the sum of all terms.",
    ["856.8","1285.2","1499.4","1071"],
    ["D"],
    "Sₙ = n/2[2a+(n−1)d] = 9/2[2×107+(9−1)×3] = 1071.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00474', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 3 terms of the GP 1, 107, 11449, … .",
    ["13868.4","9245.6","16179.8","11557"],
    ["D"],
    "Sₙ = (rⁿ−1)/(r−1) = (107^3−1)/(107−1) = 11557.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00475', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 106x² + (-3)x + 6 = 0, find the sum of its roots.",
    ["-0.97","0.03","2.03","1.03"],
    ["B"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-3)/106 = 0.03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00476', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (106, 2) and (212, 4).",
    ["84.82","106.02","127.22","148.43"],
    ["B"],
    "d = √[(212−106)²+(4−2)²] = 106.02.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00477', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 106i + 3j and b = 2i + 8j, calculate a·b. Refer to the accompanying schematic.",
    ["283.2","236","330.4","188.8"],
    ["B"],
    "a·b = 106×2 + 3×8 = 236.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00478', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/107 and P(B)=1/9. Find P(A∩B).",
    ["1.45e-03","1.04e-03","1.25e-03","8.31e-04"],
    ["B"],
    "For independent events, P(A∩B)=P(A)P(B)=1/107×1/9=1/963 = 1.04e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00479', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(106x)/x, where x is measured in radians.",
    ["254.4","212","169.6","296.8"],
    ["B"],
    "Write it as 106×[sin(106x)/(106x)]. The standard limit is 1, so the value is 106.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00480', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 107x² + 6x, find the slope of the tangent at x = 1.",
    ["158.2","135.6","113","90.4"],
    ["C"],
    "dy/dx = 2(107)x + 6. At x=1, slope = 214+6 = 113.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00481', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 107 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["2×(11449π)","11449π + 1","11449π","11449π − 1"],
    ["C"],
    "A = πr² = π×107² = 11449π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00482', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[107, 4], [4, 1]]. Refer to the accompanying schematic.",
    ["127.4","109.2","72.8","91"],
    ["D"],
    "Det = ac − b² = 107×1 − 4² = 91.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00483', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 2 objects be selected from 110 distinct objects?",
    ["7194","5995","4796","8393"],
    ["B"],
    "The number of selections is ⁿCᵣ = 110!/[2!(108)!] = 5995.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00484', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 8x³ + 2x² − 5x + 2, find f′(8).",
    ["1856.4","1237.6","1547","2165.8"],
    ["C"],
    "f′(x) = 3(8)x² + 2(2)x − 5. Substituting x = 8 gives 3×8×8² + 2×2×8 − 5 = 1547.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00485', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^107 dx. Refer to the accompanying schematic.",
    ["7.41e-03","0.01","5.56e-03","9.26e-03"],
    ["D"],
    "∫₀¹ x^107 dx = [x^108/(108)]₀¹ = 1/108 = 9.26e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00486', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[107, 0], [0, 6]].",
    ["898.8","513.6","770.4","642"],
    ["D"],
    "Det = 107×6 − 0 = 642.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00487', 'Mathematics', 'Class 11', 'Sequences and Series', 'Arithmetic progression', 'Hard', 'single_correct',
    "An AP has first term 108, common difference 4, and 10 terms. Find the sum of all terms.",
    ["1764","1260","1008","1512"],
    ["B"],
    "Sₙ = n/2[2a+(n−1)d] = 10/2[2×108+(10−1)×4] = 1260.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:arithmetic_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00488', 'Mathematics', 'Class 11', 'Sequences and Series', 'Geometric progression', 'Hard', 'single_correct',
    "Find the sum of the first 4 terms of the GP 1, 108, 11664, … .",
    ["1017188","1271485","1525782","1780079"],
    ["B"],
    "Sₙ = (rⁿ−1)/(r−1) = (108^4−1)/(108−1) = 1271485.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:sequences_and_series","topic:geometric_progression","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00489', 'Mathematics', 'Class 11', 'Complex Numbers and Quadratic Equations', 'Sum of roots', 'Hard', 'single_correct',
    "For the quadratic equation 107x² + (-4)x + 6 = 0, find the sum of its roots.",
    ["1.04","2.04","0.04","-0.96"],
    ["C"],
    "For ax²+bx+c=0, sum of roots = −b/a = −(-4)/107 = 0.04.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:complex_numbers_and_quadratic_equations","topic:sum_of_roots","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00490', 'Mathematics', 'Class 11', 'Coordinate Geometry', 'Distance formula', 'Hard', 'single_correct',
    "Find the distance between points (107, 3) and (214, 5).",
    ["107.02","128.42","85.61","149.83"],
    ["A"],
    "d = √[(214−107)²+(5−3)²] = 107.02.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:coordinate_geometry","topic:distance_formula","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00491', 'Mathematics', 'Class 11', 'Vectors', 'Dot product', 'Hard', 'single_correct',
    "For vectors a = 107i + 4j and b = 3i + 9j, calculate a·b. Refer to the accompanying schematic.",
    ["499.8","428.4","285.6","357"],
    ["D"],
    "a·b = 107×3 + 4×9 = 357.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:vectors","topic:dot_product","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_tangent","alt_text":"Two points in a coordinate plane with a line segment joining them.","render_instruction":"Coordinate plane showing two labelled points and the segment joining them.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00492', 'Mathematics', 'Class 11', 'Statistics and Probability', 'Probability of independent events', 'Hard', 'single_correct',
    "Events A and B are independent with P(A)=1/108 and P(B)=1/10. Find P(A∩B).",
    ["7.41e-04","1.30e-03","9.26e-04","1.11e-03"],
    ["C"],
    "For independent events, P(A∩B)=P(A)P(B)=1/108×1/10=1/1080 = 9.26e-04.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:statistics_and_probability","topic:probability_of_independent_events","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00493', 'Mathematics', 'Class 11', 'Limits and Continuity', 'Standard trigonometric limit', 'Hard', 'single_correct',
    "Evaluate limₓ→₀ sin(107x)/x, where x is measured in radians.",
    ["214","171.2","256.8","299.6"],
    ["A"],
    "Write it as 107×[sin(107x)/(107x)]. The standard limit is 1, so the value is 107.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:limits_and_continuity","topic:standard_trigonometric_limit","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00494', 'Mathematics', 'Class 11', 'Applications of Derivatives', 'Tangent slope', 'Hard', 'single_correct',
    "For y = 108x² + 7x, find the slope of the tangent at x = 2.",
    ["267.6","223","312.2","178.4"],
    ["B"],
    "dy/dx = 2(108)x + 7. At x=2, slope = 432+7 = 223.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_derivatives","topic:tangent_slope","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00495', 'Mathematics', 'Class 11', 'Applications of Integrals', 'Area of a circle', 'Hard', 'single_correct',
    "Find the area of a circle of radius 108 units. Express your answer in terms of π. Refer to the accompanying schematic.",
    ["11664π + 1","11664π − 1","2×(11664π)","11664π"],
    ["D"],
    "A = πr² = π×108² = 11664π square units.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:applications_of_integrals","topic:area_of_a_circle","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00496', 'Mathematics', 'Class 11', 'Matrices and Determinants', '2×2 determinant', 'Hard', 'single_correct',
    "Calculate the determinant of [[108, 5], [5, 2]]. Refer to the accompanying schematic.",
    ["229.2","191","267.4","152.8"],
    ["B"],
    "Det = ac − b² = 108×2 − 5² = 191.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:2×2_determinant","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"circle_area","alt_text":"A circle of radius r with its centre marked.","render_instruction":"A circle with centre O and a radius r drawn from O to the circumference.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00497', 'Mathematics', 'Class 11', 'Permutations and Combinations', 'Combination', 'Hard', 'single_correct',
    "How many ways can 3 objects be selected from 111 distinct objects?",
    ["266178","221815","177452","310541"],
    ["B"],
    "The number of selections is ⁿCᵣ = 111!/[3!(108)!] = 221815.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:permutations_and_combinations","topic:combination","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00498', 'Mathematics', 'Class 11', 'Differentiability', 'Derivative of a polynomial', 'Hard', 'single_correct',
    "If f(x) = 9x³ + 3x² − 5x + 2, find f′(9).",
    ["1774.4","2661.6","2218","3105.2"],
    ["C"],
    "f′(x) = 3(9)x² + 2(3)x − 5. Substituting x = 9 gives 3×9×9² + 2×3×9 − 5 = 2218.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:differentiability","topic:derivative_of_a_polynomial","difficulty:hard","format:single_correct"]
  );

  q('HARD-MAT-00499', 'Mathematics', 'Class 11', 'Integrals', 'Definite integral of a power', 'Hard', 'single_correct',
    "Evaluate ∫₀¹ x^108 dx. Refer to the accompanying schematic.",
    ["9.17e-03","5.50e-03","7.34e-03","0.01"],
    ["A"],
    "∫₀¹ x^108 dx = [x^109/(109)]₀¹ = 1/109 = 9.17e-03.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:integrals","topic:definite_integral_of_a_power","difficulty:jee_advanced","format:single_correct"], {"kind":"diagram_spec","diagram_key":"function_graph","alt_text":"A smooth cubic-like curve crossing the x-axis three times.","render_instruction":"Coordinate axes with a cubic-like curve and three labelled x-intercepts; keep scale schematic.","must_render":true,"source":"original_schematic"}
  );

  q('HARD-MAT-00500', 'Mathematics', 'Class 11', 'Matrices and Determinants', 'Determinant of a 2×2 matrix', 'Hard', 'single_correct',
    "Find the determinant of the matrix [[108, 0], [0, 7]].",
    ["604.8","756","907.2","1058.4"],
    ["B"],
    "Det = 108×7 − 0 = 756.",
    ["exam:jee_advanced_pattern","subject:mathematics","chapter:matrices_and_determinants","topic:determinant_of_a_2×2_matrix","difficulty:hard","format:single_correct"]
  );

  window.__JEE_CLASS11_ADDITIONAL_MATHEMATICS__ = QS;
  console.log('Mathematics questions loaded:', QS.length);
})();

  q('GEN-MAT-INTEGRALS-0001', 'Mathematics', 'Class 11', 'integrals', 'Substitution', 'Easy', 'single_correct',
    [],
    ["20.06","12.91","12.15","11.23"],
    ["C"],
    "Using ∫cos x dx = sin x: Apply the formula ∫cos x dx = sin x with the given values.",
    ["Substitution","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0002', 'Mathematics', 'Class 11', 'integrals', 'Substitution', 'Hard', 'single_correct',
    ["Evaluate ∫x^{n} dx.","Find the value of ∫x^{n} dx from {a} to {b}."],
    ["19.15","18.93","32.90","29.79"],
    ["B"],
    "Using ∫xⁿdx = xⁿ⁺¹/(n+1): Apply the formula ∫xⁿdx = xⁿ⁺¹/(n+1) with the given values.",
    ["Substitution","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0003', 'Mathematics', 'Class 11', 'integrals', 'By parts', 'Easy', 'single_correct',
    ["Evaluate ∫{f} dx using substitution.","Find ∫x{func} dx."],
    ["96.85","171.79","130.61","125.05"],
    ["D"],
    "Using ∫f(g(x))g'(x)dx = ∫f(u)du: Apply the formula ∫f(g(x))g'(x)dx = ∫f(u)du with the given values.",
    ["By parts","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0004', 'Mathematics', 'Class 11', 'integrals', 'Indefinite integration', 'Easy', 'single_correct',
    [],
    ["18.44","14.37","10.91","16.04"],
    ["C"],
    "Using ∫eˣdx = eˣ: Apply the formula ∫eˣdx = eˣ with the given values.",
    ["Indefinite integration","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0005', 'Mathematics', 'Class 11', 'integrals', 'Indefinite integration', 'Medium', 'single_correct',
    [],
    ["89.77","107.47","141.23","82.04"],
    ["D"],
    "Using ∫cos x dx = sin x: Apply the formula ∫cos x dx = sin x with the given values.",
    ["Indefinite integration","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0006', 'Mathematics', 'Class 11', 'integrals', 'By parts', 'Easy', 'single_correct',
    [],
    ["93.26","76.68","105.88","96.01"],
    ["A"],
    "Using ∫sin x dx = -cos x: Apply the formula ∫sin x dx = -cos x with the given values.",
    ["By parts","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0007', 'Mathematics', 'Class 11', 'integrals', 'By parts', 'Medium', 'single_correct',
    ["Evaluate ∫x^{n} dx.","Find the value of ∫x^{n} dx from {a} to {b}."],
    ["82.65","70.95","137.63","120.15"],
    ["B"],
    "Using ∫xⁿdx = xⁿ⁺¹/(n+1): Apply the formula ∫xⁿdx = xⁿ⁺¹/(n+1) with the given values.",
    ["By parts","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0008', 'Mathematics', 'Class 11', 'integrals', 'Substitution', 'Hard', 'single_correct',
    [],
    ["81.34","51.52","84.59","154.09"],
    ["C"],
    "Using ∫uv dx = u∫v dx - ∫u'(∫v dx)dx: Apply the formula ∫uv dx = u∫v dx - ∫u'(∫v dx)dx with the given values.",
    ["Substitution","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0009', 'Mathematics', 'Class 11', 'integrals', 'Partial fractions', 'Hard', 'single_correct',
    [],
    ["57.81","86.39","65.39","67.57"],
    ["C"],
    "Using ∫uv dx = u∫v dx - ∫u'(∫v dx)dx: Apply the formula ∫uv dx = u∫v dx - ∫u'(∫v dx)dx with the given values.",
    ["Partial fractions","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0010', 'Mathematics', 'Class 11', 'integrals', 'Indefinite integration', 'Easy', 'single_correct',
    [],
    ["21.02","38.02","18.84","15.68"],
    ["C"],
    "Using ∫eˣdx = eˣ: Apply the formula ∫eˣdx = eˣ with the given values.",
    ["Indefinite integration","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0011', 'Mathematics', 'Class 11', 'integrals', 'Properties', 'Medium', 'single_correct',
    ["Evaluate ∫{f} dx using substitution.","Find ∫x{func} dx."],
    ["11.07","13.73","8.82","18.44"],
    ["B"],
    "Using ∫f(g(x))g'(x)dx = ∫f(u)du: Apply the formula ∫f(g(x))g'(x)dx = ∫f(u)du with the given values.",
    ["Properties","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0012', 'Mathematics', 'Class 11', 'integrals', 'Properties', 'Hard', 'single_correct',
    ["Evaluate ∫x^{n} dx.","Find the value of ∫x^{n} dx from {a} to {b}."],
    ["80.17","58.89","58.52","92.19"],
    ["D"],
    "Using ∫xⁿdx = xⁿ⁺¹/(n+1): Apply the formula ∫xⁿdx = xⁿ⁺¹/(n+1) with the given values.",
    ["Properties","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0013', 'Mathematics', 'Class 11', 'integrals', 'Indefinite integration', 'Hard', 'single_correct',
    ["Evaluate ∫{f} dx using substitution.","Find ∫x{func} dx."],
    ["21.63","20.11","11.67","22.33"],
    ["B"],
    "Using ∫f(g(x))g'(x)dx = ∫f(u)du: Apply the formula ∫f(g(x))g'(x)dx = ∫f(u)du with the given values.",
    ["Indefinite integration","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0014', 'Mathematics', 'Class 11', 'integrals', 'Definite integrals', 'Easy', 'single_correct',
    [],
    ["100.56","128.90","96.89","66.85"],
    ["B"],
    "Using ∫eˣdx = eˣ: Apply the formula ∫eˣdx = eˣ with the given values.",
    ["Definite integrals","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0015', 'Mathematics', 'Class 11', 'integrals', 'Definite integrals', 'Easy', 'single_correct',
    [],
    ["1.27","2.17","0.87","1.96"],
    ["B"],
    "Using ∫sin x dx = -cos x: Apply the formula ∫sin x dx = -cos x with the given values.",
    ["Definite integrals","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0016', 'Mathematics', 'Class 11', 'integrals', 'By parts', 'Easy', 'single_correct',
    [],
    ["8.24","12.52","10.96","4.55"],
    ["C"],
    "Using ∫cos x dx = sin x: Apply the formula ∫cos x dx = sin x with the given values.",
    ["By parts","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0017', 'Mathematics', 'Class 11', 'integrals', 'Substitution', 'Easy', 'single_correct',
    [],
    ["4.94","6.57","7.41","9.47"],
    ["B"],
    "Using ∫uv dx = u∫v dx - ∫u'(∫v dx)dx: Apply the formula ∫uv dx = u∫v dx - ∫u'(∫v dx)dx with the given values.",
    ["Substitution","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0018', 'Mathematics', 'Class 11', 'integrals', 'Definite integrals', 'Medium', 'single_correct',
    [],
    ["7.55","9.55","12.42","7.03"],
    ["D"],
    "Using ∫cos x dx = sin x: Apply the formula ∫cos x dx = sin x with the given values.",
    ["Definite integrals","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0019', 'Mathematics', 'Class 11', 'integrals', 'Indefinite integration', 'Hard', 'single_correct',
    [],
    ["19.19","32.76","21.67","35.73"],
    ["C"],
    "Using ∫eˣdx = eˣ: Apply the formula ∫eˣdx = eˣ with the given values.",
    ["Indefinite integration","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0020', 'Mathematics', 'Class 11', 'integrals', 'Indefinite integration', 'Medium', 'single_correct',
    [],
    ["77.62","126.76","99.43","42.65"],
    ["B"],
    "Using ∫cos x dx = sin x: Apply the formula ∫cos x dx = sin x with the given values.",
    ["Indefinite integration","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0021', 'Mathematics', 'Class 11', 'integrals', 'Indefinite integration', 'Easy', 'single_correct',
    [],
    ["20.92","24.75","24.18","27.42"],
    ["A"],
    "Using ∫uv dx = u∫v dx - ∫u'(∫v dx)dx: Apply the formula ∫uv dx = u∫v dx - ∫u'(∫v dx)dx with the given values.",
    ["Indefinite integration","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0022', 'Mathematics', 'Class 11', 'integrals', 'Definite integrals', 'Hard', 'single_correct',
    ["Evaluate ∫{f} dx using substitution.","Find ∫x{func} dx."],
    ["22.65","37.20","37.76","36.62"],
    ["D"],
    "Using ∫f(g(x))g'(x)dx = ∫f(u)du: Apply the formula ∫f(g(x))g'(x)dx = ∫f(u)du with the given values.",
    ["Definite integrals","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0023', 'Mathematics', 'Class 11', 'integrals', 'Partial fractions', 'Easy', 'single_correct',
    ["Evaluate ∫x^{n} dx.","Find the value of ∫x^{n} dx from {a} to {b}."],
    ["17.06","29.65","9.96","9.45"],
    ["C"],
    "Using ∫xⁿdx = xⁿ⁺¹/(n+1): Apply the formula ∫xⁿdx = xⁿ⁺¹/(n+1) with the given values.",
    ["Partial fractions","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0024', 'Mathematics', 'Class 11', 'integrals', 'Partial fractions', 'Hard', 'single_correct',
    [],
    ["12.73","21.07","11.83","9.32"],
    ["D"],
    "Using ∫uv dx = u∫v dx - ∫u'(∫v dx)dx: Apply the formula ∫uv dx = u∫v dx - ∫u'(∫v dx)dx with the given values.",
    ["Partial fractions","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0025', 'Mathematics', 'Class 11', 'integrals', 'Substitution', 'Hard', 'single_correct',
    [],
    ["3.86","3.09","2.96","6.35"],
    ["A"],
    "Using ∫uv dx = u∫v dx - ∫u'(∫v dx)dx: Apply the formula ∫uv dx = u∫v dx - ∫u'(∫v dx)dx with the given values.",
    ["Substitution","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0026', 'Mathematics', 'Class 11', 'integrals', 'By parts', 'Easy', 'single_correct',
    [],
    ["84.17","157.87","149.26","111.45"],
    ["C"],
    "Using ∫cos x dx = sin x: Apply the formula ∫cos x dx = sin x with the given values.",
    ["By parts","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0027', 'Mathematics', 'Class 11', 'integrals', 'Definite integrals', 'Hard', 'single_correct',
    ["Evaluate ∫x^{n} dx.","Find the value of ∫x^{n} dx from {a} to {b}."],
    ["54.87","29.78","47.08","56.72"],
    ["D"],
    "Using ∫xⁿdx = xⁿ⁺¹/(n+1): Apply the formula ∫xⁿdx = xⁿ⁺¹/(n+1) with the given values.",
    ["Definite integrals","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0028', 'Mathematics', 'Class 11', 'integrals', 'Properties', 'Medium', 'single_correct',
    ["Evaluate ∫{f} dx using substitution.","Find ∫x{func} dx."],
    ["24.87","15.16","40.06","24.01"],
    ["D"],
    "Using ∫f(g(x))g'(x)dx = ∫f(u)du: Apply the formula ∫f(g(x))g'(x)dx = ∫f(u)du with the given values.",
    ["Properties","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0029', 'Mathematics', 'Class 11', 'integrals', 'Partial fractions', 'Easy', 'single_correct',
    ["Evaluate ∫{f} dx using substitution.","Find ∫x{func} dx."],
    ["66.04","48.65","56.71","97.80"],
    ["C"],
    "Using ∫f(g(x))g'(x)dx = ∫f(u)du: Apply the formula ∫f(g(x))g'(x)dx = ∫f(u)du with the given values.",
    ["Partial fractions","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0030', 'Mathematics', 'Class 11', 'integrals', 'Partial fractions', 'Hard', 'single_correct',
    ["Evaluate ∫x^{n} dx.","Find the value of ∫x^{n} dx from {a} to {b}."],
    ["96.00","163.20","138.41","48.08"],
    ["B"],
    "Using ∫xⁿdx = xⁿ⁺¹/(n+1): Apply the formula ∫xⁿdx = xⁿ⁺¹/(n+1) with the given values.",
    ["Partial fractions","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0031', 'Mathematics', 'Class 11', 'integrals', 'Definite integrals', 'Hard', 'single_correct',
    ["Evaluate ∫x^{n} dx.","Find the value of ∫x^{n} dx from {a} to {b}."],
    ["84.21","130.89","61.81","100.28"],
    ["D"],
    "Using ∫xⁿdx = xⁿ⁺¹/(n+1): Apply the formula ∫xⁿdx = xⁿ⁺¹/(n+1) with the given values.",
    ["Definite integrals","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0032', 'Mathematics', 'Class 11', 'integrals', 'By parts', 'Easy', 'single_correct',
    [],
    ["77.97","66.27","46.63","132.59"],
    ["A"],
    "Using ∫eˣdx = eˣ: Apply the formula ∫eˣdx = eˣ with the given values.",
    ["By parts","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0033', 'Mathematics', 'Class 11', 'integrals', 'Properties', 'Easy', 'single_correct',
    [],
    ["85.49","74.69","149.85","78.94"],
    ["C"],
    "Using ∫eˣdx = eˣ: Apply the formula ∫eˣdx = eˣ with the given values.",
    ["Properties","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0034', 'Mathematics', 'Class 11', 'integrals', 'By parts', 'Easy', 'single_correct',
    [],
    ["12.90","23.04","17.26","17.37"],
    ["A"],
    "Using ∫uv dx = u∫v dx - ∫u'(∫v dx)dx: Apply the formula ∫uv dx = u∫v dx - ∫u'(∫v dx)dx with the given values.",
    ["By parts","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0035', 'Mathematics', 'Class 11', 'integrals', 'Properties', 'Easy', 'single_correct',
    [],
    ["43.06","33.08","28.20","32.06"],
    ["C"],
    "Using ∫cos x dx = sin x: Apply the formula ∫cos x dx = sin x with the given values.",
    ["Properties","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0036', 'Mathematics', 'Class 11', 'integrals', 'Definite integrals', 'Medium', 'single_correct',
    [],
    ["80.86","106.51","68.27","145.39"],
    ["D"],
    "Using ∫sin x dx = -cos x: Apply the formula ∫sin x dx = -cos x with the given values.",
    ["Definite integrals","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0037', 'Mathematics', 'Class 11', 'integrals', 'Substitution', 'Easy', 'single_correct',
    [],
    ["63.56","74.79","110.08","57.28"],
    ["C"],
    "Using ∫sin x dx = -cos x: Apply the formula ∫sin x dx = -cos x with the given values.",
    ["Substitution","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0038', 'Mathematics', 'Class 11', 'integrals', 'Definite integrals', 'Easy', 'single_correct',
    [],
    ["57.66","30.95","34.61","45.78"],
    ["A"],
    "Using ∫uv dx = u∫v dx - ∫u'(∫v dx)dx: Apply the formula ∫uv dx = u∫v dx - ∫u'(∫v dx)dx with the given values.",
    ["Definite integrals","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0039', 'Mathematics', 'Class 11', 'integrals', 'By parts', 'Hard', 'single_correct',
    ["Evaluate ∫x^{n} dx.","Find the value of ∫x^{n} dx from {a} to {b}."],
    ["89.36","147.11","131.95","71.24"],
    ["C"],
    "Using ∫xⁿdx = xⁿ⁺¹/(n+1): Apply the formula ∫xⁿdx = xⁿ⁺¹/(n+1) with the given values.",
    ["By parts","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0040', 'Mathematics', 'Class 11', 'integrals', 'Substitution', 'Easy', 'single_correct',
    [],
    ["82.10","90.43","156.10","108.59"],
    ["C"],
    "Using ∫uv dx = u∫v dx - ∫u'(∫v dx)dx: Apply the formula ∫uv dx = u∫v dx - ∫u'(∫v dx)dx with the given values.",
    ["Substitution","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0041', 'Mathematics', 'Class 11', 'integrals', 'Properties', 'Easy', 'single_correct',
    ["Evaluate ∫x^{n} dx.","Find the value of ∫x^{n} dx from {a} to {b}."],
    ["89.82","44.93","135.01","132.88"],
    ["A"],
    "Using ∫xⁿdx = xⁿ⁺¹/(n+1): Apply the formula ∫xⁿdx = xⁿ⁺¹/(n+1) with the given values.",
    ["Properties","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0042', 'Mathematics', 'Class 11', 'integrals', 'Partial fractions', 'Hard', 'single_correct',
    ["Evaluate ∫{f} dx using substitution.","Find ∫x{func} dx."],
    ["10.98","19.83","13.78","16.37"],
    ["C"],
    "Using ∫f(g(x))g'(x)dx = ∫f(u)du: Apply the formula ∫f(g(x))g'(x)dx = ∫f(u)du with the given values.",
    ["Partial fractions","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0043', 'Mathematics', 'Class 11', 'integrals', 'Substitution', 'Medium', 'single_correct',
    [],
    ["21.65","23.14","36.40","18.11"],
    ["C"],
    "Using ∫uv dx = u∫v dx - ∫u'(∫v dx)dx: Apply the formula ∫uv dx = u∫v dx - ∫u'(∫v dx)dx with the given values.",
    ["Substitution","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0044', 'Mathematics', 'Class 11', 'integrals', 'Partial fractions', 'Hard', 'single_correct',
    ["Evaluate ∫{f} dx using substitution.","Find ∫x{func} dx."],
    ["42.22","28.00","82.76","62.30"],
    ["A"],
    "Using ∫f(g(x))g'(x)dx = ∫f(u)du: Apply the formula ∫f(g(x))g'(x)dx = ∫f(u)du with the given values.",
    ["Partial fractions","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0045', 'Mathematics', 'Class 11', 'integrals', 'By parts', 'Easy', 'single_correct',
    [],
    ["60.10","107.54","92.16","59.87"],
    ["D"],
    "Using ∫uv dx = u∫v dx - ∫u'(∫v dx)dx: Apply the formula ∫uv dx = u∫v dx - ∫u'(∫v dx)dx with the given values.",
    ["By parts","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0046', 'Mathematics', 'Class 11', 'integrals', 'Substitution', 'Medium', 'single_correct',
    ["Evaluate ∫x^{n} dx.","Find the value of ∫x^{n} dx from {a} to {b}."],
    ["65.75","105.06","59.94","124.85"],
    ["C"],
    "Using ∫xⁿdx = xⁿ⁺¹/(n+1): Apply the formula ∫xⁿdx = xⁿ⁺¹/(n+1) with the given values.",
    ["Substitution","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0047', 'Mathematics', 'Class 11', 'integrals', 'Partial fractions', 'Hard', 'single_correct',
    ["Evaluate ∫x^{n} dx.","Find the value of ∫x^{n} dx from {a} to {b}."],
    ["49.16","93.19","47.96","90.59"],
    ["D"],
    "Using ∫xⁿdx = xⁿ⁺¹/(n+1): Apply the formula ∫xⁿdx = xⁿ⁺¹/(n+1) with the given values.",
    ["Partial fractions","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0048', 'Mathematics', 'Class 11', 'integrals', 'Definite integrals', 'Hard', 'single_correct',
    ["Evaluate ∫{f} dx using substitution.","Find ∫x{func} dx."],
    ["82.84","49.43","61.89","75.54"],
    ["D"],
    "Using ∫f(g(x))g'(x)dx = ∫f(u)du: Apply the formula ∫f(g(x))g'(x)dx = ∫f(u)du with the given values.",
    ["Definite integrals","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0049', 'Mathematics', 'Class 11', 'integrals', 'Properties', 'Easy', 'single_correct',
    [],
    ["80.18","134.35","88.31","43.93"],
    ["B"],
    "Using ∫sin x dx = -cos x: Apply the formula ∫sin x dx = -cos x with the given values.",
    ["Properties","class 11","mathematics"]
  );

  q('GEN-MAT-INTEGRALS-0050', 'Mathematics', 'Class 11', 'integrals', 'Substitution', 'Medium', 'single_correct',
    [],
    ["56.13","90.28","42.55","87.01"],
    ["C"],
    "Using ∫uv dx = u∫v dx - ∫u'(∫v dx)dx: Apply the formula ∫uv dx = u∫v dx - ∫u'(∫v dx)dx with the given values.",
    ["Substitution","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0051', 'Mathematics', 'Class 11', 'matrices and determinants', 'Eigenvalues', 'Easy', 'single_correct',
    [],
    ["96.76","78.74","160.32","120.64"],
    ["A"],
    "Using det(AB) = det(A)det(B): Apply the formula det(AB) = det(A)det(B) with the given values.",
    ["Eigenvalues","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0052', 'Mathematics', 'Class 11', 'matrices and determinants', 'Inverse', 'Hard', 'single_correct',
    ["If A = [[{a},{b}],[{c},{d}]], find A⁻¹.","Find the inverse of matrix [[{a},{b}],[{c},{d}]]."],
    ["17.87","34.74","31.91","17.36"],
    ["C"],
    "Using A⁻¹ = adj(A)/det(A): Apply the formula A⁻¹ = adj(A)/det(A) with the given values.",
    ["Inverse","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0053', 'Mathematics', 'Class 11', 'matrices and determinants', 'Determinant properties', 'Easy', 'single_correct',
    [],
    ["86.71","67.12","150.98","127.34"],
    ["B"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Determinant properties","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0054', 'Mathematics', 'Class 11', 'matrices and determinants', 'Inverse', 'Hard', 'single_correct',
    [],
    ["93.03","184.26","90.44","182.49"],
    ["C"],
    "Using det(AB) = det(A)det(B): Apply the formula det(AB) = det(A)det(B) with the given values.",
    ["Inverse","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0055', 'Mathematics', 'Class 11', 'matrices and determinants', 'Cramer\'s rule', 'Easy', 'single_correct',
    [],
    ["41.35","48.01","57.28","81.08"],
    ["A"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Cramer\'s rule","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0056', 'Mathematics', 'Class 11', 'matrices and determinants', 'Cramer\'s rule', 'Hard', 'single_correct',
    [],
    ["30.34","33.46","31.98","53.81"],
    ["C"],
    "Using det(AB) = det(A)det(B): Apply the formula det(AB) = det(A)det(B) with the given values.",
    ["Cramer\'s rule","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0057', 'Mathematics', 'Class 11', 'matrices and determinants', 'Inverse', 'Easy', 'single_correct',
    [],
    ["18.09","9.83","26.88","14.46"],
    ["C"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Inverse","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0058', 'Mathematics', 'Class 11', 'matrices and determinants', 'Cramer\'s rule', 'Medium', 'single_correct',
    [],
    ["100.59","61.68","183.04","89.62"],
    ["C"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Cramer\'s rule","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0059', 'Mathematics', 'Class 11', 'matrices and determinants', 'Cramer\'s rule', 'Medium', 'single_correct',
    [],
    ["89.07","96.17","78.94","47.16"],
    ["D"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Cramer\'s rule","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0060', 'Mathematics', 'Class 11', 'matrices and determinants', 'Matrix operations', 'Hard', 'single_correct',
    [],
    ["13.43","7.55","14.53","8.29"],
    ["C"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Matrix operations","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0061', 'Mathematics', 'Class 11', 'matrices and determinants', 'Inverse', 'Hard', 'single_correct',
    [],
    ["71.53","91.88","47.61","46.62"],
    ["A"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Inverse","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0062', 'Mathematics', 'Class 11', 'matrices and determinants', 'Determinant properties', 'Hard', 'single_correct',
    [],
    ["75.41","45.38","57.20","146.51"],
    ["B"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Determinant properties","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0063', 'Mathematics', 'Class 11', 'matrices and determinants', 'Determinant properties', 'Hard', 'single_correct',
    [],
    ["3.90","5.39","4.28","3.77"],
    ["D"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Determinant properties","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0064', 'Mathematics', 'Class 11', 'matrices and determinants', 'Inverse', 'Hard', 'single_correct',
    [],
    ["30.56","32.90","29.89","57.11"],
    ["C"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Inverse","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0065', 'Mathematics', 'Class 11', 'matrices and determinants', 'Inverse', 'Easy', 'single_correct',
    [],
    ["84.77","69.03","86.39","99.23"],
    ["C"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Inverse","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0066', 'Mathematics', 'Class 11', 'matrices and determinants', 'Cramer\'s rule', 'Easy', 'single_correct',
    [],
    ["4.09","2.86","5.75","7.93"],
    ["A"],
    "Using det(AB) = det(A)det(B): Apply the formula det(AB) = det(A)det(B) with the given values.",
    ["Cramer\'s rule","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0067', 'Mathematics', 'Class 11', 'matrices and determinants', 'Inverse', 'Hard', 'single_correct',
    ["If A = [[{a},{b}],[{c},{d}]], find A⁻¹.","Find the inverse of matrix [[{a},{b}],[{c},{d}]]."],
    ["66.84","105.55","63.78","127.13"],
    ["C"],
    "Using A⁻¹ = adj(A)/det(A): Apply the formula A⁻¹ = adj(A)/det(A) with the given values.",
    ["Inverse","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0068', 'Mathematics', 'Class 11', 'matrices and determinants', 'Eigenvalues', 'Hard', 'single_correct',
    [],
    ["60.53","103.57","84.11","79.13"],
    ["A"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Eigenvalues","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0069', 'Mathematics', 'Class 11', 'matrices and determinants', 'Cramer\'s rule', 'Hard', 'single_correct',
    [],
    ["49.24","64.41","54.53","48.10"],
    ["B"],
    "Using det(kA) = kⁿdet(A): Apply the formula det(kA) = kⁿdet(A) with the given values.",
    ["Cramer\'s rule","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0070', 'Mathematics', 'Class 11', 'matrices and determinants', 'Matrix operations', 'Easy', 'single_correct',
    ["If A = [[{a},{b}],[{c},{d}]], find A⁻¹.","Find the inverse of matrix [[{a},{b}],[{c},{d}]]."],
    ["45.97","61.20","52.34","67.97"],
    ["D"],
    "Using A⁻¹ = adj(A)/det(A): Apply the formula A⁻¹ = adj(A)/det(A) with the given values.",
    ["Matrix operations","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0071', 'Mathematics', 'Class 11', 'matrices and determinants', 'Matrix operations', 'Hard', 'single_correct',
    [],
    ["65.82","48.10","84.52","57.29"],
    ["B"],
    "Using det(kA) = kⁿdet(A): Apply the formula det(kA) = kⁿdet(A) with the given values.",
    ["Matrix operations","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0072', 'Mathematics', 'Class 11', 'matrices and determinants', 'Matrix operations', 'Hard', 'single_correct',
    [],
    ["66.59","36.96","106.65","107.73"],
    ["C"],
    "Using det(kA) = kⁿdet(A): Apply the formula det(kA) = kⁿdet(A) with the given values.",
    ["Matrix operations","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0073', 'Mathematics', 'Class 11', 'matrices and determinants', 'Eigenvalues', 'Medium', 'single_correct',
    ["If A = [[{a},{b}],[{c},{d}]], find A⁻¹.","Find the inverse of matrix [[{a},{b}],[{c},{d}]]."],
    ["9.17","12.90","17.70","13.71"],
    ["D"],
    "Using A⁻¹ = adj(A)/det(A): Apply the formula A⁻¹ = adj(A)/det(A) with the given values.",
    ["Eigenvalues","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0074', 'Mathematics', 'Class 11', 'matrices and determinants', 'Inverse', 'Hard', 'single_correct',
    [],
    ["24.10","16.03","44.27","20.55"],
    ["D"],
    "Using det(kA) = kⁿdet(A): Apply the formula det(kA) = kⁿdet(A) with the given values.",
    ["Inverse","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0075', 'Mathematics', 'Class 11', 'matrices and determinants', 'Matrix operations', 'Medium', 'single_correct',
    [],
    ["98.57","74.76","52.18","158.59"],
    ["A"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Matrix operations","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0076', 'Mathematics', 'Class 11', 'matrices and determinants', 'Determinant properties', 'Hard', 'single_correct',
    [],
    ["81.67","55.29","115.84","156.81"],
    ["A"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Determinant properties","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0077', 'Mathematics', 'Class 11', 'matrices and determinants', 'Eigenvalues', 'Hard', 'single_correct',
    [],
    ["21.06","25.60","35.61","24.07"],
    ["D"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Eigenvalues","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0078', 'Mathematics', 'Class 11', 'matrices and determinants', 'Matrix operations', 'Medium', 'single_correct',
    [],
    ["98.95","88.28","189.43","73.88"],
    ["B"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Matrix operations","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0079', 'Mathematics', 'Class 11', 'matrices and determinants', 'Matrix operations', 'Easy', 'single_correct',
    [],
    ["40.30","58.78","60.18","24.25"],
    ["B"],
    "Using det(kA) = kⁿdet(A): Apply the formula det(kA) = kⁿdet(A) with the given values.",
    ["Matrix operations","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0080', 'Mathematics', 'Class 11', 'matrices and determinants', 'Inverse', 'Easy', 'single_correct',
    [],
    ["29.99","56.06","45.14","19.96"],
    ["C"],
    "Using det(kA) = kⁿdet(A): Apply the formula det(kA) = kⁿdet(A) with the given values.",
    ["Inverse","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0081', 'Mathematics', 'Class 11', 'matrices and determinants', 'Determinant properties', 'Easy', 'single_correct',
    [],
    ["56.95","67.11","77.49","98.08"],
    ["C"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Determinant properties","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0082', 'Mathematics', 'Class 11', 'matrices and determinants', 'Eigenvalues', 'Easy', 'single_correct',
    [],
    ["98.89","191.17","155.29","86.91"],
    ["B"],
    "Using det(AB) = det(A)det(B): Apply the formula det(AB) = det(A)det(B) with the given values.",
    ["Eigenvalues","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0083', 'Mathematics', 'Class 11', 'matrices and determinants', 'Eigenvalues', 'Medium', 'single_correct',
    ["If A = [[{a},{b}],[{c},{d}]], find A⁻¹.","Find the inverse of matrix [[{a},{b}],[{c},{d}]]."],
    ["94.87","99.09","180.23","52.85"],
    ["A"],
    "Using A⁻¹ = adj(A)/det(A): Apply the formula A⁻¹ = adj(A)/det(A) with the given values.",
    ["Eigenvalues","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0084', 'Mathematics', 'Class 11', 'matrices and determinants', 'Inverse', 'Medium', 'single_correct',
    [],
    ["90.06","138.58","173.56","73.63"],
    ["A"],
    "Using det(AB) = det(A)det(B): Apply the formula det(AB) = det(A)det(B) with the given values.",
    ["Inverse","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0085', 'Mathematics', 'Class 11', 'matrices and determinants', 'Cramer\'s rule', 'Easy', 'single_correct',
    ["If A = [[{a},{b}],[{c},{d}]], find A⁻¹.","Find the inverse of matrix [[{a},{b}],[{c},{d}]]."],
    ["54.28","63.68","70.25","104.28"],
    ["A"],
    "Using A⁻¹ = adj(A)/det(A): Apply the formula A⁻¹ = adj(A)/det(A) with the given values.",
    ["Cramer\'s rule","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0086', 'Mathematics', 'Class 11', 'matrices and determinants', 'Eigenvalues', 'Easy', 'single_correct',
    ["If A = [[{a},{b}],[{c},{d}]], find A⁻¹.","Find the inverse of matrix [[{a},{b}],[{c},{d}]]."],
    ["85.02","149.87","112.58","167.44"],
    ["C"],
    "Using A⁻¹ = adj(A)/det(A): Apply the formula A⁻¹ = adj(A)/det(A) with the given values.",
    ["Eigenvalues","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0087', 'Mathematics', 'Class 11', 'matrices and determinants', 'Determinant properties', 'Easy', 'single_correct',
    [],
    ["85.55","119.96","99.31","151.16"],
    ["D"],
    "Using Cramer: x = Dx/D: Apply the formula Cramer: x = Dx/D with the given values.",
    ["Determinant properties","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0088', 'Mathematics', 'Class 11', 'matrices and determinants', 'Inverse', 'Easy', 'single_correct',
    [],
    ["42.32","29.40","49.36","37.99"],
    ["C"],
    "Using det(AB) = det(A)det(B): Apply the formula det(AB) = det(A)det(B) with the given values.",
    ["Inverse","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0089', 'Mathematics', 'Class 11', 'matrices and determinants', 'Matrix operations', 'Hard', 'single_correct',
    ["If A = [[{a},{b}],[{c},{d}]], find A⁻¹.","Find the inverse of matrix [[{a},{b}],[{c},{d}]]."],
    ["97.97","180.71","126.92","95.71"],
    ["D"],
    "Using A⁻¹ = adj(A)/det(A): Apply the formula A⁻¹ = adj(A)/det(A) with the given values.",
    ["Matrix operations","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0090', 'Mathematics', 'Class 11', 'matrices and determinants', 'Matrix operations', 'Easy', 'single_correct',
    ["If A = [[{a},{b}],[{c},{d}]], find A⁻¹.","Find the inverse of matrix [[{a},{b}],[{c},{d}]]."],
    ["55.18","94.26","62.25","61.85"],
    ["B"],
    "Using A⁻¹ = adj(A)/det(A): Apply the formula A⁻¹ = adj(A)/det(A) with the given values.",
    ["Matrix operations","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0091', 'Mathematics', 'Class 11', 'matrices and determinants', 'Inverse', 'Hard', 'single_correct',
    [],
    ["70.10","69.95","36.74","58.46"],
    ["A"],
    "Using det(AB) = det(A)det(B): Apply the formula det(AB) = det(A)det(B) with the given values.",
    ["Inverse","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0092', 'Mathematics', 'Class 11', 'matrices and determinants', 'Inverse', 'Medium', 'single_correct',
    ["If A = [[{a},{b}],[{c},{d}]], find A⁻¹.","Find the inverse of matrix [[{a},{b}],[{c},{d}]]."],
    ["67.51","50.63","73.62","76.92"],
    ["B"],
    "Using A⁻¹ = adj(A)/det(A): Apply the formula A⁻¹ = adj(A)/det(A) with the given values.",
    ["Inverse","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0093', 'Mathematics', 'Class 11', 'matrices and determinants', 'Matrix operations', 'Hard', 'single_correct',
    ["If A = [[{a},{b}],[{c},{d}]], find A⁻¹.","Find the inverse of matrix [[{a},{b}],[{c},{d}]]."],
    ["83.95","167.45","88.40","65.68"],
    ["D"],
    "Using A⁻¹ = adj(A)/det(A): Apply the formula A⁻¹ = adj(A)/det(A) with the given values.",
    ["Matrix operations","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0094', 'Mathematics', 'Class 11', 'matrices and determinants', 'Eigenvalues', 'Easy', 'single_correct',
    [],
    ["39.53","47.31","71.52","44.71"],
    ["B"],
    "Using det(kA) = kⁿdet(A): Apply the formula det(kA) = kⁿdet(A) with the given values.",
    ["Eigenvalues","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0095', 'Mathematics', 'Class 11', 'matrices and determinants', 'Matrix operations', 'Medium', 'single_correct',
    ["If A = [[{a},{b}],[{c},{d}]], find A⁻¹.","Find the inverse of matrix [[{a},{b}],[{c},{d}]]."],
    ["1.83","2.29","2.65","3.02"],
    ["D"],
    "Using A⁻¹ = adj(A)/det(A): Apply the formula A⁻¹ = adj(A)/det(A) with the given values.",
    ["Matrix operations","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0096', 'Mathematics', 'Class 11', 'matrices and determinants', 'Determinant properties', 'Easy', 'single_correct',
    [],
    ["85.62","162.96","59.95","137.19"],
    ["A"],
    "Using det(AB) = det(A)det(B): Apply the formula det(AB) = det(A)det(B) with the given values.",
    ["Determinant properties","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0097', 'Mathematics', 'Class 11', 'matrices and determinants', 'Eigenvalues', 'Easy', 'single_correct',
    [],
    ["8.09","6.43","13.46","7.01"],
    ["B"],
    "Using det(AB) = det(A)det(B): Apply the formula det(AB) = det(A)det(B) with the given values.",
    ["Eigenvalues","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0098', 'Mathematics', 'Class 11', 'matrices and determinants', 'Determinant properties', 'Hard', 'single_correct',
    ["If A = [[{a},{b}],[{c},{d}]], find A⁻¹.","Find the inverse of matrix [[{a},{b}],[{c},{d}]]."],
    ["58.93","86.29","103.93","83.59"],
    ["B"],
    "Using A⁻¹ = adj(A)/det(A): Apply the formula A⁻¹ = adj(A)/det(A) with the given values.",
    ["Determinant properties","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0099', 'Mathematics', 'Class 11', 'matrices and determinants', 'Determinant properties', 'Medium', 'single_correct',
    [],
    ["42.63","57.15","24.92","45.35"],
    ["A"],
    "Using det(kA) = kⁿdet(A): Apply the formula det(kA) = kⁿdet(A) with the given values.",
    ["Determinant properties","class 11","mathematics"]
  );

  q('GEN-MAT-MATRICESANDDETERMINA-0100', 'Mathematics', 'Class 11', 'matrices and determinants', 'Eigenvalues', 'Hard', 'single_correct',
    [],
    ["48.83","59.81","83.45","61.47"],
    ["C"],
    "Using det(AB) = det(A)det(B): Apply the formula det(AB) = det(A)det(B) with the given values.",
    ["Eigenvalues","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0101', 'Mathematics', 'Class 11', 'sequences and series', 'Sum of series', 'Hard', 'single_correct',
    ["The {n}th term of an AP with first term {a} and common difference {d} is:","Find the {n}th term of AP: {first}, {second}, {third}, ..."],
    ["98.78","72.09","160.19","58.18"],
    ["A"],
    "Using AP: aₙ = a + (n-1)d: Apply the formula AP: aₙ = a + (n-1)d with the given values.",
    ["Sum of series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0102', 'Mathematics', 'Class 11', 'sequences and series', 'Special series', 'Hard', 'single_correct',
    [],
    ["47.83","92.12","91.04","38.79"],
    ["D"],
    "Using Σn = n(n+1)/2: Apply the formula Σn = n(n+1)/2 with the given values.",
    ["Special series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0103', 'Mathematics', 'Class 11', 'sequences and series', 'HP', 'Easy', 'single_correct',
    ["The {n}th term of GP with first term {a} and ratio {r} is:","Find the {n}th term of GP: {first}, {second}, {third}, ..."],
    ["23.69","34.95","17.70","47.27"],
    ["A"],
    "Using GP: aₙ = arⁿ⁻¹: Apply the formula GP: aₙ = arⁿ⁻¹ with the given values.",
    ["HP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0104', 'Mathematics', 'Class 11', 'sequences and series', 'GP', 'Medium', 'single_correct',
    [],
    ["34.40","41.03","54.22","37.01"],
    ["D"],
    "Using Σn = n(n+1)/2: Apply the formula Σn = n(n+1)/2 with the given values.",
    ["GP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0105', 'Mathematics', 'Class 11', 'sequences and series', 'HP', 'Medium', 'single_correct',
    [],
    ["71.90","83.82","117.61","60.48"],
    ["D"],
    "Using AP: Sₙ = n/2[2a+(n-1)d]: Apply the formula AP: Sₙ = n/2[2a+(n-1)d] with the given values.",
    ["HP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0106', 'Mathematics', 'Class 11', 'sequences and series', 'Sum of series', 'Hard', 'single_correct',
    ["The {n}th term of GP with first term {a} and ratio {r} is:","Find the {n}th term of GP: {first}, {second}, {third}, ..."],
    ["93.94","116.57","59.56","111.28"],
    ["C"],
    "Using GP: aₙ = arⁿ⁻¹: Apply the formula GP: aₙ = arⁿ⁻¹ with the given values.",
    ["Sum of series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0107', 'Mathematics', 'Class 11', 'sequences and series', 'Special series', 'Hard', 'single_correct',
    [],
    ["87.05","70.73","113.42","122.36"],
    ["D"],
    "Using GP: Sₙ = a(rⁿ-1)/(r-1): Apply the formula GP: Sₙ = a(rⁿ-1)/(r-1) with the given values.",
    ["Special series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0108', 'Mathematics', 'Class 11', 'sequences and series', 'AP', 'Hard', 'single_correct',
    [],
    ["57.17","75.98","82.10","56.61"],
    ["D"],
    "Using Σn² = n(n+1)(2n+1)/6: Apply the formula Σn² = n(n+1)(2n+1)/6 with the given values.",
    ["AP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0109', 'Mathematics', 'Class 11', 'sequences and series', 'GP', 'Hard', 'single_correct',
    ["The {n}th term of GP with first term {a} and ratio {r} is:","Find the {n}th term of GP: {first}, {second}, {third}, ..."],
    ["56.21","32.02","62.55","43.90"],
    ["A"],
    "Using GP: aₙ = arⁿ⁻¹: Apply the formula GP: aₙ = arⁿ⁻¹ with the given values.",
    ["GP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0110', 'Mathematics', 'Class 11', 'sequences and series', 'AP', 'Medium', 'single_correct',
    [],
    ["44.75","28.67","26.58","66.18"],
    ["C"],
    "Using Σn = n(n+1)/2: Apply the formula Σn = n(n+1)/2 with the given values.",
    ["AP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0111', 'Mathematics', 'Class 11', 'sequences and series', 'HP', 'Easy', 'single_correct',
    [],
    ["71.18","76.84","134.19","67.65"],
    ["C"],
    "Using Σn = n(n+1)/2: Apply the formula Σn = n(n+1)/2 with the given values.",
    ["HP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0112', 'Mathematics', 'Class 11', 'sequences and series', 'GP', 'Easy', 'single_correct',
    ["The {n}th term of an AP with first term {a} and common difference {d} is:","Find the {n}th term of AP: {first}, {second}, {third}, ..."],
    ["5.16","5.36","8.05","2.68"],
    ["B"],
    "Using AP: aₙ = a + (n-1)d: Apply the formula AP: aₙ = a + (n-1)d with the given values.",
    ["GP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0113', 'Mathematics', 'Class 11', 'sequences and series', 'HP', 'Medium', 'single_correct',
    ["The {n}th term of an AP with first term {a} and common difference {d} is:","Find the {n}th term of AP: {first}, {second}, {third}, ..."],
    ["59.31","59.42","54.82","100.12"],
    ["C"],
    "Using AP: aₙ = a + (n-1)d: Apply the formula AP: aₙ = a + (n-1)d with the given values.",
    ["HP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0114', 'Mathematics', 'Class 11', 'sequences and series', 'HP', 'Easy', 'single_correct',
    [],
    ["32.74","24.58","59.50","25.89"],
    ["D"],
    "Using Σn² = n(n+1)(2n+1)/6: Apply the formula Σn² = n(n+1)(2n+1)/6 with the given values.",
    ["HP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0115', 'Mathematics', 'Class 11', 'sequences and series', 'Sum of series', 'Hard', 'single_correct',
    [],
    ["12.26","15.47","10.78","16.99"],
    ["C"],
    "Using Σn = n(n+1)/2: Apply the formula Σn = n(n+1)/2 with the given values.",
    ["Sum of series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0116', 'Mathematics', 'Class 11', 'sequences and series', 'GP', 'Medium', 'single_correct',
    [],
    ["97.12","110.23","95.96","151.62"],
    ["A"],
    "Using Σn = n(n+1)/2: Apply the formula Σn = n(n+1)/2 with the given values.",
    ["GP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0117', 'Mathematics', 'Class 11', 'sequences and series', 'HP', 'Easy', 'single_correct',
    ["The {n}th term of an AP with first term {a} and common difference {d} is:","Find the {n}th term of AP: {first}, {second}, {third}, ..."],
    ["24.47","34.26","22.65","19.20"],
    ["D"],
    "Using AP: aₙ = a + (n-1)d: Apply the formula AP: aₙ = a + (n-1)d with the given values.",
    ["HP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0118', 'Mathematics', 'Class 11', 'sequences and series', 'GP', 'Medium', 'single_correct',
    [],
    ["82.19","47.65","76.03","65.38"],
    ["D"],
    "Using AP: Sₙ = n/2[2a+(n-1)d]: Apply the formula AP: Sₙ = n/2[2a+(n-1)d] with the given values.",
    ["GP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0119', 'Mathematics', 'Class 11', 'sequences and series', 'Sum of series', 'Medium', 'single_correct',
    ["The {n}th term of an AP with first term {a} and common difference {d} is:","Find the {n}th term of AP: {first}, {second}, {third}, ..."],
    ["6.03","4.57","3.77","7.92"],
    ["C"],
    "Using AP: aₙ = a + (n-1)d: Apply the formula AP: aₙ = a + (n-1)d with the given values.",
    ["Sum of series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0120', 'Mathematics', 'Class 11', 'sequences and series', 'Sum of series', 'Hard', 'single_correct',
    ["The {n}th term of an AP with first term {a} and common difference {d} is:","Find the {n}th term of AP: {first}, {second}, {third}, ..."],
    ["77.50","107.98","90.93","148.06"],
    ["B"],
    "Using AP: aₙ = a + (n-1)d: Apply the formula AP: aₙ = a + (n-1)d with the given values.",
    ["Sum of series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0121', 'Mathematics', 'Class 11', 'sequences and series', 'AP', 'Easy', 'single_correct',
    [],
    ["21.99","35.55","38.70","43.32"],
    ["C"],
    "Using Σn = n(n+1)/2: Apply the formula Σn = n(n+1)/2 with the given values.",
    ["AP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0122', 'Mathematics', 'Class 11', 'sequences and series', 'HP', 'Hard', 'single_correct',
    ["The {n}th term of GP with first term {a} and ratio {r} is:","Find the {n}th term of GP: {first}, {second}, {third}, ..."],
    ["72.27","95.26","111.62","63.28"],
    ["C"],
    "Using GP: aₙ = arⁿ⁻¹: Apply the formula GP: aₙ = arⁿ⁻¹ with the given values.",
    ["HP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0123', 'Mathematics', 'Class 11', 'sequences and series', 'Sum of series', 'Easy', 'single_correct',
    ["The {n}th term of an AP with first term {a} and common difference {d} is:","Find the {n}th term of AP: {first}, {second}, {third}, ..."],
    ["87.26","87.06","102.86","76.91"],
    ["D"],
    "Using AP: aₙ = a + (n-1)d: Apply the formula AP: aₙ = a + (n-1)d with the given values.",
    ["Sum of series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0124', 'Mathematics', 'Class 11', 'sequences and series', 'Special series', 'Medium', 'single_correct',
    [],
    ["21.06","33.46","19.08","39.89"],
    ["C"],
    "Using Σn = n(n+1)/2: Apply the formula Σn = n(n+1)/2 with the given values.",
    ["Special series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0125', 'Mathematics', 'Class 11', 'sequences and series', 'GP', 'Medium', 'single_correct',
    [],
    ["57.17","47.27","85.97","77.47"],
    ["A"],
    "Using AP: Sₙ = n/2[2a+(n-1)d]: Apply the formula AP: Sₙ = n/2[2a+(n-1)d] with the given values.",
    ["GP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0126', 'Mathematics', 'Class 11', 'sequences and series', 'Special series', 'Medium', 'single_correct',
    [],
    ["31.92","21.25","54.73","42.29"],
    ["B"],
    "Using Σn = n(n+1)/2: Apply the formula Σn = n(n+1)/2 with the given values.",
    ["Special series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0127', 'Mathematics', 'Class 11', 'sequences and series', 'Special series', 'Hard', 'single_correct',
    [],
    ["82.75","151.87","163.28","118.03"],
    ["A"],
    "Using Σn = n(n+1)/2: Apply the formula Σn = n(n+1)/2 with the given values.",
    ["Special series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0128', 'Mathematics', 'Class 11', 'sequences and series', 'Sum of series', 'Hard', 'single_correct',
    ["The {n}th term of GP with first term {a} and ratio {r} is:","Find the {n}th term of GP: {first}, {second}, {third}, ..."],
    ["49.27","56.45","41.77","95.14"],
    ["C"],
    "Using GP: aₙ = arⁿ⁻¹: Apply the formula GP: aₙ = arⁿ⁻¹ with the given values.",
    ["Sum of series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0129', 'Mathematics', 'Class 11', 'sequences and series', 'AP', 'Hard', 'single_correct',
    [],
    ["81.13","100.66","46.72","45.35"],
    ["C"],
    "Using AP: Sₙ = n/2[2a+(n-1)d]: Apply the formula AP: Sₙ = n/2[2a+(n-1)d] with the given values.",
    ["AP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0130', 'Mathematics', 'Class 11', 'sequences and series', 'Sum of series', 'Hard', 'single_correct',
    [],
    ["56.87","50.62","37.09","97.98"],
    ["D"],
    "Using Σn² = n(n+1)(2n+1)/6: Apply the formula Σn² = n(n+1)(2n+1)/6 with the given values.",
    ["Sum of series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0131', 'Mathematics', 'Class 11', 'sequences and series', 'GP', 'Easy', 'single_correct',
    ["The {n}th term of GP with first term {a} and ratio {r} is:","Find the {n}th term of GP: {first}, {second}, {third}, ..."],
    ["20.68","21.16","34.68","23.86"],
    ["C"],
    "Using GP: aₙ = arⁿ⁻¹: Apply the formula GP: aₙ = arⁿ⁻¹ with the given values.",
    ["GP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0132', 'Mathematics', 'Class 11', 'sequences and series', 'Sum of series', 'Hard', 'single_correct',
    [],
    ["46.88","92.94","65.26","39.27"],
    ["C"],
    "Using GP: Sₙ = a(rⁿ-1)/(r-1): Apply the formula GP: Sₙ = a(rⁿ-1)/(r-1) with the given values.",
    ["Sum of series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0133', 'Mathematics', 'Class 11', 'sequences and series', 'Sum of series', 'Easy', 'single_correct',
    [],
    ["45.06","22.64","78.86","57.93"],
    ["A"],
    "Using GP: Sₙ = a(rⁿ-1)/(r-1): Apply the formula GP: Sₙ = a(rⁿ-1)/(r-1) with the given values.",
    ["Sum of series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0134', 'Mathematics', 'Class 11', 'sequences and series', 'HP', 'Medium', 'single_correct',
    ["The {n}th term of GP with first term {a} and ratio {r} is:","Find the {n}th term of GP: {first}, {second}, {third}, ..."],
    ["54.70","103.43","48.73","94.36"],
    ["B"],
    "Using GP: aₙ = arⁿ⁻¹: Apply the formula GP: aₙ = arⁿ⁻¹ with the given values.",
    ["HP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0135', 'Mathematics', 'Class 11', 'sequences and series', 'GP', 'Easy', 'single_correct',
    ["The {n}th term of GP with first term {a} and ratio {r} is:","Find the {n}th term of GP: {first}, {second}, {third}, ..."],
    ["17.98","13.72","31.62","30.32"],
    ["D"],
    "Using GP: aₙ = arⁿ⁻¹: Apply the formula GP: aₙ = arⁿ⁻¹ with the given values.",
    ["GP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0136', 'Mathematics', 'Class 11', 'sequences and series', 'AP', 'Medium', 'single_correct',
    [],
    ["26.20","51.20","19.52","20.59"],
    ["A"],
    "Using AP: Sₙ = n/2[2a+(n-1)d]: Apply the formula AP: Sₙ = n/2[2a+(n-1)d] with the given values.",
    ["AP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0137', 'Mathematics', 'Class 11', 'sequences and series', 'Sum of series', 'Easy', 'single_correct',
    ["The {n}th term of an AP with first term {a} and common difference {d} is:","Find the {n}th term of AP: {first}, {second}, {third}, ..."],
    ["79.48","41.90","81.21","133.30"],
    ["A"],
    "Using AP: aₙ = a + (n-1)d: Apply the formula AP: aₙ = a + (n-1)d with the given values.",
    ["Sum of series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0138', 'Mathematics', 'Class 11', 'sequences and series', 'AP', 'Medium', 'single_correct',
    [],
    ["35.13","40.20","48.41","23.27"],
    ["D"],
    "Using Σn = n(n+1)/2: Apply the formula Σn = n(n+1)/2 with the given values.",
    ["AP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0139', 'Mathematics', 'Class 11', 'sequences and series', 'Special series', 'Medium', 'single_correct',
    ["The {n}th term of an AP with first term {a} and common difference {d} is:","Find the {n}th term of AP: {first}, {second}, {third}, ..."],
    ["55.22","84.83","80.99","69.10"],
    ["A"],
    "Using AP: aₙ = a + (n-1)d: Apply the formula AP: aₙ = a + (n-1)d with the given values.",
    ["Special series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0140', 'Mathematics', 'Class 11', 'sequences and series', 'Sum of series', 'Medium', 'single_correct',
    ["The {n}th term of an AP with first term {a} and common difference {d} is:","Find the {n}th term of AP: {first}, {second}, {third}, ..."],
    ["97.19","98.14","150.57","123.57"],
    ["B"],
    "Using AP: aₙ = a + (n-1)d: Apply the formula AP: aₙ = a + (n-1)d with the given values.",
    ["Sum of series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0141', 'Mathematics', 'Class 11', 'sequences and series', 'HP', 'Easy', 'single_correct',
    [],
    ["91.08","53.08","62.60","168.95"],
    ["C"],
    "Using Σn = n(n+1)/2: Apply the formula Σn = n(n+1)/2 with the given values.",
    ["HP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0142', 'Mathematics', 'Class 11', 'sequences and series', 'GP', 'Easy', 'single_correct',
    [],
    ["87.75","145.21","91.59","137.42"],
    ["D"],
    "Using Σn = n(n+1)/2: Apply the formula Σn = n(n+1)/2 with the given values.",
    ["GP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0143', 'Mathematics', 'Class 11', 'sequences and series', 'Sum of series', 'Easy', 'single_correct',
    [],
    ["96.60","178.40","147.11","164.31"],
    ["D"],
    "Using GP: Sₙ = a(rⁿ-1)/(r-1): Apply the formula GP: Sₙ = a(rⁿ-1)/(r-1) with the given values.",
    ["Sum of series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0144', 'Mathematics', 'Class 11', 'sequences and series', 'GP', 'Easy', 'single_correct',
    [],
    ["91.60","162.95","105.09","173.12"],
    ["C"],
    "Using Σn = n(n+1)/2: Apply the formula Σn = n(n+1)/2 with the given values.",
    ["GP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0145', 'Mathematics', 'Class 11', 'sequences and series', 'Special series', 'Easy', 'single_correct',
    [],
    ["97.34","57.70","110.25","106.39"],
    ["C"],
    "Using Σn = n(n+1)/2: Apply the formula Σn = n(n+1)/2 with the given values.",
    ["Special series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0146', 'Mathematics', 'Class 11', 'sequences and series', 'Special series', 'Medium', 'single_correct',
    ["The {n}th term of an AP with first term {a} and common difference {d} is:","Find the {n}th term of AP: {first}, {second}, {third}, ..."],
    ["56.63","65.55","32.49","56.33"],
    ["A"],
    "Using AP: aₙ = a + (n-1)d: Apply the formula AP: aₙ = a + (n-1)d with the given values.",
    ["Special series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0147', 'Mathematics', 'Class 11', 'sequences and series', 'HP', 'Medium', 'single_correct',
    ["The {n}th term of an AP with first term {a} and common difference {d} is:","Find the {n}th term of AP: {first}, {second}, {third}, ..."],
    ["12.13","22.01","7.59","7.98"],
    ["C"],
    "Using AP: aₙ = a + (n-1)d: Apply the formula AP: aₙ = a + (n-1)d with the given values.",
    ["HP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0148', 'Mathematics', 'Class 11', 'sequences and series', 'GP', 'Easy', 'single_correct',
    [],
    ["26.15","20.36","42.21","35.62"],
    ["C"],
    "Using AP: Sₙ = n/2[2a+(n-1)d]: Apply the formula AP: Sₙ = n/2[2a+(n-1)d] with the given values.",
    ["GP","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0149', 'Mathematics', 'Class 11', 'sequences and series', 'Special series', 'Hard', 'single_correct',
    [],
    ["36.65","31.44","34.77","18.33"],
    ["B"],
    "Using Σn² = n(n+1)(2n+1)/6: Apply the formula Σn² = n(n+1)(2n+1)/6 with the given values.",
    ["Special series","class 11","mathematics"]
  );

  q('GEN-MAT-SEQUENCESANDSERIES-0150', 'Mathematics', 'Class 11', 'sequences and series', 'HP', 'Easy', 'single_correct',
    ["The {n}th term of GP with first term {a} and ratio {r} is:","Find the {n}th term of GP: {first}, {second}, {third}, ..."],
    ["39.23","52.56","43.85","57.77"],
    ["A"],
    "Using GP: aₙ = arⁿ⁻¹: Apply the formula GP: aₙ = arⁿ⁻¹ with the given values.",
    ["HP","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0151', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'De Moivre', 'Hard', 'single_correct',
    [],
    ["13.82","14.96","19.61","16.70"],
    ["B"],
    "Using De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ): Apply the formula De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ) with the given values.",
    ["De Moivre","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0152', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'De Moivre', 'Easy', 'single_correct',
    [],
    ["99.75","155.78","171.77","66.84"],
    ["D"],
    "Using Quadratic: x = [-b±√(b²-4ac)]/2a: Apply the formula Quadratic: x = [-b±√(b²-4ac)]/2a with the given values.",
    ["De Moivre","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0153', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Modulus/argument', 'Easy', 'single_correct',
    [],
    ["43.59","50.42","79.31","57.74"],
    ["B"],
    "Using arg(z) = tan⁻¹(b/a): Apply the formula arg(z) = tan⁻¹(b/a) with the given values.",
    ["Modulus/argument","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0154', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'De Moivre', 'Hard', 'single_correct',
    [],
    ["74.33","79.66","115.68","99.31"],
    ["B"],
    "Using arg(z) = tan⁻¹(b/a): Apply the formula arg(z) = tan⁻¹(b/a) with the given values.",
    ["De Moivre","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0155', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'De Moivre', 'Easy', 'single_correct',
    [],
    ["5.43","5.49","4.61","5.01"],
    ["D"],
    "Using z = r(cosθ + i sinθ): Apply the formula z = r(cosθ + i sinθ) with the given values.",
    ["De Moivre","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0156', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'De Moivre', 'Hard', 'single_correct',
    [],
    ["28.34","42.64","35.12","45.30"],
    ["B"],
    "Using Quadratic: x = [-b±√(b²-4ac)]/2a: Apply the formula Quadratic: x = [-b±√(b²-4ac)]/2a with the given values.",
    ["De Moivre","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0157', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Quadratic equations', 'Hard', 'single_correct',
    [],
    ["77.92","48.25","129.98","134.61"],
    ["D"],
    "Using arg(z) = tan⁻¹(b/a): Apply the formula arg(z) = tan⁻¹(b/a) with the given values.",
    ["Quadratic equations","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0158', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'De Moivre', 'Easy', 'single_correct',
    [],
    ["95.51","110.61","138.79","140.27"],
    ["B"],
    "Using De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ): Apply the formula De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ) with the given values.",
    ["De Moivre","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0159', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Modulus/argument', 'Medium', 'single_correct',
    [],
    ["17.16","11.26","28.08","32.38"],
    ["A"],
    "Using arg(z) = tan⁻¹(b/a): Apply the formula arg(z) = tan⁻¹(b/a) with the given values.",
    ["Modulus/argument","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0160', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Modulus/argument', 'Medium', 'single_correct',
    [],
    ["42.15","65.19","82.29","80.79"],
    ["B"],
    "Using arg(z) = tan⁻¹(b/a): Apply the formula arg(z) = tan⁻¹(b/a) with the given values.",
    ["Modulus/argument","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0161', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Quadratic equations', 'Hard', 'single_correct',
    [],
    ["88.13","105.33","109.55","52.05"],
    ["C"],
    "Using Quadratic: x = [-b±√(b²-4ac)]/2a: Apply the formula Quadratic: x = [-b±√(b²-4ac)]/2a with the given values.",
    ["Quadratic equations","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0162', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Modulus/argument', 'Medium', 'single_correct',
    [],
    ["87.49","63.12","115.18","122.40"],
    ["A"],
    "Using |z| = √(a²+b²): Apply the formula |z| = √(a²+b²) with the given values.",
    ["Modulus/argument","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0163', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Modulus/argument', 'Easy', 'single_correct',
    [],
    ["62.23","48.28","50.28","80.03"],
    ["A"],
    "Using arg(z) = tan⁻¹(b/a): Apply the formula arg(z) = tan⁻¹(b/a) with the given values.",
    ["Modulus/argument","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0164', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Quadratic equations', 'Easy', 'single_correct',
    [],
    ["55.53","79.71","53.13","86.47"],
    ["A"],
    "Using |z| = √(a²+b²): Apply the formula |z| = √(a²+b²) with the given values.",
    ["Quadratic equations","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0165', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'De Moivre', 'Medium', 'single_correct',
    [],
    ["72.70","40.05","134.25","81.71"],
    ["C"],
    "Using Quadratic: x = [-b±√(b²-4ac)]/2a: Apply the formula Quadratic: x = [-b±√(b²-4ac)]/2a with the given values.",
    ["De Moivre","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0166', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Modulus/argument', 'Hard', 'single_correct',
    [],
    ["14.09","27.73","21.10","25.58"],
    ["D"],
    "Using arg(z) = tan⁻¹(b/a): Apply the formula arg(z) = tan⁻¹(b/a) with the given values.",
    ["Modulus/argument","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0167', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Algebra of complex numbers', 'Easy', 'single_correct',
    [],
    ["10.88","12.04","14.04","20.80"],
    ["B"],
    "Using Quadratic: x = [-b±√(b²-4ac)]/2a: Apply the formula Quadratic: x = [-b±√(b²-4ac)]/2a with the given values.",
    ["Algebra of complex numbers","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0168', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'De Moivre', 'Easy', 'single_correct',
    [],
    ["72.92","71.44","79.61","131.84"],
    ["B"],
    "Using |z| = √(a²+b²): Apply the formula |z| = √(a²+b²) with the given values.",
    ["De Moivre","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0169', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Polar form', 'Easy', 'single_correct',
    [],
    ["22.78","17.24","45.32","31.16"],
    ["B"],
    "Using arg(z) = tan⁻¹(b/a): Apply the formula arg(z) = tan⁻¹(b/a) with the given values.",
    ["Polar form","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0170', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Modulus/argument', 'Medium', 'single_correct',
    [],
    ["93.00","149.44","52.75","167.41"],
    ["A"],
    "Using Quadratic: x = [-b±√(b²-4ac)]/2a: Apply the formula Quadratic: x = [-b±√(b²-4ac)]/2a with the given values.",
    ["Modulus/argument","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0171', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Quadratic equations', 'Medium', 'single_correct',
    [],
    ["4.54","6.33","4.35","4.43"],
    ["B"],
    "Using arg(z) = tan⁻¹(b/a): Apply the formula arg(z) = tan⁻¹(b/a) with the given values.",
    ["Quadratic equations","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0172', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Modulus/argument', 'Easy', 'single_correct',
    [],
    ["57.86","88.80","32.53","39.28"],
    ["C"],
    "Using |z| = √(a²+b²): Apply the formula |z| = √(a²+b²) with the given values.",
    ["Modulus/argument","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0173', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Modulus/argument', 'Easy', 'single_correct',
    [],
    ["25.62","47.06","22.01","15.65"],
    ["B"],
    "Using Quadratic: x = [-b±√(b²-4ac)]/2a: Apply the formula Quadratic: x = [-b±√(b²-4ac)]/2a with the given values.",
    ["Modulus/argument","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0174', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Quadratic equations', 'Easy', 'single_correct',
    [],
    ["84.88","78.44","160.27","43.09"],
    ["C"],
    "Using z = r(cosθ + i sinθ): Apply the formula z = r(cosθ + i sinθ) with the given values.",
    ["Quadratic equations","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0175', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'De Moivre', 'Medium', 'single_correct',
    [],
    ["52.74","45.18","65.29","99.20"],
    ["D"],
    "Using De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ): Apply the formula De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ) with the given values.",
    ["De Moivre","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0176', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Polar form', 'Easy', 'single_correct',
    [],
    ["40.39","21.59","33.77","66.27"],
    ["C"],
    "Using De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ): Apply the formula De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ) with the given values.",
    ["Polar form","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0177', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Polar form', 'Easy', 'single_correct',
    [],
    ["81.81","49.79","69.64","133.61"],
    ["B"],
    "Using z = r(cosθ + i sinθ): Apply the formula z = r(cosθ + i sinθ) with the given values.",
    ["Polar form","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0178', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Quadratic equations', 'Medium', 'single_correct',
    [],
    ["80.35","123.07","86.37","86.05"],
    ["A"],
    "Using De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ): Apply the formula De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ) with the given values.",
    ["Quadratic equations","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0179', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'De Moivre', 'Easy', 'single_correct',
    [],
    ["12.14","14.46","11.04","13.46"],
    ["B"],
    "Using Quadratic: x = [-b±√(b²-4ac)]/2a: Apply the formula Quadratic: x = [-b±√(b²-4ac)]/2a with the given values.",
    ["De Moivre","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0180', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Quadratic equations', 'Medium', 'single_correct',
    [],
    ["57.68","96.94","61.97","88.38"],
    ["C"],
    "Using z = r(cosθ + i sinθ): Apply the formula z = r(cosθ + i sinθ) with the given values.",
    ["Quadratic equations","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0181', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Polar form', 'Easy', 'single_correct',
    [],
    ["51.38","45.38","66.56","41.31"],
    ["A"],
    "Using De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ): Apply the formula De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ) with the given values.",
    ["Polar form","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0182', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Modulus/argument', 'Hard', 'single_correct',
    [],
    ["23.30","12.22","31.84","12.62"],
    ["B"],
    "Using Quadratic: x = [-b±√(b²-4ac)]/2a: Apply the formula Quadratic: x = [-b±√(b²-4ac)]/2a with the given values.",
    ["Modulus/argument","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0183', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Quadratic equations', 'Medium', 'single_correct',
    [],
    ["58.23","52.75","55.29","86.12"],
    ["B"],
    "Using |z| = √(a²+b²): Apply the formula |z| = √(a²+b²) with the given values.",
    ["Quadratic equations","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0184', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'De Moivre', 'Easy', 'single_correct',
    [],
    ["78.54","111.32","132.35","138.81"],
    ["A"],
    "Using De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ): Apply the formula De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ) with the given values.",
    ["De Moivre","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0185', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Algebra of complex numbers', 'Hard', 'single_correct',
    [],
    ["44.76","70.31","60.96","48.54"],
    ["B"],
    "Using arg(z) = tan⁻¹(b/a): Apply the formula arg(z) = tan⁻¹(b/a) with the given values.",
    ["Algebra of complex numbers","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0186', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Polar form', 'Easy', 'single_correct',
    [],
    ["33.67","40.33","44.53","25.02"],
    ["B"],
    "Using Quadratic: x = [-b±√(b²-4ac)]/2a: Apply the formula Quadratic: x = [-b±√(b²-4ac)]/2a with the given values.",
    ["Polar form","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0187', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Quadratic equations', 'Hard', 'single_correct',
    [],
    ["82.07","60.69","90.10","138.26"],
    ["C"],
    "Using |z| = √(a²+b²): Apply the formula |z| = √(a²+b²) with the given values.",
    ["Quadratic equations","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0188', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Polar form', 'Medium', 'single_correct',
    [],
    ["51.09","30.45","93.80","92.06"],
    ["D"],
    "Using De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ): Apply the formula De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ) with the given values.",
    ["Polar form","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0189', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Polar form', 'Hard', 'single_correct',
    [],
    ["45.69","48.03","32.14","50.81"],
    ["C"],
    "Using Quadratic: x = [-b±√(b²-4ac)]/2a: Apply the formula Quadratic: x = [-b±√(b²-4ac)]/2a with the given values.",
    ["Polar form","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0190', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Polar form', 'Easy', 'single_correct',
    [],
    ["25.91","45.46","14.52","51.27"],
    ["B"],
    "Using De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ): Apply the formula De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ) with the given values.",
    ["Polar form","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0191', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'De Moivre', 'Hard', 'single_correct',
    [],
    ["96.77","143.22","139.75","103.89"],
    ["C"],
    "Using arg(z) = tan⁻¹(b/a): Apply the formula arg(z) = tan⁻¹(b/a) with the given values.",
    ["De Moivre","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0192', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Algebra of complex numbers', 'Easy', 'single_correct',
    [],
    ["30.86","52.89","21.83","50.35"],
    ["B"],
    "Using |z| = √(a²+b²): Apply the formula |z| = √(a²+b²) with the given values.",
    ["Algebra of complex numbers","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0193', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Algebra of complex numbers', 'Medium', 'single_correct',
    [],
    ["27.85","49.99","16.33","27.92"],
    ["A"],
    "Using Quadratic: x = [-b±√(b²-4ac)]/2a: Apply the formula Quadratic: x = [-b±√(b²-4ac)]/2a with the given values.",
    ["Algebra of complex numbers","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0194', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Modulus/argument', 'Easy', 'single_correct',
    [],
    ["9.10","15.52","7.89","14.65"],
    ["A"],
    "Using De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ): Apply the formula De Moivre: (cosθ + i sinθ)ⁿ = cos(nθ) + i sin(nθ) with the given values.",
    ["Modulus/argument","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0195', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Modulus/argument', 'Hard', 'single_correct',
    [],
    ["22.38","39.94","31.12","44.34"],
    ["A"],
    "Using z = r(cosθ + i sinθ): Apply the formula z = r(cosθ + i sinθ) with the given values.",
    ["Modulus/argument","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0196', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Polar form', 'Easy', 'single_correct',
    [],
    ["9.69","7.95","17.10","14.06"],
    ["D"],
    "Using arg(z) = tan⁻¹(b/a): Apply the formula arg(z) = tan⁻¹(b/a) with the given values.",
    ["Polar form","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0197', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Algebra of complex numbers', 'Hard', 'single_correct',
    [],
    ["67.19","64.80","95.80","129.20"],
    ["A"],
    "Using arg(z) = tan⁻¹(b/a): Apply the formula arg(z) = tan⁻¹(b/a) with the given values.",
    ["Algebra of complex numbers","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0198', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Polar form', 'Easy', 'single_correct',
    [],
    ["78.80","78.13","139.70","74.98"],
    ["A"],
    "Using Quadratic: x = [-b±√(b²-4ac)]/2a: Apply the formula Quadratic: x = [-b±√(b²-4ac)]/2a with the given values.",
    ["Polar form","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0199', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'Modulus/argument', 'Easy', 'single_correct',
    [],
    ["18.52","23.27","21.48","22.39"],
    ["D"],
    "Using arg(z) = tan⁻¹(b/a): Apply the formula arg(z) = tan⁻¹(b/a) with the given values.",
    ["Modulus/argument","class 11","mathematics"]
  );

  q('GEN-MAT-COMPLEXNUMBERSANDQUA-0200', 'Mathematics', 'Class 11', 'complex numbers and quadratic equations', 'De Moivre', 'Easy', 'single_correct',
    [],
    ["12.93","19.29","20.77","14.02"],
    ["D"],
    "Using |z| = √(a²+b²): Apply the formula |z| = √(a²+b²) with the given values.",
    ["De Moivre","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0201', 'Mathematics', 'Class 11', 'coordinate geometry', 'Distance formula', 'Hard', 'single_correct',
    [],
    ["17.93","17.24","29.80","25.83"],
    ["A"],
    "Using Distance = √((x₂-x₁)²+(y₂-y₁)²): Apply the formula Distance = √((x₂-x₁)²+(y₂-y₁)²) with the given values.",
    ["Distance formula","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0202', 'Mathematics', 'Class 11', 'coordinate geometry', 'Hyperbola', 'Medium', 'single_correct',
    [],
    ["20.15","32.63","17.12","30.33"],
    ["C"],
    "Using Ellipse: x²/a² + y²/b² = 1: Apply the formula Ellipse: x²/a² + y²/b² = 1 with the given values.",
    ["Hyperbola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0203', 'Mathematics', 'Class 11', 'coordinate geometry', 'Parabola', 'Easy', 'single_correct',
    [],
    ["72.70","139.68","119.86","140.48"],
    ["D"],
    "Using Distance = √((x₂-x₁)²+(y₂-y₁)²): Apply the formula Distance = √((x₂-x₁)²+(y₂-y₁)²) with the given values.",
    ["Parabola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0204', 'Mathematics', 'Class 11', 'coordinate geometry', 'Parabola', 'Easy', 'single_correct',
    [],
    ["61.07","47.75","56.28","81.45"],
    ["A"],
    "Using Parabola: y² = 4ax: Apply the formula Parabola: y² = 4ax with the given values.",
    ["Parabola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0205', 'Mathematics', 'Class 11', 'coordinate geometry', 'Circles', 'Easy', 'single_correct',
    [],
    ["70.14","94.85","60.10","71.16"],
    ["D"],
    "Using Distance = √((x₂-x₁)²+(y₂-y₁)²): Apply the formula Distance = √((x₂-x₁)²+(y₂-y₁)²) with the given values.",
    ["Circles","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0206', 'Mathematics', 'Class 11', 'coordinate geometry', 'Parabola', 'Hard', 'single_correct',
    [],
    ["48.21","24.99","74.72","44.37"],
    ["C"],
    "Using Distance = √((x₂-x₁)²+(y₂-y₁)²): Apply the formula Distance = √((x₂-x₁)²+(y₂-y₁)²) with the given values.",
    ["Parabola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0207', 'Mathematics', 'Class 11', 'coordinate geometry', 'Distance formula', 'Easy', 'single_correct',
    [],
    ["51.65","51.34","79.87","89.43"],
    ["C"],
    "Using Ellipse: x²/a² + y²/b² = 1: Apply the formula Ellipse: x²/a² + y²/b² = 1 with the given values.",
    ["Distance formula","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0208', 'Mathematics', 'Class 11', 'coordinate geometry', 'Straight lines', 'Medium', 'single_correct',
    [],
    ["70.18","46.71","73.96","39.41"],
    ["A"],
    "Using Circle: (x-h)²+(y-k)² = r²: Apply the formula Circle: (x-h)²+(y-k)² = r² with the given values.",
    ["Straight lines","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0209', 'Mathematics', 'Class 11', 'coordinate geometry', 'Straight lines', 'Easy', 'single_correct',
    [],
    ["18.18","19.25","34.95","25.95"],
    ["A"],
    "Using Line: y = mx + c: Apply the formula Line: y = mx + c with the given values.",
    ["Straight lines","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0210', 'Mathematics', 'Class 11', 'coordinate geometry', 'Parabola', 'Hard', 'single_correct',
    [],
    ["48.26","41.26","40.27","82.76"],
    ["A"],
    "Using Distance = √((x₂-x₁)²+(y₂-y₁)²): Apply the formula Distance = √((x₂-x₁)²+(y₂-y₁)²) with the given values.",
    ["Parabola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0211', 'Mathematics', 'Class 11', 'coordinate geometry', 'Parabola', 'Medium', 'single_correct',
    [],
    ["39.30","75.20","54.17","25.80"],
    ["B"],
    "Using Circle: (x-h)²+(y-k)² = r²: Apply the formula Circle: (x-h)²+(y-k)² = r² with the given values.",
    ["Parabola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0212', 'Mathematics', 'Class 11', 'coordinate geometry', 'Ellipse', 'Medium', 'single_correct',
    [],
    ["54.61","81.83","92.57","85.42"],
    ["C"],
    "Using Circle: (x-h)²+(y-k)² = r²: Apply the formula Circle: (x-h)²+(y-k)² = r² with the given values.",
    ["Ellipse","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0213', 'Mathematics', 'Class 11', 'coordinate geometry', 'Ellipse', 'Hard', 'single_correct',
    [],
    ["40.79","28.98","39.11","59.37"],
    ["B"],
    "Using Ellipse: x²/a² + y²/b² = 1: Apply the formula Ellipse: x²/a² + y²/b² = 1 with the given values.",
    ["Ellipse","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0214', 'Mathematics', 'Class 11', 'coordinate geometry', 'Straight lines', 'Easy', 'single_correct',
    [],
    ["69.14","64.65","134.66","79.54"],
    ["A"],
    "Using Line: y = mx + c: Apply the formula Line: y = mx + c with the given values.",
    ["Straight lines","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0215', 'Mathematics', 'Class 11', 'coordinate geometry', 'Hyperbola', 'Easy', 'single_correct',
    [],
    ["72.00","117.77","101.21","58.39"],
    ["C"],
    "Using Line: y = mx + c: Apply the formula Line: y = mx + c with the given values.",
    ["Hyperbola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0216', 'Mathematics', 'Class 11', 'coordinate geometry', 'Parabola', 'Easy', 'single_correct',
    [],
    ["62.04","55.84","40.92","58.44"],
    ["B"],
    "Using Parabola: y² = 4ax: Apply the formula Parabola: y² = 4ax with the given values.",
    ["Parabola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0217', 'Mathematics', 'Class 11', 'coordinate geometry', 'Ellipse', 'Hard', 'single_correct',
    [],
    ["66.94","83.68","113.91","64.23"],
    ["C"],
    "Using Line: y = mx + c: Apply the formula Line: y = mx + c with the given values.",
    ["Ellipse","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0218', 'Mathematics', 'Class 11', 'coordinate geometry', 'Ellipse', 'Medium', 'single_correct',
    [],
    ["91.17","154.96","47.71","69.11"],
    ["C"],
    "Using Circle: (x-h)²+(y-k)² = r²: Apply the formula Circle: (x-h)²+(y-k)² = r² with the given values.",
    ["Ellipse","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0219', 'Mathematics', 'Class 11', 'coordinate geometry', 'Hyperbola', 'Medium', 'single_correct',
    [],
    ["99.08","87.02","196.65","191.57"],
    ["C"],
    "Using Ellipse: x²/a² + y²/b² = 1: Apply the formula Ellipse: x²/a² + y²/b² = 1 with the given values.",
    ["Hyperbola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0220', 'Mathematics', 'Class 11', 'coordinate geometry', 'Circles', 'Easy', 'single_correct',
    [],
    ["63.37","58.67","119.57","116.99"],
    ["C"],
    "Using Line: y = mx + c: Apply the formula Line: y = mx + c with the given values.",
    ["Circles","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0221', 'Mathematics', 'Class 11', 'coordinate geometry', 'Circles', 'Medium', 'single_correct',
    [],
    ["80.74","124.52","131.45","63.78"],
    ["A"],
    "Using Parabola: y² = 4ax: Apply the formula Parabola: y² = 4ax with the given values.",
    ["Circles","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0222', 'Mathematics', 'Class 11', 'coordinate geometry', 'Hyperbola', 'Hard', 'single_correct',
    [],
    ["1.47","2.15","2.26","2.45"],
    ["C"],
    "Using Ellipse: x²/a² + y²/b² = 1: Apply the formula Ellipse: x²/a² + y²/b² = 1 with the given values.",
    ["Hyperbola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0223', 'Mathematics', 'Class 11', 'coordinate geometry', 'Straight lines', 'Easy', 'single_correct',
    [],
    ["60.73","59.37","68.61","90.41"],
    ["D"],
    "Using Circle: (x-h)²+(y-k)² = r²: Apply the formula Circle: (x-h)²+(y-k)² = r² with the given values.",
    ["Straight lines","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0224', 'Mathematics', 'Class 11', 'coordinate geometry', 'Ellipse', 'Easy', 'single_correct',
    [],
    ["57.80","106.74","56.24","32.97"],
    ["B"],
    "Using Circle: (x-h)²+(y-k)² = r²: Apply the formula Circle: (x-h)²+(y-k)² = r² with the given values.",
    ["Ellipse","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0225', 'Mathematics', 'Class 11', 'coordinate geometry', 'Distance formula', 'Medium', 'single_correct',
    [],
    ["13.67","24.53","9.87","20.33"],
    ["A"],
    "Using Line: y = mx + c: Apply the formula Line: y = mx + c with the given values.",
    ["Distance formula","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0226', 'Mathematics', 'Class 11', 'coordinate geometry', 'Straight lines', 'Hard', 'single_correct',
    [],
    ["4.47","6.26","5.34","5.17"],
    ["A"],
    "Using Ellipse: x²/a² + y²/b² = 1: Apply the formula Ellipse: x²/a² + y²/b² = 1 with the given values.",
    ["Straight lines","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0227', 'Mathematics', 'Class 11', 'coordinate geometry', 'Ellipse', 'Easy', 'single_correct',
    [],
    ["81.50","115.07","151.17","135.75"],
    ["B"],
    "Using Distance = √((x₂-x₁)²+(y₂-y₁)²): Apply the formula Distance = √((x₂-x₁)²+(y₂-y₁)²) with the given values.",
    ["Ellipse","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0228', 'Mathematics', 'Class 11', 'coordinate geometry', 'Parabola', 'Easy', 'single_correct',
    [],
    ["45.59","35.66","80.12","50.75"],
    ["A"],
    "Using Parabola: y² = 4ax: Apply the formula Parabola: y² = 4ax with the given values.",
    ["Parabola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0229', 'Mathematics', 'Class 11', 'coordinate geometry', 'Circles', 'Easy', 'single_correct',
    [],
    ["36.98","46.57","27.68","51.00"],
    ["B"],
    "Using Parabola: y² = 4ax: Apply the formula Parabola: y² = 4ax with the given values.",
    ["Circles","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0230', 'Mathematics', 'Class 11', 'coordinate geometry', 'Hyperbola', 'Medium', 'single_correct',
    [],
    ["68.92","115.16","100.93","61.06"],
    ["A"],
    "Using Line: y = mx + c: Apply the formula Line: y = mx + c with the given values.",
    ["Hyperbola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0231', 'Mathematics', 'Class 11', 'coordinate geometry', 'Parabola', 'Medium', 'single_correct',
    [],
    ["24.87","19.17","30.09","22.05"],
    ["C"],
    "Using Ellipse: x²/a² + y²/b² = 1: Apply the formula Ellipse: x²/a² + y²/b² = 1 with the given values.",
    ["Parabola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0232', 'Mathematics', 'Class 11', 'coordinate geometry', 'Distance formula', 'Medium', 'single_correct',
    [],
    ["46.02","79.50","85.78","71.05"],
    ["B"],
    "Using Parabola: y² = 4ax: Apply the formula Parabola: y² = 4ax with the given values.",
    ["Distance formula","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0233', 'Mathematics', 'Class 11', 'coordinate geometry', 'Distance formula', 'Medium', 'single_correct',
    [],
    ["58.69","64.74","65.09","51.10"],
    ["B"],
    "Using Line: y = mx + c: Apply the formula Line: y = mx + c with the given values.",
    ["Distance formula","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0234', 'Mathematics', 'Class 11', 'coordinate geometry', 'Hyperbola', 'Hard', 'single_correct',
    [],
    ["1.17","2.13","1.18","2.28"],
    ["C"],
    "Using Line: y = mx + c: Apply the formula Line: y = mx + c with the given values.",
    ["Hyperbola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0235', 'Mathematics', 'Class 11', 'coordinate geometry', 'Straight lines', 'Easy', 'single_correct',
    [],
    ["75.60","40.10","119.24","99.03"],
    ["A"],
    "Using Distance = √((x₂-x₁)²+(y₂-y₁)²): Apply the formula Distance = √((x₂-x₁)²+(y₂-y₁)²) with the given values.",
    ["Straight lines","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0236', 'Mathematics', 'Class 11', 'coordinate geometry', 'Distance formula', 'Easy', 'single_correct',
    [],
    ["9.34","15.67","8.41","5.49"],
    ["D"],
    "Using Circle: (x-h)²+(y-k)² = r²: Apply the formula Circle: (x-h)²+(y-k)² = r² with the given values.",
    ["Distance formula","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0237', 'Mathematics', 'Class 11', 'coordinate geometry', 'Parabola', 'Easy', 'single_correct',
    [],
    ["59.45","104.94","102.09","110.45"],
    ["A"],
    "Using Line: y = mx + c: Apply the formula Line: y = mx + c with the given values.",
    ["Parabola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0238', 'Mathematics', 'Class 11', 'coordinate geometry', 'Distance formula', 'Hard', 'single_correct',
    [],
    ["90.10","148.86","65.39","107.00"],
    ["D"],
    "Using Circle: (x-h)²+(y-k)² = r²: Apply the formula Circle: (x-h)²+(y-k)² = r² with the given values.",
    ["Distance formula","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0239', 'Mathematics', 'Class 11', 'coordinate geometry', 'Hyperbola', 'Medium', 'single_correct',
    [],
    ["97.35","127.99","101.25","192.60"],
    ["B"],
    "Using Parabola: y² = 4ax: Apply the formula Parabola: y² = 4ax with the given values.",
    ["Hyperbola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0240', 'Mathematics', 'Class 11', 'coordinate geometry', 'Circles', 'Easy', 'single_correct',
    [],
    ["100.33","52.44","126.18","195.61"],
    ["D"],
    "Using Circle: (x-h)²+(y-k)² = r²: Apply the formula Circle: (x-h)²+(y-k)² = r² with the given values.",
    ["Circles","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0241', 'Mathematics', 'Class 11', 'coordinate geometry', 'Distance formula', 'Hard', 'single_correct',
    [],
    ["81.90","134.82","92.33","162.04"],
    ["C"],
    "Using Line: y = mx + c: Apply the formula Line: y = mx + c with the given values.",
    ["Distance formula","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0242', 'Mathematics', 'Class 11', 'coordinate geometry', 'Parabola', 'Medium', 'single_correct',
    [],
    ["62.20","118.61","104.01","46.82"],
    ["D"],
    "Using Parabola: y² = 4ax: Apply the formula Parabola: y² = 4ax with the given values.",
    ["Parabola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0243', 'Mathematics', 'Class 11', 'coordinate geometry', 'Circles', 'Easy', 'single_correct',
    [],
    ["89.58","144.91","47.41","106.94"],
    ["C"],
    "Using Line: y = mx + c: Apply the formula Line: y = mx + c with the given values.",
    ["Circles","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0244', 'Mathematics', 'Class 11', 'coordinate geometry', 'Parabola', 'Easy', 'single_correct',
    [],
    ["19.88","21.22","27.61","38.67"],
    ["A"],
    "Using Parabola: y² = 4ax: Apply the formula Parabola: y² = 4ax with the given values.",
    ["Parabola","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0245', 'Mathematics', 'Class 11', 'coordinate geometry', 'Distance formula', 'Easy', 'single_correct',
    [],
    ["66.19","45.35","114.71","62.88"],
    ["A"],
    "Using Parabola: y² = 4ax: Apply the formula Parabola: y² = 4ax with the given values.",
    ["Distance formula","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0246', 'Mathematics', 'Class 11', 'coordinate geometry', 'Straight lines', 'Medium', 'single_correct',
    [],
    ["6.87","6.77","13.18","4.02"],
    ["D"],
    "Using Line: y = mx + c: Apply the formula Line: y = mx + c with the given values.",
    ["Straight lines","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0247', 'Mathematics', 'Class 11', 'coordinate geometry', 'Distance formula', 'Easy', 'single_correct',
    [],
    ["87.43","64.71","148.39","158.60"],
    ["B"],
    "Using Circle: (x-h)²+(y-k)² = r²: Apply the formula Circle: (x-h)²+(y-k)² = r² with the given values.",
    ["Distance formula","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0248', 'Mathematics', 'Class 11', 'coordinate geometry', 'Distance formula', 'Medium', 'single_correct',
    [],
    ["74.31","77.98","133.97","42.44"],
    ["D"],
    "Using Distance = √((x₂-x₁)²+(y₂-y₁)²): Apply the formula Distance = √((x₂-x₁)²+(y₂-y₁)²) with the given values.",
    ["Distance formula","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0249', 'Mathematics', 'Class 11', 'coordinate geometry', 'Ellipse', 'Easy', 'single_correct',
    [],
    ["55.53","40.21","62.31","44.32"],
    ["B"],
    "Using Distance = √((x₂-x₁)²+(y₂-y₁)²): Apply the formula Distance = √((x₂-x₁)²+(y₂-y₁)²) with the given values.",
    ["Ellipse","class 11","mathematics"]
  );

  q('GEN-MAT-COORDINATEGEOMETRY-0250', 'Mathematics', 'Class 11', 'coordinate geometry', 'Hyperbola', 'Easy', 'single_correct',
    [],
    ["70.76","40.83","98.06","105.10"],
    ["C"],
    "Using Line: y = mx + c: Apply the formula Line: y = mx + c with the given values.",
    ["Hyperbola","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0251', 'Mathematics', 'Class 11', 'vectors', 'Scalar triple product', 'Easy', 'single_correct',
    [],
    ["71.08","126.04","49.84","51.42"],
    ["B"],
    "Using a·b = |a||b|cosθ: Apply the formula a·b = |a||b|cosθ with the given values.",
    ["Scalar triple product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0252', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Hard', 'single_correct',
    [],
    ["66.58","46.53","101.21","101.19"],
    ["D"],
    "Using [a b c] = a·(b×c): Apply the formula [a b c] = a·(b×c) with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0253', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Hard', 'single_correct',
    [],
    ["65.33","59.39","111.99","77.25"],
    ["B"],
    "Using a·b = |a||b|cosθ: Apply the formula a·b = |a||b|cosθ with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0254', 'Mathematics', 'Class 11', 'vectors', 'Scalar triple product', 'Medium', 'single_correct',
    [],
    ["100.49","78.46","199.53","136.50"],
    ["B"],
    "Using a×b = |a||b|sinθ n̂: Apply the formula a×b = |a||b|sinθ n̂ with the given values.",
    ["Scalar triple product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0255', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Easy', 'single_correct',
    [],
    ["87.74","128.49","152.11","117.88"],
    ["C"],
    "Using [a b c] = a·(b×c): Apply the formula [a b c] = a·(b×c) with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0256', 'Mathematics', 'Class 11', 'vectors', 'Cross product', 'Easy', 'single_correct',
    [],
    ["78.35","59.13","121.10","97.68"],
    ["C"],
    "Using |a×b| = |a||b|sinθ: Apply the formula |a×b| = |a||b|sinθ with the given values.",
    ["Cross product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0257', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Medium', 'single_correct',
    [],
    ["59.55","80.72","90.66","46.34"],
    ["C"],
    "Using |a×b| = |a||b|sinθ: Apply the formula |a×b| = |a||b|sinθ with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0258', 'Mathematics', 'Class 11', 'vectors', 'Cross product', 'Medium', 'single_correct',
    [],
    ["57.61","43.11","86.67","108.39"],
    ["D"],
    "Using |a×b| = |a||b|sinθ: Apply the formula |a×b| = |a||b|sinθ with the given values.",
    ["Cross product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0259', 'Mathematics', 'Class 11', 'vectors', 'Scalar triple product', 'Easy', 'single_correct',
    [],
    ["31.27","17.08","43.34","46.38"],
    ["B"],
    "Using a×b = |a||b|sinθ n̂: Apply the formula a×b = |a||b|sinθ n̂ with the given values.",
    ["Scalar triple product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0260', 'Mathematics', 'Class 11', 'vectors', 'Vector algebra', 'Easy', 'single_correct',
    [],
    ["37.34","25.69","53.88","47.50"],
    ["A"],
    "Using |a×b| = |a||b|sinθ: Apply the formula |a×b| = |a||b|sinθ with the given values.",
    ["Vector algebra","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0261', 'Mathematics', 'Class 11', 'vectors', 'Applications', 'Easy', 'single_correct',
    [],
    ["91.55","163.44","145.99","93.90"],
    ["D"],
    "Using a×b = |a||b|sinθ n̂: Apply the formula a×b = |a||b|sinθ n̂ with the given values.",
    ["Applications","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0262', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Easy', 'single_correct',
    [],
    ["13.66","16.32","18.89","18.30"],
    ["C"],
    "Using [a b c] = a·(b×c): Apply the formula [a b c] = a·(b×c) with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0263', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Hard', 'single_correct',
    [],
    ["41.53","56.96","48.02","43.54"],
    ["B"],
    "Using [a b c] = a·(b×c): Apply the formula [a b c] = a·(b×c) with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0264', 'Mathematics', 'Class 11', 'vectors', 'Cross product', 'Easy', 'single_correct',
    [],
    ["93.37","74.73","57.70","79.87"],
    ["A"],
    "Using a×b = |a||b|sinθ n̂: Apply the formula a×b = |a||b|sinθ n̂ with the given values.",
    ["Cross product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0265', 'Mathematics', 'Class 11', 'vectors', 'Vector algebra', 'Easy', 'single_correct',
    [],
    ["88.97","142.93","126.75","104.99"],
    ["D"],
    "Using a·b = |a||b|cosθ: Apply the formula a·b = |a||b|cosθ with the given values.",
    ["Vector algebra","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0266', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Hard', 'single_correct',
    [],
    ["73.77","98.61","76.97","135.69"],
    ["A"],
    "Using [a b c] = a·(b×c): Apply the formula [a b c] = a·(b×c) with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0267', 'Mathematics', 'Class 11', 'vectors', 'Vector algebra', 'Easy', 'single_correct',
    [],
    ["83.61","94.46","92.18","161.28"],
    ["D"],
    "Using a×b = |a||b|sinθ n̂: Apply the formula a×b = |a||b|sinθ n̂ with the given values.",
    ["Vector algebra","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0268', 'Mathematics', 'Class 11', 'vectors', 'Scalar triple product', 'Easy', 'single_correct',
    [],
    ["16.76","11.02","28.39","13.09"],
    ["A"],
    "Using |a×b| = |a||b|sinθ: Apply the formula |a×b| = |a||b|sinθ with the given values.",
    ["Scalar triple product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0269', 'Mathematics', 'Class 11', 'vectors', 'Vector algebra', 'Hard', 'single_correct',
    [],
    ["93.57","85.06","144.14","135.44"],
    ["A"],
    "Using [a b c] = a·(b×c): Apply the formula [a b c] = a·(b×c) with the given values.",
    ["Vector algebra","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0270', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Hard', 'single_correct',
    [],
    ["100.81","118.91","197.60","163.47"],
    ["A"],
    "Using a·b = |a||b|cosθ: Apply the formula a·b = |a||b|cosθ with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0271', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Easy', 'single_correct',
    [],
    ["53.54","84.50","35.63","36.33"],
    ["B"],
    "Using [a b c] = a·(b×c): Apply the formula [a b c] = a·(b×c) with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0272', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Hard', 'single_correct',
    [],
    ["20.35","38.34","40.12","16.62"],
    ["A"],
    "Using |a×b| = |a||b|sinθ: Apply the formula |a×b| = |a||b|sinθ with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0273', 'Mathematics', 'Class 11', 'vectors', 'Vector algebra', 'Medium', 'single_correct',
    [],
    ["62.79","96.10","108.14","82.64"],
    ["D"],
    "Using a×b = |a||b|sinθ n̂: Apply the formula a×b = |a||b|sinθ n̂ with the given values.",
    ["Vector algebra","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0274', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Hard', 'single_correct',
    [],
    ["42.37","65.80","23.48","21.25"],
    ["C"],
    "Using [a b c] = a·(b×c): Apply the formula [a b c] = a·(b×c) with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0275', 'Mathematics', 'Class 11', 'vectors', 'Applications', 'Easy', 'single_correct',
    [],
    ["66.32","119.82","112.70","88.21"],
    ["D"],
    "Using a×b = |a||b|sinθ n̂: Apply the formula a×b = |a||b|sinθ n̂ with the given values.",
    ["Applications","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0276', 'Mathematics', 'Class 11', 'vectors', 'Cross product', 'Hard', 'single_correct',
    [],
    ["26.79","21.31","45.02","43.32"],
    ["B"],
    "Using a·b = |a||b|cosθ: Apply the formula a·b = |a||b|cosθ with the given values.",
    ["Cross product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0277', 'Mathematics', 'Class 11', 'vectors', 'Vector algebra', 'Medium', 'single_correct',
    [],
    ["28.04","37.53","19.57","35.23"],
    ["A"],
    "Using |a×b| = |a||b|sinθ: Apply the formula |a×b| = |a||b|sinθ with the given values.",
    ["Vector algebra","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0278', 'Mathematics', 'Class 11', 'vectors', 'Applications', 'Easy', 'single_correct',
    [],
    ["15.02","20.33","20.15","11.57"],
    ["C"],
    "Using [a b c] = a·(b×c): Apply the formula [a b c] = a·(b×c) with the given values.",
    ["Applications","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0279', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Hard', 'single_correct',
    [],
    ["9.48","17.05","7.69","7.19"],
    ["D"],
    "Using a×b = |a||b|sinθ n̂: Apply the formula a×b = |a||b|sinθ n̂ with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0280', 'Mathematics', 'Class 11', 'vectors', 'Applications', 'Hard', 'single_correct',
    [],
    ["3.67","3.31","3.35","6.89"],
    ["D"],
    "Using |a×b| = |a||b|sinθ: Apply the formula |a×b| = |a||b|sinθ with the given values.",
    ["Applications","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0281', 'Mathematics', 'Class 11', 'vectors', 'Scalar triple product', 'Easy', 'single_correct',
    [],
    ["40.25","57.19","34.04","52.62"],
    ["D"],
    "Using [a b c] = a·(b×c): Apply the formula [a b c] = a·(b×c) with the given values.",
    ["Scalar triple product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0282', 'Mathematics', 'Class 11', 'vectors', 'Vector algebra', 'Hard', 'single_correct',
    [],
    ["76.62","116.48","135.84","81.76"],
    ["A"],
    "Using a·b = |a||b|cosθ: Apply the formula a·b = |a||b|cosθ with the given values.",
    ["Vector algebra","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0283', 'Mathematics', 'Class 11', 'vectors', 'Applications', 'Easy', 'single_correct',
    [],
    ["96.12","50.60","136.16","102.20"],
    ["C"],
    "Using |a×b| = |a||b|sinθ: Apply the formula |a×b| = |a||b|sinθ with the given values.",
    ["Applications","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0284', 'Mathematics', 'Class 11', 'vectors', 'Vector algebra', 'Medium', 'single_correct',
    [],
    ["21.79","20.34","15.65","43.04"],
    ["C"],
    "Using |a×b| = |a||b|sinθ: Apply the formula |a×b| = |a||b|sinθ with the given values.",
    ["Vector algebra","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0285', 'Mathematics', 'Class 11', 'vectors', 'Applications', 'Medium', 'single_correct',
    [],
    ["83.86","159.37","53.33","54.92"],
    ["C"],
    "Using [a b c] = a·(b×c): Apply the formula [a b c] = a·(b×c) with the given values.",
    ["Applications","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0286', 'Mathematics', 'Class 11', 'vectors', 'Applications', 'Medium', 'single_correct',
    [],
    ["87.35","54.33","110.92","153.39"],
    ["A"],
    "Using |a×b| = |a||b|sinθ: Apply the formula |a×b| = |a||b|sinθ with the given values.",
    ["Applications","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0287', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Easy', 'single_correct',
    [],
    ["69.99","121.28","62.89","76.24"],
    ["D"],
    "Using |a×b| = |a||b|sinθ: Apply the formula |a×b| = |a||b|sinθ with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0288', 'Mathematics', 'Class 11', 'vectors', 'Applications', 'Hard', 'single_correct',
    [],
    ["58.45","98.30","60.12","47.61"],
    ["C"],
    "Using a×b = |a||b|sinθ n̂: Apply the formula a×b = |a||b|sinθ n̂ with the given values.",
    ["Applications","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0289', 'Mathematics', 'Class 11', 'vectors', 'Scalar triple product', 'Easy', 'single_correct',
    [],
    ["86.12","46.65","148.96","83.11"],
    ["B"],
    "Using a·b = |a||b|cosθ: Apply the formula a·b = |a||b|cosθ with the given values.",
    ["Scalar triple product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0290', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Easy', 'single_correct',
    [],
    ["65.66","104.24","101.08","93.91"],
    ["B"],
    "Using a·b = |a||b|cosθ: Apply the formula a·b = |a||b|cosθ with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0291', 'Mathematics', 'Class 11', 'vectors', 'Scalar triple product', 'Hard', 'single_correct',
    [],
    ["4.12","5.88","4.84","7.78"],
    ["D"],
    "Using a×b = |a||b|sinθ n̂: Apply the formula a×b = |a||b|sinθ n̂ with the given values.",
    ["Scalar triple product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0292', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Medium', 'single_correct',
    [],
    ["40.88","57.46","67.21","81.24"],
    ["A"],
    "Using |a×b| = |a||b|sinθ: Apply the formula |a×b| = |a||b|sinθ with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0293', 'Mathematics', 'Class 11', 'vectors', 'Cross product', 'Hard', 'single_correct',
    [],
    ["56.13","83.58","42.76","52.89"],
    ["B"],
    "Using a·b = |a||b|cosθ: Apply the formula a·b = |a||b|cosθ with the given values.",
    ["Cross product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0294', 'Mathematics', 'Class 11', 'vectors', 'Scalar triple product', 'Medium', 'single_correct',
    [],
    ["70.21","93.48","44.35","133.60"],
    ["C"],
    "Using |a×b| = |a||b|sinθ: Apply the formula |a×b| = |a||b|sinθ with the given values.",
    ["Scalar triple product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0295', 'Mathematics', 'Class 11', 'vectors', 'Applications', 'Hard', 'single_correct',
    [],
    ["70.34","53.23","90.21","44.19"],
    ["B"],
    "Using a·b = |a||b|cosθ: Apply the formula a·b = |a||b|cosθ with the given values.",
    ["Applications","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0296', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Hard', 'single_correct',
    [],
    ["21.85","42.47","42.32","15.37"],
    ["D"],
    "Using |a×b| = |a||b|sinθ: Apply the formula |a×b| = |a||b|sinθ with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0297', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Medium', 'single_correct',
    [],
    ["47.49","26.06","89.50","93.38"],
    ["B"],
    "Using a·b = |a||b|cosθ: Apply the formula a·b = |a||b|cosθ with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0298', 'Mathematics', 'Class 11', 'vectors', 'Vector algebra', 'Hard', 'single_correct',
    [],
    ["46.83","52.36","87.62","43.01"],
    ["A"],
    "Using [a b c] = a·(b×c): Apply the formula [a b c] = a·(b×c) with the given values.",
    ["Vector algebra","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0299', 'Mathematics', 'Class 11', 'vectors', 'Vector algebra', 'Hard', 'single_correct',
    [],
    ["78.21","82.79","84.76","98.86"],
    ["D"],
    "Using [a b c] = a·(b×c): Apply the formula [a b c] = a·(b×c) with the given values.",
    ["Vector algebra","class 11","mathematics"]
  );

  q('GEN-MAT-VECTORS-0300', 'Mathematics', 'Class 11', 'vectors', 'Dot product', 'Medium', 'single_correct',
    [],
    ["41.07","55.61","72.45","76.64"],
    ["C"],
    "Using [a b c] = a·(b×c): Apply the formula [a b c] = a·(b×c) with the given values.",
    ["Dot product","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0301', 'Mathematics', 'Class 11', 'statistics and probability', 'Conditional probability', 'Easy', 'single_correct',
    [],
    ["38.33","32.17","58.48","51.99"],
    ["A"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0302', 'Mathematics', 'Class 11', 'statistics and probability', 'Dispersion', 'Hard', 'single_correct',
    [],
    ["9.05","12.38","16.98","11.80"],
    ["A"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Dispersion","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0303', 'Mathematics', 'Class 11', 'statistics and probability', 'Dispersion', 'Medium', 'single_correct',
    [],
    ["33.78","64.78","18.30","21.27"],
    ["B"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Dispersion","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0304', 'Mathematics', 'Class 11', 'statistics and probability', 'Conditional probability', 'Medium', 'single_correct',
    [],
    ["86.51","148.48","82.47","73.97"],
    ["D"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0305', 'Mathematics', 'Class 11', 'statistics and probability', 'Binomial/Poisson', 'Medium', 'single_correct',
    [],
    ["72.32","101.08","110.03","121.70"],
    ["B"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0306', 'Mathematics', 'Class 11', 'statistics and probability', 'Binomial/Poisson', 'Hard', 'single_correct',
    [],
    ["62.68","34.05","37.16","114.90"],
    ["D"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0307', 'Mathematics', 'Class 11', 'statistics and probability', 'Binomial/Poisson', 'Medium', 'single_correct',
    [],
    ["23.42","44.94","43.48","27.49"],
    ["B"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0308', 'Mathematics', 'Class 11', 'statistics and probability', 'Binomial/Poisson', 'Hard', 'single_correct',
    [],
    ["68.78","42.17","136.09","108.20"],
    ["A"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0309', 'Mathematics', 'Class 11', 'statistics and probability', 'Measures of central tendency', 'Medium', 'single_correct',
    [],
    ["5.37","6.40","3.36","3.34"],
    ["D"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Measures of central tendency","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0310', 'Mathematics', 'Class 11', 'statistics and probability', 'Dispersion', 'Medium', 'single_correct',
    [],
    ["51.66","69.51","47.20","66.26"],
    ["B"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Dispersion","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0311', 'Mathematics', 'Class 11', 'statistics and probability', 'Binomial/Poisson', 'Easy', 'single_correct',
    [],
    ["79.41","50.51","58.33","148.86"],
    ["B"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0312', 'Mathematics', 'Class 11', 'statistics and probability', 'Binomial/Poisson', 'Hard', 'single_correct',
    [],
    ["93.13","184.13","108.87","140.97"],
    ["A"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0313', 'Mathematics', 'Class 11', 'statistics and probability', 'Conditional probability', 'Easy', 'single_correct',
    [],
    ["72.43","95.52","68.62","94.13"],
    ["D"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0314', 'Mathematics', 'Class 11', 'statistics and probability', 'Bayes', 'Medium', 'single_correct',
    [],
    ["97.81","173.50","100.04","98.36"],
    ["A"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Bayes","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0315', 'Mathematics', 'Class 11', 'statistics and probability', 'Bayes', 'Hard', 'single_correct',
    [],
    ["9.77","16.38","15.13","9.25"],
    ["D"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Bayes","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0316', 'Mathematics', 'Class 11', 'statistics and probability', 'Measures of central tendency', 'Hard', 'single_correct',
    [],
    ["14.49","13.71","24.76","12.63"],
    ["A"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Measures of central tendency","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0317', 'Mathematics', 'Class 11', 'statistics and probability', 'Binomial/Poisson', 'Hard', 'single_correct',
    [],
    ["22.85","19.81","15.79","34.24"],
    ["A"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0318', 'Mathematics', 'Class 11', 'statistics and probability', 'Conditional probability', 'Medium', 'single_correct',
    [],
    ["66.65","38.52","54.95","93.53"],
    ["D"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0319', 'Mathematics', 'Class 11', 'statistics and probability', 'Binomial/Poisson', 'Hard', 'single_correct',
    [],
    ["31.98","49.61","62.23","30.55"],
    ["B"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0320', 'Mathematics', 'Class 11', 'statistics and probability', 'Dispersion', 'Hard', 'single_correct',
    [],
    ["71.05","95.66","95.31","133.29"],
    ["B"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Dispersion","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0321', 'Mathematics', 'Class 11', 'statistics and probability', 'Binomial/Poisson', 'Easy', 'single_correct',
    [],
    ["79.29","132.31","92.44","133.33"],
    ["A"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0322', 'Mathematics', 'Class 11', 'statistics and probability', 'Bayes', 'Easy', 'single_correct',
    [],
    ["68.82","82.37","99.18","61.31"],
    ["C"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Bayes","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0323', 'Mathematics', 'Class 11', 'statistics and probability', 'Dispersion', 'Easy', 'single_correct',
    [],
    ["82.04","94.46","67.36","135.36"],
    ["B"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Dispersion","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0324', 'Mathematics', 'Class 11', 'statistics and probability', 'Bayes', 'Hard', 'single_correct',
    [],
    ["99.29","149.98","97.83","135.38"],
    ["D"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Bayes","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0325', 'Mathematics', 'Class 11', 'statistics and probability', 'Dispersion', 'Easy', 'single_correct',
    [],
    ["55.00","73.58","41.50","94.30"],
    ["A"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Dispersion","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0326', 'Mathematics', 'Class 11', 'statistics and probability', 'Measures of central tendency', 'Hard', 'single_correct',
    [],
    ["35.18","32.85","42.88","46.42"],
    ["B"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Measures of central tendency","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0327', 'Mathematics', 'Class 11', 'statistics and probability', 'Measures of central tendency', 'Medium', 'single_correct',
    [],
    ["99.93","51.84","120.46","156.38"],
    ["C"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Measures of central tendency","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0328', 'Mathematics', 'Class 11', 'statistics and probability', 'Measures of central tendency', 'Medium', 'single_correct',
    [],
    ["45.14","70.25","87.68","77.63"],
    ["D"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Measures of central tendency","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0329', 'Mathematics', 'Class 11', 'statistics and probability', 'Probability axioms', 'Hard', 'single_correct',
    [],
    ["8.14","6.80","8.80","13.87"],
    ["A"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Probability axioms","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0330', 'Mathematics', 'Class 11', 'statistics and probability', 'Probability axioms', 'Hard', 'single_correct',
    [],
    ["99.19","191.61","88.52","112.92"],
    ["D"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Probability axioms","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0331', 'Mathematics', 'Class 11', 'statistics and probability', 'Bayes', 'Easy', 'single_correct',
    [],
    ["11.46","6.84","10.09","9.29"],
    ["C"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Bayes","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0332', 'Mathematics', 'Class 11', 'statistics and probability', 'Bayes', 'Hard', 'single_correct',
    [],
    ["82.32","70.27","42.51","113.07"],
    ["B"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Bayes","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0333', 'Mathematics', 'Class 11', 'statistics and probability', 'Bayes', 'Medium', 'single_correct',
    [],
    ["84.63","105.43","50.19","116.38"],
    ["B"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Bayes","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0334', 'Mathematics', 'Class 11', 'statistics and probability', 'Binomial/Poisson', 'Hard', 'single_correct',
    [],
    ["49.77","47.59","62.94","28.59"],
    ["C"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0335', 'Mathematics', 'Class 11', 'statistics and probability', 'Dispersion', 'Medium', 'single_correct',
    [],
    ["42.69","41.68","71.75","83.98"],
    ["C"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Dispersion","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0336', 'Mathematics', 'Class 11', 'statistics and probability', 'Probability axioms', 'Easy', 'single_correct',
    [],
    ["74.55","54.11","116.55","99.43"],
    ["D"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Probability axioms","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0337', 'Mathematics', 'Class 11', 'statistics and probability', 'Probability axioms', 'Hard', 'single_correct',
    [],
    ["60.63","99.86","83.56","103.08"],
    ["B"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Probability axioms","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0338', 'Mathematics', 'Class 11', 'statistics and probability', 'Bayes', 'Medium', 'single_correct',
    [],
    ["82.98","128.85","63.00","127.80"],
    ["C"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Bayes","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0339', 'Mathematics', 'Class 11', 'statistics and probability', 'Dispersion', 'Easy', 'single_correct',
    [],
    ["87.57","123.63","158.17","142.25"],
    ["C"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Dispersion","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0340', 'Mathematics', 'Class 11', 'statistics and probability', 'Bayes', 'Hard', 'single_correct',
    [],
    ["81.64","52.23","100.03","52.99"],
    ["A"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Bayes","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0341', 'Mathematics', 'Class 11', 'statistics and probability', 'Probability axioms', 'Hard', 'single_correct',
    [],
    ["48.46","75.37","50.92","88.59"],
    ["B"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Probability axioms","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0342', 'Mathematics', 'Class 11', 'statistics and probability', 'Binomial/Poisson', 'Hard', 'single_correct',
    [],
    ["85.67","93.55","113.50","152.47"],
    ["B"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0343', 'Mathematics', 'Class 11', 'statistics and probability', 'Binomial/Poisson', 'Hard', 'single_correct',
    [],
    ["75.17","47.50","80.12","75.30"],
    ["C"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0344', 'Mathematics', 'Class 11', 'statistics and probability', 'Conditional probability', 'Medium', 'single_correct',
    [],
    ["26.39","36.61","37.75","20.35"],
    ["A"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0345', 'Mathematics', 'Class 11', 'statistics and probability', 'Binomial/Poisson', 'Medium', 'single_correct',
    [],
    ["4.99","5.85","7.21","3.09"],
    ["C"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0346', 'Mathematics', 'Class 11', 'statistics and probability', 'Conditional probability', 'Hard', 'single_correct',
    [],
    ["4.06","5.98","7.19","3.30"],
    ["A"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0347', 'Mathematics', 'Class 11', 'statistics and probability', 'Binomial/Poisson', 'Medium', 'single_correct',
    [],
    ["61.32","89.26","122.27","35.63"],
    ["B"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0348', 'Mathematics', 'Class 11', 'statistics and probability', 'Probability axioms', 'Hard', 'single_correct',
    [],
    ["67.42","115.62","49.24","128.24"],
    ["D"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Probability axioms","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0349', 'Mathematics', 'Class 11', 'statistics and probability', 'Binomial/Poisson', 'Easy', 'single_correct',
    [],
    ["51.82","80.21","70.78","55.10"],
    ["D"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-STATISTICSANDPROBABI-0350', 'Mathematics', 'Class 11', 'statistics and probability', 'Measures of central tendency', 'Medium', 'single_correct',
    [],
    ["58.19","55.81","110.07","70.43"],
    ["D"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Measures of central tendency","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0351', 'Mathematics', 'Class 11', 'limits and continuity', 'Measures of central tendency', 'Hard', 'single_correct',
    [],
    ["42.40","28.61","58.21","56.58"],
    ["D"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Measures of central tendency","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0352', 'Mathematics', 'Class 11', 'limits and continuity', 'Binomial/Poisson', 'Easy', 'single_correct',
    [],
    ["99.78","67.43","164.35","77.79"],
    ["A"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0353', 'Mathematics', 'Class 11', 'limits and continuity', 'Binomial/Poisson', 'Medium', 'single_correct',
    [],
    ["20.01","36.43","32.34","10.81"],
    ["A"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0354', 'Mathematics', 'Class 11', 'limits and continuity', 'Binomial/Poisson', 'Hard', 'single_correct',
    [],
    ["29.52","19.16","33.12","56.48"],
    ["C"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0355', 'Mathematics', 'Class 11', 'limits and continuity', 'Conditional probability', 'Medium', 'single_correct',
    [],
    ["62.30","75.16","83.01","72.10"],
    ["D"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0356', 'Mathematics', 'Class 11', 'limits and continuity', 'Conditional probability', 'Hard', 'single_correct',
    [],
    ["25.70","32.03","37.24","16.93"],
    ["C"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0357', 'Mathematics', 'Class 11', 'limits and continuity', 'Binomial/Poisson', 'Medium', 'single_correct',
    [],
    ["81.61","159.33","128.92","107.38"],
    ["D"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0358', 'Mathematics', 'Class 11', 'limits and continuity', 'Dispersion', 'Medium', 'single_correct',
    [],
    ["6.29","7.73","7.17","8.63"],
    ["A"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Dispersion","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0359', 'Mathematics', 'Class 11', 'limits and continuity', 'Binomial/Poisson', 'Easy', 'single_correct',
    [],
    ["75.14","77.02","70.25","86.57"],
    ["B"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0360', 'Mathematics', 'Class 11', 'limits and continuity', 'Conditional probability', 'Medium', 'single_correct',
    [],
    ["11.63","10.00","17.49","18.87"],
    ["A"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0361', 'Mathematics', 'Class 11', 'limits and continuity', 'Measures of central tendency', 'Hard', 'single_correct',
    [],
    ["44.75","37.83","38.72","22.47"],
    ["B"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Measures of central tendency","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0362', 'Mathematics', 'Class 11', 'limits and continuity', 'Binomial/Poisson', 'Hard', 'single_correct',
    [],
    ["91.12","105.47","155.28","79.12"],
    ["D"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0363', 'Mathematics', 'Class 11', 'limits and continuity', 'Bayes', 'Medium', 'single_correct',
    [],
    ["71.11","116.65","85.59","120.90"],
    ["C"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Bayes","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0364', 'Mathematics', 'Class 11', 'limits and continuity', 'Dispersion', 'Medium', 'single_correct',
    [],
    ["8.00","10.89","10.61","13.29"],
    ["A"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Dispersion","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0365', 'Mathematics', 'Class 11', 'limits and continuity', 'Measures of central tendency', 'Easy', 'single_correct',
    [],
    ["16.81","29.77","28.43","9.32"],
    ["A"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Measures of central tendency","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0366', 'Mathematics', 'Class 11', 'limits and continuity', 'Bayes', 'Easy', 'single_correct',
    [],
    ["88.37","163.23","115.32","87.71"],
    ["A"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Bayes","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0367', 'Mathematics', 'Class 11', 'limits and continuity', 'Conditional probability', 'Easy', 'single_correct',
    [],
    ["53.02","64.93","57.00","88.36"],
    ["B"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0368', 'Mathematics', 'Class 11', 'limits and continuity', 'Measures of central tendency', 'Easy', 'single_correct',
    [],
    ["5.01","6.87","5.68","9.55"],
    ["B"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Measures of central tendency","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0369', 'Mathematics', 'Class 11', 'limits and continuity', 'Probability axioms', 'Hard', 'single_correct',
    [],
    ["40.29","77.96","76.17","26.40"],
    ["B"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Probability axioms","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0370', 'Mathematics', 'Class 11', 'limits and continuity', 'Measures of central tendency', 'Medium', 'single_correct',
    [],
    ["16.78","22.85","13.19","17.51"],
    ["C"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Measures of central tendency","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0371', 'Mathematics', 'Class 11', 'limits and continuity', 'Measures of central tendency', 'Hard', 'single_correct',
    [],
    ["85.80","136.62","63.34","159.07"],
    ["D"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Measures of central tendency","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0372', 'Mathematics', 'Class 11', 'limits and continuity', 'Probability axioms', 'Hard', 'single_correct',
    [],
    ["19.92","32.63","25.63","25.95"],
    ["A"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Probability axioms","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0373', 'Mathematics', 'Class 11', 'limits and continuity', 'Bayes', 'Easy', 'single_correct',
    [],
    ["75.30","73.57","148.45","92.26"],
    ["C"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Bayes","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0374', 'Mathematics', 'Class 11', 'limits and continuity', 'Bayes', 'Medium', 'single_correct',
    [],
    ["78.04","43.63","64.28","121.96"],
    ["A"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Bayes","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0375', 'Mathematics', 'Class 11', 'limits and continuity', 'Conditional probability', 'Hard', 'single_correct',
    [],
    ["53.57","85.57","62.52","84.76"],
    ["C"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0376', 'Mathematics', 'Class 11', 'limits and continuity', 'Conditional probability', 'Easy', 'single_correct',
    [],
    ["73.96","62.41","137.15","70.95"],
    ["B"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0377', 'Mathematics', 'Class 11', 'limits and continuity', 'Probability axioms', 'Medium', 'single_correct',
    [],
    ["58.04","102.72","72.66","92.07"],
    ["A"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Probability axioms","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0378', 'Mathematics', 'Class 11', 'limits and continuity', 'Probability axioms', 'Easy', 'single_correct',
    [],
    ["36.64","47.44","41.48","54.11"],
    ["B"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Probability axioms","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0379', 'Mathematics', 'Class 11', 'limits and continuity', 'Conditional probability', 'Hard', 'single_correct',
    [],
    ["75.95","61.95","139.91","107.21"],
    ["D"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0380', 'Mathematics', 'Class 11', 'limits and continuity', 'Conditional probability', 'Hard', 'single_correct',
    [],
    ["26.64","37.63","27.61","26.24"],
    ["A"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0381', 'Mathematics', 'Class 11', 'limits and continuity', 'Probability axioms', 'Easy', 'single_correct',
    [],
    ["41.85","75.29","61.77","48.33"],
    ["C"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Probability axioms","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0382', 'Mathematics', 'Class 11', 'limits and continuity', 'Conditional probability', 'Medium', 'single_correct',
    [],
    ["72.10","46.54","125.89","109.42"],
    ["C"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0383', 'Mathematics', 'Class 11', 'limits and continuity', 'Bayes', 'Easy', 'single_correct',
    [],
    ["16.64","16.19","20.68","11.79"],
    ["D"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Bayes","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0384', 'Mathematics', 'Class 11', 'limits and continuity', 'Dispersion', 'Medium', 'single_correct',
    [],
    ["87.29","117.82","168.10","149.36"],
    ["A"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Dispersion","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0385', 'Mathematics', 'Class 11', 'limits and continuity', 'Bayes', 'Medium', 'single_correct',
    [],
    ["52.49","64.96","54.26","46.44"],
    ["A"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Bayes","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0386', 'Mathematics', 'Class 11', 'limits and continuity', 'Binomial/Poisson', 'Hard', 'single_correct',
    [],
    ["92.23","124.71","145.10","70.48"],
    ["C"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0387', 'Mathematics', 'Class 11', 'limits and continuity', 'Binomial/Poisson', 'Hard', 'single_correct',
    [],
    ["84.90","116.22","73.42","117.15"],
    ["C"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0388', 'Mathematics', 'Class 11', 'limits and continuity', 'Conditional probability', 'Easy', 'single_correct',
    [],
    ["67.38","81.51","94.46","104.55"],
    ["B"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0389', 'Mathematics', 'Class 11', 'limits and continuity', 'Probability axioms', 'Medium', 'single_correct',
    [],
    ["44.93","79.16","78.54","35.43"],
    ["B"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Probability axioms","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0390', 'Mathematics', 'Class 11', 'limits and continuity', 'Dispersion', 'Hard', 'single_correct',
    [],
    ["65.50","130.71","48.94","91.96"],
    ["C"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Dispersion","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0391', 'Mathematics', 'Class 11', 'limits and continuity', 'Dispersion', 'Easy', 'single_correct',
    [],
    ["7.26","7.73","9.00","12.64"],
    ["A"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Dispersion","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0392', 'Mathematics', 'Class 11', 'limits and continuity', 'Conditional probability', 'Medium', 'single_correct',
    [],
    ["87.62","102.74","49.88","134.05"],
    ["D"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0393', 'Mathematics', 'Class 11', 'limits and continuity', 'Dispersion', 'Medium', 'single_correct',
    [],
    ["23.53","32.11","41.28","14.43"],
    ["C"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Dispersion","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0394', 'Mathematics', 'Class 11', 'limits and continuity', 'Conditional probability', 'Hard', 'single_correct',
    [],
    ["15.37","21.80","8.30","27.13"],
    ["A"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0395', 'Mathematics', 'Class 11', 'limits and continuity', 'Probability axioms', 'Hard', 'single_correct',
    [],
    ["27.18","43.86","22.35","47.16"],
    ["C"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Probability axioms","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0396', 'Mathematics', 'Class 11', 'limits and continuity', 'Dispersion', 'Hard', 'single_correct',
    [],
    ["61.20","62.06","60.24","38.18"],
    ["A"],
    "Using Mean = Σxᵢ/n: Apply the formula Mean = Σxᵢ/n with the given values.",
    ["Dispersion","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0397', 'Mathematics', 'Class 11', 'limits and continuity', 'Binomial/Poisson', 'Hard', 'single_correct',
    [],
    ["85.40","45.21","53.99","144.45"],
    ["B"],
    "Using Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ: Apply the formula Binomial: P(X=r) = ⁿCᵣ pʳqⁿ⁻ʳ with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0398', 'Mathematics', 'Class 11', 'limits and continuity', 'Measures of central tendency', 'Easy', 'single_correct',
    [],
    ["99.59","85.67","86.99","128.85"],
    ["B"],
    "Using Variance = Σ(xᵢ-μ)²/n: Apply the formula Variance = Σ(xᵢ-μ)²/n with the given values.",
    ["Measures of central tendency","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0399', 'Mathematics', 'Class 11', 'limits and continuity', 'Binomial/Poisson', 'Hard', 'single_correct',
    [],
    ["3.51","4.23","5.11","2.26"],
    ["A"],
    "Using Bayes: P(A|B) = P(B|A)P(A)/P(B): Apply the formula Bayes: P(A|B) = P(B|A)P(A)/P(B) with the given values.",
    ["Binomial/Poisson","class 11","mathematics"]
  );

  q('GEN-MAT-LIMITSANDCONTINUITY-0400', 'Mathematics', 'Class 11', 'limits and continuity', 'Conditional probability', 'Easy', 'single_correct',
    [],
    ["49.77","34.67","52.26","51.40"],
    ["D"],
    "Using P(A|B) = P(A∩B)/P(B): Apply the formula P(A|B) = P(A∩B)/P(B) with the given values.",
    ["Conditional probability","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0401', 'Mathematics', 'Class 11', 'applications of derivatives', 'Rate of change', 'Hard', 'single_correct',
    [],
    ["77.56","101.23","139.50","39.05"],
    ["B"],
    "Using Tangent: y-y₁ = f'(x₁)(x-x₁): Apply the formula Tangent: y-y₁ = f'(x₁)(x-x₁) with the given values.",
    ["Rate of change","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0402', 'Mathematics', 'Class 11', 'applications of derivatives', 'Rate of change', 'Medium', 'single_correct',
    [],
    ["65.83","78.62","83.68","42.67"],
    ["A"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Rate of change","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0403', 'Mathematics', 'Class 11', 'applications of derivatives', 'Increasing/decreasing', 'Hard', 'single_correct',
    [],
    ["96.91","100.46","153.40","96.64"],
    ["A"],
    "Using Max/Min: f'(x)=0, f''(x)≷0: Apply the formula Max/Min: f'(x)=0, f''(x)≷0 with the given values.",
    ["Increasing/decreasing","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0404', 'Mathematics', 'Class 11', 'applications of derivatives', 'Tangents/normals', 'Hard', 'single_correct',
    [],
    ["18.42","19.67","29.22","24.14"],
    ["A"],
    "Using Normal: y-y₁ = -1/f'(x₁)(x-x₁): Apply the formula Normal: y-y₁ = -1/f'(x₁)(x-x₁) with the given values.",
    ["Tangents/normals","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0405', 'Mathematics', 'Class 11', 'applications of derivatives', 'Approximations', 'Medium', 'single_correct',
    [],
    ["89.02","164.52","170.36","102.42"],
    ["C"],
    "Using Tangent: y-y₁ = f'(x₁)(x-x₁): Apply the formula Tangent: y-y₁ = f'(x₁)(x-x₁) with the given values.",
    ["Approximations","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0406', 'Mathematics', 'Class 11', 'applications of derivatives', 'Approximations', 'Easy', 'single_correct',
    [],
    ["94.14","47.37","159.62","58.06"],
    ["B"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Approximations","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0407', 'Mathematics', 'Class 11', 'applications of derivatives', 'Rate of change', 'Medium', 'single_correct',
    [],
    ["10.18","10.64","17.63","10.81"],
    ["A"],
    "Using Max/Min: f'(x)=0, f''(x)≷0: Apply the formula Max/Min: f'(x)=0, f''(x)≷0 with the given values.",
    ["Rate of change","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0408', 'Mathematics', 'Class 11', 'applications of derivatives', 'Maxima/minima', 'Easy', 'single_correct',
    [],
    ["39.99","36.28","63.29","74.30"],
    ["C"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Maxima/minima","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0409', 'Mathematics', 'Class 11', 'applications of derivatives', 'Rate of change', 'Medium', 'single_correct',
    [],
    ["10.14","12.96","14.40","15.36"],
    ["D"],
    "Using Max/Min: f'(x)=0, f''(x)≷0: Apply the formula Max/Min: f'(x)=0, f''(x)≷0 with the given values.",
    ["Rate of change","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0410', 'Mathematics', 'Class 11', 'applications of derivatives', 'Tangents/normals', 'Easy', 'single_correct',
    [],
    ["9.67","5.02","9.23","15.94"],
    ["B"],
    "Using Normal: y-y₁ = -1/f'(x₁)(x-x₁): Apply the formula Normal: y-y₁ = -1/f'(x₁)(x-x₁) with the given values.",
    ["Tangents/normals","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0411', 'Mathematics', 'Class 11', 'applications of derivatives', 'Maxima/minima', 'Medium', 'single_correct',
    [],
    ["95.51","163.77","167.01","116.95"],
    ["B"],
    "Using Normal: y-y₁ = -1/f'(x₁)(x-x₁): Apply the formula Normal: y-y₁ = -1/f'(x₁)(x-x₁) with the given values.",
    ["Maxima/minima","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0412', 'Mathematics', 'Class 11', 'applications of derivatives', 'Approximations', 'Hard', 'single_correct',
    [],
    ["75.70","150.51","106.44","46.68"],
    ["D"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Approximations","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0413', 'Mathematics', 'Class 11', 'applications of derivatives', 'Approximations', 'Hard', 'single_correct',
    [],
    ["32.35","55.20","38.73","59.78"],
    ["D"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Approximations","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0414', 'Mathematics', 'Class 11', 'applications of derivatives', 'Maxima/minima', 'Medium', 'single_correct',
    [],
    ["44.63","61.24","68.48","54.85"],
    ["B"],
    "Using Tangent: y-y₁ = f'(x₁)(x-x₁): Apply the formula Tangent: y-y₁ = f'(x₁)(x-x₁) with the given values.",
    ["Maxima/minima","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0415', 'Mathematics', 'Class 11', 'applications of derivatives', 'Rate of change', 'Medium', 'single_correct',
    [],
    ["20.00","14.52","12.97","24.07"],
    ["A"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Rate of change","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0416', 'Mathematics', 'Class 11', 'applications of derivatives', 'Maxima/minima', 'Easy', 'single_correct',
    [],
    ["78.36","71.28","46.57","115.69"],
    ["B"],
    "Using Normal: y-y₁ = -1/f'(x₁)(x-x₁): Apply the formula Normal: y-y₁ = -1/f'(x₁)(x-x₁) with the given values.",
    ["Maxima/minima","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0417', 'Mathematics', 'Class 11', 'applications of derivatives', 'Rate of change', 'Hard', 'single_correct',
    [],
    ["17.02","29.81","29.71","17.90"],
    ["C"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Rate of change","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0418', 'Mathematics', 'Class 11', 'applications of derivatives', 'Maxima/minima', 'Easy', 'single_correct',
    [],
    ["11.44","14.13","11.81","12.67"],
    ["A"],
    "Using Normal: y-y₁ = -1/f'(x₁)(x-x₁): Apply the formula Normal: y-y₁ = -1/f'(x₁)(x-x₁) with the given values.",
    ["Maxima/minima","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0419', 'Mathematics', 'Class 11', 'applications of derivatives', 'Increasing/decreasing', 'Medium', 'single_correct',
    [],
    ["74.35","119.84","41.95","93.34"],
    ["D"],
    "Using Normal: y-y₁ = -1/f'(x₁)(x-x₁): Apply the formula Normal: y-y₁ = -1/f'(x₁)(x-x₁) with the given values.",
    ["Increasing/decreasing","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0420', 'Mathematics', 'Class 11', 'applications of derivatives', 'Rate of change', 'Hard', 'single_correct',
    [],
    ["32.52","60.96","43.26","19.01"],
    ["C"],
    "Using Tangent: y-y₁ = f'(x₁)(x-x₁): Apply the formula Tangent: y-y₁ = f'(x₁)(x-x₁) with the given values.",
    ["Rate of change","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0421', 'Mathematics', 'Class 11', 'applications of derivatives', 'Approximations', 'Medium', 'single_correct',
    [],
    ["59.99","81.07","106.69","117.55"],
    ["A"],
    "Using Max/Min: f'(x)=0, f''(x)≷0: Apply the formula Max/Min: f'(x)=0, f''(x)≷0 with the given values.",
    ["Approximations","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0422', 'Mathematics', 'Class 11', 'applications of derivatives', 'Rate of change', 'Medium', 'single_correct',
    [],
    ["3.63","3.00","2.34","2.00"],
    ["B"],
    "Using Normal: y-y₁ = -1/f'(x₁)(x-x₁): Apply the formula Normal: y-y₁ = -1/f'(x₁)(x-x₁) with the given values.",
    ["Rate of change","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0423', 'Mathematics', 'Class 11', 'applications of derivatives', 'Approximations', 'Hard', 'single_correct',
    [],
    ["72.83","67.79","45.99","142.55"],
    ["D"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Approximations","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0424', 'Mathematics', 'Class 11', 'applications of derivatives', 'Increasing/decreasing', 'Easy', 'single_correct',
    [],
    ["44.34","33.99","84.46","43.75"],
    ["C"],
    "Using Max/Min: f'(x)=0, f''(x)≷0: Apply the formula Max/Min: f'(x)=0, f''(x)≷0 with the given values.",
    ["Increasing/decreasing","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0425', 'Mathematics', 'Class 11', 'applications of derivatives', 'Rate of change', 'Hard', 'single_correct',
    [],
    ["14.06","17.08","10.84","14.63"],
    ["B"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Rate of change","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0426', 'Mathematics', 'Class 11', 'applications of derivatives', 'Maxima/minima', 'Medium', 'single_correct',
    [],
    ["8.29","7.35","6.62","11.82"],
    ["A"],
    "Using Max/Min: f'(x)=0, f''(x)≷0: Apply the formula Max/Min: f'(x)=0, f''(x)≷0 with the given values.",
    ["Maxima/minima","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0427', 'Mathematics', 'Class 11', 'applications of derivatives', 'Rate of change', 'Easy', 'single_correct',
    [],
    ["6.03","8.77","10.98","9.31"],
    ["A"],
    "Using Max/Min: f'(x)=0, f''(x)≷0: Apply the formula Max/Min: f'(x)=0, f''(x)≷0 with the given values.",
    ["Rate of change","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0428', 'Mathematics', 'Class 11', 'applications of derivatives', 'Tangents/normals', 'Medium', 'single_correct',
    [],
    ["72.11","38.96","140.38","97.52"],
    ["C"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Tangents/normals","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0429', 'Mathematics', 'Class 11', 'applications of derivatives', 'Tangents/normals', 'Hard', 'single_correct',
    [],
    ["96.42","101.19","89.15","103.98"],
    ["D"],
    "Using Normal: y-y₁ = -1/f'(x₁)(x-x₁): Apply the formula Normal: y-y₁ = -1/f'(x₁)(x-x₁) with the given values.",
    ["Tangents/normals","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0430', 'Mathematics', 'Class 11', 'applications of derivatives', 'Tangents/normals', 'Hard', 'single_correct',
    [],
    ["92.88","59.87","133.45","155.20"],
    ["C"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Tangents/normals","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0431', 'Mathematics', 'Class 11', 'applications of derivatives', 'Tangents/normals', 'Easy', 'single_correct',
    [],
    ["36.41","67.81","29.48","21.71"],
    ["A"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Tangents/normals","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0432', 'Mathematics', 'Class 11', 'applications of derivatives', 'Approximations', 'Hard', 'single_correct',
    [],
    ["18.92","37.57","28.98","25.45"],
    ["D"],
    "Using Normal: y-y₁ = -1/f'(x₁)(x-x₁): Apply the formula Normal: y-y₁ = -1/f'(x₁)(x-x₁) with the given values.",
    ["Approximations","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0433', 'Mathematics', 'Class 11', 'applications of derivatives', 'Tangents/normals', 'Hard', 'single_correct',
    [],
    ["53.96","102.21","37.32","77.61"],
    ["D"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Tangents/normals","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0434', 'Mathematics', 'Class 11', 'applications of derivatives', 'Increasing/decreasing', 'Hard', 'single_correct',
    [],
    ["31.18","44.37","29.20","27.19"],
    ["C"],
    "Using Normal: y-y₁ = -1/f'(x₁)(x-x₁): Apply the formula Normal: y-y₁ = -1/f'(x₁)(x-x₁) with the given values.",
    ["Increasing/decreasing","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0435', 'Mathematics', 'Class 11', 'applications of derivatives', 'Rate of change', 'Hard', 'single_correct',
    [],
    ["93.45","132.03","127.09","175.88"],
    ["A"],
    "Using Tangent: y-y₁ = f'(x₁)(x-x₁): Apply the formula Tangent: y-y₁ = f'(x₁)(x-x₁) with the given values.",
    ["Rate of change","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0436', 'Mathematics', 'Class 11', 'applications of derivatives', 'Tangents/normals', 'Medium', 'single_correct',
    [],
    ["51.25","96.44","48.52","98.81"],
    ["B"],
    "Using Normal: y-y₁ = -1/f'(x₁)(x-x₁): Apply the formula Normal: y-y₁ = -1/f'(x₁)(x-x₁) with the given values.",
    ["Tangents/normals","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0437', 'Mathematics', 'Class 11', 'applications of derivatives', 'Rate of change', 'Medium', 'single_correct',
    [],
    ["37.10","70.24","24.04","64.74"],
    ["D"],
    "Using Tangent: y-y₁ = f'(x₁)(x-x₁): Apply the formula Tangent: y-y₁ = f'(x₁)(x-x₁) with the given values.",
    ["Rate of change","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0438', 'Mathematics', 'Class 11', 'applications of derivatives', 'Increasing/decreasing', 'Easy', 'single_correct',
    [],
    ["82.07","79.35","123.14","148.83"],
    ["A"],
    "Using Tangent: y-y₁ = f'(x₁)(x-x₁): Apply the formula Tangent: y-y₁ = f'(x₁)(x-x₁) with the given values.",
    ["Increasing/decreasing","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0439', 'Mathematics', 'Class 11', 'applications of derivatives', 'Maxima/minima', 'Medium', 'single_correct',
    [],
    ["8.76","10.78","5.93","5.95"],
    ["D"],
    "Using Tangent: y-y₁ = f'(x₁)(x-x₁): Apply the formula Tangent: y-y₁ = f'(x₁)(x-x₁) with the given values.",
    ["Maxima/minima","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0440', 'Mathematics', 'Class 11', 'applications of derivatives', 'Approximations', 'Medium', 'single_correct',
    [],
    ["11.51","22.94","11.81","5.91"],
    ["A"],
    "Using Normal: y-y₁ = -1/f'(x₁)(x-x₁): Apply the formula Normal: y-y₁ = -1/f'(x₁)(x-x₁) with the given values.",
    ["Approximations","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0441', 'Mathematics', 'Class 11', 'applications of derivatives', 'Maxima/minima', 'Hard', 'single_correct',
    [],
    ["84.37","126.91","119.03","147.17"],
    ["D"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Maxima/minima","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0442', 'Mathematics', 'Class 11', 'applications of derivatives', 'Rate of change', 'Medium', 'single_correct',
    [],
    ["93.74","149.07","154.84","56.18"],
    ["D"],
    "Using Normal: y-y₁ = -1/f'(x₁)(x-x₁): Apply the formula Normal: y-y₁ = -1/f'(x₁)(x-x₁) with the given values.",
    ["Rate of change","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0443', 'Mathematics', 'Class 11', 'applications of derivatives', 'Rate of change', 'Hard', 'single_correct',
    [],
    ["55.65","68.78","56.05","69.58"],
    ["D"],
    "Using Max/Min: f'(x)=0, f''(x)≷0: Apply the formula Max/Min: f'(x)=0, f''(x)≷0 with the given values.",
    ["Rate of change","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0444', 'Mathematics', 'Class 11', 'applications of derivatives', 'Tangents/normals', 'Medium', 'single_correct',
    [],
    ["59.40","57.44","36.27","35.13"],
    ["A"],
    "Using Tangent: y-y₁ = f'(x₁)(x-x₁): Apply the formula Tangent: y-y₁ = f'(x₁)(x-x₁) with the given values.",
    ["Tangents/normals","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0445', 'Mathematics', 'Class 11', 'applications of derivatives', 'Maxima/minima', 'Easy', 'single_correct',
    [],
    ["74.50","146.55","98.96","52.17"],
    ["D"],
    "Using Tangent: y-y₁ = f'(x₁)(x-x₁): Apply the formula Tangent: y-y₁ = f'(x₁)(x-x₁) with the given values.",
    ["Maxima/minima","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0446', 'Mathematics', 'Class 11', 'applications of derivatives', 'Tangents/normals', 'Easy', 'single_correct',
    [],
    ["71.74","78.61","117.49","127.76"],
    ["B"],
    "Using Max/Min: f'(x)=0, f''(x)≷0: Apply the formula Max/Min: f'(x)=0, f''(x)≷0 with the given values.",
    ["Tangents/normals","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0447', 'Mathematics', 'Class 11', 'applications of derivatives', 'Approximations', 'Medium', 'single_correct',
    [],
    ["10.34","12.16","10.59","12.98"],
    ["D"],
    "Using Max/Min: f'(x)=0, f''(x)≷0: Apply the formula Max/Min: f'(x)=0, f''(x)≷0 with the given values.",
    ["Approximations","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0448', 'Mathematics', 'Class 11', 'applications of derivatives', 'Increasing/decreasing', 'Hard', 'single_correct',
    [],
    ["85.71","77.25","94.68","166.47"],
    ["B"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Increasing/decreasing","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0449', 'Mathematics', 'Class 11', 'applications of derivatives', 'Increasing/decreasing', 'Hard', 'single_correct',
    [],
    ["43.72","45.69","84.36","43.08"],
    ["D"],
    "Using Max/Min: f'(x)=0, f''(x)≷0: Apply the formula Max/Min: f'(x)=0, f''(x)≷0 with the given values.",
    ["Increasing/decreasing","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFDERIVA-0450', 'Mathematics', 'Class 11', 'applications of derivatives', 'Increasing/decreasing', 'Easy', 'single_correct',
    [],
    ["65.23","44.02","101.15","53.43"],
    ["D"],
    "Using dy/dx = slope of tangent: Apply the formula dy/dx = slope of tangent with the given values.",
    ["Increasing/decreasing","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0451', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Medium', 'single_correct',
    [],
    ["6.81","8.83","5.30","11.70"],
    ["A"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0452', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Medium', 'single_correct',
    [],
    ["95.89","88.96","98.20","60.25"],
    ["B"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0453', 'Mathematics', 'Class 11', 'applications of integrals', 'Area under curve', 'Easy', 'single_correct',
    [],
    ["52.32","89.19","73.38","103.50"],
    ["C"],
    "Using Volume = π∫y²dx: Apply the formula Volume = π∫y²dx with the given values.",
    ["Area under curve","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0454', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Medium', 'single_correct',
    [],
    ["21.54","11.84","40.04","33.34"],
    ["B"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0455', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Medium', 'single_correct',
    [],
    ["71.31","35.83","88.19","89.56"],
    ["C"],
    "Using Volume = π∫y²dx: Apply the formula Volume = π∫y²dx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0456', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Easy', 'single_correct',
    [],
    ["33.98","34.71","36.31","50.91"],
    ["C"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0457', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Easy', 'single_correct',
    [],
    ["64.07","46.30","118.71","32.66"],
    ["A"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0458', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Easy', 'single_correct',
    [],
    ["50.91","25.66","89.82","92.48"],
    ["B"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0459', 'Mathematics', 'Class 11', 'applications of integrals', 'Area under curve', 'Easy', 'single_correct',
    [],
    ["24.32","31.25","42.71","28.38"],
    ["D"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Area under curve","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0460', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Hard', 'single_correct',
    [],
    ["26.51","50.74","49.06","49.67"],
    ["C"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0461', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Hard', 'single_correct',
    [],
    ["23.65","34.48","26.22","42.25"],
    ["D"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0462', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Easy', 'single_correct',
    [],
    ["94.69","70.34","143.47","119.31"],
    ["B"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0463', 'Mathematics', 'Class 11', 'applications of integrals', 'Area under curve', 'Easy', 'single_correct',
    [],
    ["30.63","33.59","31.67","17.49"],
    ["D"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Area under curve","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0464', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Easy', 'single_correct',
    [],
    ["5.73","11.08","8.01","6.16"],
    ["A"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0465', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Hard', 'single_correct',
    [],
    ["36.16","60.64","71.03","41.84"],
    ["C"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0466', 'Mathematics', 'Class 11', 'applications of integrals', 'Area under curve', 'Medium', 'single_correct',
    [],
    ["18.09","9.98","17.65","12.18"],
    ["A"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Area under curve","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0467', 'Mathematics', 'Class 11', 'applications of integrals', 'Area under curve', 'Easy', 'single_correct',
    [],
    ["92.64","120.85","170.76","82.63"],
    ["B"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area under curve","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0468', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Hard', 'single_correct',
    [],
    ["32.24","39.09","39.46","46.55"],
    ["C"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0469', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Hard', 'single_correct',
    [],
    ["36.01","57.98","65.55","47.96"],
    ["A"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0470', 'Mathematics', 'Class 11', 'applications of integrals', 'Area under curve', 'Easy', 'single_correct',
    [],
    ["79.02","96.78","135.06","64.17"],
    ["B"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area under curve","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0471', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Easy', 'single_correct',
    [],
    ["44.67","36.22","40.59","76.93"],
    ["B"],
    "Using Volume = π∫y²dx: Apply the formula Volume = π∫y²dx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0472', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Hard', 'single_correct',
    [],
    ["57.96","35.83","43.02","54.49"],
    ["B"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0473', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Hard', 'single_correct',
    [],
    ["91.94","89.16","88.92","176.49"],
    ["A"],
    "Using Volume = π∫y²dx: Apply the formula Volume = π∫y²dx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0474', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Easy', 'single_correct',
    [],
    ["33.36","24.98","64.28","59.78"],
    ["B"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0475', 'Mathematics', 'Class 11', 'applications of integrals', 'Area under curve', 'Hard', 'single_correct',
    [],
    ["18.91","26.86","30.77","14.25"],
    ["C"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area under curve","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0476', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Medium', 'single_correct',
    [],
    ["56.52","77.66","93.72","92.51"],
    ["C"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0477', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Easy', 'single_correct',
    [],
    ["39.30","48.34","45.13","72.55"],
    ["D"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0478', 'Mathematics', 'Class 11', 'applications of integrals', 'Area under curve', 'Hard', 'single_correct',
    [],
    ["80.90","132.78","43.19","126.42"],
    ["A"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Area under curve","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0479', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Medium', 'single_correct',
    [],
    ["48.35","52.82","31.33","33.07"],
    ["D"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0480', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Easy', 'single_correct',
    [],
    ["36.06","35.83","25.76","50.95"],
    ["B"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0481', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Easy', 'single_correct',
    [],
    ["22.99","44.17","42.48","20.19"],
    ["A"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0482', 'Mathematics', 'Class 11', 'applications of integrals', 'Area under curve', 'Easy', 'single_correct',
    [],
    ["76.72","118.51","73.46","79.82"],
    ["C"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area under curve","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0483', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Hard', 'single_correct',
    [],
    ["93.58","139.55","53.64","185.51"],
    ["C"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0484', 'Mathematics', 'Class 11', 'applications of integrals', 'Area under curve', 'Medium', 'single_correct',
    [],
    ["38.22","68.50","26.97","36.14"],
    ["A"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area under curve","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0485', 'Mathematics', 'Class 11', 'applications of integrals', 'Area under curve', 'Hard', 'single_correct',
    [],
    ["30.27","40.36","32.78","53.98"],
    ["B"],
    "Using Volume = π∫y²dx: Apply the formula Volume = π∫y²dx with the given values.",
    ["Area under curve","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0486', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Medium', 'single_correct',
    [],
    ["18.36","23.08","12.87","28.63"],
    ["B"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0487', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Easy', 'single_correct',
    [],
    ["85.16","163.26","66.22","99.58"],
    ["D"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0488', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Easy', 'single_correct',
    [],
    ["35.36","52.16","24.50","27.80"],
    ["D"],
    "Using Volume = π∫y²dx: Apply the formula Volume = π∫y²dx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0489', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Easy', 'single_correct',
    [],
    ["27.45","47.41","33.79","26.76"],
    ["A"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0490', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Medium', 'single_correct',
    [],
    ["81.23","154.72","60.55","105.37"],
    ["B"],
    "Using Area = ∫ydx: Apply the formula Area = ∫ydx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0491', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Hard', 'single_correct',
    [],
    ["63.54","46.99","81.92","111.53"],
    ["B"],
    "Using Volume = π∫y²dx: Apply the formula Volume = π∫y²dx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0492', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Hard', 'single_correct',
    [],
    ["70.95","118.56","86.80","138.12"],
    ["A"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0493', 'Mathematics', 'Class 11', 'applications of integrals', 'Area under curve', 'Hard', 'single_correct',
    [],
    ["92.56","157.50","183.72","82.28"],
    ["D"],
    "Using Volume = π∫y²dx: Apply the formula Volume = π∫y²dx with the given values.",
    ["Area under curve","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0494', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Easy', 'single_correct',
    [],
    ["25.27","37.03","27.06","16.06"],
    ["A"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0495', 'Mathematics', 'Class 11', 'applications of integrals', 'Area between curves', 'Medium', 'single_correct',
    [],
    ["93.78","158.14","126.18","162.33"],
    ["D"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area between curves","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0496', 'Mathematics', 'Class 11', 'applications of integrals', 'Area under curve', 'Medium', 'single_correct',
    [],
    ["5.57","8.60","5.90","9.70"],
    ["D"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area under curve","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0497', 'Mathematics', 'Class 11', 'applications of integrals', 'Area under curve', 'Medium', 'single_correct',
    [],
    ["44.82","69.34","53.39","62.99"],
    ["A"],
    "Using Volume = π∫y²dx: Apply the formula Volume = π∫y²dx with the given values.",
    ["Area under curve","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0498', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Easy', 'single_correct',
    [],
    ["78.67","61.48","76.05","156.47"],
    ["A"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0499', 'Mathematics', 'Class 11', 'applications of integrals', 'Area under curve', 'Easy', 'single_correct',
    [],
    ["98.75","91.34","96.75","55.12"],
    ["D"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Area under curve","class 11","mathematics"]
  );

  q('GEN-MAT-APPLICATIONSOFINTEGR-0500', 'Mathematics', 'Class 11', 'applications of integrals', 'Volume of revolution', 'Easy', 'single_correct',
    [],
    ["59.33","87.18","57.74","57.32"],
    ["A"],
    "Using Area between curves = ∫(y₁-y₂)dx: Apply the formula Area between curves = ∫(y₁-y₂)dx with the given values.",
    ["Volume of revolution","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0501', 'Mathematics', 'Class 11', 'permutations and combinations', 'Fundamental principle', 'Easy', 'single_correct',
    [],
    ["32.12","35.11","60.27","46.24"],
    ["A"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Fundamental principle","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0502', 'Mathematics', 'Class 11', 'permutations and combinations', 'Circular permutations', 'Easy', 'single_correct',
    [],
    ["96.71","102.57","88.76","187.42"],
    ["A"],
    "Using Derangements: !n = n!Σ(-1)ⁱ/i!: Apply the formula Derangements: !n = n!Σ(-1)ⁱ/i! with the given values.",
    ["Circular permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0503', 'Mathematics', 'Class 11', 'permutations and combinations', 'Fundamental principle', 'Easy', 'single_correct',
    [],
    ["5.51","5.28","10.75","7.81"],
    ["C"],
    "Using ⁿPᵣ = n!/(n-r)!: Apply the formula ⁿPᵣ = n!/(n-r)! with the given values.",
    ["Fundamental principle","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0504', 'Mathematics', 'Class 11', 'permutations and combinations', 'Permutations', 'Hard', 'single_correct',
    [],
    ["31.36","27.28","16.56","32.16"],
    ["C"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0505', 'Mathematics', 'Class 11', 'permutations and combinations', 'Combinations', 'Hard', 'single_correct',
    [],
    ["56.23","56.43","108.36","108.92"],
    ["A"],
    "Using ⁿCᵣ = n!/r!(n-r)!: Apply the formula ⁿCᵣ = n!/r!(n-r)! with the given values.",
    ["Combinations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0506', 'Mathematics', 'Class 11', 'permutations and combinations', 'Derangements', 'Easy', 'single_correct',
    [],
    ["73.51","57.24","116.61","141.45"],
    ["D"],
    "Using ⁿCᵣ = n!/r!(n-r)!: Apply the formula ⁿCᵣ = n!/r!(n-r)! with the given values.",
    ["Derangements","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0507', 'Mathematics', 'Class 11', 'permutations and combinations', 'Derangements', 'Hard', 'single_correct',
    [],
    ["36.48","55.38","36.72","61.47"],
    ["A"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Derangements","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0508', 'Mathematics', 'Class 11', 'permutations and combinations', 'Permutations', 'Medium', 'single_correct',
    [],
    ["11.20","8.22","21.80","11.69"],
    ["A"],
    "Using Derangements: !n = n!Σ(-1)ⁱ/i!: Apply the formula Derangements: !n = n!Σ(-1)ⁱ/i! with the given values.",
    ["Permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0509', 'Mathematics', 'Class 11', 'permutations and combinations', 'Fundamental principle', 'Hard', 'single_correct',
    [],
    ["35.15","59.54","58.99","19.09"],
    ["C"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Fundamental principle","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0510', 'Mathematics', 'Class 11', 'permutations and combinations', 'Permutations', 'Hard', 'single_correct',
    [],
    ["79.58","92.15","65.41","152.47"],
    ["A"],
    "Using ⁿCᵣ = n!/r!(n-r)!: Apply the formula ⁿCᵣ = n!/r!(n-r)! with the given values.",
    ["Permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0511', 'Mathematics', 'Class 11', 'permutations and combinations', 'Combinations', 'Hard', 'single_correct',
    [],
    ["79.04","84.05","45.52","69.52"],
    ["A"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Combinations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0512', 'Mathematics', 'Class 11', 'permutations and combinations', 'Fundamental principle', 'Medium', 'single_correct',
    [],
    ["77.39","88.71","58.75","89.83"],
    ["A"],
    "Using ⁿPᵣ = n!/(n-r)!: Apply the formula ⁿPᵣ = n!/(n-r)! with the given values.",
    ["Fundamental principle","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0513', 'Mathematics', 'Class 11', 'permutations and combinations', 'Combinations', 'Hard', 'single_correct',
    [],
    ["44.69","68.92","62.70","47.71"],
    ["B"],
    "Using ⁿCᵣ = n!/r!(n-r)!: Apply the formula ⁿCᵣ = n!/r!(n-r)! with the given values.",
    ["Combinations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0514', 'Mathematics', 'Class 11', 'permutations and combinations', 'Combinations', 'Medium', 'single_correct',
    [],
    ["87.60","142.10","69.36","103.97"],
    ["D"],
    "Using Derangements: !n = n!Σ(-1)ⁱ/i!: Apply the formula Derangements: !n = n!Σ(-1)ⁱ/i! with the given values.",
    ["Combinations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0515', 'Mathematics', 'Class 11', 'permutations and combinations', 'Circular permutations', 'Medium', 'single_correct',
    [],
    ["40.31","58.87","42.62","72.49"],
    ["D"],
    "Using ⁿPᵣ = n!/(n-r)!: Apply the formula ⁿPᵣ = n!/(n-r)! with the given values.",
    ["Circular permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0516', 'Mathematics', 'Class 11', 'permutations and combinations', 'Permutations', 'Medium', 'single_correct',
    [],
    ["4.88","4.78","7.38","5.00"],
    ["D"],
    "Using Derangements: !n = n!Σ(-1)ⁱ/i!: Apply the formula Derangements: !n = n!Σ(-1)ⁱ/i! with the given values.",
    ["Permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0517', 'Mathematics', 'Class 11', 'permutations and combinations', 'Fundamental principle', 'Hard', 'single_correct',
    [],
    ["78.72","43.18","114.31","87.62"],
    ["B"],
    "Using Derangements: !n = n!Σ(-1)ⁱ/i!: Apply the formula Derangements: !n = n!Σ(-1)ⁱ/i! with the given values.",
    ["Fundamental principle","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0518', 'Mathematics', 'Class 11', 'permutations and combinations', 'Combinations', 'Easy', 'single_correct',
    [],
    ["29.65","20.02","28.79","23.23"],
    ["B"],
    "Using Derangements: !n = n!Σ(-1)ⁱ/i!: Apply the formula Derangements: !n = n!Σ(-1)ⁱ/i! with the given values.",
    ["Combinations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0519', 'Mathematics', 'Class 11', 'permutations and combinations', 'Derangements', 'Medium', 'single_correct',
    [],
    ["57.53","76.89","67.76","55.68"],
    ["C"],
    "Using ⁿCᵣ = n!/r!(n-r)!: Apply the formula ⁿCᵣ = n!/r!(n-r)! with the given values.",
    ["Derangements","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0520', 'Mathematics', 'Class 11', 'permutations and combinations', 'Derangements', 'Easy', 'single_correct',
    [],
    ["35.78","24.98","37.74","26.18"],
    ["D"],
    "Using ⁿCᵣ = n!/r!(n-r)!: Apply the formula ⁿCᵣ = n!/r!(n-r)! with the given values.",
    ["Derangements","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0521', 'Mathematics', 'Class 11', 'permutations and combinations', 'Combinations', 'Easy', 'single_correct',
    [],
    ["37.68","56.10","52.49","42.90"],
    ["D"],
    "Using ⁿCᵣ = n!/r!(n-r)!: Apply the formula ⁿCᵣ = n!/r!(n-r)! with the given values.",
    ["Combinations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0522', 'Mathematics', 'Class 11', 'permutations and combinations', 'Circular permutations', 'Easy', 'single_correct',
    [],
    ["60.30","115.12","105.37","64.89"],
    ["B"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Circular permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0523', 'Mathematics', 'Class 11', 'permutations and combinations', 'Circular permutations', 'Medium', 'single_correct',
    [],
    ["15.34","23.21","21.43","9.73"],
    ["B"],
    "Using ⁿCᵣ = n!/r!(n-r)!: Apply the formula ⁿCᵣ = n!/r!(n-r)! with the given values.",
    ["Circular permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0524', 'Mathematics', 'Class 11', 'permutations and combinations', 'Fundamental principle', 'Medium', 'single_correct',
    [],
    ["11.98","15.33","22.51","12.87"],
    ["B"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Fundamental principle","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0525', 'Mathematics', 'Class 11', 'permutations and combinations', 'Circular permutations', 'Easy', 'single_correct',
    [],
    ["57.89","49.68","82.84","58.63"],
    ["B"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Circular permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0526', 'Mathematics', 'Class 11', 'permutations and combinations', 'Permutations', 'Hard', 'single_correct',
    [],
    ["90.00","128.61","63.98","64.67"],
    ["A"],
    "Using ⁿCᵣ = n!/r!(n-r)!: Apply the formula ⁿCᵣ = n!/r!(n-r)! with the given values.",
    ["Permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0527', 'Mathematics', 'Class 11', 'permutations and combinations', 'Combinations', 'Easy', 'single_correct',
    [],
    ["51.41","78.04","50.48","83.64"],
    ["B"],
    "Using Derangements: !n = n!Σ(-1)ⁱ/i!: Apply the formula Derangements: !n = n!Σ(-1)ⁱ/i! with the given values.",
    ["Combinations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0528', 'Mathematics', 'Class 11', 'permutations and combinations', 'Circular permutations', 'Hard', 'single_correct',
    [],
    ["31.98","18.87","58.74","18.57"],
    ["C"],
    "Using ⁿPᵣ = n!/(n-r)!: Apply the formula ⁿPᵣ = n!/(n-r)! with the given values.",
    ["Circular permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0529', 'Mathematics', 'Class 11', 'permutations and combinations', 'Circular permutations', 'Hard', 'single_correct',
    [],
    ["65.00","104.80","41.69","96.41"],
    ["B"],
    "Using Derangements: !n = n!Σ(-1)ⁱ/i!: Apply the formula Derangements: !n = n!Σ(-1)ⁱ/i! with the given values.",
    ["Circular permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0530', 'Mathematics', 'Class 11', 'permutations and combinations', 'Derangements', 'Hard', 'single_correct',
    [],
    ["3.04","3.77","1.58","3.07"],
    ["D"],
    "Using Derangements: !n = n!Σ(-1)ⁱ/i!: Apply the formula Derangements: !n = n!Σ(-1)ⁱ/i! with the given values.",
    ["Derangements","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0531', 'Mathematics', 'Class 11', 'permutations and combinations', 'Fundamental principle', 'Medium', 'single_correct',
    [],
    ["97.10","83.98","116.80","179.36"],
    ["B"],
    "Using Derangements: !n = n!Σ(-1)ⁱ/i!: Apply the formula Derangements: !n = n!Σ(-1)ⁱ/i! with the given values.",
    ["Fundamental principle","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0532', 'Mathematics', 'Class 11', 'permutations and combinations', 'Circular permutations', 'Easy', 'single_correct',
    [],
    ["64.33","86.21","94.57","39.91"],
    ["B"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Circular permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0533', 'Mathematics', 'Class 11', 'permutations and combinations', 'Derangements', 'Easy', 'single_correct',
    [],
    ["43.38","50.70","26.15","51.25"],
    ["C"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Derangements","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0534', 'Mathematics', 'Class 11', 'permutations and combinations', 'Permutations', 'Medium', 'single_correct',
    [],
    ["27.54","36.57","38.59","49.77"],
    ["D"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0535', 'Mathematics', 'Class 11', 'permutations and combinations', 'Derangements', 'Easy', 'single_correct',
    [],
    ["92.62","167.40","115.69","139.31"],
    ["B"],
    "Using ⁿPᵣ = n!/(n-r)!: Apply the formula ⁿPᵣ = n!/(n-r)! with the given values.",
    ["Derangements","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0536', 'Mathematics', 'Class 11', 'permutations and combinations', 'Combinations', 'Hard', 'single_correct',
    [],
    ["13.16","23.55","22.91","8.02"],
    ["B"],
    "Using Derangements: !n = n!Σ(-1)ⁱ/i!: Apply the formula Derangements: !n = n!Σ(-1)ⁱ/i! with the given values.",
    ["Combinations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0537', 'Mathematics', 'Class 11', 'permutations and combinations', 'Permutations', 'Hard', 'single_correct',
    [],
    ["83.68","50.87","163.24","150.05"],
    ["A"],
    "Using ⁿCᵣ = n!/r!(n-r)!: Apply the formula ⁿCᵣ = n!/r!(n-r)! with the given values.",
    ["Permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0538', 'Mathematics', 'Class 11', 'permutations and combinations', 'Permutations', 'Easy', 'single_correct',
    [],
    ["18.98","28.48","31.29","35.94"],
    ["D"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0539', 'Mathematics', 'Class 11', 'permutations and combinations', 'Derangements', 'Easy', 'single_correct',
    [],
    ["94.83","139.76","55.21","119.64"],
    ["C"],
    "Using ⁿCᵣ = n!/r!(n-r)!: Apply the formula ⁿCᵣ = n!/r!(n-r)! with the given values.",
    ["Derangements","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0540', 'Mathematics', 'Class 11', 'permutations and combinations', 'Combinations', 'Easy', 'single_correct',
    [],
    ["11.52","16.13","10.55","19.73"],
    ["C"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Combinations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0541', 'Mathematics', 'Class 11', 'permutations and combinations', 'Circular permutations', 'Medium', 'single_correct',
    [],
    ["65.20","94.04","127.23","88.41"],
    ["A"],
    "Using ⁿPᵣ = n!/(n-r)!: Apply the formula ⁿPᵣ = n!/(n-r)! with the given values.",
    ["Circular permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0542', 'Mathematics', 'Class 11', 'permutations and combinations', 'Circular permutations', 'Hard', 'single_correct',
    [],
    ["50.38","78.75","71.50","29.05"],
    ["A"],
    "Using Derangements: !n = n!Σ(-1)ⁱ/i!: Apply the formula Derangements: !n = n!Σ(-1)ⁱ/i! with the given values.",
    ["Circular permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0543', 'Mathematics', 'Class 11', 'permutations and combinations', 'Permutations', 'Medium', 'single_correct',
    [],
    ["84.29","84.14","95.94","42.85"],
    ["C"],
    "Using ⁿCᵣ = n!/r!(n-r)!: Apply the formula ⁿCᵣ = n!/r!(n-r)! with the given values.",
    ["Permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0544', 'Mathematics', 'Class 11', 'permutations and combinations', 'Permutations', 'Hard', 'single_correct',
    [],
    ["52.39","92.50","30.11","28.85"],
    ["C"],
    "Using ⁿPᵣ = n!/(n-r)!: Apply the formula ⁿPᵣ = n!/(n-r)! with the given values.",
    ["Permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0545', 'Mathematics', 'Class 11', 'permutations and combinations', 'Permutations', 'Medium', 'single_correct',
    [],
    ["28.36","27.83","37.10","27.35"],
    ["D"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Permutations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0546', 'Mathematics', 'Class 11', 'permutations and combinations', 'Fundamental principle', 'Medium', 'single_correct',
    [],
    ["80.70","55.47","134.70","92.97"],
    ["D"],
    "Using Derangements: !n = n!Σ(-1)ⁱ/i!: Apply the formula Derangements: !n = n!Σ(-1)ⁱ/i! with the given values.",
    ["Fundamental principle","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0547', 'Mathematics', 'Class 11', 'permutations and combinations', 'Derangements', 'Easy', 'single_correct',
    [],
    ["33.33","50.20","37.00","29.75"],
    ["D"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Derangements","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0548', 'Mathematics', 'Class 11', 'permutations and combinations', 'Combinations', 'Hard', 'single_correct',
    [],
    ["25.35","14.97","17.90","39.43"],
    ["C"],
    "Using ⁿPᵣ = n!/(n-r)!: Apply the formula ⁿPᵣ = n!/(n-r)! with the given values.",
    ["Combinations","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0549', 'Mathematics', 'Class 11', 'permutations and combinations', 'Derangements', 'Medium', 'single_correct',
    [],
    ["25.80","29.11","47.55","43.79"],
    ["A"],
    "Using Circular: (n-1)!: Apply the formula Circular: (n-1)! with the given values.",
    ["Derangements","class 11","mathematics"]
  );

  q('GEN-MAT-PERMUTATIONSANDCOMBI-0550', 'Mathematics', 'Class 11', 'permutations and combinations', 'Fundamental principle', 'Easy', 'single_correct',
    [],
    ["9.66","13.96","12.81","10.49"],
    ["A"],
    "Using ⁿCᵣ = n!/r!(n-r)!: Apply the formula ⁿCᵣ = n!/r!(n-r)! with the given values.",
    ["Fundamental principle","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0551', 'Mathematics', 'Class 11', 'differentiability', 'Chain rule', 'Medium', 'single_correct',
    [],
    ["71.53","42.16","134.08","113.88"],
    ["B"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Chain rule","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0552', 'Mathematics', 'Class 11', 'differentiability', 'Differentiability', 'Easy', 'single_correct',
    [],
    ["86.65","65.22","76.38","53.19"],
    ["D"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Differentiability","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0553', 'Mathematics', 'Class 11', 'differentiability', 'Parametric differentiation', 'Easy', 'single_correct',
    [],
    ["57.11","101.35","68.50","64.15"],
    ["D"],
    "Using d/dx f(g(x)) = f'(g(x))g'(x): Apply the formula d/dx f(g(x)) = f'(g(x))g'(x) with the given values.",
    ["Parametric differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0554', 'Mathematics', 'Class 11', 'differentiability', 'Parametric differentiation', 'Medium', 'single_correct',
    [],
    ["84.09","97.32","66.82","129.56"],
    ["C"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Parametric differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0555', 'Mathematics', 'Class 11', 'differentiability', 'Implicit differentiation', 'Medium', 'single_correct',
    [],
    ["93.47","155.10","92.56","59.49"],
    ["A"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Implicit differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0556', 'Mathematics', 'Class 11', 'differentiability', 'Differentiability', 'Hard', 'single_correct',
    [],
    ["81.96","116.15","129.32","157.34"],
    ["B"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Differentiability","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0557', 'Mathematics', 'Class 11', 'differentiability', 'Implicit differentiation', 'Medium', 'single_correct',
    [],
    ["80.50","114.13","136.35","148.37"],
    ["A"],
    "Using d/dx f(g(x)) = f'(g(x))g'(x): Apply the formula d/dx f(g(x)) = f'(g(x))g'(x) with the given values.",
    ["Implicit differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0558', 'Mathematics', 'Class 11', 'differentiability', 'Parametric differentiation', 'Hard', 'single_correct',
    [],
    ["96.82","99.57","120.93","94.76"],
    ["A"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Parametric differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0559', 'Mathematics', 'Class 11', 'differentiability', 'Continuity', 'Medium', 'single_correct',
    [],
    ["68.69","64.68","40.59","39.87"],
    ["D"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Continuity","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0560', 'Mathematics', 'Class 11', 'differentiability', 'Implicit differentiation', 'Easy', 'single_correct',
    [],
    ["97.23","103.62","156.00","176.52"],
    ["A"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Implicit differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0561', 'Mathematics', 'Class 11', 'differentiability', 'Chain rule', 'Medium', 'single_correct',
    [],
    ["98.94","63.88","66.42","74.28"],
    ["C"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Chain rule","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0562', 'Mathematics', 'Class 11', 'differentiability', 'Chain rule', 'Medium', 'single_correct',
    [],
    ["93.95","133.73","180.83","54.63"],
    ["D"],
    "Using d/dx f(g(x)) = f'(g(x))g'(x): Apply the formula d/dx f(g(x)) = f'(g(x))g'(x) with the given values.",
    ["Chain rule","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0563', 'Mathematics', 'Class 11', 'differentiability', 'Differentiability', 'Easy', 'single_correct',
    [],
    ["17.37","32.96","25.27","18.77"],
    ["B"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Differentiability","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0564', 'Mathematics', 'Class 11', 'differentiability', 'Parametric differentiation', 'Easy', 'single_correct',
    [],
    ["18.87","24.67","34.64","10.21"],
    ["C"],
    "Using d/dx f(g(x)) = f'(g(x))g'(x): Apply the formula d/dx f(g(x)) = f'(g(x))g'(x) with the given values.",
    ["Parametric differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0565', 'Mathematics', 'Class 11', 'differentiability', 'Implicit differentiation', 'Medium', 'single_correct',
    [],
    ["14.38","20.22","27.69","8.14"],
    ["A"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Implicit differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0566', 'Mathematics', 'Class 11', 'differentiability', 'Chain rule', 'Hard', 'single_correct',
    [],
    ["49.74","72.91","94.96","41.01"],
    ["D"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Chain rule","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0567', 'Mathematics', 'Class 11', 'differentiability', 'Chain rule', 'Medium', 'single_correct',
    [],
    ["49.59","71.34","76.49","81.97"],
    ["A"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Chain rule","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0568', 'Mathematics', 'Class 11', 'differentiability', 'Chain rule', 'Hard', 'single_correct',
    [],
    ["63.21","83.40","115.18","41.23"],
    ["B"],
    "Using d/dx f(g(x)) = f'(g(x))g'(x): Apply the formula d/dx f(g(x)) = f'(g(x))g'(x) with the given values.",
    ["Chain rule","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0569', 'Mathematics', 'Class 11', 'differentiability', 'Parametric differentiation', 'Hard', 'single_correct',
    [],
    ["94.48","58.61","153.96","69.36"],
    ["A"],
    "Using d/dx f(g(x)) = f'(g(x))g'(x): Apply the formula d/dx f(g(x)) = f'(g(x))g'(x) with the given values.",
    ["Parametric differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0570', 'Mathematics', 'Class 11', 'differentiability', 'Implicit differentiation', 'Medium', 'single_correct',
    [],
    ["17.27","30.00","14.27","19.91"],
    ["A"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Implicit differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0571', 'Mathematics', 'Class 11', 'differentiability', 'Continuity', 'Medium', 'single_correct',
    [],
    ["13.24","17.21","23.95","8.21"],
    ["D"],
    "Using d/dx f(g(x)) = f'(g(x))g'(x): Apply the formula d/dx f(g(x)) = f'(g(x))g'(x) with the given values.",
    ["Continuity","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0572', 'Mathematics', 'Class 11', 'differentiability', 'Parametric differentiation', 'Medium', 'single_correct',
    [],
    ["12.08","20.56","14.84","12.22"],
    ["D"],
    "Using d/dx f(g(x)) = f'(g(x))g'(x): Apply the formula d/dx f(g(x)) = f'(g(x))g'(x) with the given values.",
    ["Parametric differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0573', 'Mathematics', 'Class 11', 'differentiability', 'Chain rule', 'Medium', 'single_correct',
    [],
    ["81.27","158.17","134.27","122.41"],
    ["C"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Chain rule","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0574', 'Mathematics', 'Class 11', 'differentiability', 'Differentiability', 'Easy', 'single_correct',
    [],
    ["17.50","25.86","34.13","27.30"],
    ["A"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Differentiability","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0575', 'Mathematics', 'Class 11', 'differentiability', 'Chain rule', 'Easy', 'single_correct',
    [],
    ["63.44","44.42","57.73","107.56"],
    ["C"],
    "Using d/dx f(g(x)) = f'(g(x))g'(x): Apply the formula d/dx f(g(x)) = f'(g(x))g'(x) with the given values.",
    ["Chain rule","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0576', 'Mathematics', 'Class 11', 'differentiability', 'Implicit differentiation', 'Hard', 'single_correct',
    [],
    ["44.91","50.08","54.40","46.70"],
    ["B"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Implicit differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0577', 'Mathematics', 'Class 11', 'differentiability', 'Continuity', 'Easy', 'single_correct',
    [],
    ["48.66","47.56","83.28","82.50"],
    ["C"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Continuity","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0578', 'Mathematics', 'Class 11', 'differentiability', 'Chain rule', 'Easy', 'single_correct',
    [],
    ["87.54","122.22","118.48","48.35"],
    ["C"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Chain rule","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0579', 'Mathematics', 'Class 11', 'differentiability', 'Continuity', 'Easy', 'single_correct',
    [],
    ["95.97","115.89","114.67","171.96"],
    ["D"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Continuity","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0580', 'Mathematics', 'Class 11', 'differentiability', 'Continuity', 'Hard', 'single_correct',
    [],
    ["27.01","29.41","39.84","29.84"],
    ["D"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Continuity","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0581', 'Mathematics', 'Class 11', 'differentiability', 'Implicit differentiation', 'Easy', 'single_correct',
    [],
    ["72.68","39.69","64.59","116.40"],
    ["A"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Implicit differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0582', 'Mathematics', 'Class 11', 'differentiability', 'Implicit differentiation', 'Medium', 'single_correct',
    [],
    ["32.09","20.79","51.92","38.09"],
    ["D"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Implicit differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0583', 'Mathematics', 'Class 11', 'differentiability', 'Parametric differentiation', 'Hard', 'single_correct',
    [],
    ["50.50","25.82","54.04","30.95"],
    ["D"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Parametric differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0584', 'Mathematics', 'Class 11', 'differentiability', 'Continuity', 'Medium', 'single_correct',
    [],
    ["88.66","82.23","136.66","115.94"],
    ["D"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Continuity","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0585', 'Mathematics', 'Class 11', 'differentiability', 'Continuity', 'Easy', 'single_correct',
    [],
    ["57.97","51.67","32.88","33.01"],
    ["D"],
    "Using d/dx f(g(x)) = f'(g(x))g'(x): Apply the formula d/dx f(g(x)) = f'(g(x))g'(x) with the given values.",
    ["Continuity","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0586', 'Mathematics', 'Class 11', 'differentiability', 'Chain rule', 'Medium', 'single_correct',
    [],
    ["87.46","124.86","47.62","54.35"],
    ["D"],
    "Using d/dx f(g(x)) = f'(g(x))g'(x): Apply the formula d/dx f(g(x)) = f'(g(x))g'(x) with the given values.",
    ["Chain rule","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0587', 'Mathematics', 'Class 11', 'differentiability', 'Implicit differentiation', 'Medium', 'single_correct',
    [],
    ["45.17","71.47","69.70","53.71"],
    ["C"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Implicit differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0588', 'Mathematics', 'Class 11', 'differentiability', 'Implicit differentiation', 'Medium', 'single_correct',
    [],
    ["72.71","75.75","100.63","72.95"],
    ["C"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Implicit differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0589', 'Mathematics', 'Class 11', 'differentiability', 'Parametric differentiation', 'Medium', 'single_correct',
    [],
    ["61.84","114.00","95.01","92.90"],
    ["A"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Parametric differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0590', 'Mathematics', 'Class 11', 'differentiability', 'Differentiability', 'Medium', 'single_correct',
    [],
    ["65.69","60.08","74.36","55.65"],
    ["B"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Differentiability","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0591', 'Mathematics', 'Class 11', 'differentiability', 'Differentiability', 'Hard', 'single_correct',
    [],
    ["25.20","36.39","18.28","37.13"],
    ["A"],
    "Using d/dx f(g(x)) = f'(g(x))g'(x): Apply the formula d/dx f(g(x)) = f'(g(x))g'(x) with the given values.",
    ["Differentiability","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0592', 'Mathematics', 'Class 11', 'differentiability', 'Differentiability', 'Medium', 'single_correct',
    [],
    ["93.92","57.39","87.44","71.23"],
    ["A"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Differentiability","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0593', 'Mathematics', 'Class 11', 'differentiability', 'Implicit differentiation', 'Hard', 'single_correct',
    [],
    ["5.42","7.03","8.84","7.77"],
    ["A"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Implicit differentiation","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0594', 'Mathematics', 'Class 11', 'differentiability', 'Differentiability', 'Easy', 'single_correct',
    [],
    ["94.40","156.65","153.38","117.88"],
    ["B"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Differentiability","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0595', 'Mathematics', 'Class 11', 'differentiability', 'Differentiability', 'Medium', 'single_correct',
    [],
    ["11.68","10.71","7.96","16.45"],
    ["B"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Differentiability","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0596', 'Mathematics', 'Class 11', 'differentiability', 'Differentiability', 'Medium', 'single_correct',
    [],
    ["64.66","66.35","103.76","124.85"],
    ["B"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Differentiability","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0597', 'Mathematics', 'Class 11', 'differentiability', 'Differentiability', 'Easy', 'single_correct',
    [],
    ["15.72","19.69","10.12","24.64"],
    ["C"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Differentiability","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0598', 'Mathematics', 'Class 11', 'differentiability', 'Continuity', 'Easy', 'single_correct',
    [],
    ["9.21","5.41","10.19","13.69"],
    ["C"],
    "Using f'(x) = lim(h→0)(f(x+h)-f(x))/h: Apply the formula f'(x) = lim(h→0)(f(x+h)-f(x))/h with the given values.",
    ["Continuity","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0599', 'Mathematics', 'Class 11', 'differentiability', 'Continuity', 'Medium', 'single_correct',
    [],
    ["23.19","14.76","33.93","30.68"],
    ["D"],
    "Using d/dx f(g(x)) = f'(g(x))g'(x): Apply the formula d/dx f(g(x)) = f'(g(x))g'(x) with the given values.",
    ["Continuity","class 11","mathematics"]
  );

  q('GEN-MAT-DIFFERENTIABILITY-0600', 'Mathematics', 'Class 11', 'differentiability', 'Parametric differentiation', 'Hard', 'single_correct',
    [],
    ["42.94","48.93","25.71","61.81"],
    ["C"],
    "Using Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y): Apply the formula Implicit: dy/dx = - (∂F/∂x)/(∂F/∂y) with the given values.",
    ["Parametric differentiation","class 11","mathematics"]
  );

  });
window.__JEE_CLASS11_ADDITIONAL_MATHEMATICS__ = QS;
