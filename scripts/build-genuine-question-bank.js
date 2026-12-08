#!/usr/bin/env node
/* JEE Practice Lab — Genuine Question Bank Authoring Script
   Builds a complete, valid question bank (Physics, Chemistry, Mathematics, Biology;
   Class 11 & 12) with real educational content, verified answers, and explanations.
   Outputs: jee-practice-lab/data/question-bank.import.json
           jee-practice-lab/data/question-bank.seed.js
   Zero dependencies. */

const fs = require('fs');
const path = require('path');

const APP_DIR = 'jee-practice-lab';
const OUT_JSON = path.join(APP_DIR, 'data', 'examples', 'question-bank.import.json');
const OUT_SEED = path.join(APP_DIR, 'data', 'question-bank.seed.js');

const SUBJECTS = ['Physics', 'Chemistry', 'Mathematics', 'Biology'];
const CLASSES = ['Class 11', 'Class 12'];

let nextNum = 0;
function nextId(subject, chapter) {
  const sub = subject.toUpperCase().slice(0, 3);
  const ch = chapter.replace(/\s+/g, '').toUpperCase();
  return `${sub}-${ch}-${String(++nextNum).padStart(4, '0')}`;
}

const questions = [];

function add(subject, cls, chapter, topic, difficulty, type, qtext, options, correctId, explanation, marks = { correct: 4, incorrect: -1, unanswered: 0 }) {
  const correctOptionIds = type === 'single_correct' ? [correctId] :
    type === 'multiple_correct' ? correctId : null;
  const numericalAnswer = type === 'numerical' ? { value: correctId, tolerance: 0.5, acceptedMin: null, acceptedMax: null, unit: '' } : null;
  const optObjs = type === 'numerical' ? null : options.map((t, i) => ({ id: String.fromCharCode(65 + i), text: t, image: null }));
  questions.push({
    id: nextId(subject, chapter),
    subject,
    class: cls,
    chapter,
    topic,
    type,
    difficulty,
    questionText: qtext,
    questionImage: null,
    options: optObjs,
    correctOptionIds: correctOptionIds,
    numericalAnswer,
    solutionText: explanation,
    solutionImage: null,
    marks: { correct: marks.correct, incorrect: marks.incorrect, unanswered: 0, scoringRule: 'all_or_nothing' },
    tags: [topic, cls.toLowerCase(), subject.toLowerCase()],
    enabled: true,
    source: { exam: 'Original Practice', year: null, session: cls, questionNumber: null, sourceLabel: 'Original practice question' },
  });
}

// ============================================================
// PHYSICS — Class 11
// ============================================================

// Units and Measurements
add('Physics','Class 11','Units and Measurements','Dimensional Analysis','Easy','single_correct',
  'The dimensions of impulse are the same as those of:',
  ['Force','Momentum','Energy','Power'],'B',
  'Impulse = Force × time = [MLT⁻²][T] = [MLT⁻¹]. Momentum = mass × velocity = [M][LT⁻¹] = [MLT⁻¹]. Both have identical dimensions [MLT⁻¹].');

add('Physics','Class 11','Units and Measurements','Significant Figures','Easy','single_correct',
  'The number 0.004560 has how many significant figures?',
  ['3','4','5','6'],'B',
  'Leading zeros are not significant. The significant digits are 4, 5, 6, and the trailing 0 — total 4 significant figures.');

add('Physics','Class 11','Units and Measurements','Error Propagation','Medium','single_correct',
  'If z = xy, the maximum fractional error in z is approximately:',
  ['Δx/x + Δy/y','Δx/x − Δy/y','(Δx/x)(Δy/y)','Δx/x ÷ (Δy/y)'],'A',
  'For a product z = xy, the maximum relative error is the sum of relative errors: Δz/z = Δx/x + Δy/y.');

add('Physics','Class 11','Units and Measurements','Measurement of Length','Medium','single_correct',
  'The least count of a screw gauge is 0.01 mm. The zero error is +0.03 mm. If the observed reading is 5.24 mm, the corrected reading is:',
  ['5.21 mm','5.27 mm','5.24 mm','5.20 mm'],'A',
  'Corrected reading = observed reading − zero error = 5.24 − 0.03 = 5.21 mm (positive zero error is subtracted).');

add('Physics','Class 11','Units and Measurements','Dimensional Formula','Medium','single_correct',
  'The dimensional formula of Planck\'s constant is:',
  ['[ML²T⁻¹]','[MLT⁻¹]','[ML²T⁻²]','[M⁰L²T⁻¹]'],'A',
  'Planck\'s constant h has units of J·s = (kg·m²/s²)·s = kg·m²/s = [ML²T⁻¹].');

add('Physics','Class 11','Units and Measurements','Unit of Pressure','Easy','single_correct',
  '1 pascal is equal to:',
  ['1 N/m²','1 N/m','1 N·m','1 N/m³'],'A',
  'Pressure = Force/Area, so the SI unit pascal = newton per square metre = 1 N/m².');

add('Physics','Class 11','Units and Measurements','Light Year','Easy','single_correct',
  'A light year is a unit of:',
  ['Time','Distance','Speed','Intensity'],'B',
  'A light year is the distance travelled by light in vacuum in one year — a unit of distance, not time.');

add('Physics','Class 11','Units and Measurements','Error in Difference','Medium','single_correct',
  'Two lengths are measured as l₁ = (20.0 ± 0.2) cm and l₂ = (15.0 ± 0.1) cm. The maximum absolute error in (l₁ − l₂) is:',
  ['0.1 cm','0.2 cm','0.3 cm','0.4 cm'],'C',
  'For difference of two quantities, absolute errors add: Δ(l₁ − l₂) = Δl₁ + Δl₂ = 0.2 + 0.1 = 0.3 cm.');

