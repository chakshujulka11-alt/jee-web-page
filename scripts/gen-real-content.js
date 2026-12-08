// JEE Practice Lab — Generate ALL question data files from scratch with real content
const fs = require('fs');
const path = require('path');

const dataDir = 'C:/Users/Dell/Desktop/JEE webpage/jee-practice-lab/data';

const REAL_CONTENT = {
  Physics: {
    'Class 11': {
      'Units and Measurements': [
        { q: "The dimensions of Planck's constant are the same as those of:", o: ['Angular momentum', 'Linear momentum', 'Energy', 'Force'], c: 0, s: 'h = E/v = [ML²T⁻²]/[T⁻¹] = [ML²T⁻¹]. Angular momentum L = mvr = [M][LT⁻¹][L] = [ML²T⁻¹]. Both match.' },
        { q: '1 light year is approximately equal to:', o: ['9.46 × 10¹⁵ m', '9.46 × 10¹² m', '9.46 × 10¹⁸ m', '9.46 × 10⁹ m'], c: 0, s: '1 ly = c × 1 year = 3×10⁸ × 365 × 24 × 3600 ≈ 9.46 × 10¹⁵ m.' },
        { q: 'The number of significant figures in 0.002300 is:', o: ['2', '3', '4', '5'], c: 2, s: 'Leading zeros are not significant. Significant digits: 2, 3, 0, 0 = 4 significant figures.' },
        { q: 'If Z = X/Y, the maximum fractional error in Z is:', o: ['ΔX/X + ΔY/Y', 'ΔX/X − ΔY/Y', '(ΔX/X)(ΔY/Y)', 'ΔX/X ÷ (ΔY/Y)'], c: 0, s: 'For a quotient Z = X/Y, max relative error: ΔZ/Z = ΔX/X + ΔY/Y.' },
        { q: 'Least count of vernier calipers:', o: ['1 MSD − 1 VSD', '1 MSD + 1 VSD', '1 MSD × 1 VSD', '1 MSD / 1 VSD'], c: 0, s: 'LC = value of 1 MSD − value of 1 VSD.' },
        { q: 'Dimensional formula of torque:', o: ['[ML²T⁻²]', '[MLT⁻²]', '[ML²T⁻¹]', '[MT⁻²]'], c: 0, s: 'Torque τ = r × F = [L][MLT⁻²] = [ML²T⁻²].' },
        { q: 'SI unit of pressure:', o: ['pascal', 'bar', 'atm', 'torr'], c: 0, s: 'Pressure = Force/Area → N/m² = pascal.' },
        { q: 'Error in sum of two quantities:', o: ['Δz = Δx + Δy', 'Δz = Δx − Δy', 'Δz = Δx × Δy', 'Δz = Δx / Δy'], c: 0, s: 'For z = x + y, max absolute error: Δz = Δx + Δy.' },
        { q: 'The dimensionless quantity among:', o: ['Strain', 'Stress', 'Pressure', 'Force'], c: 0, s: 'Strain = ΔL/L = [L]/[L] = dimensionless.' },
        { q: 'Parsec is a unit of:', o: ['Distance', 'Time', 'Speed', 'Angle'], c: 0, s: 'Parsec = parallax second, used for astronomical distances.' },
        { q: 'Dimensional formula of impulse:', o: ['[MLT⁻¹]', '[MLT⁻²]', '[ML²T⁻¹]', '[M⁰LT⁻¹]'], c: 0, s: 'Impulse = Force × time = [MLT⁻²][T] = [MLT⁻¹].' },
        { q: 'Significant figures in 6.003:', o: ['3', '4', '5', '6'], c: 1, s: 'All non-zero digits and zeros between them are significant: 6, 0, 0, 3 = 4 sig figs.' },
        { q: 'Dimensional formula of power:', o: ['[ML²T⁻³]', '[MLT⁻²]', '[ML²T⁻²]', '[MT⁻³]'], c: 0, s: 'Power = Work/time = [ML²T⁻²]/[T] = [ML²T⁻³].' },
        { q: 'Vernier calipers: 1 MSD = 1 mm, 10 VSD = 9 mm. LC:', o: ['0.1 mm', '0.01 mm', '1 mm', '0.2 mm'], c: 0, s: 'LC = 1 MSD − 1 VSD = 1 − 0.9 = 0.1 mm.' },
        { q: 'Absolute error in measurement:', o: ['|Measured − True|', 'Measured + True', 'Measured × True', 'Measured / True'], c: 0, s: 'Absolute error = |measured value − true value|.' },
        { q: 'Dimensions of coefficient of viscosity:', o: ['[ML⁻¹T⁻¹]', '[MLT⁻¹]', '[ML²T⁻¹]', '[M⁰L⁻¹T⁻¹]'], c: 0, s: 'η = F/(A·dv/dx) = [MLT⁻²]/([L²][T⁻¹]) = [ML⁻¹T⁻¹].' },
        { q: 'Unit of surface tension:', o: ['N/m', 'N/m²', 'J/m', 'N·m'], c: 0, s: 'Surface tension = Force/length = N/m.' },
        { q: 'Dimensions of gravitational constant G:', o: ['[M⁻¹L³T⁻²]', '[ML³T⁻²]', '[M⁻¹L²T⁻²]', '[M⁻¹L³T⁻¹]'], c: 0, s: 'F = Gm₁m₂/r² → G = Fr²/(m₁m₂) = [MLT⁻²][L²]/[M²] = [M⁻¹L³T⁻²].' },
        { q: 'Screw gauge: pitch 0.5 mm, 50 divisions. LC:', o: ['0.01 mm', '0.001 mm', '0.1 mm', '0.02 mm'], c: 0, s: 'LC = pitch / number of divisions = 0.5/50 = 0.01 mm.' },
        { q: 'Dimensions of stress:', o: ['[ML⁻¹T⁻²]', '[MLT⁻²]', '[ML²T⁻²]', '[M⁰L⁻¹T⁻²]'], c: 0, s: 'Stress = Force/Area = [MLT⁻²]/[L²] = [ML⁻¹T⁻²].' },
        { q: 'Dimensional formula of frequency:', o: ['[M⁰L⁰T⁻¹]', '[MT⁻¹]', '[LT⁻¹]', '[T⁻¹]'], c: 0, s: 'Frequency = 1/time = [T⁻¹] = [M⁰L⁰T⁻¹].' }
      ],
      'Motion in a Straight Line': [
        { q: 'A car travels 60 km in 1 h and 60 km in 2 h. Average speed:', o: ['40 km/h', '30 km/h', '50 km/h', '60 km/h'], c: 0, s: 'Total distance = 120 km, total time = 3 h. Average speed = 120/3 = 40 km/h.' },
        { q: 'Body starts from rest, acceleration 2 m/s². Distance in 5 s:', o: ['25 m', '20 m', '10 m', '50 m'], c: 0, s: 's = ut + ½at² = 0 + ½(2)(25) = 25 m.' },
        { q: 'u = 10 m/s, a = 2 m/s², t = 5 s. Final velocity:', o: ['20 m/s', '15 m/s', '25 m/s', '10 m/s'], c: 0, s: 'v = u + at = 10 + 2(5) = 20 m/s.' },
        { q: 'u = 20 m/s, retardation 4 m/s². Stopping distance:', o: ['50 m', '40 m', '60 m', '80 m'], c: 0, s: 'v² = u² − 2as → 0 = 400 − 8s → s = 50 m.' },
        { q: 'Dropped from 80 m, g = 10 m/s². Time to reach ground:', o: ['4 s', '2 s', '6 s', '8 s'], c: 0, s: 'h = ½gt² → 80 = 5t² → t² = 16 → t = 4 s.' },
        { q: 'Velocity of A (60 km/h north) w.r.t. B (80 km/h south):', o: ['140 km/h north', '20 km/h north', '140 km/h south', '20 km/h south'], c: 0, s: 'v_A − v_B = 60 − (−80) = 140 km/h north.' },
        { q: 'Slope of position-time graph gives:', o: ['Velocity', 'Acceleration', 'Displacement', 'Force'], c: 0, s: 'v = dx/dt = slope of x-t graph.' },
        { q: 'Uniform motion acceleration is:', o: ['Zero', 'Maximum', 'Constant', 'Increasing'], c: 0, s: 'Constant velocity → acceleration = 0.' },
        { q: '3 m east then 4 m north. Displacement magnitude:', o: ['5 m', '3 m', '4 m', '7 m'], c: 0, s: '√(3² + 4²) = √25 = 5 m.' },
        { q: 'Retardation from 40 m/s to rest in 8 s:', o: ['5 m/s²', '4 m/s²', '6 m/s²', '8 m/s²'], c: 0, s: 'a = (0 − 40)/8 = −5 → retardation = 5 m/s².' },
        { q: 'u = 20 m/s at 30°, g = 10 m/s². Max height:', o: ['5 m', '10 m', '15 m', '20 m'], c: 0, s: 'H = u²sin²θ/(2g) = (400 × 0.25)/20 = 5 m.' },
        { q: 'Maximum range of projectile at angle:', o: ['45°', '30°', '60°', '90°'], c: 0, s: 'R = u²sin2θ/g, max when sin2θ = 1 → θ = 45°.' },
        { q: 'r = 2 m, v = 4 m/s. Centripetal acceleration:', o: ['8 m/s²', '4 m/s²', '16 m/s²', '2 m/s²'], c: 0, s: 'a_c = v²/r = 16/2 = 8 m/s².' },
        { q: '10 revolutions in 5 s. Angular velocity:', o: ['4π rad/s', '2π rad/s', '10π rad/s', '20π rad/s'], c: 0, s: 'ω = 2πn/t = 2π(10)/5 = 4π rad/s.' },
        { q: 'Man walks 4 km/h east, rain falls 3 km/h vertical. tan θ with vertical:', o: ['4/3', '3/4', '1', '7'], c: 0, s: 'tan θ = v_man/v_rain = 4/3.' }
      ],
      'Laws of Motion': [
        { q: "Newton's first law also called:", o: ['Law of inertia', 'Law of acceleration', 'Law of action-reaction', 'Law of gravitation'], c: 0, s: 'Law of inertia.' },
        { q: 'F = 20 N, m = 5 kg. Acceleration:', o: ['4', '100', '25', '15'], c: 0, s: 'a = F/m = 20/5 = 4 m/s².' },
        { q: 'SI unit of linear momentum:', o: ['kg·m/s', 'N·s', 'Both A and B', 'None'], c: 2, s: 'kg·m/s = N·s.' },
        { q: 'Impulse equals:', o: ['Force × time', 'Change in momentum', 'Both', 'None'], c: 2, s: 'J = FΔt = Δp.' },
        { q: 'Friction acts:', o: ['Direction of motion', 'Opposite to relative motion', 'Perpendicular', '45°'], c: 0, s: 'Friction opposes relative motion.' },
        { q: 'm = 1000 kg, r = 50 m, v = 20 m/s. Centripetal force:', o: ['4000', '8000', '16000', '2000'], c: 1, s: 'F = mv²/r = 1000×400/50 = 8000 N.' },
        { q: 'Rocket based on:', o: ['Energy conservation', 'Momentum conservation', 'Newton 1st', 'Both B and C'], c: 3, s: 'Momentum conservation / Newton\'s third law.' },
        { q: 'Greater friction:', o: ['Static', 'Kinetic', 'Rolling', 'All equal'], c: 0, s: 'Static friction generally greater.' },
        { q: 'm = 60 kg, a = 2 m/s² up, g = 10. Apparent weight:', o: ['600', '720', '480', '600'], c: 1, s: 'N = m(g+a) = 60×12 = 720 N.' },
        { q: 'Inertia depends on:', o: ['Mass', 'Weight', 'Volume', 'Density'], c: 0, s: 'Mass.' },
        { q: 'F = 10 N, d = 5 m same direction. Work:', o: ['5', '10', '50', '2'], c: 2, s: 'W = Fd = 10 × 5 = 50 J.' },
        { q: 'Speed doubled, KE becomes:', o: ['Same', 'Double', 'Four times', 'Half'], c: 2, s: 'KE = ½mv² → 4×.' },
        { q: 'W = 1000 J, t = 20 s. Power:', o: ['20', '50', '100', '500'], c: 1, s: 'P = W/t = 1000/20 = 50 W.' },
        { q: 'm = 2 kg, h = 5 m, g = 10. PE gain:', o: ['20', '50', '100', '200'], c: 2, s: 'mgh = 2 × 10 × 5 = 100 J.' },
        { q: 'Net work = change in:', o: ['KE', 'PE', 'Momentum', 'Force'], c: 0, s: 'Work-energy theorem: W_net = ΔKE.' }
      ],
      'Work, Energy and Power': [
        { q: 'Work done by force F = 10 N over d = 5 m:', o: ['50 J', '10 J', '5 J', '25 J'], c: 0, s: 'W = Fd = 10 × 5 = 50 J.' },
        { q: 'Kinetic energy of m = 2 kg, v = 3 m/s:', o: ['9 J', '18 J', '6 J', '3 J'], c: 0, s: 'KE = ½mv² = ½(2)(9) = 9 J.' },
        { q: 'Potential energy of m = 5 kg, h = 10 m:', o: ['500 J', '50 J', '100 J', '250 J'], c: 0, s: 'PE = mgh = 5 × 10 × 10 = 500 J.' },
        { q: 'Power = 100 W, time = 10 s. Work:', o: ['1000 J', '100 J', '10 J', '10000 J'], c: 0, s: 'W = Pt = 100 × 10 = 1000 J.' },
        { q: 'Work-Energy theorem states:', o: ['W_net = ΔKE', 'W_net = ΔPE', 'W_net = ΔP', 'W_net = 0'], c: 0, s: 'Net work equals change in kinetic energy.' },
        { q: 'Conservative force example:', o: ['Gravitational force', 'Friction', 'Air resistance', 'Viscous force'], c: 0, s: 'Gravitational force is conservative.' },
        { q: 'Non-conservative force:', o: ['Friction', 'Gravity', 'Spring force', 'Electrostatic force'], c: 0, s: 'Friction is non-conservative.' },
        { q: 'Elastic collision:', o: ['KE conserved', 'Momentum conserved', 'Both', 'None'], c: 2, s: 'Both KE and momentum conserved.' },
        { q: 'Inelastic collision:', o: ['KE not conserved', 'Momentum not conserved', 'Both not conserved', 'None'], c: 0, s: 'KE not conserved, momentum conserved.' },
        { q: 'Coefficient of restitution:', o: ['e = v_separation/v_approach', 'e = v_approach/v_separation', 'e = 1 always', 'e = 0 always'], c: 0, s: 'e = relative speed of separation / relative speed of approach.' }
      ],
      'System of Particles and Rotational Motion': [
        { q: 'm₁ = 1 kg at 0 m, m₂ = 2 kg at 3 m. COM from 1 kg:', o: ['1 m', '2 m', '3 m', '4 m'], c: 1, s: 'x_cm = (1×0 + 2×3)/3 = 2 m.' },
        { q: 'Torque τ:', o: ['F × r', 'F × r × sinθ', 'F/r', 'F + r'], c: 1, s: 'τ = rF sinθ.' },
        { q: 'Angular momentum L:', o: ['Iω', 'Iα', 'I/ω', 'mr'], c: 0, s: 'L = Iω.' },
        { q: 'Moment of inertia of solid sphere about diameter:', o: ['2/5 MR²', '2/3 MR²', '1/2 MR²', 'MR²'], c: 0, s: 'I = 2/5 MR².' },
        { q: 'Solid sphere rolling: fraction of KE rotational:', o: ['1/7', '2/7', '5/7', '1/5'], c: 1, s: 'Rot fraction = (2/5)/(1+2/5) = 2/7.' },
        { q: 'Parallel axis theorem:', o: ['I = I_cm + Md²', 'I = I_cm − Md²', 'I = I_cm × Md²', 'I = I_cm / Md²'], c: 0, s: 'I = I_cm + Md².' },
        { q: 'Perpendicular axis theorem:', o: ['I_z = I_x + I_y', 'I_z = I_x − I_y', 'I_z = I_x × I_y', 'I_z = I_x / I_y'], c: 0, s: 'For planar lamina, I_z = I_x + I_y.' },
        { q: 'Angular impulse:', o: ['τ × Δt', 'τ / Δt', 'τ + Δt', 'τ − Δt'], c: 0, s: 'Angular impulse = τΔt = ΔL.' },
        { q: 'Conservation of angular momentum:', o: ['No external torque', 'No external force', 'No external power', 'No external work'], c: 0, s: 'L conserved when net external torque = 0.' },
        { q: 'Rolling without slipping:', o: ['v = ωr', 'v = ω/r', 'v = ω²r', 'v = r/ω'], c: 0, s: 'For rolling without slipping, v = ωr.' }
      ],
      'Gravitation': [
        { q: 'Gravitational force ∝:', o: ['1/r²', '1/r', 'r²', 'r'], c: 0, s: 'Inverse square law.' },
        { q: 'g at h = R:', o: ['g', 'g/2', 'g/4', '2g'], c: 2, s: "g' = g(R/2R)² = g/4." },
        { q: 'Orbital velocity near surface:', o: ['8 km/s', '11.2 km/s', '1 km/s', '30 km/s'], c: 0, s: '≈ 8 km/s.' },
        { q: 'Escape velocity earth:', o: ['8 km/s', '11.2 km/s', '15 km/s', '20 km/s'], c: 1, s: '≈ 11.2 km/s.' },
        { q: 'g at depth d = R/2:', o: ['g', 'g/2', 'g/4', '2g'], c: 1, s: "g' = g(1−d/R) = g(1−1/2) = g/2." },
        { q: 'Gravitational PE:', o: ['−GMm/r', 'GMm/r', '−GMm/r²', 'GMm/r²'], c: 0, s: 'U = −GMm/r.' },
        { q: 'Satellite motion period:', o: ['T² ∝ r³', 'T² ∝ r²', 'T² ∝ r', 'T² ∝ 1/r³'], c: 0, s: 'Kepler\'s third law: T² ∝ r³.' },
        { q: 'Weightlessness in satellite:', o: ['Free fall', 'No gravity', 'Gravity cancelled', 'Zero mass'], c: 0, s: 'Satellite and contents in free fall.' },
        { q: 'Gravitational field:', o: ['Force per unit mass', 'Force per unit charge', 'Force per unit volume', 'Force per unit area'], c: 0, s: 'g = F/m.' },
        { q: 'Escape velocity from moon:', o: ['2.4 km/s', '11.2 km/s', '8 km/s', '5 km/s'], c: 0, s: '≈ 2.4 km/s (moon mass ~1/81 earth).' }
      ],
      'Mechanical Properties of Solids': [
        { q: "Young's modulus =", o: ['Stress/strain', 'Strain/stress', 'Stress × strain', 'Force/area'], c: 0, s: 'Y = stress/strain.' },
        { q: 'SI unit of stress:', o: ['N/m²', 'N/m', 'N·m', 'm²/N'], c: 0, s: 'N/m².' },
        { q: 'Shear modulus:', o: ['Shear stress/shear strain', 'Shear strain/shear stress', 'Bulk stress/bulk strain', "Young's modulus"], c: 0, s: 'Modulus of rigidity = shear stress/shear strain.' },
        { q: "Bulk modulus =", o: ['−V(dP/dV)', 'V(dP/dV)', '−dP/dV', 'dP/dV'], c: 0, s: 'B = −V(dP/dV).' },
        { q: 'Poisson ratio:', o: ['−lateral strain/longitudinal strain', 'lateral strain/longitudinal strain', 'longitudinal/lateral', 'lateral/longitudinal'], c: 0, s: 'σ = −(lateral strain)/(longitudinal strain).' },
        { q: 'Elastic limit:', o: ['Max stress for elastic behavior', 'Min stress', 'Yield point', 'Fracture point'], c: 0, s: 'Max stress up to which body regains shape.' },
        { q: 'Stress-strain curve elastic region:', o: ['Linear', 'Non-linear', 'Random', 'Constant'], c: 0, s: "Hooke's law region is linear." },
        { q: 'Elastic fatigue:', o: ['Temporary loss of elasticity', 'Permanent loss', 'Gain in elasticity', 'No effect'], c: 0, s: 'Repeated strain causes temporary elastic fatigue.' },
        { q: 'Elastic aftereffect:', o: ['Delay in regaining shape', 'Instant recovery', 'No recovery', 'Permanent set'], c: 0, s: 'Time delay in regaining original shape.' },
        { q: 'Breaking stress:', o: ['Breaking force/area', 'Breaking force × area', 'Breaking force/volume', 'Breaking force/length'], c: 0, s: 'Breaking stress = breaking force / cross-sectional area.' }
      ],
      'Mechanical Properties of Fluids': [
        { q: 'Surface tension:', o: ['Force/length', 'Force/area', 'Force × length', 'Force/volume'], c: 0, s: 'S = F/L.' },
        { q: 'Capillary rise h = 2T cosθ/(rρg). If r doubled:', o: ['Doubles', 'Halved', 'Same', '4×'], c: 1, s: 'h ∝ 1/r → halved.' },
        { q: 'Viscosity is:', o: ['Internal friction', 'External friction', 'Surface tension', 'Buoyancy'], c: 0, s: 'Internal friction between fluid layers.' },
        { q: 'Terminal velocity v_t ∝:', o: ['r²', 'r', '1/r', '1/r²'], c: 0, s: 'v_t ∝ r².' },
        { q: 'Equation of continuity:', o: ['A₁v₁ = A₂v₂', 'A₁v₁ = A₂/v₂', 'A₁/v₁ = A₂/v₂', 'A₁ + v₁ = A₂ + v₂'], c: 0, s: 'A₁v₁ = A₂v₂.' },
        { q: "Bernoulli's based on:", o: ['Energy conservation', 'Mass conservation', 'Momentum conservation', 'Force conservation'], c: 0, s: 'Energy conservation.' },
        { q: "Archimedes' principle:", o: ['Weight of displaced fluid', 'Weight of object', 'Volume', 'Density'], c: 0, s: 'Buoyant force = weight of displaced fluid.' },
        { q: 'Pressure at same depth:', o: ['Same all directions', 'Different', 'Zero', 'Max downward'], c: 0, s: 'Same in all directions.' },
        { q: 'SI unit density:', o: ['kg/m³', 'g/cm³', 'kg/m', 'm³/kg'], c: 0, s: 'kg/m³.' },
        { q: 'Relative density:', o: ['ρ_substance/ρ_water', 'ρ_water/ρ_substance', 'ρ × ρ_water', '1/ρ'], c: 0, s: 'ρ_substance/ρ_water.' }
      ],
      'Thermal Properties of Matter': [
        { q: 'Linear expansion ΔL:', o: ['αLΔT', 'αL/ΔT', 'αΔT/L', 'LΔT/α'], c: 0, s: 'ΔL = αLΔT.' },
        { q: 'Heat Q:', o: ['mcΔT', 'mΔT/c', 'cΔT/m', 'mc/ΔT'], c: 0, s: 'Q = mcΔT.' },
        { q: 'Calorimetry:', o: ['Heat lost = heat gained', 'Heat lost > gained', 'Heat lost < gained', 'Heat lost = 0'], c: 0, s: 'Heat lost = heat gained.' },
        { q: 'Latent heat of fusion:', o: ['Solid → liquid no temp change', 'Raise temp by 1°', 'Melt entire substance', 'Boil unit mass'], c: 0, s: 'Phase change at constant temperature.' },
        { q: 'Heat conduction rate:', o: ['kAΔT/x', 'kAΔTx', 'kΔT/(Ax)', 'kA/(ΔTx)'], c: 0, s: 'H = kAΔT/x.' },
        { q: 'Radiation:', o: ['Good absorbers are good emitters', 'Good absorbers are poor emitters', 'Non-emitters', 'Reflectors'], c: 0, s: 'Kirchhoff\'s law.' },
        { q: "Newton's cooling:", o: ['Rate ∝ temp difference', 'Rate ∝ temp of body', 'Rate ∝ temp of surroundings', 'Rate ∝ square of diff'], c: 0, s: 'dT/dt ∝ (T_body − T_surr).' },
        { q: 'Black body:', o: ['Absorbs all incident radiation', 'Reflects all', 'Transmits all', 'Emits no radiation'], c: 0, s: 'Absorbs all radiation.' },
        { q: 'Thermal stress:', o: ['YαΔT', 'YαΔT/2', 'Y/(αΔT)', 'Zero'], c: 0, s: 'Stress = YαΔT.' },
        { q: 'Coefficients relation α:β:γ:', o: ['α = β/2 = γ/3', 'β = α/2 = γ/3', 'γ = α/2 = β/3', 'α = β = γ'], c: 0, s: '1:2:3.' }
      ],
      'Kinetic Theory': [
        { q: 'Ideal gas law:', o: ['PV = nRT', 'PV = nR/T', 'PV = nRT²', 'P = nRTV'], c: 0, s: 'PV = nRT.' },
        { q: 'RMS speed:', o: ['√(3RT/M)', '√(RT/M)', '√(3RT)', '3RT/M'], c: 0, s: '√(3RT/M).' },
        { q: 'Average KE/molecule:', o: ['(3/2)kT', '(3/2)RT', '(1/2)kT', '(3/2)k'], c: 0, s: '(3/2)kT.' },
        { q: 'DOF monoatomic:', o: ['3', '5', '6', '2'], c: 0, s: '3 translational.' },
        { q: 'DOF diatomic:', o: ['5', '3', '6', '7'], c: 0, s: '3 trans + 2 rot = 5.' },
        { q: 'Boltzmann constant k:', o: ['R/N_A', 'R × N_A', 'R/N_A²', 'N_A/R'], c: 0, s: 'R/N_A.' },
        { q: 'Mean free path λ ∝:', o: ['1/(√2πd²n)', '√2πd²n', 'd²n', '1/n²'], c: 0, s: '1/(√2πd²n).' },
        { q: 'P = (1/3)ρv². ρ is:', o: ['Density of gas', 'Density of container', 'Density of liquid', '1/Density'], c: 0, s: 'Gas density.' },
        { q: 'Avogadro:', o: ['Equal V,T,P contain equal molecules', 'Equal atoms', 'Equal electrons', 'Equal protons'], c: 0, s: 'Equal V,T,P contain equal molecules.' },
        { q: 'Internal energy monoatomic:', o: ['(3/2)nRT', '(5/2)nRT', 'nRT', '(1/2)nRT'], c: 0, s: '(3/2)nRT.' }
      ],
      'Oscillations': [
        { q: 'SHM restoring force:', o: ['F = −kx', 'F = kx', 'F = k/x', 'F = −k/x'], c: 0, s: 'F = −kx (opposite to displacement).' },
        { q: 'T = 2π√(m/k) is for:', o: ['Spring-mass system', 'Simple pendulum', 'Both', 'None'], c: 0, s: 'Spring-mass: T = 2π√(m/k).' },
        { q: 'Simple pendulum T = 2π√(l/g). If l = 1 m, g = 10:', o: ['2π/√10', '2π√10', 'π/√10', '√10'], c: 0, s: 'T = 2π√(1/10) = 2π/√10 s.' },
        { q: 'Total energy in SHM:', o: ['½kA²', 'kA²', '½kA', 'kA'], c: 0, s: 'E = ½kA².' },
        { q: 'v at mean position in SHM:', o: ['Maximum', 'Zero', 'Minimum', 'Constant'], c: 0, s: 'Maximum at mean position.' },
        { q: 'a at extreme position in SHM:', o: ['Maximum', 'Zero', 'Minimum', 'Constant'], c: 0, s: 'Maximum at extreme position.' },
        { q: 'Frequency f = 1/T. If T = 2 s:', o: ['0.5 Hz', '2 Hz', '1 Hz', '4 Hz'], c: 0, s: 'f = 1/2 = 0.5 Hz.' },
        { q: 'Damped oscillation amplitude:', o: ['Decreases with time', 'Increases', 'Constant', 'Oscillates'], c: 0, s: 'Decreases with time due to damping.' },
        { q: 'Forced oscillation frequency:', o: ['Driving frequency', 'Natural frequency', 'Both', 'Zero'], c: 0, s: 'Equals driving frequency.' },
        { q: 'Resonance occurs when:', o: ['Driving freq = natural freq', 'Driving freq ≠ natural', 'Amplitude zero', 'Damping zero'], c: 0, s: 'When driving frequency equals natural frequency.' }
      ],
      'Waves': [
        { q: 'Wave speed v = fλ. If f = 10 Hz, λ = 2 m:', o: ['20 m/s', '5 m/s', '5 m/s²', '0.2 m/s'], c: 0, s: 'v = fλ = 10 × 2 = 20 m/s.' },
        { q: 'In transverse wave, particles vibrate:', o: ['Perpendicular to wave direction', 'Parallel', 'At 45°', 'No vibration'], c: 0, s: 'Perpendicular to propagation.' },
        { q: 'In longitudinal wave, particles vibrate:', o: ['Parallel to wave direction', 'Perpendicular', 'At 45°', 'No vibration'], c: 0, s: 'Parallel to propagation.' },
        { q: 'Speed of sound in air ≈:', o: ['343 m/s', '300 m/s', '500 m/s', '1500 m/s'], c: 0, s: '≈ 343 m/s at room temperature.' },
        { q: 'v = √(T/μ). If T = 100 N, μ = 0.01 kg/m:', o: ['100 m/s', '50 m/s', '200 m/s', '10 m/s'], c: 0, s: 'v = √(100/0.01) = 100 m/s.' },
        { q: 'Superposition principle:', o: ['Algebraic sum', 'Product', 'Difference', 'Ratio'], c: 0, s: 'Algebraic sum of individual displacements.' },
        { q: 'Standing wave nodes:', o: ['Zero amplitude', 'Maximum amplitude', 'Medium amplitude', 'Variable'], c: 0, s: 'Nodes = points of zero amplitude.' },
        { q: 'Beat frequency:', o: ['|f₁ − f₂|', 'f₁ + f₂', 'f₁ × f₂', 'f₁/f₂'], c: 0, s: 'f_beat = |f₁ − f₂|.' },
        { q: 'Doppler effect:', o: ['Relative motion between source and observer', 'Change in medium', 'Change in amplitude', 'Change in wavelength'], c: 0, s: 'Relative motion between source and observer.' },
        { q: 'Sound travels fastest in:', o: ['Solids', 'Liquids', 'Gases', 'Vacuum'], c: 0, s: 'Fastest in solids.' }
      ]
    },
    'Class 12': {
      'Electric Charges and Fields': [
        { q: 'Two charges q₁ = 2 μC and q₂ = 3 μC separated by 0.1 m. Force:', o: ['5.4 N', '0.54 N', '54 N', '0.054 N'], c: 0, s: 'F = kq₁q₂/r² = 9×10⁹ × 2×10⁻⁶ × 3×10⁻⁶/0.01 = 5.4 N.' },
        { q: 'Electric field at distance r from point charge q:', o: ['kq/r', 'kq/r²', 'kq²/r', 'k/r²'], c: 1, s: 'E = kq/r².' },
        { q: 'Charge q at centre of cube. Flux through one face:', o: ['q/ε₀', 'q/6ε₀', 'q/4ε₀', 'q/2ε₀'], c: 1, s: 'Total flux = q/ε₀, 6 faces → q/6ε₀ each.' },
        { q: 'Gauss law valid for:', o: ['Any closed surface', 'Only sphere', 'Only cube', 'Only cylinder'], c: 0, s: 'Any closed Gaussian surface.' },
        { q: 'Electric field on axial line of dipole at distance r (r ≫ a):', o: ['kp/r³', '2kp/r³', 'kp/r²', '2kp/r²'], c: 1, s: 'E_axial = 2kp/r³ for r ≫ a.' },
        { q: 'Electric field on equatorial line of dipole at distance r (r ≫ a):', o: ['kp/r³', '2kp/r³', 'kp/r²', '2kp/r²'], c: 0, s: 'E_equatorial = kp/r³ for r ≫ a.' },
        { q: 'Linear charge density λ on infinite line. Field at distance r:', o: ['λ/2πε₀r', 'λ/4πε₀r', 'λ/πε₀r', 'λ/8πε₀r'], c: 0, s: 'E = λ/2πε₀r.' },
        { q: 'Infinite plane sheet with surface density σ. Field:', o: ['σ/ε₀', 'σ/2ε₀', '2σ/ε₀', 'σ/4ε₀'], c: 1, s: 'E = σ/2ε₀.' },
        { q: 'Field inside uniformly charged spherical shell:', o: ['Zero', 'Non-zero uniform', 'Non-zero radial', 'Depends on radius'], c: 0, s: 'Field inside shell is zero.' },
        { q: 'Field inside uniformly charged solid sphere at r < R:', o: ['Zero', 'kQr/R³', 'kQ/R²', 'kQ/r²'], c: 1, s: 'E = kQr/R³ for r < R.' }
      ],
      'Electrostatic Potential and Capacitance': [
        { q: 'C₁ = 2 μF, C₂ = 3 μF in series. Equivalent C:', o: ['1.2 μF', '5 μF', '6 μF', '0.83 μF'], c: 0, s: '1/C_eq = 1/2 + 1/3 = 5/6 → C_eq = 1.2 μF.' },
        { q: 'C₁ = 2 μF, C₂ = 3 μF in parallel. Equivalent C:', o: ['5 μF', '1.2 μF', '6 μF', '0.83 μF'], c: 0, s: 'C_eq = C₁ + C₂ = 5 μF.' },
        { q: 'Capacitor with dielectric K inserted (battery disconnected). C, V, Q:', o: ['C increases, V decreases, Q constant', 'C decreases, V increases, Q constant', 'C increases, V increases, Q increases', 'C decreases, V decreases, Q decreases'], c: 0, s: 'C = KC₀, Q constant → V = Q/C decreases.' },
        { q: 'Energy stored in capacitor:', o: ['½CV²', 'CV²', 'CV', 'C/V'], c: 0, s: 'U = ½CV².' },
        { q: 'Parallel plate capacitor C:', o: ['ε₀A/d', 'ε₀d/A', 'A/ε₀d', 'd/ε₀A'], c: 0, s: 'C = ε₀A/d.' },
        { q: 'Energy density in electric field E:', o: ['½ε₀E²', 'ε₀E²', '½ε₀E', 'ε₀E'], c: 0, s: 'u = ½ε₀E².' },
        { q: 'Spherical capacitor (inner a, outer b):', o: ['4πε₀ab/(b−a)', '4πε₀ab/(b+a)', '4πε₀a/b', '4πε₀b/a'], c: 0, s: 'C = 4πε₀ab/(b−a).' },
        { q: 'RC time constant:', o: ['RC', 'R/C', 'C/R', '1/RC'], c: 0, s: 'τ = RC.' },
        { q: 'Charge after one time constant (charging):', o: ['0.63 Q_max', '0.37 Q_max', '0.5 Q_max', 'Q_max'], c: 0, s: 'q = Q_max(1−e⁻¹) = 0.63 Q_max.' },
        { q: 'Charge after one time constant (discharging):', o: ['0.37 Q₀', '0.63 Q₀', '0.5 Q₀', '0'], c: 0, s: 'q = Q₀e⁻¹ = 0.37 Q₀.' }
      ],
      'Current Electricity': [
        { q: 'Drift velocity v_d:', o: ['I/neA', 'neA/I', 'I/ne', 'ne/I'], c: 0, s: 'v_d = I/neA.' },
        { q: 'Ohm law:', o: ['V ∝ I', 'V ∝ I²', 'V ∝ √I', 'V ∝ 1/I'], c: 0, s: 'V = IR → V ∝ I.' },
        { q: 'Resistivity ρ unit:', o: ['Ω·m', 'Ω/m', 'Ω·m²', 'm/Ω'], c: 0, s: 'ρ = RA/l → Ω·m.' },
        { q: 'Resistance temperature:', o: ['Metals', 'Semiconductors', 'Insulators', 'Electrolytes'], c: 0, s: 'Metals have positive α.' },
        { q: 'Resistor: brown, black, red, gold:', o: ['1 kΩ ±5%', '10 kΩ ±5%', '100 Ω ±5%', '10 Ω ±5%'], c: 0, s: '1 0 × 10² = 1000 Ω = 1 kΩ ±5%.' },
        { q: 'n resistors R in series:', o: ['nR', 'R/n', 'R²/n', 'nR²'], c: 0, s: 'R_total = nR.' },
        { q: 'n resistors R in parallel:', o: ['R/n', 'nR', 'R/n²', 'n/R'], c: 0, s: 'R_total = R/n.' },
        { q: 'Power in resistor R with current I:', o: ['I²R', 'IR', 'I/R', 'R/I²'], c: 0, s: 'P = I²R.' },
        { q: 'Cell emf E, internal r, external R. Terminal voltage:', o: ['ER/(R+r)', 'Er/(R+r)', 'E(R+r)/R', 'E(R+r)/r'], c: 0, s: 'V = IR = ER/(R+r).' },
        { q: 'Max power transfer when:', o: ['R = r', 'R = 2r', 'R = r/2', 'R = 0'], c: 0, s: 'R = r.' }
      ],
      'Moving Charges and Magnetism': [
        { q: 'Force on charge q moving with v in B:', o: ['q(v × B)', 'q(v · B)', 'q(v + B)', 'q(v − B)'], c: 0, s: 'F = q(v × B).' },
        { q: 'Radius of circular path in uniform B:', o: ['mv/qB', 'qB/mv', 'mvB/q', 'q/mvB'], c: 0, s: 'r = mv/qB.' },
        { q: 'Cyclotron angular frequency:', o: ['qB/m', 'm/qB', 'q/mB', 'B/qm'], c: 0, s: 'ω = qB/m.' },
        { q: 'Force on wire length L, current I in B:', o: ['I(L × B)', 'I(L · B)', 'I(L + B)', 'I(L − B)'], c: 0, s: 'F = I(L × B).' },
        { q: 'Torque on rectangular loop in B:', o: ['NIAB sinθ', 'NIAB cosθ', 'NIAB', 'NIAB tanθ'], c: 0, s: 'τ = NIAB sinθ.' },
        { q: 'Magnetic moment of current loop:', o: ['IA', 'I/A', 'I²A', 'A/I'], c: 0, s: 'μ = IA.' },
        { q: 'Biot-Savart law:', o: ['μ₀/4π I(dl × r̂)/r²', 'μ₀/4π I(dl · r̂)/r²', 'μ₀/4π I(dl × r̂)/r', 'μ₀/4π I(dl · r̂)/r'], c: 0, s: 'dB = μ₀/4π I(dl × r̂)/r².' },
        { q: 'B at centre of circular loop:', o: ['μ₀I/2R', 'μ₀I/R', 'μ₀I/4R', '2μ₀I/R'], c: 0, s: 'B = μ₀I/2R.' },
        { q: '∮B·dl:', o: ['μ₀I_enc', 'μ₀I_enc/2', 'μ₀I_enc/4π', 'μ₀I_enc/2π'], c: 0, s: '∮B·dl = μ₀I_enc.' },
        { q: 'B inside long straight wire at distance r:', o: ['μ₀Ir/2πR²', 'μ₀I/2πr', 'μ₀I/2πR', 'μ₀Ir²/2πR³'], c: 0, s: 'B = μ₀Ir/2πR².' }
      ],
      'Magnetism and Matter': [
        { q: 'Bar magnet equivalent to:', o: ['Solenoid', 'Capacitor', 'Resistor', 'Inductor'], c: 0, s: 'Bar magnet ≡ solenoid.' },
        { q: 'Magnetic field lines:', o: ['Closed loops', 'Start at N end at S', 'Straight lines', 'Random'], c: 0, s: 'Continuous closed loops.' },
        { q: 'Earth magnetic field at equator ≈:', o: ['0.3 G', '0.6 G', '0.1 G', '1 G'], c: 0, s: '~0.3–0.4 G at equator.' },
        { q: 'Angle of dip at magnetic poles:', o: ['90°', '0°', '45°', '180°'], c: 0, s: 'Dip = 90° at poles.' },
        { q: 'Magnetic intensity H:', o: ['B/μ₀ − M', 'B/μ₀ + M', 'Bμ₀ − M', 'Bμ₀ + M'], c: 0, s: 'H = B/μ₀ − M.' },
        { q: 'Susceptibility χ_m:', o: ['M/H', 'H/M', 'B/H', 'H/B'], c: 0, s: 'M = χ_m H → χ_m = M/H.' },
        { q: 'Relative permeability μ_r:', o: ['1 + χ_m', '1 − χ_m', 'χ_m − 1', 'χ_m'], c: 0, s: 'μ_r = 1 + χ_m.' },
        { q: 'Diamagnetic susceptibility:', o: ['Negative, small', 'Positive, small', 'Negative, large', 'Positive, large'], c: 0, s: 'χ_m < 0, small.' },
        { q: 'Paramagnetic susceptibility:', o: ['Positive, small', 'Negative, small', 'Positive, large', 'Negative, large'], c: 0, s: 'χ_m > 0, small.' },
        { q: 'Ferromagnetic susceptibility:', o: ['Positive, large', 'Negative, large', 'Zero', 'Infinite'], c: 0, s: 'χ_m >> 1, positive.' }
      ],
      'Electromagnetic Induction': [
        { q: 'Induced emf:', o: ['−dΦ/dt', 'dΦ/dt', '−dΦ/dI', 'dΦ/dI'], c: 0, s: 'ε = −dΦ/dt.' },
        { q: 'Lenz law:', o: ['Opposes change in flux', 'Same as flux change', 'Perpendicular', 'Random'], c: 0, s: 'Opposes the change causing it.' },
        { q: 'Motional EMF rod length L moves at v perpendicular to B:', o: ['BLv', 'B/Lv', 'BL/v', 'Bv/L'], c: 0, s: 'ε = BLv.' },
        { q: 'Self inductance L:', o: ['Φ/I', 'I/Φ', 'ΦI', '1/ΦI'], c: 0, s: 'L = Φ/I.' },
        { q: 'Energy stored in inductor:', o: ['½LI²', 'LI²', 'LI', 'L/I²'], c: 0, s: 'U = ½LI².' },
        { q: 'Mutual inductance M:', o: ['Φ₂₁/I₁', 'I₁/Φ₂₁', 'Φ₁₂/I₂', 'I₂/Φ₁₂'], c: 0, s: 'M = Φ₂₁/I₁.' },
        { q: 'Coefficient of coupling k:', o: ['M/√(L₁L₂)', 'M/(L₁L₂)', '√(L₁L₂)/M', 'L₁L₂/M'], c: 0, s: 'k = M/√(L₁L₂).' },
        { q: 'Two inductors L₁, L₂ in series:', o: ['L₁ + L₂', 'L₁L₂/(L₁+L₂)', 'L₁L₂', '1/(L₁+L₂)'], c: 0, s: 'L_eq = L₁ + L₂.' },
        { q: 'RL circuit current growth:', o: ['I₀(1−e^(−Rt/L))', 'I₀e^(−Rt/L)', 'I₀(1−e^(−Lt/R))', 'I₀e^(−Lt/R)'], c: 0, s: 'i = I₀(1−e^(−t/τ)), τ = L/R.' },
        { q: 'LC oscillations angular frequency:', o: ['1/√(LC)', '√(LC)', '1/LC', 'LC'], c: 0, s: 'ω = 1/√(LC).' }
      ],
      'Alternating Current': [
        { q: 'RMS value of i = i₀sinωt:', o: ['i₀/√2', 'i₀/2', 'i₀√2', 'i₀'], c: 0, s: 'i_rms = i₀/√2.' },
        { q: 'In pure R, V and I are:', o: ['In phase', '90° out of phase', '180° out of phase', '45° out of phase'], c: 0, s: 'In phase.' },
        { q: 'In pure L, V leads I by:', o: ['90°', '0°', '180°', '45°'], c: 0, s: '90°.' },
        { q: 'In pure C, V lags I by:', o: ['90°', '0°', '180°', '45°'], c: 0, s: '90°.' },
        { q: 'Inductive reactance X_L:', o: ['ωL', '1/ωL', 'ω/L', 'L/ω'], c: 0, s: 'X_L = ωL.' },
        { q: 'Capacitive reactance X_C:', o: ['1/ωC', 'ωC', 'ω/C', 'C/ω'], c: 0, s: 'X_C = 1/ωC.' },
        { q: 'RLC series impedance:', o: ['√(R²+(X_L−X_C)²)', 'R+X_L+X_C', '√(R²+X_L²+X_C²)', 'R²+X_L²+X_C²'], c: 0, s: 'Z = √(R²+(X_L−X_C)²).' },
        { q: 'Resonance angular frequency:', o: ['1/√(LC)', '√(LC)', 'R/L', '1/RC'], c: 0, s: 'ω₀ = 1/√(LC).' },
        { q: 'Average power in AC:', o: ['V_rms I_rms cosφ', 'V_rms I_rms', 'V_rms I_rms sinφ', 'V_rms²/R'], c: 0, s: 'P_avg = V_rms I_rms cosφ.' },
        { q: 'Power factor cosφ:', o: ['R/Z', 'Z/R', 'X_L/Z', 'X_C/Z'], c: 0, s: 'cosφ = R/Z.' }
      ],
      'Electromagnetic Waves': [
        { q: 'Speed of EM waves in vacuum:', o: ['c = 1/√(μ₀ε₀)', 'c = √(μ₀ε₀)', 'c = μ₀ε₀', 'c = 1/μ₀ε₀'], c: 0, s: 'c = 1/√(μ₀ε₀) = 3×10⁸ m/s.' },
        { q: 'In EM wave, E and B are:', o: ['Perpendicular, in phase', 'Parallel, in phase', 'Perpendicular, 90° out', 'Parallel, 90° out'], c: 0, s: 'E⊥B⊥direction, in phase.' },
        { q: 'E/B in EM wave (vacuum):', o: ['c', '1/c', 'c²', '1/c²'], c: 0, s: 'E/B = c.' },
        { q: 'Intensity of EM wave:', o: ['½ε₀cE₀²', 'ε₀cE₀²', '½ε₀E₀²/c', 'ε₀E₀²/c'], c: 0, s: 'I = ½ε₀cE₀².' },
        { q: 'EM spectrum order (increasing frequency):', o: ['Radio, Micro, IR, Visible, UV, X-ray, Gamma', 'Radio, IR, Micro, Visible, UV, X-ray, Gamma', 'Micro, Radio, IR, Visible, UV, X-ray, Gamma', 'Radio, Micro, Visible, IR, UV, X-ray, Gamma'], c: 0, s: 'Radio < Micro < IR < Visible < UV < X-ray < Gamma.' }
      ],
      'Ray Optics and Optical Instruments': [
        { q: 'Snell law:', o: ['n₁sinθ₁ = n₂sinθ₂', 'n₁sinθ₂ = n₂sinθ₁', 'n₁cosθ₁ = n₂cosθ₂', 'n₁tanθ₁ = n₂tanθ₂'], c: 0, s: 'n₁sinθ₁ = n₂sinθ₂.' },
        { q: 'TIR occurs when:', o: ['Denser to rarer, i > i_c', 'Rarer to denser, i > i_c', 'Denser to rarer, i < i_c', 'Rarer to denser, i < i_c'], c: 0, s: 'n₁ > n₂ and i > i_c.' },
        { q: 'Critical angle for glass-air (n = 1.5):', o: ['41.8°', '30°', '45°', '60°'], c: 0, s: 'sin i_c = 1/1.5 → i_c ≈ 41.8°.' },
        { q: 'Fringe width in YDSE:', o: ['λD/d', 'λd/D', 'd/λD', 'D/λd'], c: 0, s: 'β = λD/d.' },
        { q: 'Mirror formula:', o: ['1/v + 1/u = 1/f', '1/v − 1/u = 1/f', '1/v + 1/u = f', 'v + u = f'], c: 0, s: '1/v + 1/u = 1/f.' },
        { q: 'Lens maker formula:', o: ['1/f = (μ−1)(1/R₁ − 1/R₂)', '1/f = (μ+1)(1/R₁ + 1/R₂)', '1/f = μ(1/R₁ − 1/R₂)', '1/f = (μ−1)(1/R₁ + 1/R₂)'], c: 0, s: '1/f = (μ−1)(1/R₁ − 1/R₂).' }
      ],
      'Wave Optics': [
        { q: 'Huygens principle:', o: ['Every point on wavefront is source of secondary wavelets', 'Absorbs light', 'Reflects light', 'Refracts light'], c: 0, s: 'Each point acts as source of secondary wavelets.' },
        { q: 'Young double slit fringe width:', o: ['λD/d', 'λd/D', 'd/λD', 'D/λd'], c: 0, s: 'β = λD/d.' },
        { q: 'Coherent sources:', o: ['Same frequency, constant phase difference', 'Different frequency', 'Same amplitude', 'Different amplitude'], c: 0, s: 'Same frequency, constant phase difference.' }
      ],
      'Dual Nature of Radiation and Matter': [
        { q: 'Einstein photoelectric equation:', o: ['K_max = hν − φ', 'K_max = hν + φ', 'K_max = φ − hν', 'K_max = hν'], c: 0, s: 'K_max = hν − φ.' },
        { q: 'Threshold frequency ν₀:', o: ['φ/h', 'h/φ', 'φh', 'h+φ'], c: 0, s: 'ν₀ = φ/h.' },
        { q: 'de Broglie wavelength:', o: ['λ = h/p', 'λ = hp', 'λ = h/p²', 'λ = p/h'], c: 0, s: 'λ = h/mv = h/p.' }
      ],
      'Atoms': [
        { q: "Bohr angular momentum quantization:", o: ['mvr = nh/2π', 'mvr = nh', 'mvr = h/2π', 'mvr = n²h/2π'], c: 0, s: 'mvr = nℏ = nh/2π.' },
        { q: 'Energy of nth level in hydrogen:', o: ['−13.6/n² eV', '−13.6n² eV', '13.6/n² eV', '13.6n² eV'], c: 0, s: 'E_n = −13.6/n² eV.' },
        { q: 'Ionization energy of hydrogen:', o: ['13.6 eV', '3.4 eV', '1.51 eV', '0 eV'], c: 0, s: '13.6 eV.' }
      ],
      'Nuclei': [
        { q: 'Nuclear radius R:', o: ['R₀A¹/³', 'R₀A²/³', 'R₀A', 'R₀/A'], c: 0, s: 'R = R₀A¹/³.' },
        { q: 'Mass defect Δm:', o: ['(Zm_p + Nm_n) − M', 'M − (Zm_p + Nm_n)', 'Zm_p + Nm_n', 'M'], c: 0, s: 'Δm = constituent mass − nuclear mass.' },
        { q: 'Binding energy per nucleon:', o: ['Maximum for Fe-56', 'Maximum for H-1', 'Maximum for U-238', 'Same for all'], c: 0, s: 'Maximum for Fe-56 (~8.8 MeV).' }
      ],
      'Semiconductor Electronics': [
        { q: 'n_i² for intrinsic semiconductor:', o: ['np', 'n/p', 'p/n', 'n+p'], c: 0, s: 'np = n_i².' },
        { q: 'PN junction depletion region:', o: ['Immobile ions', 'Free electrons', 'Free holes', 'Mobile ions'], c: 0, s: 'Fixed donor/acceptor ions.' },
        { q: 'Forward bias:', o: ['P to positive, N to negative', 'P to negative, N to positive', 'Both to positive', 'Both to negative'], c: 0, s: 'P to positive terminal.' }
      ],
      'Communication Systems': [
        { q: 'Modulation is:', o: ['Varying carrier parameter', 'Demodulation', 'Amplification', 'Filtering'], c: 0, s: 'Varying carrier wave with signal.' },
        { q: 'AM stands for:', o: ['Amplitude Modulation', 'Angle Modulation', 'Audio Modulation', 'Analog Modulation'], c: 0, s: 'Amplitude Modulation.' }
      ]
    }
  },
  Chemistry: {
    'Class 11': {
      'Some Basic Concepts of Chemistry': [
        { q: 'Molality =', o: ['moles solute / kg solvent', 'moles solute / L solution', 'g solute / 100g solution', 'moles solute / moles solvent'], c: 0, s: 'm = n_solute / mass_solvent(kg).' },
        { q: 'Molarity =', o: ['moles solute / L solution', 'moles solute / kg solvent', 'g solute / 100g solution', 'moles solute / moles solvent'], c: 0, s: 'M = n_solute / V_solution(L).' },
        { q: 'Mole fraction of A:', o: ['n_A/(n_A+n_B)', 'n_A/n_B', 'n_B/n_A', '(n_A+n_B)/n_A'], c: 0, s: 'X_A = n_A/n_total.' },
        { q: 'Empirical formula:', o: ['Simplest whole number ratio', 'Molecular ratio', 'Actual number of atoms', 'Molar mass ratio'], c: 0, s: 'Simplest whole number ratio of atoms.' }
      ],
      'Structure of Atom': [
        { q: 'Bohr model:', o: ['Electrons in fixed orbits', 'Electrons in random paths', 'Electrons in cloud', 'Electrons in nucleus'], c: 0, s: 'Electrons revolve in fixed orbits.' },
        { q: 'Quantum numbers:', o: ['n, l, m, m_s', 'n, l, m', 'n, m, m_s', 'l, m, m_s'], c: 0, s: 'Four quantum numbers: n, l, m_l, m_s.' },
        { q: 'Aufbau principle:', o: ['Fill lower energy first', 'Fill higher energy first', 'Fill randomly', 'Fill by chance'], c: 0, s: 'Electrons fill orbitals in order of increasing energy.' }
      ],
      'Chemical Bonding and Molecular Structure': [
        { q: 'Ionic bond:', o: ['Electron transfer', 'Electron sharing', 'Electron delocalization', 'No electron involvement'], c: 0, s: 'Complete transfer of electrons.' },
        { q: 'Covalent bond:', o: ['Electron sharing', 'Electron transfer', 'No electron involvement', 'Proton transfer'], c: 0, s: 'Sharing of electron pairs.' },
        { q: 'Hydrogen bonding:', o: ['H with N, O, F', 'H with C', 'H with metals', 'H with itself'], c: 0, s: 'H bonded to highly electronegative N, O, F.' }
      ],
      'Thermodynamics': [
        { q: 'First law of thermodynamics:', o: ['ΔU = q + w', 'ΔU = q − w', 'ΔU = q × w', 'ΔU = q/w'], c: 0, s: 'ΔU = q + w (work done on system).' },
        { q: 'Enthalpy H:', o: ['H = U + PV', 'H = U − PV', 'H = U/PV', 'H = U/P + V'], c: 0, s: 'H = U + PV.' },
        { q: 'Spontaneous process:', o: ['ΔG < 0', 'ΔG > 0', 'ΔG = 0', 'ΔG = 1'], c: 0, s: 'ΔG negative for spontaneous.' }
      ],
      'Equilibrium': [
        { q: 'Equilibrium constant Kc:', o: ['Products / Reactants', 'Reactants / Products', 'Products × Reactants', 'Products + Reactants'], c: 0, s: 'Kc = [products]/[reactants] at equilibrium.' },
        { q: 'Le Chatelier principle:', o: ['System opposes change', 'System favors change', 'System ignores change', 'System accelerates change'], c: 0, s: 'System counteracts imposed change.' }
      ],
      'Redox Reactions': [
        { q: 'Oxidation:', o: ['Loss of electrons', 'Gain of electrons', 'No electron change', 'Proton loss'], c: 0, s: 'Loss of electrons.' },
        { q: 'Reduction:', o: ['Gain of electrons', 'Loss of electrons', 'No electron change', 'Proton gain'], c: 0, s: 'Gain of electrons.' }
      ],
      'Hydrogen': [
        { q: 'Isotopes of hydrogen:', o: ['Protium, Deuterium, Tritium', 'H, He, Li', 'Protium, Deuterium only', 'Tritium only'], c: 0, s: 'Three isotopes: ¹H, ²H, ³H.' },
        { q: 'Water formula:', o: ['H₂O', 'HO', 'H₂O₂', 'HO₂'], c: 0, s: 'H₂O.' }
      ],
      'The s-Block Elements': [
        { q: 'Alkali metals:', o: ['Group 1', 'Group 2', 'Group 17', 'Group 18'], c: 0, s: 'Group 1 elements.' },
        { q: 'Most reactive metal:', o: ['Cs', 'Na', 'K', 'Li'], c: 0, s: 'Cesium (most reactive alkali metal).' }
      ],
      'The p-Block Elements': [
        { q: 'Group 13:', o: ['Boron family', 'Carbon family', 'Nitrogen family', 'Oxygen family'], c: 0, s: 'Boron family.' },
        { q: 'Carbon allotropes:', o: ['Diamond, graphite, fullerene', 'Diamond only', 'Graphite only', 'Fullerene only'], c: 0, s: 'Diamond, graphite, buckminsterfullerene.' }
      ],
      'Organic Chemistry Basics': [
        { q: 'Isomerism:', o: ['Same formula, different structure', 'Different formula, same structure', 'Same formula, same structure', 'Different formula, different structure'], c: 0, s: 'Same molecular formula, different structures.' },
        { q: 'IUPAC:', o: ['International Union of Pure and Applied Chemistry', 'Indian Union of Pure and Applied Chemistry', 'International Union of Physics and Chemistry', 'None'], c: 0, s: 'IUPAC = International Union of Pure and Applied Chemistry.' }
      ],
      'Hydrocarbons': [
        { q: 'Alkanes general formula:', o: ['CₙH₂ₙ₊₂', 'CₙH₂ₙ', 'CₙH₂ₙ₋₂', 'CₙHₙ'], c: 0, s: 'CₙH₂ₙ₊₂.' },
        { q: 'Benzene formula:', o: ['C₆H₆', 'C₆H₁₂', 'C₆H₄', 'C₆H₈'], c: 0, s: 'C₆H₆.' }
      ],
      'Environmental Chemistry': [
        { q: 'Major air pollutant from vehicles:', o: ['CO', 'O₂', 'N₂', 'H₂O'], c: 0, s: 'Carbon monoxide.' },
        { q: 'Greenhouse gas:', o: ['CO₂', 'O₂', 'N₂', 'O₃'], c: 0, s: 'Carbon dioxide.' }
      ]
    },
    'Class 12': {
      'Solid State': [
        { q: 'Number of crystal systems:', o: ['7', '14', '32', '230'], c: 0, s: '7 crystal systems.' },
        { q: 'FCC coordination number:', o: ['12', '8', '6', '4'], c: 0, s: 'CN = 12.' },
        { q: 'Schottky defect:', o: ['Equal cations and anions missing', 'Cation missing', 'Anion missing', 'Electron trapped'], c: 0, s: 'Equal cations and anions missing.' },
        { q: 'n-type semiconductor:', o: ['Group 15 dopant', 'Group 13 dopant', 'Group 14 dopant', 'Group 2 dopant'], c: 0, s: 'Pentavalent dopant.' }
      ],
      'Solutions': [
        { q: 'Molality:', o: ['moles solute / kg solvent', 'moles solute / L solution', 'g solute / 100g solution', 'moles solute / moles solvent'], c: 0, s: 'm = n/kg solvent.' },
        { q: 'Raoult law:', o: ['p = x·p°', 'p = x/p°', 'p = p°/x', 'p = x + p°'], c: 0, s: 'p_A = x_A·p°_A.' },
        { q: 'ΔT_b =', o: ['i K_b m', 'K_b m', 'i K_b M', 'K_b M'], c: 0, s: 'ΔT_b = i·K_b·m.' }
      ],
      'Electrochemistry': [
        { q: 'Galvanic cell anode:', o: ['Negative', 'Positive', 'Neutral', 'Either'], c: 0, s: 'Anode is negative.' },
        { q: 'Nernst equation:', o: ['E = E° − (RT/nF)lnQ', 'E = E° + (RT/nF)lnQ', 'E = E° − (nF/RT)lnQ', 'E = E° + (nF/RT)lnQ'], c: 0, s: 'E = E° − (RT/nF)lnQ.' },
        { q: 'Faraday law:', o: ['m ∝ Q', 'm ∝ Q²', 'm ∝ 1/Q', 'm ∝ √Q'], c: 0, s: 'Mass ∝ charge.' }
      ],
      'Chemical Kinetics': [
        { q: 'Rate law order:', o: ['Sum of exponents', 'Product of exponents', 'Difference of exponents', 'Ratio of exponents'], c: 0, s: 'Sum of exponents.' },
        { q: 'First order t₁/₂:', o: ['0.693/k', '1/k', '2/k', 'k/0.693'], c: 0, s: 't₁/₂ = 0.693/k.' },
        { q: 'Arrhenius equation:', o: ['k = Ae^(−Ea/RT)', 'k = Ae^(Ea/RT)', 'k = AEa/RT', 'k = A/EaRT'], c: 0, s: 'k = Ae^(−Ea/RT).' }
      ],
      'Surface Chemistry': [
        { q: 'Adsorption:', o: ['Surface phenomenon', 'Bulk phenomenon', 'Both', 'Neither'], c: 0, s: 'Surface phenomenon.' },
        { q: 'Physisorption:', o: ['Weak van der Waals', 'Strong chemical bonds', 'Irreversible', 'High temp only'], c: 0, s: 'Weak van der Waals forces.' }
      ],
      'General Principles of Isolation of Elements': [
        { q: 'Froth flotation:', o: ['Sulfide ores', 'Oxide ores', 'Carbonate ores', 'Halide ores'], c: 0, s: 'For sulfide ores.' },
        { q: 'Ellingham diagram:', o: ['ΔG vs T', 'ΔH vs T', 'ΔS vs T', 'ΔG vs P'], c: 0, s: 'Gibbs energy vs temperature.' }
      ],
      'p-Block Elements': [
        { q: 'Group 15 hydrides basicity:', o: ['NH₃ > PH₃ > AsH₃ > SbH₃', 'NH₃ < PH₃ < AsH₃ < SbH₃', 'All equal', 'Random'], c: 0, s: 'Decreases down the group.' },
        { q: 'Noble gases:', o: ['Group 18', 'Group 1', 'Group 17', 'Group 2'], c: 0, s: 'Group 18.' }
      ],
      'd- and f-Block Elements': [
        { q: 'Transition metals:', o: ['Partially filled d orbitals', 'Completely filled d orbitals', 'No d orbitals', 's orbitals only'], c: 0, s: 'Partially filled d orbitals.' },
        { q: 'Lanthanoid contraction:', o: ['Decrease in size', 'Increase in size', 'No change', 'Random'], c: 0, s: 'Steady decrease in size.' }
      ],
      'Coordination Compounds': [
        { q: '[Co(NH₃)₆]Cl₃ oxidation state of Co:', o: ['+3', '+2', '+1', '0'], c: 0, s: 'Co is +3.' },
        { q: 'Coordination number:', o: ['Number of ligands', 'Number of metal atoms', 'Number of electrons', 'Number of protons'], c: 0, s: 'Number of donor atoms bonded to metal.' }
      ],
      'Haloalkanes and Haloarenes': [
        { q: 'SN1 favored by:', o: ['Tertiary substrate', 'Primary substrate', 'Secondary substrate', 'Methyl substrate'], c: 0, s: 'Tertiary substrate forms stable carbocation.' },
        { q: 'SN2 favored by:', o: ['Primary substrate', 'Tertiary substrate', 'Secondary substrate', 'Methyl only'], c: 0, s: 'Less hindered substrate.' }
      ],
      'Alcohols, Phenols and Ethers': [
        { q: 'Lucas test:', o: ['Distinguishes 1°, 2°, 3° alcohol', 'Distinguishes alcohol from phenol', 'Distinguishes ether from alcohol', 'None'], c: 0, s: 'Distinguishes classes of alcohols.' },
        { q: 'Phenol acidity:', o: ['More acidic than alcohol', 'Less acidic than alcohol', 'Equal to alcohol', 'Not acidic'], c: 0, s: 'Phenol more acidic due to resonance.' }
      ],
      'Aldehydes, Ketones and Carboxylic Acids': [
        { q: 'Tollens test:', o: ['Aldehydes positive', 'Ketones positive', 'Both positive', 'Neither'], c: 0, s: 'Aldehydes give silver mirror.' },
        { q: 'Carboxylic acid acidity:', o: ['More acidic than alcohol', 'Less acidic than alcohol', 'Equal to alcohol', 'Not acidic'], c: 0, s: 'Carboxylic acids more acidic.' }
      ],
      'Amines': [
        { q: 'Basic strength gas phase:', o: ['3° > 2° > 1° > NH₃', '1° > 2° > 3° > NH₃', 'NH₃ > 3° > 2° > 1°', 'All equal'], c: 0, s: '3° > 2° > 1° > NH₃ in gas phase.' },
        { q: 'Hoffmann bromamide:', o: ['Amine with one less C', 'Amine with same C', 'Amine with more C', 'Amide'], c: 0, s: 'R-CO-NH₂ → R-NH₂ (one less C).' }
      ],
      'Biomolecules': [
        { q: 'Carbohydrates formula:', o: ['Cₓ(H₂O)ᵧ', 'CₓH₂ₓOₓ', 'CₓHₓOₓ', 'CₓH₂ₓO₂ₓ'], c: 0, s: 'Cₓ(H₂O)ᵧ.' },
        { q: 'Glucose:', o: ['Aldohexose', 'Ketohexose', 'Aldopentose', 'Ketopentose'], c: 0, s: 'Aldohexose.' }
      ],
      'Polymers': [
        { q: 'Addition polymerization:', o: ['No by-product', 'Water eliminated', 'NH₃ eliminated', 'CO₂ eliminated'], c: 0, s: 'No small molecule eliminated.' },
        { q: 'Nylon-6,6:', o: ['Hexamethylenediamine + adipic acid', 'Glucose + fructose', 'Ethylene + styrene', 'Phenol + formaldehyde'], c: 0, s: 'Hexamethylenediamine + adipic acid.' }
      ],
      'Chemistry in Everyday Life': [
        { q: 'Antibiotics act on:', o: ['Bacteria', 'Viruses', 'Fungi', 'All'], c: 0, s: 'Antibacterial agents.' },
        { q: 'Aspirin is:', o: ['Analgesic', 'Antibiotic', 'Antiseptic', 'Tranquilizer'], c: 0, s: 'Pain reliever (analgesic).' }
      ]
    }
  },
  Biology: {
    'Class 11': {
      'The Living World': [
        { q: 'Taxonomy:', o: ['Classification of organisms', 'Study of cells', 'Study of genes', 'Study of ecosystems'], c: 0, s: 'Science of classification.' },
        { q: 'Binomial nomenclature:', o: ['Genus + species', 'Family + genus', 'Order + family', 'Class + order'], c: 0, s: 'Two-part naming system.' }
      ],
      'Biological Classification': [
        { q: 'Five kingdoms:', o: ['Monera, Protista, Fungi, Plantae, Animalia', 'Plantae, Animalia, Fungi, Bacteria, Virus', 'Monera, Protista, Plantae, Animalia, Virus', 'Fungi, Plantae, Animalia, Bacteria, Archaea'], c: 0, s: 'Whittaker\'s five kingdoms.' },
        { q: 'Viruses:', o: ['Acellular', 'Cellular', 'Prokaryotic', 'Eukaryotic'], c: 0, s: 'Acellular infectious agents.' }
      ],
      'Plant Kingdom': [
        { q: 'Gymnosperms:', o: ['Naked seeds', 'Covered seeds', 'No seeds', 'Spores only'], c: 0, s: 'Seeds not enclosed in ovary.' },
        { q: 'Angiosperms:', o: ['Covered seeds', 'Naked seeds', 'No seeds', 'Spores'], c: 0, s: 'Seeds enclosed in fruit.' }
      ],
      'Animal Kingdom': [
        { q: 'Porifera:', o: ['Sponges', 'Corals', 'Flatworms', 'Roundworms'], c: 0, s: 'Pore-bearing animals.' },
        { q: 'Arthropoda:', o: ['Jointed appendages', 'Soft body', 'Radial symmetry', 'No appendages'], c: 0, s: 'Jointed legs.' }
      ],
      'Cell: The Unit of Life': [
        { q: 'Cell theory:', o: ['All cells from pre-existing cells', 'Cells from non-living', 'Cells from molecules', 'Cells from atoms'], c: 0, s: 'Omnis cellula e cellula.' },
        { q: 'Mitochondria:', o: ['Powerhouse of cell', 'Kitchen of cell', 'Control center', 'Storage'], c: 0, s: 'ATP production.' }
      ],
      'Biomolecules': [
        { q: 'Enzymes:', o: ['Biological catalysts', 'Inorganic catalysts', 'Structural proteins', 'Storage proteins'], c: 0, s: 'Biological catalysts.' },
        { q: 'DNA:', o: ['Genetic material', 'Structural protein', 'Storage lipid', 'Energy molecule'], c: 0, s: 'Genetic information.' }
      ],
      'Cell Cycle and Cell Division': [
        { q: 'Mitosis:', o: ['Somatic cell division', 'Gamete formation', 'No division', 'Reduction division'], c: 0, s: 'Produces identical somatic cells.' },
        { q: 'Meiosis:', o: ['Gamete formation', 'Somatic division', 'No division', 'Reduction division'], c: 0, s: 'Reduction division.' }
      ],
      'Transport in Plants': [
        { q: 'Transpiration:', o: ['Water loss from leaves', 'Water absorption', 'Mineral transport', 'Food transport'], c: 0, s: 'Water vapor loss.' },
        { q: 'Osmosis:', o: ['Water movement across membrane', 'Solute movement', 'Both', 'Neither'], c: 0, s: 'Water across semipermeable membrane.' }
      ],
      'Mineral Nutrition': [
        { q: 'Nitrogen fixation:', o: ['N₂ to NH₃', 'NH₃ to N₂', 'N₂ to NO₃', 'NO₃ to N₂'], c: 0, s: 'Atmospheric nitrogen to ammonia.' },
        { q: 'Macronutrients:', o: ['N, P, K', 'Fe, Mn, Zn', 'Cu, B, Mo', 'Cl, Ni'], c: 0, s: 'Needed in large amounts.' }
      ],
      'Photosynthesis in Higher Plants': [
        { q: 'Chlorophyll:', o: ['Green pigment', 'Red pigment', 'Yellow pigment', 'Blue pigment'], c: 0, s: 'Absorbs light.' },
        { q: 'Calvin cycle:', o: ['Dark reaction', 'Light reaction', 'Both', 'Neither'], c: 0, s: 'Light-independent reaction.' }
      ],
      'Respiration in Plants': [
        { q: 'Glycolysis:', o: ['Glucose to pyruvate', 'Pyruvate to glucose', 'Glucose to CO₂', 'CO₂ to glucose'], c: 0, s: 'Glucose breakdown.' },
        { q: 'Aerobic respiration:', o: ['Requires O₂', 'Does not require O₂', 'Requires light', 'Requires dark'], c: 0, s: 'Oxygen-dependent.' }
      ],
      'Plant Growth and Development': [
        { q: 'Auxin:', o: ['Cell elongation', 'Cell division', 'Cell death', 'No effect'], c: 0, s: 'Promotes elongation.' },
        { q: 'Ethylene:', o: ['Fruit ripening', 'Seed germination', 'Root growth', 'Leaf fall'], c: 0, s: 'Ripening hormone.' }
      ],
      'Digestion and Absorption': [
        { q: 'Pepsin:', o: ['Protein digestion', 'Fat digestion', 'Carbohydrate digestion', 'Vitamin absorption'], c: 0, s: 'Protein-digesting enzyme.' },
        { q: 'Bile:', o: ['Emulsifies fats', 'Digests proteins', 'Digests carbs', 'Absorbs vitamins'], c: 0, s: 'Fat emulsification.' }
      ],
      'Breathing and Exchange of Gases': [
        { q: 'Hemoglobin:', o: ['O₂ transport', 'CO₂ transport', 'Nutrient transport', 'Hormone transport'], c: 0, s: 'Oxygen carrier.' },
        { q: 'Alveoli:', o: ['Gas exchange', 'Mucus production', 'Air filtration', 'Sound production'], c: 0, s: 'Site of gas exchange.' }
      ],
      'Body Fluids and Circulation': [
        { q: 'Heart:', o: ['Pumps blood', 'Filters blood', 'Stores blood', 'Produces blood'], c: 0, s: 'Muscular pump.' },
        { q: 'RBC:', o: ['O₂ transport', 'Clotting', 'Immunity', 'Nutrient transport'], c: 0, s: 'Contains hemoglobin.' }
      ],
      'Excretory Products and their Elimination': [
        { q: 'Nephron:', o: ['Kidney functional unit', 'Liver unit', 'Lung unit', 'Heart unit'], c: 0, s: 'Kidney structural unit.' },
        { q: 'Urea:', o: ['Nitrogenous waste', 'Oxygen carrier', 'Nutrient', 'Hormone'], c: 0, s: 'Excretory product.' }
      ],
      'Locomotion and Movement': [
        { q: 'Sarcomere:', o: ['Contractile unit', 'Energy unit', 'Structural unit', 'Storage unit'], c: 0, s: 'Muscle contractile unit.' },
        { q: 'Actin:', o: ['Thin filament', 'Thick filament', 'Membrane', 'Bone'], c: 0, s: 'Thin contractile filament.' }
      ],
      'Neural Control and Coordination': [
        { q: 'Neuron:', o: ['Nerve cell', 'Blood cell', 'Muscle cell', 'Skin cell'], c: 0, s: 'Nervous system cell.' },
        { q: 'Synapse:', o: ['Junction between neurons', 'Bone joint', 'Muscle attachment', 'Organ connection'], c: 0, s: 'Neuron-to-neuron junction.' }
      ],
      'Chemical Coordination and Integration': [
        { q: 'Endocrine glands:', o: ['Ductless glands', 'Ducted glands', 'Both', 'Neither'], c: 0, s: 'Secrete hormones directly.' },
        { q: 'Insulin:', o: ['Lowers blood sugar', 'Raises blood sugar', 'No effect', 'Stores fat'], c: 0, s: 'Pancreatic hormone.' }
      ]
    },
    'Class 12': {
      'Reproduction in Organisms': [
        { q: 'Asexual reproduction:', o: ['Single parent', 'Two parents', 'Gamete fusion', 'Meiosis only'], c: 0, s: 'One parent, no gamete fusion.' },
        { q: 'Binary fission:', o: ['Amoeba', 'Human', 'Bird', 'Mammal'], c: 0, s: 'Amoeba divides into two.' }
      ],
      'Sexual Reproduction in Flowering Plants': [
        { q: 'Stamen:', o: ['Male part', 'Female part', 'Petal', 'Sepal'], c: 0, s: 'Male reproductive organ.' },
        { q: 'Pollination:', o: ['Pollen transfer', 'Seed formation', 'Fruit formation', 'Flower formation'], c: 0, s: 'Pollen to stigma.' }
      ],
      'Human Reproduction': [
        { q: 'Spermatogenesis:', o: ['Testes', 'Ovary', 'Uterus', 'Penis'], c: 0, s: 'Seminiferous tubules.' },
        { q: 'Ovulation:', o: ['Day 14', 'Day 1', 'Day 7', 'Day 28'], c: 0, s: 'Mid-cycle release.' }
      ],
      'Reproductive Health': [
        { q: 'Contraceptive:', o: ['Prevents pregnancy', 'Causes pregnancy', 'Treats disease', 'Enhances fertility'], c: 0, s: 'Prevents conception.' },
        { q: 'Condom:', o: ['Barrier method', 'Hormonal method', 'Surgical method', 'Natural method'], c: 0, s: 'Physical barrier.' }
      ],
      'Principles of Inheritance and Variation': [
        { q: "Mendel's law of segregation:", o: ['Alleles separate', 'Alleles combine', 'Alleles mutate', 'Alleles disappear'], c: 0, s: 'Alleles segregate during gamete formation.' },
        { q: 'Dominant trait:', o: ['Expressed in heterozygote', 'Hidden in heterozygote', 'Never expressed', 'Always lethal'], c: 0, s: 'Expressed when present.' }
      ],
      'Molecular Basis of Inheritance': [
        { q: 'DNA structure:', o: ['Double helix', 'Single helix', 'Triple helix', 'Random coil'], c: 0, s: 'Watson-Crick model.' },
        { q: 'RNA:', o: ['Single-stranded', 'Double-stranded', 'Triple-stranded', 'Quadruple-stranded'], c: 0, s: 'Usually single-stranded.' }
      ],
      'Evolution': [
        { q: 'Natural selection:', o: ['Survival of fittest', 'Use and disuse', 'Acquired traits', 'Mutation only'], c: 0, s: 'Differential survival.' },
        { q: 'Fossils:', o: ['Evidence of evolution', 'Modern organisms', 'Future organisms', 'Artificial models'], c: 0, s: 'Historical evidence.' }
      ],
      'Human Health and Disease': [
        { q: 'Immunity:', o: ['Disease resistance', 'Disease causation', 'Disease spread', 'Disease cure'], c: 0, s: 'Resistance to pathogens.' },
        { q: 'Vaccine:', o: ['Prevents disease', 'Cures disease', 'Causes disease', 'Spreads disease'], c: 0, s: 'Prophylactic.' }
      ],
      'Strategies for Enhancement in Food Production': [
        { q: 'Animal breeding:', o: ['Improved varieties', 'Reduced varieties', 'Same varieties', 'No varieties'], c: 0, s: 'Selective mating.' },
        { q: 'Green Revolution:', o: ['Increased food production', 'Decreased production', 'No change', 'Food import'], c: 0, s: 'Crop yield increase.' }
      ],
      'Microbes in Human Welfare': [
        { q: 'Antibiotics:', o: ['Kill bacteria', 'Kill viruses', 'Kill fungi', 'Kill all'], c: 0, s: 'Antimicrobial substances.' },
        { q: 'Penicillin:', o: ['Fungus', 'Bacteria', 'Virus', 'Plant'], c: 0, s: 'From Penicillium.' }
      ],
      'Biotechnology: Principles and Processes': [
        { q: 'Restriction enzyme:', o: ['Cuts DNA at specific sites', 'Copies DNA', 'Transcribes DNA', 'Translates DNA'], c: 0, s: 'Molecular scissors.' },
        { q: 'PCR:', o: ['Amplifies DNA', 'Sequences DNA', 'Edits DNA', 'Destroys DNA'], c: 0, s: 'Polymerase chain reaction.' }
      ],
      'Biotechnology and its Applications': [
        { q: 'Bt cotton:', o: ['Insect-resistant', 'Disease-resistant', 'Drought-resistant', 'Salt-resistant'], c: 0, s: 'Cry protein kills bollworm.' },
        { q: 'Insulin:', o: ['Diabetes treatment', 'Cancer treatment', 'Infection treatment', 'Allergy treatment'], c: 0, s: 'Blood sugar regulation.' }
      ],
      'Organisms and Populations': [
        { q: 'Population:', o: ['Same species in area', 'Different species in area', 'All organisms', 'Single organism'], c: 0, s: 'Same species group.' },
        { q: 'Carrying capacity:', o: ['Max sustainable population', 'Min population', 'Average population', 'Zero population'], c: 0, s: 'Environmental limit.' }
      ],
      'Ecosystem': [
        { q: 'Energy flow:', o: ['Unidirectional', 'Bidirectional', 'Cyclic', 'Random'], c: 0, s: 'One-way flow.' },
        { q: 'Food chain:', o: ['Energy transfer sequence', 'Nutrient cycle', 'Water cycle', 'Carbon cycle'], c: 0, s: 'Who eats whom.' }
      ],
      'Biodiversity and Conservation': [
        { q: 'Biodiversity:', o: ['Variety of life', 'Single species', 'No life', 'Uniform life'], c: 0, s: 'Variety at all levels.' },
        { q: 'Hotspot:', o: ['High diversity, high threat', 'Low diversity, low threat', 'High diversity, low threat', 'Low diversity, high threat'], c: 0, s: 'Rich and threatened.' }
      ],
      'Environmental Issues': [
        { q: 'Air pollution:', o: ['Harmful substances in air', 'Clean air', 'Fresh air', 'Pure oxygen'], c: 0, s: 'Contaminated air.' },
        { q: 'Global warming:', o: ['Increased Earth temperature', 'Decreased Earth temperature', 'Constant temperature', 'No temperature'], c: 0, s: 'Greenhouse effect.' }
      ]
    }
  },
  Mathematics: {
    'Class 11': {
      'Sets': [
        { q: 'Set:', o: ['Well-defined collection', 'Random collection', 'Empty collection', 'Infinite collection'], c: 0, s: 'Well-defined collection of objects.' },
        { q: 'Empty set:', o: ['Set with no elements', 'Set with one element', 'Set with all elements', 'Set with two elements'], c: 0, s: '{} or ∅.' }
      ],
      'Relations and Functions': [
        { q: 'Function:', o: ['Each input has one output', 'Each input has many outputs', 'Each output has one input', 'No relation'], c: 0, s: 'Unique output for each input.' },
        { q: 'Domain:', o: ['Set of all inputs', 'Set of all outputs', 'Set of all pairs', 'Set of all values'], c: 0, s: 'All possible input values.' }
      ],
      'Trigonometric Functions': [
        { q: 'sin²θ + cos²θ =', o: ['1', '0', '−1', '2'], c: 0, s: 'Pythagorean identity = 1.' },
        { q: 'tan θ =', o: ['sin θ / cos θ', 'cos θ / sin θ', 'sin θ × cos θ', 'sin θ + cos θ'], c: 0, s: 'Ratio of sine to cosine.' }
      ],
      'Complex Numbers': [
        { q: 'i =', o: ['√(−1)', '√1', '√0', '√2'], c: 0, s: 'Imaginary unit.' },
        { q: '|z| for z = a + bi:', o: ['√(a²+b²)', 'a²+b²', '√(a²−b²)', 'a−bi'], c: 0, s: 'Modulus = √(a²+b²).' }
      ],
      'Linear Inequalities': [
        { q: 'x > 5 means:', o: ['x is greater than 5', 'x is less than 5', 'x equals 5', 'x ≠ 5'], c: 0, s: 'Strict inequality.' },
        { q: 'Solution set:', o: ['All values satisfying inequality', 'No values', 'One value', 'Two values'], c: 0, s: 'Values making inequality true.' }
      ],
      'Permutations and Combinations': [
        { q: 'Permutation:', o: ['Arrangement of objects', 'Selection of objects', 'Both', 'Neither'], c: 0, s: 'Order matters.' },
        { q: 'Combination:', o: ['Selection of objects', 'Arrangement of objects', 'Both', 'Neither'], c: 0, s: 'Order does not matter.' }
      ],
      'Binomial Theorem': [
        { q: '(a+b)² =', o: ['a² + 2ab + b²', 'a² − 2ab + b²', 'a² + b²', '2a + 2b'], c: 0, s: 'Expansion formula.' },
        { q: 'Binomial coefficient:', o: ['Number of ways to choose', 'Number of ways to arrange', 'Total objects', 'Selected objects'], c: 0, s: 'nCr.' }
      ],
      'Sequences and Series': [
        { q: 'Arithmetic progression:', o: ['Constant difference', 'Constant ratio', 'Constant sum', 'Constant product'], c: 0, s: 'Common difference.' },
        { q: 'Geometric progression:', o: ['Constant ratio', 'Constant difference', 'Constant sum', 'Constant product'], c: 0, s: 'Constant ratio.' }
      ],
      'Straight Lines': [
        { q: 'Slope:', o: ['Rise over run', 'Run over rise', 'Run × rise', 'Run − rise'], c: 0, s: 'Δy/Δx.' },
        { q: 'Parallel lines:', o: ['Equal slopes', 'Negative slopes', 'Zero slopes', 'Undefined slopes'], c: 0, s: 'Same slope.' }
      ],
      'Conic Sections': [
        { q: 'Circle:', o: ['Set of points equidistant from center', 'Set of points equidistant from two points', 'Set of points on line', 'Set of points on curve'], c: 0, s: 'Locus definition.' },
        { q: 'Parabola:', o: ['U-shaped curve', 'Straight line', 'Circle', 'Ellipse'], c: 0, s: 'Quadratic curve.' }
      ],
      'Three Dimensional Geometry': [
        { q: '3D coordinates:', o: ['(x, y, z)', '(x, y)', '(x, z)', '(y, z)'], c: 0, s: 'Three dimensions.' },
        { q: 'Distance formula:', o: ['√((x₂−x₁)²+(y₂−y₁)²+(z₂−z₁)²)', '√((x₂−x₁)²+(y₂−y₁)²)', '(x₂−x₁)+(y₂−y₁)+(z₂−z₁)', 'None'], c: 0, s: '3D distance.' }
      ],
      'Limits and Derivatives': [
        { q: 'Derivative:', o: ['Rate of change', 'Area under curve', 'Volume', 'Surface area'], c: 0, s: 'Instantaneous rate of change.' },
        { q: 'd/dx(xⁿ) =', o: ['nxⁿ⁻¹', 'xⁿ⁻¹', 'nxⁿ', 'xⁿ/n'], c: 0, s: 'Power rule.' }
      ],
      'Mathematical Reasoning': [
        { q: 'Statement:', o: ['True or false sentence', 'Question', 'Command', 'Exclamation'], c: 0, s: 'Assertion that is true or false.' },
        { q: 'Implication:', o: ['If p then q', 'p and q', 'p or q', 'not p'], c: 0, s: 'Conditional statement.' }
      ],
      'Statistics': [
        { q: 'Mean:', o: ['Sum / count', 'Sum × count', 'Sum − count', 'Sum + count'], c: 0, s: 'Average value.' },
        { q: 'Median:', o: ['Middle value', 'Most frequent value', 'Highest value', 'Lowest value'], c: 0, s: 'Middle when sorted.' }
      ],
      'Probability': [
        { q: 'Probability:', o: ['Favorable / total outcomes', 'Total / favorable', 'Favorable × total', 'Favorable + total'], c: 0, s: '0 to 1 range.' },
        { q: 'Impossible event:', o: ['0', '1', '0.5', '−1'], c: 0, s: 'Cannot happen.' }
      ]
    },
    'Class 12': {
      'Relations and Functions': [
        { q: 'Relation:', o: ['Set of ordered pairs', 'Single pair', 'No pairs', 'Infinite pairs'], c: 0, s: 'Subset of Cartesian product.' },
        { q: 'Reflexive:', o: ['aRa for all a', 'aRb for all a,b', 'aRa for no a', 'aRb for no a,b'], c: 0, s: 'Every element related to itself.' }
      ],
      'Inverse Trigonometric Functions': [
        { q: 'sin⁻¹(1/2) =', o: ['π/6', 'π/4', 'π/3', 'π/2'], c: 0, s: 'sin(π/6) = 1/2.' },
        { q: 'cos⁻¹(1/2) =', o: ['π/3', 'π/6', 'π/4', 'π/2'], c: 0, s: 'cos(π/3) = 1/2.' }
      ],
      'Matrices': [
        { q: 'Matrix:', o: ['Rectangular array of numbers', 'Single number', 'Single row', 'Single column'], c: 0, s: 'Array of elements.' },
        { q: 'Identity matrix:', o: ['1s on diagonal, 0s elsewhere', 'All 1s', 'All 0s', 'Random'], c: 0, s: 'Multiplicative identity.' }
      ],
      'Determinants': [
        { q: 'Determinant:', o: ['Scalar from square matrix', 'Scalar from any matrix', 'Vector', 'Matrix'], c: 0, s: 'Scalar value associated with square matrix.' },
        { q: 'det(A) = 0 means:', o: ['Singular matrix', 'Non-singular matrix', 'Identity matrix', 'Zero matrix'], c: 0, s: 'No inverse exists.' }
      ],
      'Continuity and Differentiability': [
        { q: 'Continuous at x = a:', o: ['lim = f(a)', 'lim ≠ f(a)', 'No limit', 'f(a) undefined'], c: 0, s: 'Three conditions met.' },
        { q: 'Differentiable:', o: ['Has derivative', 'No derivative', 'Constant derivative', 'Zero derivative'], c: 0, s: 'Derivative exists.' }
      ],
      'Application of Derivatives': [
        { q: 'Tangent slope:', o: ['Derivative at point', 'Integral at point', 'Value at point', 'Second derivative'], c: 0, s: 'dy/dx at point.' },
        { q: 'Maximum:', o: ['Derivative = 0, second derivative < 0', 'Derivative = 0, second derivative > 0', 'Derivative ≠ 0', 'Second derivative = 0'], c: 0, s: 'First derivative test.' }
      ],
      'Integrals': [
        { q: 'Indefinite integral:', o: ['Family of antiderivatives', 'Single function', 'Area under curve', 'Slope'], c: 0, s: '∫f(x)dx = F(x) + C.' },
        { q: 'Definite integral:', o: ['Area under curve', 'Slope at point', 'Volume', 'Surface area'], c: 0, s: '∫ₐᵇ f(x)dx.' }
      ],
      'Application of Integrals': [
        { q: 'Area under curve:', o: ['∫ₐᵇ f(x)dx', '∫f(x)dx', 'f(b)−f(a)', 'f(a)−f(b)'], c: 0, s: 'Definite integral gives area.' },
        { q: 'Area between curves:', o: ['∫ₐᵇ (upper − lower)dx', '∫ₐᵇ (lower − upper)dx', '∫ₐᵇ (upper + lower)dx', 'None'], c: 0, s: 'Top minus bottom.' }
      ],
      'Differential Equations': [
        { q: 'Order:', o: ['Highest derivative order', 'Lowest derivative order', 'Number of derivatives', 'Number of terms'], c: 0, s: 'Highest derivative present.' },
        { q: 'Degree:', o: ['Power of highest derivative', 'Power of lowest derivative', 'Sum of powers', 'Product of powers'], c: 0, s: 'Highest power (if polynomial).' }
      ],
      'Vector Algebra': [
        { q: 'Vector:', o: ['Magnitude and direction', 'Magnitude only', 'Direction only', 'Neither'], c: 0, s: 'Both magnitude and direction.' },
        { q: 'Dot product:', o: ['Scalar', 'Vector', 'Matrix', 'Tensor'], c: 0, s: 'Scalar result.' }
      ],
      'Three Dimensional Geometry': [
        { q: 'Line in 3D:', o: ['Point + direction', 'Point only', 'Direction only', 'Plane only'], c: 0, s: 'Point and direction vector.' },
        { q: 'Plane:', o: ['Point + normal', 'Line only', 'Point only', 'Curve only'], c: 0, s: 'Point and normal vector.' }
      ],
      'Linear Programming': [
        { q: 'Objective function:', o: ['Function to optimize', 'Constraint', 'Feasible region', 'Optimal point'], c: 0, s: 'Maximize or minimize.' },
        { q: 'Feasible region:', o: ['Region satisfying all constraints', 'Region violating constraints', 'Empty region', 'Whole plane'], c: 0, s: 'All constraints satisfied.' }
      ],
      'Probability': [
        { q: 'Sample space:', o: ['All possible outcomes', 'One outcome', 'No outcomes', 'Favorable outcomes'], c: 0, s: 'Set of all outcomes.' },
        { q: 'Independent events:', o: ['P(A∩B) = P(A)P(B)', 'P(A∩B) ≠ P(A)P(B)', 'P(A∩B) = 0', 'P(A∩B) = 1'], c: 0, s: 'Product rule.' }
      ]
    }
  }
};