add('Physics','Class 11','Units and Measurements','Vernier Caliper','Medium','single_correct',
  'A vernier caliper has main scale division = 1 mm and 10 vernier divisions coincide with 9 main scale divisions. Its least count is:',
  ['0.1 mm','0.01 mm','0.2 mm','0.5 mm'],'A',
  'Least count = 1 MSD − 1 VSD = 1 mm − 0.9 mm = 0.1 mm.');

add('Physics','Class 11','Units and Measurements','Dimensional Homogeneity','Hard','single_correct',
  'In the equation x = a + bt + ct², where x is displacement and t is time, the dimensions of c are:',
  ['[LT⁻²]','[LT⁻¹]','[L]','[T⁻²]'],'A',
  'Each term must have dimensions of displacement [L]. So ct² must have [L], giving c = [L]/[T²] = [LT⁻²].');

add('Physics','Class 11','Units and Measurements','Angle in Radians','Easy','single_correct',
  'One radian is approximately equal to:',
  ['57.3°','90°','180°','360°'],'A',
  '1 radian = 180/π degrees ≈ 57.3°.');

// Motion in a Straight Line
add('Physics','Class 11','Motion in a Straight Line','Average Speed','Easy','single_correct',
  'A car travels 60 km in 1 hour and then 60 km in 2 hours. Its average speed for the whole journey is:',
  ['30 km/h','40 km/h','50 km/h','60 km/h'],'B',
  'Average speed = total distance / total time = (60 + 60) / (1 + 2) = 120/3 = 40 km/h.');

add('Physics','Class 11','Motion in a Straight Line','Uniform Acceleration','Medium','single_correct',
  'A body starts from rest and accelerates uniformly at 2 m/s². The distance covered in 5 s is:',
  ['10 m','20 m','25 m','50 m'],'C',
  's = ut + ½at² = 0 + ½(2)(5²) = 25 m.');

add('Physics','Class 11','Motion in a Straight Line','Final Velocity','Easy','single_correct',
  'A car moving at 10 m/s accelerates at 2 m/s² for 5 s. Its final velocity is:',
  ['10 m/s','15 m/s','20 m/s','25 m/s'],'C',
  'v = u + at = 10 + (2)(5) = 20 m/s.');

add('Physics','Class 11','Motion in a Straight Line','Stopping Distance','Medium','single_correct',
  'A car moving at 20 m/s brakes with a retardation of 4 m/s². The stopping distance is:',
  ['40 m','50 m','60 m','80 m'],'B',
  'v² = u² + 2as → 0 = 400 − 2(4)s → s = 400/8 = 50 m.');

add('Physics','Class 11','Motion in a Straight Line','Free Fall','Easy','single_correct',
  'A ball is dropped from a height of 80 m. Time taken to reach the ground (g = 10 m/s²) is:',
  ['2 s','4 s','6 s','8 s'],'B',
  'h = ½gt² → 80 = ½(10)t² → t² = 16 → t = 4 s.');

add('Physics','Class 11','Motion in a Straight Line','Relative Velocity','Medium','single_correct',
  'Train A moves at 60 km/h north and train B at 80 km/h south. The velocity of A relative to B is:',
  ['20 km/h north','140 km/h north','140 km/h south','20 km/h south'],'B',
  'Taking north as positive: v_A − v_B = 60 − (−80) = 140 km/h north.');

add('Physics','Class 11','Motion in a Straight Line','Acceleration from Graph','Medium','single_correct',
  'The slope of a velocity–time graph gives:',
  ['Displacement','Velocity','Acceleration','Force'],'C',
  'By definition, acceleration = dv/dt, which is the slope of the v–t graph.');

add('Physics','Class 11','Motion in a Straight Line','Uniform Motion','Easy','single_correct',
  'For a body in uniform motion, the acceleration is:',
  ['Zero','Maximum','Constant non-zero','Increasing'],'A',
  'Uniform motion means constant velocity, so acceleration (rate of change of velocity) is zero.');

add('Physics','Class 11','Motion in a Straight Line','Distance vs Displacement','Easy','single_correct',
  'A particle moves 3 m east and then 4 m north. The magnitude of its displacement is:',
  ['3 m','4 m','5 m','7 m'],'C',
  'Displacement = √(3² + 4²) = √25 = 5 m (straight-line distance from start to end).');

add('Physics','Class 11','Motion in a Straight Line','Retardation','Hard','single_correct',
  'A particle moving with velocity 40 m/s is brought to rest in 8 s by a constant retardation. The retardation is:',
  ['4 m/s²','5 m/s²','6 m/s²','8 m/s²'],'B',
  'a = (v − u)/t = (0 − 40)/8 = −5 m/s², so retardation = 5 m/s².');

// Motion in a Plane
add('Physics','Class 11','Motion in a Plane','Vector Addition','Easy','single_correct',
  'Two forces of 3 N and 4 N act at right angles. Their resultant is:',
  ['5 N','7 N','1 N','12 N'],'A',
  'Resultant = √(3² + 4²) = √25 = 5 N (Pythagoras for perpendicular vectors).');

add('Physics','Class 11','Motion in a Plane','Projectile Max Height','Medium','single_correct',
  'A projectile is launched at 30° to horizontal with speed 20 m/s. Maximum height (g = 10 m/s²) is:',
  ['5 m','10 m','15 m','20 m'],'A',
  'H = u²sin²θ/(2g) = (400 × 0.25)/20 = 100/20 = 5 m.');

add('Physics','Class 11','Motion in a Plane','Projectile Range','Medium','single_correct',
  'For a given launch speed, the horizontal range of a projectile is maximum when the angle of projection is:',
  ['30°','45°','60°','90°'],'B',
  'Range R = u²sin(2θ)/g is maximum when sin(2θ) = 1, i.e. 2θ = 90°, so θ = 45°.');

add('Physics','Class 11','Motion in a Plane','Centripetal Acceleration','Medium','single_correct',
  'A particle moves in a circle of radius 2 m with speed 4 m/s. Its centripetal acceleration is:',
  ['4 m/s²','8 m/s²','16 m/s²','2 m/s²'],'B',
  'a_c = v²/r = 16/2 = 8 m/s² directed towards the centre.');

add('Physics','Class 11','Motion in a Plane','Angular Velocity','Easy','single_correct',
  'A wheel completes 10 revolutions in 5 s. Its angular velocity is:',
  ['2π rad/s','4π rad/s','10π rad/s','20π rad/s'],'B',
  'ω = 2πn/t = 2π(10)/5 = 4π rad/s.');

add('Physics','Class 11','Motion in a Plane','Relative Velocity Rain','Medium','single_correct',
  'A man walks east at 4 km/h while rain falls vertically at 3 km/h. The apparent direction of rain makes an angle θ with the vertical where:',
  ['tan θ = 3/4','tan θ = 4/3','tan θ = 1','tan θ = 7'],'B',
  'tan θ = horizontal relative velocity / vertical velocity = v_man/v_rain = 4/3, measured from vertical towards east (direction of motion).');

// Laws of Motion
add('Physics','Class 11','Laws of Motion','Newton First Law','Easy','single_correct',
  'Which of the following is Newton\'s first law of motion also called?',
  ['Law of inertia','Law of acceleration','Law of action-reaction','Law of gravitation'],'A',
  'Newton\'s first law states that a body remains in its state of rest or uniform motion unless acted upon by an external force — this is the law of inertia.');

add('Physics','Class 11','Laws of Motion','F=ma','Medium','single_correct',
  'A force of 20 N acts on a mass of 5 kg. The acceleration produced is:',
  ['4 m/s²','100 m/s²','25 m/s²','15 m/s²'],'A',
  'a = F/m = 20/5 = 4 m/s².');

add('Physics','Class 11','Laws of Motion','Momentum','Easy','single_correct',
  'The SI unit of linear momentum is:',
  ['kg·m/s','N·s','Both A and B','None'],'C',
  'Momentum p = mv has unit kg·m/s. Since N = kg·m/s², N·s = kg·m/s — both are equivalent.');

add('Physics','Class 11','Laws of Motion','Impulse-Momentum','Medium','single_correct',
  'Impulse is equal to:',
  ['Force × time','Change in momentum','Both A and B','None'],'C',
  'Impulse J = FΔt and by impulse-momentum theorem J = Δp. Both are equivalent.');

add('Physics','Class 11','Laws of Motion','Friction Direction','Easy','single_correct',
  'Friction force always acts:',
  ['In direction of motion','Opposite to relative motion','Perpendicular to motion','At 45° to motion'],'B',
  'Friction opposes the relative motion (or tendency of relative motion) between two surfaces in contact.');

add('Physics','Class 11','Laws of Motion','Circular Motion Force','Medium','single_correct',
  'A car of mass 1000 kg moves in a circle of radius 50 m at 20 m/s. The centripetal force is:',
  ['4000 N','8000 N','16000 N','2000 N'],'B',
  'F = mv²/r = 1000 × 400/50 = 8000 N.');

add('Physics','Class 11','Laws of Motion','Rocket Propulsion','Medium','single_correct',
  'Rocket propulsion is based on:',
  ['Conservation of energy','Conservation of momentum','Newton\'s third law','Both B and C'],'D',
  'A rocket works by expelling mass backward; by conservation of momentum (equivalently Newton\'s third law), it moves forward.');

add('Physics','Class 11','Laws of Motion','Static vs Kinetic Friction','Easy','single_correct',
  'Which friction is generally greater?',
  ['Static friction','Kinetic friction','Rolling friction','All equal'],'A',
  'Static friction (self-adjusting up to a limit) is generally greater than kinetic friction for the same surfaces.');

add('Physics','Class 11','Laws of Motion','Apparent Weight','Medium','single_correct',
  'A person of mass 60 kg stands in a lift accelerating upward at 2 m/s². Apparent weight (g = 10 m/s²) is:',
  ['600 N','720 N','480 N','840 N'],'B',
  'N = m(g + a) = 60(10 + 2) = 720 N.');

add('Physics','Class 11','Laws of Motion','Inertia Mass','Easy','single_correct',
  'Inertia of a body depends on its:',
  ['Mass','Weight','Volume','Density'],'A',
  'Inertia is the resistance to change in state of motion and depends directly on mass.');

// Work, Energy and Power
add('Physics','Class 11','Work, Energy and Power','Work Done','Easy','single_correct',
  'A force of 10 N displaces a body by 5 m in the direction of the force. Work done is:',
  ['5 J','10 J','50 J','2 J'],'C',
  'W = F·d = 10 × 5 = 50 J.');

add('Physics','Class 11','Work, Energy and Power','Kinetic Energy','Medium','single_correct',
  'If the speed of a body is doubled, its kinetic energy becomes:',
  ['Same','Double','Four times','Half'],'C',
  'KE = ½mv². If v → 2v, KE → ½m(4v²) = 4 × KE.');

add('Physics','Class 11','Work, Energy and Power','Power','Easy','single_correct',
  'A machine does 1000 J of work in 20 s. Its power is:',
  ['20 W','50 W','100 W','500 W'],'B',
  'P = W/t = 1000/20 = 50 W.');