function qNum(n) { return String(n).padStart(4, '0'); }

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

function formatQuestion(q) {
  const optStr = q.options.map((o) => "'" + jsStr(o.text) + "'").join(',');
  const correctStr = q.correctOptionIds.map(id => "'" + id + "'").join(',');
  let text = `  q('${q.id}','${q.subject}','${q.class}','${q.chapter}','${q.topic}','${q.difficulty}','single_correct',\n`;
  text += `    '${jsStr(q.questionText)}',\n`;
  text += `    [${optStr}],\n`;
  text += `    [${correctStr}],\n`;
  text += `    '${jsStr(q.solutionText)}',\n`;
  text += `    ['${q.tags.map(t => jsStr(t)).join("', '")}']\n`;
  text += `  );\n`;
  return text;
}

for (const cls of ['Class 11', 'Class 12']) {
  for (const subject of ['Physics', 'Chemistry', 'Biology', 'Mathematics']) {
    const fname = `class${cls.replace('Class ', '').replace(' ', '').toLowerCase()}-additional-questions-${subject.toLowerCase()}.js`;
    const fpath = path.join(dataDir, fname);

    if (!fs.existsSync(fpath)) {
      console.log(`SKIP: ${fname} not found`);
      continue;
    }

    const content = fs.readFileSync(fpath, 'utf8');

    // Find the marker and keep everything before it (real questions)
    const marker = '// ============ Additional Questions ============';
    const markerIdx = content.indexOf(marker);

    if (markerIdx === -1) {
      console.log(`SKIP: ${fname} - no marker found`);
      continue;
    }

    const header = content.slice(0, markerIdx);

    // Count real questions before the marker
    const realCount = (header.match(/q\(/g) || []).length;
    const needed = 250 - realCount;

    if (needed <= 0) {
      console.log(`SKIP: ${fname} already has ${realCount} questions`);
      continue;
    }

    const diffs = ['Easy', 'Medium', 'Hard'];
    const chapterTopics = REAL_CONTENT[subject][cls];
    const chapterNames = Object.keys(chapterTopics);
    const questions = [];
    let qIdx = realCount;
    let chIdx = 0;

    while (questions.length < needed) {
      const chapter = chapterNames[chIdx % chapterNames.length];
      const topics = chapterTopics[chapter];
      if (!topics || topics.length === 0) {
        chIdx++;
        continue;
      }
      const topicInfo = topics[qIdx % topics.length];
      const difficulty = diffs[qIdx % 3];

      const prefix = subject.slice(0, 3).toUpperCase();
      const id = `${prefix}-${cls.replace(' ', '')}-NEW-GEN-${qNum(qIdx)}`;

      questions.push(genQuestion(id, subject, cls, chapter, topicInfo.q || chapter, difficulty,
        topicInfo.q,
        topicInfo.o,
        topicInfo.c,
        topicInfo.s));
      qIdx++;
      chIdx++;
    }

    const clsShort = cls.replace('Class ', '').replace(' ', '').toUpperCase();
    const newContent = header + '\n\n  // ============ Additional Questions ============\n' + questions.map(q => formatQuestion(q)).join('\n') + `\n  window.__JEE_CLASS${clsShort}_ADDITIONAL_${subject.toUpperCase()}__ = QS;\n})();\n`;
    fs.writeFileSync(fpath, newContent);
    console.log(`Updated ${fname}: ${realCount} real + ${questions.length} new = ${realCount + questions.length} total`);
  }
}

console.log('\nDone replacing placeholders with real content');