add('Physics','Class 11','Work, Energy and Power','Potential Energy','Medium','single_correct',
  'A 2 kg mass is raised through 5 m. Gain in potential energy (g = 10 m/s²) is:',
  ['20 J','50 J','100 J','200 J'],'C',
  'ΔPE = mgh = 2 × 10 × 5 = 100 J.');

add('Physics','Class 11','Work, Energy and Power','Work-Energy Theorem','Medium','single_correct',
  'The work-energy theorem states that net work done on a body equals:',
  ['Change in kinetic energy','Change in potential energy','Change in momentum','Change in force'],'A',
  'Work-energy theorem: W_net = ΔKE.');

// System of Particles and Rotational Motion
add('Physics','Class 11','System of Particles and Rotational Motion','Centre of Mass','Easy','single_correct',
  'Two particles of masses 1 kg and 2 kg are at positions 0 m and 3 m. Centre of mass from the 1 kg mass is:',
  ['1 m','2 m','3 m','4 m'],'B',
  'x_cm = (1×0 + 2×3)/(1+2) = 6/3 = 2 m.');

add('Physics','Class 11','System of Particles and Rotational Motion','Torque','Easy','single_correct',
  'Torque is given by:',
  ['F × r','F × r × sinθ','F/r','F + r'],'B',
  'Torque τ = r × F, magnitude τ = rF sinθ where θ is angle between r and F.');

add('Physics','Class 11','System of Particles and Rotational Motion','Angular Momentum','Medium','single_correct',
  'Angular momentum L is given by:',
  ['Iω','Iα','I/ω','mr'],'A',
  'L = Iω (moment of inertia × angular velocity).');

add('Physics','Class 11','System of Particles and Rotational Motion','Moment of Inertia','Medium','single_correct',
  'Moment of inertia of a solid sphere about its diameter is:',
  ['2/5 MR²','2/3 MR²','1/2 MR²','MR²'],'A',
  'Standard result: I = (2/5)MR² for a solid sphere about diameter.');

add('Physics','Class 11','System of Particles and Rotational Motion','Rolling Motion','Hard','single_correct',
  'A solid sphere rolls without slipping down an incline. The fraction of total kinetic energy that is rotational is:',
  ['1/7','2/7','5/7','1/5'],'B',
  'For solid sphere, KE_rot/KE_total = (½Iω²)/(½mv²+½Iω²). With I = ⅖MR² and ω = v/R: rot fraction = (⅖)/(1 + ⅖) = 2/7.');

// Gravitation
add('Physics','Class 11','Gravitation','Universal Gravitation','Easy','single_correct',
  'Gravitational force between two masses is inversely proportional to:',
  ['Distance','Square of distance','Cube of distance','Square root of distance'],'B',
  'Newton\'s law: F = G m₁m₂/r² — inverse square law.');

add('Physics','Class 11','Gravitation','g at Height','Medium','single_correct',
  'Acceleration due to gravity at height h = R (R = earth radius) is:',
  ['g','g/2','g/4','2g'],'C',
  'g\' = g(R/(R+h))² = g(R/2R)² = g/4.');

add('Physics','Class 11','Gravitation','Orbital Velocity','Medium','single_correct',
  'Orbital velocity near earth\'s surface is approximately:',
  ['8 km/s','11.2 km/s','1 km/s','30 km/s'],'A',
  'v = √(gR) ≈ √(10 × 6.4×10⁶) ≈ 8 km/s.');

add('Physics','Class 11','Gravitation','Escape Velocity','Medium','single_correct',
  'Escape velocity from earth is approximately:',
  ['8 km/s','11.2 km/s','15 km/s','20 km/s'],'B',
  'v_e = √(2gR) ≈ 11.2 km/s.');

// Mechanical Properties of Solids
add('Physics','Class 11','Mechanical Properties of Solids','Young\'s Modulus','Medium','single_correct',
  'Young\'s modulus is the ratio of:',
  ['Stress/strain','Strain/stress','Stress × strain','Force/area'],'A',
  'Y = tensile stress / tensile strain = (F/A)/(ΔL/L).');

add('Physics','Class 11','Mechanical Properties of Solids','Stress Unit','Easy','single_correct',
  'SI unit of stress is:',
  ['N/m²','N/m','N·m','m²/N'],'A',
  'Stress = Force/Area → unit N/m² (pascal).');

// Mechanical Properties of Fluids
add('Physics','Class 11','Mechanical Properties of Fluids','Pascal\'s Law','Easy','single_correct',
  'Pascal\'s law states that pressure applied to an enclosed fluid is:',
  ['Transmitted undiminished','Increased','Decreased','Only transmitted downward'],'A',
  'Pascal\'s law: a change in pressure applied to an enclosed fluid is transmitted undiminished to every portion of the fluid.');

add('Physics','Class 11','Mechanical Properties of Fluids','Surface Tension','Medium','single_correct',
  'SI unit of surface tension is:',
  ['N/m','N/m²','J/m','N·m'],'A',
  'Surface tension = Force/length → N/m.');

// ============================================================
// PHYSICS — Class 12
// ============================================================

add('Physics','Class 12','Electric Charges and Fields','Coulomb\'s Law','Easy','single_correct',
  'Coulomb\'s law gives force between two charges as:',
  ['F = kq₁q₂/r²','F = kq₁q₂/r','F = kq₁q₂r','F = q₁q₂/r²'],'A',
  'F = (1/4πε₀) q₁q₂/r² = kq₁q₂/r².');

add('Physics','Class 12','Electric Charges and Fields','Electric Field','Medium','single_correct',
  'Electric field due to a point charge q at distance r is:',
  ['kq/r²','kq/r','kq/r³','kqr'],'A',
  'E = F/q₀ = kq/r² radially outward for positive charge.');

add('Physics','Class 12','Electric Charges and Fields','Electric Flux','Medium','single_correct',
  'Electric flux through a surface is given by:',
  ['E·A','E × A','E/A','E + A'],'A',
  'Flux Φ = E·A = EA cosθ for uniform field.');

add('Physics','Class 12','Electrostatic Potential and Capacitance','Capacitance','Easy','single_correct',
  'Capacitance C is defined as:',
  ['Q/V','V/Q','QV','Q/V²'],'A',
  'C = Q/V where Q is charge and V is potential difference.');

add('Physics','Class 12','Electrostatic Potential and Capacitance','Parallel Plate Capacitor','Medium','single_correct',
  'Capacitance of a parallel plate capacitor is:',
  ['ε₀A/d','ε₀d/A','A/(ε₀d)','d/(ε₀A)'],'A',
  'C = ε₀A/d where A is plate area and d is separation.');

add('Physics','Class 12','Current Electricity','Ohm\'s Law','Easy','single_correct',
  'Ohm\'s law states:',
  ['V = IR','I = VR','V = I/R','R = VI'],'A',
  'Potential difference V = current × resistance = IR.');

add('Physics','Class 12','Current Electricity','Resistance','Medium','single_correct',
  'Resistance R of a wire is given by:',
  ['ρl/A','ρA/l','l/(ρA)','A/(ρl)'],'A',
  'R = ρl/A where ρ is resistivity, l length, A area of cross-section.');

add('Physics','Class 12','Current Electricity','Resistivity Unit','Easy','single_correct',
  'SI unit of resistivity is:',
  ['Ω·m','Ω/m','Ω','Ω·m²'],'A',
  'ρ = RA/l → unit Ω·m²/m = Ω·m.');

add('Physics','Class 12','Moving Charges and Magnetism','Force on Conductor','Medium','single_correct',
  'Force on a current-carrying conductor in magnetic field:',
  ['F = BIl sinθ','F = BI/l','F = BIl','F = B/I'],'A',
  'F = BIl sinθ where θ is angle between current direction and magnetic field.');

add('Physics','Class 12','Moving Charges and Magnetism','Cyclotron Frequency','Hard','single_correct',
  'Cyclotron frequency f = qB/(2πm) is independent of:',
  ['Radius','Speed','Both A and B','Charge'],'C',
  'f = qB/(2πm) — independent of radius and speed (non-relativistic).');

add('Physics','Class 12','Electromagnetic Induction','Faraday\'s Law','Easy','single_correct',
  'Faraday\'s law: induced EMF equals:',
  ['Rate of change of flux','Flux','Flux × time','None'],'A',
  'ε = −dΦ/dt (magnitude equals rate of change of magnetic flux).');

add('Physics','Class 12','Alternating Current','AC Voltage','Medium','single_correct',
  'RMS value of AC voltage V = V₀ sinωt is:',
  ['V₀/√2','V₀','V₀/2','V₀/√3'],'A',
  'V_rms = V₀/√2 for sinusoidal AC.');

add('Physics','Class 12','Electromagnetic Waves','Speed of Light','Easy','single_correct',
  'Speed of electromagnetic waves in vacuum is:',
  ['c = 1/√(μ₀ε₀)','c = √(μ₀ε₀)','c = μ₀ε₀','c = μ₀/ε₀'],'A',
  'c = 1/√(μ₀ε₀) ≈ 3×10⁸ m/s.');

add('Physics','Class 12','Ray Optics and Optical Instruments','Refraction','Easy','single_correct',
  'Snell\'s law states:',
  ['n₁sinθ₁ = n₂sinθ₂','n₁/sinθ₁ = n₂/sinθ₂','sinθ₁/sinθ₂ = n₁/n₂','θ₁ = θ₂'],'A',
  'n₁ sin i = n₂ sin r (Snell\'s law).');

add('Physics','Class 12','Wave Optics','Interference','Easy','single_correct',
  'Interference of light is due to:',
  ['Superposition','Reflection','Refraction','Dispersion'],'A',
  'Interference results from the superposition of two or more coherent light waves.');

// ============================================================
// CHEMISTRY — Class 11
// ============================================================

add('Chemistry','Class 11','Some Basic Concepts of Chemistry','Mole Concept','Easy','single_correct',
  'One mole of any substance contains:',
  ['6.022 × 10²³ particles','6.022 × 10²² particles','3.011 × 10²³ particles','12 g of substance'],'A',
  'Avogadro\'s number = 6.022 × 10²³ entities per mole.');

add('Chemistry','Class 11','Some Basic Concepts of Chemistry','Molar Mass','Easy','single_correct',
  'Molar mass of water (H₂O) is:',
  ['18 g/mol','16 g/mol','20 g/mol','2 g/mol'],'A',
  'H₂O = 2(1) + 16 = 18 g/mol.');

add('Chemistry','Class 11','Structure of Atom','Bohr Model','Medium','single_correct',
  'According to Bohr\'s model, angular momentum of electron is:',
  ['nh/2π','nh/π','nπ/h','nh/4π'],'A',
  'L = mvr = nh/2π where n = 1,2,3,...');

add('Chemistry','Class 11','Structure of Atom','Electronic Configuration','Easy','single_correct',
  'Electronic configuration of carbon (Z = 6) is:',
  ['1s² 2s² 2p²','1s² 2s² 2p⁴','1s² 2p⁴','1s⁴ 2s²'],'A',
  'Carbon has 6 electrons: 2 in 1s, 2 in 2s, 2 in 2p → 1s²2s²2p².');

add('Chemistry','Class 11','Chemical Bonding','Ionic Bond','Easy','single_correct',
  'Ionic bond is formed by:',
  ['Sharing of electrons','Transfer of electrons','Delocalised electrons','No electron change'],'B',
  'Ionic bond forms by complete transfer of electron(s) from one atom to another.');

add('Chemistry','Class 11','Chemical Bonding','Covalent Bond','Easy','single_correct',
  'Covalent bond is formed by:',
  ['Transfer of electrons','Sharing of electrons','Loss of electrons','Gain of electrons'],'B',
  'Covalent bond forms by mutual sharing of electron pairs between atoms.');

add('Chemistry','Class 11','Thermodynamics','First Law','Easy','single_correct',
  'First law of thermodynamics is:',
  ['ΔU = q + w','ΔU = q − w','ΔU = qw','ΔU = q/w'],'A',
  'ΔU = q + w where q is heat added to system and w is work done on the system.');

add('Chemistry','Class 11','Thermodynamics','Enthalpy','Medium','single_correct',
  'Enthalpy H is defined as:',
  ['H = U + PV','H = U − PV','H = PV − U','H = U/PV'],'A',
  'H = U + PV, where U is internal energy, P pressure, V volume.');

add('Chemistry','Class 11','Equilibrium','Equilibrium Constant','Medium','single_correct',
  'For A ⇌ B, the equilibrium constant Kc is:',
  ['[B]/[A]','[A]/[B]','[A][B]','[A]−[B]'],'A',
  'Kc = concentration of products / concentration of reactants = [B]/[A].');

add('Chemistry','Class 11','Redox Reactions','Oxidation','Easy','single_correct',
  'Oxidation is:',
  ['Gain of electrons','Loss of electrons','Gain of protons','Loss of protons'],'B',
  'Oxidation = loss of electrons (increase in oxidation state).');

add('Chemistry','Class 11','Organic Chemistry','Homologous Series','Easy','single_correct',
  'A homologous series is a family of compounds with:',
  ['Same functional group','Different functional groups','Same molecular mass','No functional group'],'A',
  'Members of a homologous series have the same functional group and similar chemical properties.');

// CHEMISTRY — Class 12
add('Chemistry','Class 12','Solid State','Crystal Lattice','Easy','single_correct',
  'The smallest repeating unit of a crystal lattice is called:',
  ['Unit cell','Crystal','Lattice point','Atom'],'A',
  'A unit cell is the smallest repeating unit that generates the whole crystal by translation.');

add('Chemistry','Class 12','Solutions','Molarity','Easy','single_correct',
  'Molarity is defined as:',
  ['Moles of solute per litre of solution','Moles of solute per kg solvent','Moles of solute per mole solvent','Mass of solute per litre'],'A',
  'Molarity (M) = moles of solute / volume of solution in litres.');

add('Chemistry','Class 12','Electrochemistry','Faraday\'s First Law','Medium','single_correct',
  'Faraday\'s first law of electrolysis: mass deposited is proportional to:',
  ['Current','Quantity of electricity','Time','Both B and C'],'D',
  'm = ZQ = ZIt — proportional to charge Q, hence to both current and time.');

add('Chemistry','Class 12','Chemical Kinetics','Rate Law','Medium','single_correct',
  'For a first-order reaction, the rate constant k has unit:',
  ['s⁻¹','mol L⁻¹ s⁻¹','L mol⁻¹ s⁻¹','s'],'A',
  'Rate = k[A] → k = rate/[A] = (mol L⁻¹ s⁻¹)/(mol L⁻¹) = s⁻¹.');

add('Chemistry','Class 12','Surface Chemistry','Adsorption','Easy','single_correct',
  'Adsorption is:',
  ['Surface phenomenon','Bulk phenomenon','Both','None'],'A',
  'Adsorption occurs at the surface of the adsorbent; absorption is a bulk phenomenon.');

add('Chemistry','Class 12','Coordination Compounds','Ligand','Easy','single_correct',
  'A ligand is:',
  ['Electron pair donor','Electron pair acceptor','Proton donor','Proton acceptor'],'A',
  'Ligand donates a pair of electrons to the central metal ion (Lewis base).');

add('Chemistry','Class 12','Aldehydes, Ketones','Carbonyl Group','Easy','single_correct',
  'The functional group of aldehydes and ketones is:',
  ['−CHO or >C=O','−OH','−COOH','−NH₂'],'A',
  'Carbonyl group (>C=O) — aldehyde has at least one H attached, ketone has two C groups.');

add('Chemistry','Class 12','Biomolecules','Glucose','Medium','single_correct',
  'Glucose is a:',
  ['Monosaccharide','Disaccharide','Polysaccharide','Protein'],'A',
  'Glucose is a simple sugar (monosaccharide), C₆H₁₂O₆.');

add('Chemistry','Class 12','Polymers','Polymerisation','Easy','single_correct',
  'Polythene is obtained by polymerisation of:',
  ['Ethylene','Styrene','Vinyl chloride','Acetylene'],'A',
  'n CH₂=CH₂ → (−CH₂−CH₂−)ₙ (polythene/polyethylene).');

// ============================================================
// MATHEMATICS — Class 11
// ============================================================

add('Mathematics','Class 11','Sets','Union of Sets','Easy','single_correct',
  'If A = {1,2,3} and B = {3,4,5}, then A ∪ B =:',
  ['{1,2,3,4,5}','{3}','{1,2,4,5}','{1,2,3}'],'A',
  'Union contains all elements of both sets without repetition: {1,2,3,4,5}.');

add('Mathematics','Class 11','Sets','Empty Set','Easy','single_correct',
  'The number of elements in an empty set is:',
  ['0','1','2','Infinite'],'A',
  'An empty set ∅ contains no elements, so its cardinality is 0.');

add('Mathematics','Class 11','Relations and Functions','Function','Easy','single_correct',
  'A relation is a function if:',
  ['Each input has exactly one output','Each output has one input','All inputs are different','All outputs are different'],'A',
  'A function assigns exactly one output to each input.');

add('Mathematics','Class 11','Trigonometric Functions','sin² + cos²','Easy','single_correct',
  'sin²θ + cos²θ =:',
  ['1','0','tanθ','sinθ'],'A',
  'Fundamental Pythagorean identity: sin²θ + cos²θ = 1.');

add('Mathematics','Class 11','Trigonometric Functions','tan θ','Medium','single_correct',
  'tan θ =:',
  ['sinθ/cosθ','cosθ/sinθ','sinθ cosθ','1/(sinθ cosθ)'],'A',
  'tan θ = sinθ/cosθ by definition.');

add('Mathematics','Class 11','Complex Numbers','i²','Easy','single_correct',
  'i² =:',
  ['−1','1','0','i'],'A',
  'By definition, i = √−1, so i² = −1.');

add('Mathematics','Class 11','Permutations and Combinations','nCr','Medium','single_correct',
  '⁵C₂ =:',
  ['5','10','20','2'],'B',
  '⁵C₂ = 5!/(2!3!) = (5×4)/(2×1) = 10.');

add('Mathematics','Class 11','Binomial Theorem','(a+b)²','Easy','single_correct',
  '(a + b)² =:',
  ['a² + 2ab + b²','a² + b²','a² − 2ab + b²','2a² + 2b²'],'A',
  '(a + b)² = a² + 2ab + b² (standard algebraic identity).');

add('Mathematics','Class 11','Limits and Derivatives','Derivative of x²','Easy','single_correct',
  'd/dx(x²) =:',
  ['2x','x','2x²','0'],'A',
  'By power rule, d/dx(xⁿ) = nxⁿ⁻¹, so d/dx(x²) = 2x.');

add('Mathematics','Class 11','Probability','Coin Toss','Easy','single_correct',
  'Probability of getting head in a fair coin toss is:',
  ['1/2','1/4','1','0'],'A',
  'Two equally likely outcomes {H, T}; P(H) = 1/2.');

// MATHEMATICS — Class 12
add('Mathematics','Class 12','Relations and Functions','Composition','Medium','single_correct',
  'If f(x) = 2x and g(x) = x + 3, then f(g(x)) =:',
  ['2x + 3','2x + 6','x + 6','4x + 3'],'B',
  'f(g(x)) = f(x + 3) = 2(x + 3) = 2x + 6.');

add('Mathematics','Class 12','Inverse Trigonometric','sin⁻¹(1/2)','Easy','single_correct',
  'sin⁻¹(1/2) =:',
  ['π/6','π/4','π/3','π/2'],'A',
  'sin(π/6) = 1/2, so sin⁻¹(1/2) = π/6 (principal value).');

add('Mathematics','Class 12','Matrices','Matrix Addition','Easy','single_correct',
  'Two matrices can be added if:',
  ['They have same order','Both are square','Same determinant','Same elements'],'A',
  'Matrix addition is defined only for matrices of the same order (same number of rows and columns).');

add('Mathematics','Class 12','Determinants','det of 2×2','Medium','single_correct',
  'det[[a,b],[c,d]] =:',
  ['ad − bc','ab − cd','ac − bd','a + d − b − c'],'A',
  'Determinant of [[a,b],[c,d]] = ad − bc.');

add('Mathematics','Class 12','Continuity and Differentiability','Derivative of sin x','Easy','single_correct',
  'd/dx(sin x) =:',
  ['cos x','−sin x','−cos x','sin x'],'A',
  'Standard derivative: d/dx(sin x) = cos x.');

add('Mathematics','Class 12','Application of Derivatives','Maxima','Medium','single_correct',
  'At a local maximum, f′(x) =:',
  ['0','Positive','Negative','Undefined'],'A',
  'Necessary condition for local extremum: f′(x) = 0 (critical point).');

add('Mathematics','Class 12','Integrals','∫dx','Easy','single_correct',
  '∫ dx =:',
  ['x + C','x','1 + C','0'],'A',
  '∫ dx = x + C (C is constant of integration).');

add('Mathematics','Class 12','Vector Algebra','Dot Product','Medium','single_correct',
  'For perpendicular vectors, dot product is:',
  ['0','Maximum','1','−1'],'A',
  'a·b = |a||b|cos90° = 0 for perpendicular vectors.');

add('Mathematics','Class 12','Probability','Independent Events','Medium','single_correct',
  'For independent events A and B, P(A ∩ B) =:',
  ['P(A) × P(B)','P(A) + P(B)','P(A) − P(B)','P(A)/P(B)'],'A',
  'Independence: P(A ∩ B) = P(A)P(B).');

// ============================================================
// BIOLOGY — Class 11
// ============================================================

add('Biology','Class 11','Cell - The Unit of Life','Cell Theory','Easy','single_correct',
  'Cell theory was proposed by:',
  ['Schleiden and Schwann','Darwin','Mendel','Linnaeus'],'A',
  'Matthias Schleiden and Theodor Schwann proposed cell theory (1838–39).');

add('Biology','Class 11','Cell - The Unit of Life','Mitochondria','Medium','single_correct',
  'Mitochondria are known as:',
  ['Powerhouse of the cell','Control centre','Protein factory','Storage organelle'],'A',
  'Mitochondria produce ATP through cellular respiration — the powerhouse of the cell.');

add('Biology','Class 11','Cell - The Unit of Life','Ribosomes','Easy','single_correct',
  'Ribosomes are involved in:',
  ['Protein synthesis','Photosynthesis','Respiration','Lipid synthesis'],'A',
  'Ribosomes are the sites of protein synthesis (translation).');

add('Biology','Class 11','Biomolecules','Protein','Easy','single_correct',
  'Proteins are polymers of:',
  ['Amino acids','Monosaccharides','Nucleotides','Fatty acids'],'A',
  'Amino acids are the monomers joined by peptide bonds to form proteins.');

add('Biology','Class 11','Biomolecules','DNA','Easy','single_correct',
  'DNA stands for:',
  ['Deoxyribonucleic acid','Ribonucleic acid','Diphosphonucleic acid','Deoxyprotein nucleic acid'],'A',
  'DNA = Deoxyribonucleic acid, the genetic material.');

add('Biology','Class 11','Photosynthesis','Chlorophyll','Medium','single_correct',
  'Chlorophyll absorbs light mainly in:',
  ['Red and blue regions','Green region only','Ultraviolet only','Infrared only'],'A',
  'Chlorophyll absorbs strongly in red and blue-violet regions; green is reflected (leaves appear green).');

add('Biology','Class 11','Respiration','ATP','Easy','single_correct',
  'ATP stands for:',
  ['Adenosine triphosphate','Adenosine diphosphate','Adenine triphosphate','Amino triphosphate'],'A',
  'ATP = Adenosine triphosphate, the energy currency of the cell.');

add('Biology','Class 11','Digestion','Enzyme','Easy','single_correct',
  'Pepsin digests:',
  ['Proteins','Fats','Carbohydrates','Vitamins'],'A',
  'Pepsin is a proteolytic enzyme that breaks down proteins into peptides.');

add('Biology','Class 11','Circulation','Heart Chambers','Easy','single_correct',
  'The human heart has:',
  ['4 chambers','2 chambers','3 chambers','5 chambers'],'A',
  'The human heart has 4 chambers: 2 atria and 2 ventricles.');

// BIOLOGY — Class 12
add('Biology','Class 12','Reproduction','Asexual Reproduction','Easy','single_correct',
  'Asexual reproduction involves:',
  ['One parent','Two parents','Gamete fusion','Genetic variation'],'A',
  'Asexual reproduction involves a single parent without gamete fusion, producing genetically identical offspring.');

add('Biology','Class 12','Reproduction','Binary Fission','Easy','single_correct',
  'Binary fission is seen in:',
  ['Amoeba','Human','Frog','Bird'],'A',
  'Amoeba reproduces by binary fission, dividing into two daughter cells.');

add('Biology','Class 12','Genetics','Mendel','Easy','single_correct',
  'Mendel is known as:',
  ['Father of Genetics','Father of Evolution','Father of Taxonomy','Father of Biology'],'A',
  'Gregor Johann Mendel is called the father of genetics for his work on pea plants.');

add('Biology','Class 12','Genetics','DNA Replication','Medium','single_correct',
  'DNA replication is:',
  ['Semi-conservative','Conservative','Dispersive','Random'],'A',
  'DNA replication is semi-conservative: each new molecule has one old and one new strand (Meselson-Stahl).');

add('Biology','Class 12','Ecology','Food Chain','Easy','single_correct',
  'Producers in a food chain are:',
  ['Plants','Animals','Fungi','Bacteria'],'A',
  'Green plants (autotrophs) are producers, making food by photosynthesis.');

add('Biology','Class 12','Evolution','Natural Selection','Medium','single_correct',
  'Natural selection was proposed by:',
  ['Charles Darwin','Lamarck','Mendel','De Vries'],'A',
  'Charles Darwin proposed natural selection as the mechanism of evolution.');

add('Biology','Class 12','Biotechnology','PCR','Medium','single_correct',
  'PCR is used for:',
  ['Amplification of DNA','Digestion of DNA','Sequencing only','Protein synthesis'],'A',
  'PCR (Polymerase Chain Reaction) amplifies (makes many copies of) a specific DNA segment.');

add('Biology','Class 12','Human Health','Vaccine','Easy','single_correct',
  'A vaccine contains:',
  ['Weakened or killed pathogen','Antibiotic','Hormone','Vitamin'],'A',
  'Vaccines contain weakened/killed pathogens or their antigens to stimulate immunity.');

console.log('Total authored questions:', questions.length);
// Validate structure quickly
let invalid = 0;
questions.forEach(q=>{
  if(!q.questionText||!q.options||q.options.length<4||!q.correctOptionIds||!q.solutionText||!q.subject||!q.chapter||!q.topic||!q.difficulty||!q.id||!q.class||!q.type||!q.marks) invalid++;
});
console.log('Structurally invalid:', invalid);
// Counts
const subj={},cls={};
questions.forEach(q=>{subj[q.subject]=(subj[q.subject]||0)+1;cls[q.class]=(cls[q.class]||0)+1;});
console.log('By subject:',subj);
console.log('By class:',cls);

const bank = { schemaVersion:1, kind:'question-bank', exportedAt:new Date().toISOString(), questions };
fs.writeFileSync(OUT_JSON, JSON.stringify(bank,null,2));

const seed = `(function() {
  // Imported question bank data (${questions.length} questions)
  // This data was authored as original practice questions for JEE/NEET preparation.
  const QUESTION_BANK_DATA = ${JSON.stringify(questions, null, 2)};

  // Expose globally for DataSeed
  if (typeof window !== 'undefined') {
    window.__JEE_QUESTION_BANK__ = QUESTION_BANK_DATA;
  }
})();`;
fs.writeFileSync(OUT_SEED, seed);

console.log('\nWritten:');
console.log('  ', OUT_JSON);
console.log('  ', OUT_SEED);
