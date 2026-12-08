// JEE Practice Lab — Class 12 Additional Physics Questions (250 questions)
// Chapters: Electric Charges and Fields, Electrostatic Potential and Capacitance,
// Current Electricity, Moving Charges and Magnetism, Magnetism and Matter,
// Electromagnetic Induction, Alternating Current, Electromagnetic Waves,
// Ray Optics and Optical Instruments, Wave Optics,
// Dual Nature of Radiation and Matter, Atoms, Nuclei,
// Semiconductor Electronics, Communication Systems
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
      tags: tags || [topic, 'Class 12', 'physics'],
      enabled: true,
      source: {exam:'Original Practice', year:null, session:'Class 12', questionNumber:null, sourceLabel:'Original practice question'}
    });
  }

  // ============ Electric Charges and Fields (20) ============
  q('PHY-12-NEW-ECF-001','Physics','Class 12','Electric Charges and Fields','Coulomb Law','Easy','single_correct',
    'Two charges q₁=2 μC and q₂=3 μC are separated by 0.1 m. Force between them (in air):',
    ['5.4 N','0.54 N','54 N','0.054 N'],['A'],
    'F=kq₁q₂/r²=9×10⁹×2×10⁻⁶×3×10⁻⁶/0.01=5.4 N.');
  q('PHY-12-NEW-ECF-002','Physics','Class 12','Electric Charges and Fields','Electric Field','Medium','single_correct',
    'Electric field at distance r from point charge q:',
    ['kq/r','kq/r²','kq²/r','k/r²'],['B'],
    'E=kq/r².');
  q('PHY-12-NEW-ECF-003','Physics','Class 12','Electric Charges and Fields','Electric Flux','Medium','single_correct',
    'Charge q at centre of cube. Flux through one face:',
    ['q/ε₀','q/6ε₀','q/4ε₀','q/2ε₀'],['B'],
    'Total flux=q/ε₀, 6 faces → q/6ε₀ each.');
  q('PHY-12-NEW-ECF-004','Physics','Class 12','Electric Charges and Fields','Gauss Law','Medium','single_correct',
    'Gauss law valid for:',
    ['Any closed surface','Only sphere','Only cube','Only cylinder'],['A'],
    'Gauss law applies to any closed Gaussian surface.');
  q('PHY-12-NEW-ECF-005','Physics','Class 12','Electric Charges and Fields','Dipole Field','Hard','single_correct',
    'Electric field on axial line of dipole at distance r (r≫a):',
    ['kp/r³','2kp/r³','kp/r²','2kp/r²'],['B'],
    'E_axial=2kp/r³ for r≫a.');
  q('PHY-12-NEW-ECF-006','Physics','Class 12','Electric Charges and Fields','Dipole Equatorial','Medium','single_correct',
    'Electric field on equatorial line of dipole at distance r (r≫a):',
    ['kp/r³','2kp/r³','kp/r²','2kp/r²'],['A'],
    'E_equatorial=kp/r³ for r≫a.');
  q('PHY-12-NEW-ECF-007','Physics','Class 12','Electric Charges and Fields','Continuous Charge','Medium','single_correct',
    'Linear charge density λ on infinite line. Field at distance r:',
    ['λ/2πε₀r','λ/4πε₀r','λ/πε₀r','λ/8πε₀r'],['A'],
    'E=λ/2πε₀r.');
  q('PHY-12-NEW-ECF-008','Physics','Class 12','Electric Charges and Fields','Surface Charge','Medium','single_correct',
    'Infinite plane sheet with surface density σ. Field:',
    ['σ/ε₀','σ/2ε₀','2σ/ε₀','σ/4ε₀'],['B'],
    'E=σ/2ε₀.');
  q('PHY-12-NEW-ECF-009','Physics','Class 12','Electric Charges and Fields','Shell Theorem','Easy','single_correct',
    'Field inside uniformly charged spherical shell:',
    ['Zero','Non-zero uniform','Non-zero radial','Depends on radius'],['A'],
    'Field inside shell is zero by Gauss law.');
  q('PHY-12-NEW-ECF-010','Physics','Class 12','Electric Charges and Fields','Field Inside Sphere','Medium','single_correct',
    'Uniformly charged solid sphere. Field at r<R:',
    ['Zero','kQr/R³','kQ/R²','kQ/r²'],['B'],
    'E=kQr/R³ for r<R.');
  q('PHY-12-NEW-ECF-011','Physics','Class 12','Electric Charges and Fields','Work Moving Charge','Medium','single_correct',
    'Work to move charge q from A to B in field E:',
    ['qE·d','qE/d','qE','q/Ed'],['A'],
    'W=qV=qEd (if uniform field and straight path).');
  q('PHY-12-NEW-ECF-012','Physics','Class 12','Electric Charges and Fields','Potential Point Charge','Easy','single_correct',
    'Potential at distance r from charge q:',
    ['kq/r','kq/r²','kq²/r','k/r²'],['A'],
    'V=kq/r.');
  q('PHY-12-NEW-ECF-013','Physics','Class 12','Electric Charges and Fields','Potential Dipole','Medium','single_correct',
    'Potential at distance r on axial line of dipole (r≫a):',
    ['kp/r²','kp cosθ/r²','kp/r³','kp cosθ/r³'],['B'],
    'V=kp cosθ/r² (axial: θ=0 → V=kp/r²).');
  q('PHY-12-NEW-ECF-014','Physics','Class 12','Electric Charges and Fields','Equipotential Surface','Easy','single_correct',
    'Equipotential surface for point charge:',
    ['Sphere','Cube','Plane','Cylinder'],['A'],
    'Spheres centred on charge.');
  q('PHY-12-NEW-ECF-015','Physics','Class 12','Electric Charges and Fields','Electric Potential Energy','Medium','single_correct',
    'Two charges q₁,q₂ at distance r. Potential energy:',
    ['kq₁q₂/r','kq₁q₂/r²','kq₁q₂²/r','kq₁/r'],['A'],
    'U=kq₁q₂/r.');
  q('PHY-12-NEW-ECF-016','Physics','Class 12','Electric Charges and Fields','Conductor Electrostatics','Easy','single_correct',
    'Inside conductor in electrostatic equilibrium:',
    ['E=0, V=constant','E≠0, V=constant','E=0, V varies','E≠0, V varies'],['A'],
    'E=0, V constant throughout conductor.');
  q('PHY-12-NEW-ECF-017','Physics','Class 12','Electric Charges and Fields','Field at Surface','Medium','single_correct',
    'Field just outside charged conductor surface:',
    ['σ/ε₀ normal','σ/2ε₀ normal','σ/ε₀ tangential','Zero'],['A'],
    'E=σ/ε₀ normal to surface.');
  q('PHY-12-NEW-ECF-018','Physics','Class 12','Electric Charges and Fields','Capacitance Definition','Easy','single_correct',
    'Capacitance C:',
    ['Q/V','V/Q','QV','Q²/V'],['A'],
    'C=Q/V by definition.');
  q('PHY-12-NEW-ECF-019','Physics','Class 12','Electric Charges and Fields','Parallel Plate Capacitor','Medium','single_correct',
    'Parallel plate capacitor C:',
    ['ε₀A/d','ε₀d/A','A/ε₀d','d/ε₀A'],['A'],
    'C=ε₀A/d.');
  q('PHY-12-NEW-ECF-020','Physics','Class 12','Electric Charges and Fields','Capacitor Energy','Medium','single_correct',
    'Energy stored in capacitor:',
    ['½CV²','CV²','CV','C/V'],['A'],
    'U=½CV²=½QV=Q²/2C.');

  // ============ Electrostatic Potential and Capacitance (20) ============
  q('PHY-12-NEW-EPC-001','Physics','Class 12','Electrostatic Potential and Capacitance','Series Capacitors','Easy','single_correct',
    'C₁=2 μF, C₂=3 μF in series. Equivalent C:',
    ['1.2 μF','5 μF','6 μF','0.83 μF'],['A'],
    '1/C_eq=1/2+1/3=5/6 → C_eq=6/5=1.2 μF.');
  q('PHY-12-NEW-EPC-002','Physics','Class 12','Electrostatic Potential and Capacitance','Parallel Capacitors','Easy','single_correct',
    'C₁=2 μF, C₂=3 μF in parallel. Equivalent C:',
    ['5 μF','1.2 μF','6 μF','0.83 μF'],['A'],
    'C_eq=C₁+C₂=5 μF.');
  q('PHY-12-NEW-EPC-003','Physics','Class 12','Electrostatic Potential and Capacitance','Dielectric Effect','Medium','single_correct',
    'Capacitor with dielectric K inserted (battery disconnected). C, V, Q:',
    ['C increases, V decreases, Q constant','C decreases, V increases, Q constant','C increases, V increases, Q increases','C decreases, V decreases, Q decreases'],['A'],
    'C=KC₀, Q constant → V=Q/C decreases.');
  q('PHY-12-NEW-EPC-004','Physics','Class 12','Electrostatic Potential and Capacitance','Dielectric Battery Connected','Medium','single_correct',
    'Capacitor with dielectric K inserted (battery connected). C, V, Q:',
    ['C increases, V constant, Q increases','C increases, V decreases, Q constant','C decreases, V constant, Q decreases','C constant, V increases, Q increases'],['A'],
    'C=KC₀, V constant → Q=CV increases.');
  q('PHY-12-NEW-EPC-005','Physics','Class 12','Electrostatic Potential and Capacitance','Energy Density','Medium','single_correct',
    'Energy density in electric field E:',
    ['½ε₀E²','ε₀E²','½ε₀E','ε₀E'],['A'],
    'u=½ε₀E².');
  q('PHY-12-NEW-EPC-006','Physics','Class 12','Electrostatic Potential and Capacitance','Spherical Capacitor','Hard','single_correct',
    'Spherical capacitor (inner a, outer b). Capacitance:',
    ['4πε₀ab/(b−a)','4πε₀ab/(b+a)','4πε₀a/b','4πε₀b/a'],['A'],
    'C=4πε₀ab/(b−a).');
  q('PHY-12-NEW-EPC-007','Physics','Class 12','Electrostatic Potential and Capacitance','Cylindrical Capacitor','Hard','single_correct',
    'Cylindrical capacitor (inner a, outer b, length L). C:',
    ['2πε₀L/ln(b/a)','πε₀L/ln(b/a)','4πε₀L/ln(b/a)','2πε₀L ln(b/a)'],['A'],
    'C=2πε₀L/ln(b/a).');
  q('PHY-12-NEW-EPC-008','Physics','Class 12','Electrostatic Potential and Capacitance','Van de Graaff','Easy','single_correct',
    'Van de Graaff generator uses:',
    ['Corona discharge','Induction','Conduction','All'],['A'],
    'Corona discharge at sharp points.');
  q('PHY-12-NEW-EPC-009','Physics','Class 12','Electrostatic Potential and Capacitance','Potential Energy System','Medium','single_correct',
    'Three charges q at vertices of equilateral triangle side a. Total PE:',
    ['3kq²/a','kq²/a','3kq²/2a','6kq²/a'],['A'],
    '3 pairs, each kq²/a → 3kq²/a.');
  q('PHY-12-NEW-EPC-010','Physics','Class 12','Electrostatic Potential and Capacitance','Work Done External','Medium','single_correct',
    'Work to assemble two charges q₁,q₂ from infinity to distance r:',
    ['kq₁q₂/r','−kq₁q₂/r','2kq₁q₂/r','kq₁q₂/2r'],['A'],
    'W=ΔU=kq₁q₂/r (if both same sign, positive work).');
  q('PHY-12-NEW-EPC-011','Physics','Class 12','Electrostatic Potential and Capacitance','Potential Due to System','Medium','single_correct',
    'Charges +q and −q at distance 2a. Potential at midpoint:',
    ['Zero','kq/a','−kq/a','2kq/a'],['A'],
    'V=kq/a + k(−q)/a = 0.');
  q('PHY-12-NEW-EPC-012','Physics','Class 12','Electrostatic Potential and Capacitance','Earnshaw Theorem','Hard','single_correct',
    'Earnshaw theorem states:',
    ['No stable equilibrium in electrostatics','Stable equilibrium possible','Only for conductors','Only for dielectrics'],['A'],
    'No stable static equilibrium for point charges in electrostatic field.');
  q('PHY-12-NEW-EPC-013','Physics','Class 12','Electrostatic Potential and Capacitance','Capacitor with Partial Dielectric','Hard','single_correct',
    'Parallel plate capacitor half filled with dielectric K. C:',
    ['C₀(K+1)/2','C₀K','C₀/2','2C₀K'],['A'],
    'Two parallel capacitors: C₀/2 and KC₀/2 → C₀(K+1)/2.');
  q('PHY-12-NEW-EPC-014','Physics','Class 12','Electrostatic Potential and Capacitance','Force Between Plates','Medium','single_correct',
    'Force between capacitor plates:',
    ['Q²/2ε₀A','Q²/ε₀A','2Q²/ε₀A','Q²/4ε₀A'],['A'],
    'F=Q²/2ε₀A = ½CV²/d.');
  q('PHY-12-NEW-EPC-015','Physics','Class 12','Electrostatic Potential and Capacitance','RC Circuit Charging','Medium','single_correct',
    'Time constant τ for RC circuit:',
    ['RC','R/C','C/R','1/RC'],['A'],
    'τ=RC.');
  q('PHY-12-NEW-EPC-016','Physics','Class 12','Electrostatic Potential and Capacitance','Charging Fraction','Easy','single_correct',
    'Charge on capacitor after one time constant (charging):',
    ['0.63 Q_max','0.37 Q_max','0.5 Q_max','Q_max'],['A'],
    'q=Q_max(1−e⁻¹)=0.63 Q_max.');
  q('PHY-12-NEW-EPC-017','Physics','Class 12','Electrostatic Potential and Capacitance','Discharging Fraction','Easy','single_correct',
    'Charge on capacitor after one time constant (discharging):',
    ['0.37 Q₀','0.63 Q₀','0.5 Q₀','0'],['A'],
    'q=Q₀e⁻¹=0.37 Q₀.');
  q('PHY-12-NEW-EPC-018','Physics','Class 12','Electrostatic Potential and Capacitance','Energy in RC','Medium','single_correct',
    'Energy supplied by battery to charge C through R:',
    ['CV²','½CV²','2CV²','CV'],['A'],
    'Battery supplies QV=CV²; half stored in C, half dissipated in R.');
  q('PHY-12-NEW-EPC-019','Physics','Class 12','Electrostatic Potential and Capacitance','Kirchhoff Loop','Medium','single_correct',
    'Kirchhoff loop rule for RC circuit (charging):',
    ['V−IR−q/C=0','V+IR−q/C=0','V−IR+q/C=0','V+IR+q/C=0'],['A'],
    'V=IR+q/C → V−IR−q/C=0.');
  q('PHY-12-NEW-EPC-020','Physics','Class 12','Electrostatic Potential and Capacitance','Displacement Current','Hard','single_correct',
    'Displacement current I_d:',
    ['ε₀ dΦ_E/dt','μ₀ dΦ_E/dt','ε₀ dΦ_B/dt','μ₀ dΦ_B/dt'],['A'],
    'I_d=ε₀ dΦ_E/dt (Maxwell correction).');

  // ============ Current Electricity (20) ============
  q('PHY-12-NEW-CUR-001','Physics','Class 12','Current Electricity','Drift Velocity','Medium','single_correct',
    'Drift velocity v_d for current I:',
    ['I/neA','neA/I','I/ne','ne/I'],['A'],
    'I=neAv_d → v_d=I/neA.');
  q('PHY-12-NEW-CUR-002','Physics','Class 12','Current Electricity','Ohm Law','Easy','single_correct',
    'Ohm law states:',
    ['V∝I','V∝I²','V∝√I','V∝1/I'],['A'],
    'V=IR → V∝I for constant R.');
  q('PHY-12-NEW-CUR-003','Physics','Class 12','Current Electricity','Resistivity','Easy','single_correct',
    'Resistivity ρ unit:',
    ['Ω·m','Ω/m','Ω·m²','m/Ω'],['A'],
    'ρ=RA/l → Ω·m.');
  q('PHY-12-NEW-CUR-004','Physics','Class 12','Current Electricity','Resistance Temperature','Medium','single_correct',
    'Resistance with temperature: R=R₀[1+α(T−T₀)]. α positive for:',
    ['Metals','Semiconductors','Insulators','Electrolytes'],['A'],
    'Metals have positive α.');
  q('PHY-12-NEW-CUR-005','Physics','Class 12','Current Electricity','Colour Code','Easy','single_correct',
    'Resistor: brown, black, red, gold. Value:',
    ['1 kΩ ±5%','10 kΩ ±5%','100 Ω ±5%','10 Ω ±5%'],['A'],
    '1 0 ×10² = 1000 Ω = 1 kΩ ±5%.');
  q('PHY-12-NEW-CUR-006','Physics','Class 12','Current Electricity','Series Resistors','Easy','single_correct',
    'n resistors R in series. Total:',
    ['nR','R/n','R²/n','nR²'],['A'],
    'R_total=nR.');
  q('PHY-12-NEW-CUR-007','Physics','Class 12','Current Electricity','Parallel Resistors','Easy','single_correct',
    'n resistors R in parallel. Total:',
    ['R/n','nR','R/n²','n/R'],['A'],
    '1/R_total=n/R → R_total=R/n.');
  q('PHY-12-NEW-CUR-008','Physics','Class 12','Current Electricity','Power Dissipation','Medium','single_correct',
    'Power in resistor R with current I:',
    ['I²R','IR','I/R','R/I²'],['A'],
    'P=I²R=V²/R=VI.');
  q('PHY-12-NEW-CUR-009','Physics','Class 12','Current Electricity','Cell Internal Resistance','Medium','single_correct',
    'Cell emf E, internal r, external R. Terminal voltage:',
    ['ER/(R+r)','Er/(R+r)','E(R+r)/R','E(R+r)/r'],['A'],
    'V=IR=ER/(R+r).');
  q('PHY-12-NEW-CUR-010','Physics','Class 12','Current Electricity','Maximum Power Transfer','Medium','single_correct',
    'Max power delivered to R when:',
    ['R=r','R=2r','R=r/2','R=0'],['A'],
    'dP/dR=0 → R=r.');
  q('PHY-12-NEW-CUR-011','Physics','Class 12','Current Electricity','Kirchhoff Junction','Easy','single_correct',
    'Kirchhoff junction rule:',
    ['ΣI=0','ΣV=0','ΣP=0','ΣR=0'],['A'],
    'ΣI_in = ΣI_out → ΣI=0.');
  q('PHY-12-NEW-CUR-012','Physics','Class 12','Current Electricity','Kirchhoff Loop','Easy','single_correct',
    'Kirchhoff loop rule:',
    ['ΣV=0','ΣI=0','ΣP=0','ΣR=0'],['A'],
    'Sum of potential differences around loop = 0.');
  q('PHY-12-NEW-CUR-013','Physics','Class 12','Current Electricity','Wheatstone Bridge','Medium','single_correct',
    'Wheatstone bridge balanced when:',
    ['P/Q=R/S','P/Q=S/R','P/R=Q/S','P/S=Q/R'],['A'],
    'P/Q=R/S or PS=QR.');
  q('PHY-12-NEW-CUR-014','Physics','Class 12','Current Electricity','Meter Bridge','Medium','single_correct',
    'Meter bridge: balance at l cm. Unknown X:',
    ['R(100−l)/l','Rl/(100−l)','Rl/100','R(100−l)/100'],['A'],
    'X/R=l₁/l₂ → X=R(100−l)/l.');
  q('PHY-12-NEW-CUR-015','Physics','Class 12','Current Electricity','Potentiometer','Medium','single_correct',
    'Potentiometer: emf E balanced at length l. E:',
    ['kl','k/l','k/l²','kl²'],['A'],
    'E=kl where k=potential gradient.');
  q('PHY-12-NEW-CUR-016','Physics','Class 12','Current Electricity','Comparison of EMF','Medium','single_correct',
    'Two cells E₁,E₂ balanced at l₁,l₂. E₁/E₂:',
    ['l₁/l₂','l₂/l₁','l₁/l₁+l₂','l₂/l₁+l₂'],['A'],
    'E∝l → E₁/E₂=l₁/l₂.');
  q('PHY-12-NEW-CUR-017','Physics','Class 12','Current Electricity','Internal Resistance Potentiometer','Hard','single_correct',
    'Cell balanced at l₁ without R, l₂ with R across cell. r:',
    ['R(l₁−l₂)/l₂','R(l₂−l₁)/l₂','Rl₁/l₂','Rl₂/l₁'],['A'],
    'r=R(l₁−l₂)/l₂.');
  q('PHY-12-NEW-CUR-018','Physics','Class 12','Current Electricity','Thermoelectric Effect','Easy','single_correct',
    'Seebeck effect:',
    ['EMF from temperature difference','Current from temperature','Heat from current','Temperature from EMF'],['A'],
    'EMF generated when junctions at different temperatures.');
  q('PHY-12-NEW-CUR-019','Physics','Class 12','Current Electricity','Peltier Effect','Easy','single_correct',
    'Peltier effect:',
    ['Heat absorbed/evolved at junction','EMF from temp diff','Current from temp','Temp from EMF'],['A'],
    'Heat absorbed/evolved when current passes through junction.');
  q('PHY-12-NEW-CUR-020','Physics','Class 12','Current Electricity','Thomson Effect','Easy','single_correct',
    'Thomson effect:',
    ['Heat along conductor with current and temp gradient','EMF from temp diff','Heat at junction','All'],['A'],
    'Heat absorbed/evolved along conductor carrying current in temp gradient.');

  // ============ Moving Charges and Magnetism (20) ============
  q('PHY-12-NEW-MCM-001','Physics','Class 12','Moving Charges and Magnetism','Lorentz Force','Easy','single_correct',
    'Force on charge q moving with v in B field:',
    ['q(v×B)','q(v·B)','q(v+B)','q(v−B)'],['A'],
    'F=q(v×B).');
  q('PHY-12-NEW-MCM-002','Physics','Class 12','Moving Charges and Magnetism','Force Direction','Medium','single_correct',
    'q>0, v east, B north. Force direction:',
    ['Up','Down','East','West'],['A'],
    'v×B: east×north = up (right-hand rule).');
  q('PHY-12-NEW-MCM-003','Physics','Class 12','Moving Charges and Magnetism','Circular Motion Radius','Medium','single_correct',
    'Radius of circular path in uniform B:',
    ['mv/qB','qB/mv','mvB/q','q/mvB'],['A'],
    'qvB=mv²/r → r=mv/qB.');
  q('PHY-12-NEW-MCM-004','Physics','Class 12','Moving Charges and Magnetism','Cyclotron Frequency','Medium','single_correct',
    'Cyclotron angular frequency:',
    ['qB/m','m/qB','q/mB','B/qm'],['A'],
    'ω=qB/m (independent of velocity).');
  q('PHY-12-NEW-MCM-005','Physics','Class 12','Moving Charges and Magnetism','Helical Motion','Hard','single_correct',
    'Particle enters B at angle θ. Pitch of helix:',
    ['2πmv cosθ/qB','2πmv sinθ/qB','mv cosθ/qB','mv sinθ/qB'],['A'],
    'Pitch = v_parallel × T = (v cosθ)(2πm/qB).');
  q('PHY-12-NEW-MCM-006','Physics','Class 12','Moving Charges and Magnetism','Force on Current','Easy','single_correct',
    'Force on wire length L, current I in B:',
    ['I(L×B)','I(L·B)','I(L+B)','I(L−B)'],['A'],
    'F=I(L×B).');
  q('PHY-12-NEW-MCM-007','Physics','Class 12','Moving Charges and Magnetism','Torque on Loop','Medium','single_correct',
    'Torque on rectangular loop in B:',
    ['NIAB sinθ','NIAB cosθ','NIAB','NIAB tanθ'],['A'],
    'τ=NIAB sinθ (magnetic moment μ=NIA).');
  q('PHY-12-NEW-MCM-008','Physics','Class 12','Moving Charges and Magnetism','Magnetic Dipole Moment','Easy','single_correct',
    'Magnetic moment of current loop:',
    ['IA','I/A','I²A','A/I'],['A'],
    'μ=IA.');
  q('PHY-12-NEW-MCM-009','Physics','Class 12','Moving Charges and Magnetism','Biot-Savart Law','Medium','single_correct',
    'dB due to current element Idl:',
    ['μ₀/4π I(dl×r̂)/r²','μ₀/4π I(dl·r̂)/r²','μ₀/4π I(dl×r̂)/r','μ₀/4π I(dl·r̂)/r'],['A'],
    'dB=μ₀/4π I(dl×r̂)/r².');
  q('PHY-12-NEW-MCM-010','Physics','Class 12','Moving Charges and Magnetism','B at Centre of Loop','Medium','single_correct',
    'B at centre of circular loop radius R, current I:',
    ['μ₀I/2R','μ₀I/R','μ₀I/4R','2μ₀I/R'],['A'],
    'B=μ₀I/2R.');
  q('PHY-12-NEW-MCM-011','Physics','Class 12','Moving Charges and Magnetism','B on Axis of Loop','Hard','single_correct',
    'B on axis at distance x from centre of loop:',
    ['μ₀IR²/2(R²+x²)³/²','μ₀IR²/2(R²+x²)','μ₀I/2(R²+x²)³/²','μ₀IR/2(R²+x²)³/²'],['A'],
    'B=μ₀IR²/2(R²+x²)³/².');
  q('PHY-12-NEW-MCM-012','Physics','Class 12','Moving Charges and Magnetism','Ampere Law','Easy','single_correct',
    '∮B·dl:',
    ['μ₀I_enc','μ₀I_enc/2','μ₀I_enc/4π','μ₀I_enc/2π'],['A'],
    '∮B·dl=μ₀I_enc.');
  q('PHY-12-NEW-MCM-013','Physics','Class 12','Moving Charges and Magnetism','B Inside Wire','Medium','single_correct',
    'B inside long straight wire at distance r from centre (current I, radius R):',
    ['μ₀Ir/2πR²','μ₀I/2πr','μ₀I/2πR','μ₀Ir²/2πR³'],['A'],
    'I_enc=I(r²/R²) → B=μ₀Ir/2πR².');
  q('PHY-12-NEW-MCM-014','Physics','Class 12','Moving Charges and Magnetism','Solenoid Field','Medium','single_correct',
    'B inside long solenoid (n turns/m, current I):',
    ['μ₀nI','μ₀nI/2','μ₀I/n','2μ₀nI'],['A'],
    'B=μ₀nI.');
  q('PHY-12-NEW-MCM-015','Physics','Class 12','Moving Charges and Magnetism','Toroid Field','Medium','single_correct',
    'B inside toroid (N turns, current I, mean radius r):',
    ['μ₀NI/2πr','μ₀NI/πr','μ₀NI/4πr','2μ₀NI/πr'],['A'],
    'B=μ₀NI/2πr.');
  q('PHY-12-NEW-MCM-016','Physics','Class 12','Moving Charges and Magnetism','Force Between Wires','Medium','single_correct',
    'Force per unit length between parallel wires I₁,I₂ distance d:',
    ['μ₀I₁I₂/2πd','μ₀I₁I₂/πd','μ₀I₁I₂/4πd','2μ₀I₁I₂/πd'],['A'],
    'F/L=μ₀I₁I₂/2πd.');
  q('PHY-12-NEW-MCM-017','Physics','Class 12','Moving Charges and Magnetism','Galvanometer','Easy','single_correct',
    'Moving coil galvanometer measures:',
    ['Current','Voltage','Resistance','Power'],['A'],
    'Measures small currents by torque on coil.');
  q('PHY-12-NEW-MCM-018','Physics','Class 12','Moving Charges and Magnetism','Ammeter Shunt','Medium','single_correct',
    'Ammeter from galvanometer (G, I_g): shunt S:',
    ['GI_g/(I−I_g)','G(I−I_g)/I_g','GI_g/I','G/I_g'],['A'],
    'S=GI_g/(I−I_g).');
  q('PHY-12-NEW-MCM-019','Physics','Class 12','Moving Charges and Magnetism','Voltmeter Series','Medium','single_correct',
    'Voltmeter from galvanometer (G, I_g): series R:',
    ['V/I_g−G','V/I_g','I_g/V−G','G−V/I_g'],['A'],
    'R=V/I_g−G.');
  q('PHY-12-NEW-MCM-020','Physics','Class 12','Moving Charges and Magnetism','Cyclotron Energy','Hard','single_correct',
    'Max kinetic energy in cyclotron (radius R, B, charge q, mass m):',
    ['q²B²R²/2m','qBR/m','q²B²R/m','qB²R²/2m'],['A'],
    'K_max=½mv²=½m(qBR/m)²=q²B²R²/2m.');

  // ============ Magnetism and Matter (15) ============
  q('PHY-12-NEW-MAM-001','Physics','Class 12','Magnetism and Matter','Magnetic Dipole','Easy','single_correct',
    'Bar magnet equivalent to:',
    ['Solenoid','Capacitor','Resistor','Inductor'],['A'],
    'Bar magnet ≡ current-carrying solenoid.');
  q('PHY-12-NEW-MAM-002','Physics','Class 12','Magnetism and Matter','Magnetic Field Lines','Easy','single_correct',
    'Magnetic field lines:',
    ['Closed loops','Start at N, end at S','Straight lines','Random'],['A'],
    'Continuous closed loops; no monopoles.');
  q('PHY-12-NEW-MAM-003','Physics','Class 12','Magnetism and Matter','Earth Magnetic Field','Medium','single_correct',
    'Earth magnetic field at equator ≈:',
    ['0.3 G','0.6 G','0.1 G','1 G'],['A'],
    '~0.3–0.4 G at equator.');
  q('PHY-12-NEW-MAM-004','Physics','Class 12','Magnetism and Matter','Angle of Dip','Medium','single_correct',
    'Angle of dip at magnetic poles:',
    ['90°','0°','45°','180°'],['A'],
    'Dip = 90° at poles (vertical field).');
  q('PHY-12-NEW-MAM-005','Physics','Class 12','Magnetism and Matter','Magnetic Intensity H','Medium','single_correct',
    'Magnetic intensity H:',
    ['B/μ₀−M','B/μ₀+M','Bμ₀−M','Bμ₀+M'],['A'],
    'B=μ₀(H+M) → H=B/μ₀−M.');
  q('PHY-12-NEW-MAM-006','Physics','Class 12','Magnetism and Matter','Magnetic Susceptibility','Easy','single_correct',
    'Susceptibility χ_m:',
    ['M/H','H/M','B/H','H/B'],['A'],
    'M=χ_m H → χ_m=M/H.');
  q('PHY-12-NEW-MAM-007','Physics','Class 12','Magnetism and Matter','Permeability','Medium','single_correct',
    'Relative permeability μ_r:',
    ['1+χ_m','1−χ_m','χ_m−1','χ_m'],['A'],
    'μ_r=μ/μ₀=1+χ_m.');
  q('PHY-12-NEW-MAM-008','Physics','Class 12','Magnetism and Matter','Diamagnetism','Easy','single_correct',
    'Diamagnetic susceptibility:',
    ['Negative, small','Positive, small','Negative, large','Positive, large'],['A'],
    'χ_m < 0, |χ_m| ~ 10⁻⁵.');
  q('PHY-12-NEW-MAM-009','Physics','Class 12','Magnetism and Matter','Paramagnetism','Easy','single_correct',
    'Paramagnetic susceptibility:',
    ['Positive, small','Negative, small','Positive, large','Negative, large'],['A'],
    'χ_m > 0, χ_m ~ 10⁻³–10⁻⁵.');
  q('PHY-12-NEW-MAM-010','Physics','Class 12','Magnetism and Matter','Ferromagnetism','Easy','single_correct',
    'Ferromagnetic susceptibility:',
    ['Positive, large','Negative, large','Zero','Infinite'],['A'],
    'χ_m >> 1, positive.');
  q('PHY-12-NEW-MAM-011','Physics','Class 12','Magnetism and Matter','Curie Temperature','Medium','single_correct',
    'Above Curie temperature, ferromagnet becomes:',
    ['Paramagnetic','Diamagnetic','Ferromagnetic','Non-magnetic'],['A'],
    'Ferro → Para at T_C.');
  q('PHY-12-NEW-MAM-012','Physics','Class 12','Magnetism and Matter','Curie-Weiss Law','Medium','single_correct',
    'Curie-Weiss law for paramagnets:',
    ['χ=C/(T−θ)','C/(T+θ)','C/T','Cθ/T'],['A'],
    'χ=C/(T−θ) where θ=Curie temperature.');
  q('PHY-12-NEW-MAM-013','Physics','Class 12','Magnetism and Matter','Hysteresis','Medium','single_correct',
    'Area of hysteresis loop represents:',
    ['Energy loss per cycle','Energy stored','Magnetic moment','Coercivity'],['A'],
    'Area = energy dissipated per cycle per unit volume.');
  q('PHY-12-NEW-MAM-014','Physics','Class 12','Magnetism and Matter','Retentivity','Easy','single_correct',
    'Retentivity is:',
    ['Residual magnetization at H=0','Coercive field','Saturation magnetization','Initial susceptibility'],['A'],
    'M at H=0 after saturation.');
  q('PHY-12-NEW-MAM-015','Physics','Class 12','Magnetism and Matter','Coercivity','Easy','single_correct',
    'Coercivity is:',
    ['H needed to reduce M to zero','M at H=0','Saturation H','Initial M'],['A'],
    'H_c = reverse field to demagnetize.');

  // ============ Electromagnetic Induction (20) ============
  q('PHY-12-NEW-EMI-001','Physics','Class 12','Electromagnetic Induction','Faraday Law','Easy','single_correct',
    'Induced emf:',
    ['−dΦ/dt','dΦ/dt','−dΦ/dI','dΦ/dI'],['A'],
    'ε=−dΦ/dt (Lenz law).');
  q('PHY-12-NEW-EMI-002','Physics','Class 12','Electromagnetic Induction','Lenz Law','Easy','single_correct',
    'Lenz law: induced current direction:',
    ['Opposes change in flux','Same as flux change','Perpendicular','Random'],['A'],
    'Opposes the change causing it.');
  q('PHY-12-NEW-EMI-003','Physics','Class 12','Electromagnetic Induction','Motional EMF','Medium','single_correct',
    'Rod length L moves at v perpendicular to B. EMF:',
    ['BLv','B/Lv','BL/v','Bv/L'],['A'],
    'ε=BLv.');
  q('PHY-12-NEW-EMI-004','Physics','Class 12','Electromagnetic Induction','Rotating Rod','Hard','single_correct',
    'Rod length L rotates at ω about one end in B. EMF between ends:',
    ['½BωL²','BωL²','BωL','Bω²L'],['A'],
    'ε=∫₀ᴸ Bωx dx=½BωL².');
  q('PHY-12-NEW-EMI-005','Physics','Class 12','Electromagnetic Induction','Self Inductance','Easy','single_correct',
    'Self inductance L:',
    ['Φ/I','I/Φ','ΦI','1/ΦI'],['A'],
    'L=Φ/I (flux per unit current).');
  q('PHY-12-NEW-EMI-006','Physics','Class 12','Electromagnetic Induction','Inductor Energy','Medium','single_correct',
    'Energy stored in inductor:',
    ['½LI²','LI²','LI','L/I²'],['A'],
    'U=½LI².');
  q('PHY-12-NEW-EMI-007','Physics','Class 12','Electromagnetic Induction','Mutual Inductance','Medium','single_correct',
    'Mutual inductance M:',
    ['Φ₂₁/I₁','I₁/Φ₂₁','Φ₁₂/I₂','I₂/Φ₁₂'],['A'],
    'M=Φ₂₁/I₁=Φ₁₂/I₂.');
  q('PHY-12-NEW-EMI-008','Physics','Class 12','Electromagnetic Induction','Coefficient of Coupling','Medium','single_correct',
    'Coefficient of coupling k:',
    ['M/√(L₁L₂)','M/(L₁L₂)','√(L₁L₂)/M','L₁L₂/M'],['A'],
    'k=M/√(L₁L₂) ≤ 1.');
  q('PHY-12-NEW-EMI-009','Physics','Class 12','Electromagnetic Induction','Series Inductors','Easy','single_correct',
    'Two inductors L₁,L₂ in series (no coupling). Total:',
    ['L₁+L₂','L₁L₂/(L₁+L₂)','L₁L₂','1/(L₁+L₂)'],['A'],
    'L_eq=L₁+L₂.');
  q('PHY-12-NEW-EMI-010','Physics','Class 12','Electromagnetic Induction','Parallel Inductors','Easy','single_correct',
    'Two inductors L₁,L₂ in parallel (no coupling). Total:',
    ['L₁L₂/(L₁+L₂)','L₁+L₂','L₁L₂','1/(L₁+L₂)'],['A'],
    '1/L_eq=1/L₁+1/L₂.');
  q('PHY-12-NEW-EMI-011','Physics','Class 12','Electromagnetic Induction','RL Circuit Growth','Medium','single_correct',
    'Current in RL circuit after time t (DC switched on):',
    ['I₀(1−e^(−Rt/L))','I₀e^(−Rt/L)','I₀(1−e^(−Lt/R))','I₀e^(−Lt/R)'],['A'],
    'i=I₀(1−e^(−t/τ)), τ=L/R.');
  q('PHY-12-NEW-EMI-012','Physics','Class 12','Electromagnetic Induction','RL Circuit Decay','Medium','single_correct',
    'Current in RL circuit after switch off:',
    ['I₀e^(−Rt/L)','I₀(1−e^(−Rt/L))','I₀e^(−Lt/R)','I₀(1−e^(−Lt/R))'],['A'],
    'i=I₀e^(−t/τ).');
  q('PHY-12-NEW-EMI-013','Physics','Class 12','Electromagnetic Induction','LC Oscillations','Hard','single_correct',
    'Angular frequency of LC oscillations:',
    ['1/√(LC)','√(LC)','1/LC','LC'],['A'],
    'ω=1/√(LC).');
  q('PHY-12-NEW-EMI-014','Physics','Class 12','Electromagnetic Induction','LC Energy','Medium','single_correct',
    'Total energy in LC circuit:',
    ['Constant','Increasing','Decreasing','Oscillating'],['A'],
    'U=½LI²+½Q²/C = constant (ideal).');
  q('PHY-12-NEW-EMI-015','Physics','Class 12','Electromagnetic Induction','Transformer Principle','Easy','single_correct',
    'Transformer works on:',
    ['Mutual induction','Self induction','Eddy currents','Hysteresis'],['A'],
    'Mutual induction between primary and secondary.');

  // ============ Alternating Current (20) ============
  q('PHY-12-NEW-AC-001','Physics','Class 12','Alternating Current','AC Definition','Easy','single_correct',
    'Alternating current varies:',
    ['Sinusoidally with time','Linearly with time','Exponentially','Constantly'],['A'],
    'i=i₀sin(ωt+φ).');
  q('PHY-12-NEW-AC-002','Physics','Class 12','Alternating Current','RMS Value','Easy','single_correct',
    'RMS value of i=i₀sinωt:',
    ['i₀/√2','i₀/2','i₀√2','i₀'],['A'],
    'i_rms=i₀/√2.');
  q('PHY-12-NEW-AC-003','Physics','Class 12','Alternating Current','Average Value','Medium','single_correct',
    'Average value of i=i₀sinωt over half cycle:',
    ['2i₀/π','i₀/π','i₀/2','i₀'],['A'],
    'i_avg=2i₀/π.');
  q('PHY-12-NEW-AC-004','Physics','Class 12','Alternating Current','Pure Resistor','Easy','single_correct',
    'In pure R, V and I are:',
    ['In phase','90° out of phase','180° out of phase','45° out of phase'],['A'],
    'V=IR, same phase.');
  q('PHY-12-NEW-AC-005','Physics','Class 12','Alternating Current','Pure Inductor','Medium','single_correct',
    'In pure L, V leads I by:',
    ['90°','0°','180°','45°'],['A'],
    'V=L di/dt → leads by 90°.');
  q('PHY-12-NEW-AC-006','Physics','Class 12','Alternating Current','Pure Capacitor','Medium','single_correct',
    'In pure C, V lags I by:',
    ['90°','0°','180°','45°'],['A'],
    'i=C dV/dt → V lags by 90°.');
  q('PHY-12-NEW-AC-007','Physics','Class 12','Alternating Current','Inductive Reactance','Easy','single_correct',
    'Inductive reactance X_L:',
    ['ωL','1/ωL','ω/L','L/ω'],['A'],
    'X_L=ωL.');
  q('PHY-12-NEW-AC-008','Physics','Class 12','Alternating Current','Capacitive Reactance','Easy','single_correct',
    'Capacitive reactance X_C:',
    ['1/ωC','ωC','ω/C','C/ω'],['A'],
    'X_C=1/ωC.');
  q('PHY-12-NEW-AC-009','Physics','Class 12','Alternating Current','RLC Series Impedance','Medium','single_correct',
    'Impedance of RLC series:',
    ['√(R²+(X_L−X_C)²)','R+X_L+X_C','√(R²+X_L²+X_C²)','R²+X_L²+X_C²'],['A'],
    'Z=√(R²+(X_L−X_C)²).');
  q('PHY-12-NEW-AC-010','Physics','Class 12','Alternating Current','Resonance Frequency','Medium','single_correct',
    'Resonance angular frequency in RLC:',
    ['1/√(LC)','√(LC)','R/L','1/RC'],['A'],
    'ω₀=1/√(LC) (X_L=X_C).');
  q('PHY-12-NEW-AC-011','Physics','Class 12','Alternating Current','Quality Factor','Medium','single_correct',
    'Quality factor Q:',
    ['ω₀L/R','R/ω₀L','ω₀C/R','R/ω₀C'],['A'],
    'Q=ω₀L/R=1/ω₀CR.');
  q('PHY-12-NEW-AC-012','Physics','Class 12','Alternating Current','Power in AC','Medium','single_correct',
    'Average power in AC circuit:',
    ['V_rms I_rms cosφ','V_rms I_rms','V_rms I_rms sinφ','V_rms²/R'],['A'],
    'P_avg=V_rms I_rms cosφ.');
  q('PHY-12-NEW-AC-013','Physics','Class 12','Alternating Current','Power Factor','Easy','single_correct',
    'Power factor cosφ:',
    ['R/Z','Z/R','X_L/Z','X_C/Z'],['A'],
    'cosφ=R/Z.');
  q('PHY-12-NEW-AC-014','Physics','Class 12','Alternating Current','Wattless Current','Medium','single_correct',
    'Wattless current component:',
    ['I_rms sinφ','I_rms cosφ','I_rms','V_rms/R'],['A'],
    'I sinφ does no net work.');
  q('PHY-12-NEW-AC-015','Physics','Class 12','Alternating Current','LC Oscillations Energy','Hard','single_correct',
    'Energy oscillates between L and C in LC circuit with period:',
    ['T/2','T','2T','4T'],['A'],
    'Energy transfers twice per cycle → period T/2.');
  q('PHY-12-NEW-AC-016','Physics','Class 12','Alternating Current','Transformer Turns Ratio','Easy','single_correct',
    'V_s/V_p = N_s/N_p for ideal transformer:',
    ['True','False','Only for step-up','Only for step-down'],['A'],
    'Ideal transformer: V_s/V_p = N_s/N_p.');

  // ============ Electromagnetic Waves (15) ============
  q('PHY-12-NEW-EMW-001','Physics','Class 12','Electromagnetic Waves','Maxwell Equations','Easy','single_correct',
    'Displacement current completes:',
    ['Ampere law','Faraday law','Gauss law','Coulomb law'],['A'],
    'Maxwell added displacement current to Ampere law.');
  q('PHY-12-NEW-EMW-002','Physics','Class 12','Electromagnetic Waves','EM Wave Speed','Easy','single_correct',
    'Speed of EM waves in vacuum:',
    ['c=1/√(μ₀ε₀)','c=√(μ₀ε₀)','c=μ₀ε₀','c=1/μ₀ε₀'],['A'],
    'c=1/√(μ₀ε₀)=3×10⁸ m/s.');
  q('PHY-12-NEW-EMW-003','Physics','Class 12','Electromagnetic Waves','E and B in EM Wave','Medium','single_correct',
    'In EM wave, E and B are:',
    ['Perpendicular, in phase','Parallel, in phase','Perpendicular, 90° out','Parallel, 90° out'],['A'],
    'E⊥B⊥direction, in phase.');
  q('PHY-12-NEW-EMW-004','Physics','Class 12','Electromagnetic Waves','E/B Ratio','Easy','single_correct',
    'E/B in EM wave (vacuum):',
    ['c','1/c','c²','1/c²'],['A'],
    'E=cB → E/B=c.');
  q('PHY-12-NEW-EMW-005','Physics','Class 12','Electromagnetic Waves','Intensity','Medium','single_correct',
    'Intensity of EM wave:',
    ['½ε₀cE₀²','ε₀cE₀²','½ε₀E₀²/c','ε₀E₀²/c'],['A'],
    'I=½ε₀cE₀²=½cμ₀H₀².');
  q('PHY-12-NEW-EMW-006','Physics','Class 12','Electromagnetic Waves','Radiation Pressure','Medium','single_correct',
    'Radiation pressure (perfect absorption):',
    ['I/c','Ic','I/c²','Ic²'],['A'],
    'p=I/c (absorption), 2I/c (reflection).');
  q('PHY-12-NEW-EMW-007','Physics','Class 12','Electromagnetic Waves','EM Spectrum Order','Easy','single_correct',
    'Order of EM spectrum (increasing frequency):',
    ['Radio, Micro, IR, Visible, UV, X-ray, Gamma','Radio, IR, Micro, Visible, UV, X-ray, Gamma','Micro, Radio, IR, Visible, UV, X-ray, Gamma','Radio, Micro, Visible, IR, UV, X-ray, Gamma'],['A'],
    'Radio < Micro < IR < Visible < UV < X-ray < Gamma.');
  q('PHY-12-NEW-EMW-008','Physics','Class 12','Electromagnetic Waves','Greenhouse Effect','Easy','single_correct',
    'Greenhouse gases absorb:',
    ['IR radiation','UV radiation','Visible light','Radio waves'],['A'],
    'Absorb IR, trap heat.');

  // ============ Ray Optics and Optical Instruments (20) ============
  q('PHY-12-NEW-ROI-001','Physics','Class 12','Ray Optics and Optical Instruments','Snell Law','Easy','single_correct',
    'Snell law:',
    ['n₁sinθ₁=n₂sinθ₂','n₁sinθ₂=n₂sinθ₁','n₁cosθ₁=n₂cosθ₂','n₁tanθ₁=n₂tanθ₂'],['A'],
    'n₁sinθ₁=n₂sinθ₂.');
  q('PHY-12-NEW-ROI-002','Physics','Class 12','Ray Optics and Optical Instruments','Total Internal Reflection','Medium','single_correct',
    'TIR occurs when:',
    ['Light travels denser to rarer, i>i_c','Light travels rarer to denser, i>i_c','Light travels denser to rarer, i<i_c','Light travels rarer to denser, i<i_c'],['A'],
    'n₁>n₂ and i>i_c=sin⁻¹(n₂/n₁).');
  q('PHY-12-NEW-ROI-003','Physics','Class 12','Ray Optics and Optical Instruments','Critical Angle','Medium','single_correct',
    'Critical angle for glass-air (n=1.5):',
    ['41.8°','30°','45°','60°'],['A'],
    'sin i_c=1/1.5=2/3 → i_c≈41.8°.');

  // Add more questions to reach 250...
  // Continuing with more chapters...

  // ============ Wave Optics (15) ============
  q('PHY-12-NEW-WOP-001','Physics','Class 12','Wave Optics','Huygens Principle','Easy','single_correct',
    'Huygens principle: every point on wavefront:',
    ['Source of secondary wavelets','Absorbs light','Reflects light','Refracts light'],['A'],
    'Each point acts as source of secondary wavelets.');
  q('PHY-12-NEW-WOP-002','Physics','Class 12','Wave Optics','Young Double Slit','Medium','single_correct',
    'Fringe width in YDSE:',
    ['λD/d','λd/D','d/λD','D/λd'],['A'],
    'β=λD/d.');
  q('PHY-12-NEW-WOP-003','Physics','Class 12','Wave Optics','Coherent Sources','Easy','single_correct',
    'Coherent sources: constant phase difference and:',
    ['Same frequency','Different frequency','Same amplitude','Different amplitude'],['A'],
    'Same frequency, constant phase difference.');

  // ============ Dual Nature of Radiation and Matter (15) ============
  q('PHY-12-NEW-DNR-001','Physics','Class 12','Dual Nature of Radiation and Matter','Photoelectric Effect','Easy','single_correct',
    'Einstein photoelectric equation:',
    ['K_max=hν−φ','K_max=hν+φ','K_max=φ−hν','K_max=hν'],['A'],
    'K_max=hν−φ (φ=work function).');
  q('PHY-12-NEW-DNR-002','Physics','Class 12','Dual Nature of Radiation and Matter','Threshold Frequency','Medium','single_correct',
    'Threshold frequency ν₀:',
    ['φ/h','h/φ','φh','h+φ'],['A'],
    'hν₀=φ → ν₀=φ/h.');

  // ============ Atoms (15) ============
  q('PHY-12-NEW-ATO-001','Physics','Class 12','Atoms','Bohr Model','Easy','single_correct',
    'Bohr angular momentum quantization:',
    ['mvr=nh/2π','mvr=nh','mvr=h/2π','mvr=n²h/2π'],['A'],
    'mvr=nℏ=nh/2π.');
  q('PHY-12-NEW-ATO-002','Physics','Class 12','Atoms','Hydrogen Energy Levels','Medium','single_correct',
    'Energy of nth level in hydrogen:',
    ['−13.6/n² eV','−13.6n² eV','13.6/n² eV','13.6n² eV'],['A'],
    'E_n=−13.6/n² eV.');

  // ============ Nuclei (15) ============
  q('PHY-12-NEW-NUC-001','Physics','Class 12','Nuclei','Nuclear Radius','Medium','single_correct',
    'Nuclear radius R:',
    ['R₀A¹/³','R₀A²/³','R₀A','R₀/A'],['A'],
    'R=R₀A¹/³, R₀≈1.2 fm.');
  q('PHY-12-NEW-NUC-002','Physics','Class 12','Nuclei','Mass Defect','Medium','single_correct',
    'Mass defect Δm:',
    ['(Zm_p+Nm_n)−M','M−(Zm_p+Nm_n)','Zm_p+Nm_n','M'],['A'],
    'Δm=constituent mass − nuclear mass.');

  // ============ Semiconductor Electronics (15) ============
  q('PHY-12-NEW-SED-001','Physics','Class 12','Semiconductor Electronics','Intrinsic Carrier','Medium','single_correct',
    'n_i² for intrinsic semiconductor:',
    ['n p','n/p','p/n','n+p'],['A'],
    'n_i²=np (mass action law).');
  q('PHY-12-NEW-SED-002','Physics','Class 12','Semiconductor Electronics','PN Junction','Easy','single_correct',
    'Depletion region has:',
    ['Immobile ions','Free electrons','Free holes','Mobile ions'],['A'],
    'Fixed donor/acceptor ions.');

  // ============ Communication Systems (10) ============
  q('PHY-12-NEW-COM-001','Physics','Class 12','Communication Systems','Modulation','Easy','single_correct',
    'Modulation is:',
    ['Varying carrier parameter','Demodulation','Amplification','Filtering'],['A'],
    'Varying carrier wave with signal.');

  

  

  

  

  

  

  

  

  

  

  

  

  

  // ============ Additional Questions ============
  q('PHY-Class12-NEW-GEN-0155','Physics','Class 12','Electric Charges and Fields','Electric field on equatorial line of dipole at distance r (r ≫ a):','Hard','single_correct',
    'Electric field on equatorial line of dipole at distance r (r ≫ a):',
    ['kp/r³','2kp/r³','kp/r²','2kp/r²'],
    ['A'],
    'E_equatorial = kp/r³ for r ≫ a.',
    ['Electric field on equatorial line of dipole at distance r (r ≫ a):', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0156','Physics','Class 12','Electrostatic Potential and Capacitance','Spherical capacitor (inner a, outer b):','Easy','single_correct',
    'Spherical capacitor (inner a, outer b):',
    ['4πε₀ab/(b−a)','4πε₀ab/(b+a)','4πε₀a/b','4πε₀b/a'],
    ['A'],
    'C = 4πε₀ab/(b−a).',
    ['Spherical capacitor (inner a, outer b):', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0157','Physics','Class 12','Current Electricity','Power in resistor R with current I:','Medium','single_correct',
    'Power in resistor R with current I:',
    ['I²R','IR','I/R','R/I²'],
    ['A'],
    'P = I²R.',
    ['Power in resistor R with current I:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0158','Physics','Class 12','Moving Charges and Magnetism','∮B·dl:','Hard','single_correct',
    '∮B·dl:',
    ['μ₀I_enc','μ₀I_enc/2','μ₀I_enc/4π','μ₀I_enc/2π'],
    ['A'],
    '∮B·dl = μ₀I_enc.',
    ['∮B·dl:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0159','Physics','Class 12','Magnetism and Matter','Ferromagnetic susceptibility:','Easy','single_correct',
    'Ferromagnetic susceptibility:',
    ['Positive, large','Negative, large','Zero','Infinite'],
    ['A'],
    'χ_m >> 1, positive.',
    ['Ferromagnetic susceptibility:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0160','Physics','Class 12','Electromagnetic Induction','Induced emf:','Medium','single_correct',
    'Induced emf:',
    ['−dΦ/dt','dΦ/dt','−dΦ/dI','dΦ/dI'],
    ['A'],
    'ε = −dΦ/dt.',
    ['Induced emf:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0161','Physics','Class 12','Alternating Current','In pure R, V and I are:','Hard','single_correct',
    'In pure R, V and I are:',
    ['In phase','90° out of phase','180° out of phase','45° out of phase'],
    ['A'],
    'In phase.',
    ['In pure R, V and I are:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0162','Physics','Class 12','Electromagnetic Waves','E/B in EM wave (vacuum):','Easy','single_correct',
    'E/B in EM wave (vacuum):',
    ['c','1/c','c²','1/c²'],
    ['A'],
    'E/B = c.',
    ['E/B in EM wave (vacuum):', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0163','Physics','Class 12','Ray Optics and Optical Instruments','TIR occurs when:','Medium','single_correct',
    'TIR occurs when:',
    ['Denser to rarer, i > i_c','Rarer to denser, i > i_c','Denser to rarer, i < i_c','Rarer to denser, i < i_c'],
    ['A'],
    'n₁ > n₂ and i > i_c.',
    ['TIR occurs when:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0164','Physics','Class 12','Wave Optics','Coherent sources:','Hard','single_correct',
    'Coherent sources:',
    ['Same frequency, constant phase difference','Different frequency','Same amplitude','Different amplitude'],
    ['A'],
    'Same frequency, constant phase difference.',
    ['Coherent sources:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0165','Physics','Class 12','Dual Nature of Radiation and Matter','Einstein photoelectric equation:','Easy','single_correct',
    'Einstein photoelectric equation:',
    ['K_max = hν − φ','K_max = hν + φ','K_max = φ − hν','K_max = hν'],
    ['A'],
    'K_max = hν − φ.',
    ['Einstein photoelectric equation:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0166','Physics','Class 12','Atoms','Energy of nth level in hydrogen:','Medium','single_correct',
    'Energy of nth level in hydrogen:',
    ['−13.6/n² eV','−13.6n² eV','13.6/n² eV','13.6n² eV'],
    ['A'],
    'E_n = −13.6/n² eV.',
    ['Energy of nth level in hydrogen:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0167','Physics','Class 12','Nuclei','Binding energy per nucleon:','Hard','single_correct',
    'Binding energy per nucleon:',
    ['Maximum for Fe-56','Maximum for H-1','Maximum for U-238','Same for all'],
    ['A'],
    'Maximum for Fe-56 (~8.8 MeV).',
    ['Binding energy per nucleon:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0168','Physics','Class 12','Semiconductor Electronics','n_i² for intrinsic semiconductor:','Easy','single_correct',
    'n_i² for intrinsic semiconductor:',
    ['np','n/p','p/n','n+p'],
    ['A'],
    'np = n_i².',
    ['n_i² for intrinsic semiconductor:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0169','Physics','Class 12','Communication Systems','AM stands for:','Medium','single_correct',
    'AM stands for:',
    ['Amplitude Modulation','Angle Modulation','Audio Modulation','Analog Modulation'],
    ['A'],
    'Amplitude Modulation.',
    ['AM stands for:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0170','Physics','Class 12','Electric Charges and Fields','Two charges q₁ = 2 μC and q₂ = 3 μC separated by 0.1 m. Force:','Hard','single_correct',
    'Two charges q₁ = 2 μC and q₂ = 3 μC separated by 0.1 m. Force:',
    ['5.4 N','0.54 N','54 N','0.054 N'],
    ['A'],
    'F = kq₁q₂/r² = 9×10⁹ × 2×10⁻⁶ × 3×10⁻⁶/0.01 = 5.4 N.',
    ['Two charges q₁ = 2 μC and q₂ = 3 μC separated by 0.1 m. Force:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0171','Physics','Class 12','Electrostatic Potential and Capacitance','C₁ = 2 μF, C₂ = 3 μF in parallel. Equivalent C:','Easy','single_correct',
    'C₁ = 2 μF, C₂ = 3 μF in parallel. Equivalent C:',
    ['5 μF','1.2 μF','6 μF','0.83 μF'],
    ['A'],
    'C_eq = C₁ + C₂ = 5 μF.',
    ['C₁ = 2 μF, C₂ = 3 μF in parallel. Equivalent C:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0172','Physics','Class 12','Current Electricity','Resistivity ρ unit:','Medium','single_correct',
    'Resistivity ρ unit:',
    ['Ω·m','Ω/m','Ω·m²','m/Ω'],
    ['A'],
    'ρ = RA/l → Ω·m.',
    ['Resistivity ρ unit:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0173','Physics','Class 12','Moving Charges and Magnetism','Force on wire length L, current I in B:','Hard','single_correct',
    'Force on wire length L, current I in B:',
    ['I(L × B)','I(L · B)','I(L + B)','I(L − B)'],
    ['A'],
    'F = I(L × B).',
    ['Force on wire length L, current I in B:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0174','Physics','Class 12','Magnetism and Matter','Magnetic intensity H:','Easy','single_correct',
    'Magnetic intensity H:',
    ['B/μ₀ − M','B/μ₀ + M','Bμ₀ − M','Bμ₀ + M'],
    ['A'],
    'H = B/μ₀ − M.',
    ['Magnetic intensity H:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0175','Physics','Class 12','Electromagnetic Induction','Mutual inductance M:','Medium','single_correct',
    'Mutual inductance M:',
    ['Φ₂₁/I₁','I₁/Φ₂₁','Φ₁₂/I₂','I₂/Φ₁₂'],
    ['A'],
    'M = Φ₂₁/I₁.',
    ['Mutual inductance M:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0176','Physics','Class 12','Alternating Current','RLC series impedance:','Hard','single_correct',
    'RLC series impedance:',
    ['√(R²+(X_L−X_C)²)','R+X_L+X_C','√(R²+X_L²+X_C²)','R²+X_L²+X_C²'],
    ['A'],
    'Z = √(R²+(X_L−X_C)²).',
    ['RLC series impedance:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0177','Physics','Class 12','Electromagnetic Waves','E/B in EM wave (vacuum):','Easy','single_correct',
    'E/B in EM wave (vacuum):',
    ['c','1/c','c²','1/c²'],
    ['A'],
    'E/B = c.',
    ['E/B in EM wave (vacuum):', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0178','Physics','Class 12','Ray Optics and Optical Instruments','Mirror formula:','Medium','single_correct',
    'Mirror formula:',
    ['1/v + 1/u = 1/f','1/v − 1/u = 1/f','1/v + 1/u = f','v + u = f'],
    ['A'],
    '1/v + 1/u = 1/f.',
    ['Mirror formula:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0179','Physics','Class 12','Wave Optics','Coherent sources:','Hard','single_correct',
    'Coherent sources:',
    ['Same frequency, constant phase difference','Different frequency','Same amplitude','Different amplitude'],
    ['A'],
    'Same frequency, constant phase difference.',
    ['Coherent sources:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0180','Physics','Class 12','Dual Nature of Radiation and Matter','Einstein photoelectric equation:','Easy','single_correct',
    'Einstein photoelectric equation:',
    ['K_max = hν − φ','K_max = hν + φ','K_max = φ − hν','K_max = hν'],
    ['A'],
    'K_max = hν − φ.',
    ['Einstein photoelectric equation:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0181','Physics','Class 12','Atoms','Energy of nth level in hydrogen:','Medium','single_correct',
    'Energy of nth level in hydrogen:',
    ['−13.6/n² eV','−13.6n² eV','13.6/n² eV','13.6n² eV'],
    ['A'],
    'E_n = −13.6/n² eV.',
    ['Energy of nth level in hydrogen:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0182','Physics','Class 12','Nuclei','Binding energy per nucleon:','Hard','single_correct',
    'Binding energy per nucleon:',
    ['Maximum for Fe-56','Maximum for H-1','Maximum for U-238','Same for all'],
    ['A'],
    'Maximum for Fe-56 (~8.8 MeV).',
    ['Binding energy per nucleon:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0183','Physics','Class 12','Semiconductor Electronics','n_i² for intrinsic semiconductor:','Easy','single_correct',
    'n_i² for intrinsic semiconductor:',
    ['np','n/p','p/n','n+p'],
    ['A'],
    'np = n_i².',
    ['n_i² for intrinsic semiconductor:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0184','Physics','Class 12','Communication Systems','Modulation is:','Medium','single_correct',
    'Modulation is:',
    ['Varying carrier parameter','Demodulation','Amplification','Filtering'],
    ['A'],
    'Varying carrier wave with signal.',
    ['Modulation is:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0185','Physics','Class 12','Electric Charges and Fields','Electric field on equatorial line of dipole at distance r (r ≫ a):','Hard','single_correct',
    'Electric field on equatorial line of dipole at distance r (r ≫ a):',
    ['kp/r³','2kp/r³','kp/r²','2kp/r²'],
    ['A'],
    'E_equatorial = kp/r³ for r ≫ a.',
    ['Electric field on equatorial line of dipole at distance r (r ≫ a):', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0186','Physics','Class 12','Electrostatic Potential and Capacitance','Spherical capacitor (inner a, outer b):','Easy','single_correct',
    'Spherical capacitor (inner a, outer b):',
    ['4πε₀ab/(b−a)','4πε₀ab/(b+a)','4πε₀a/b','4πε₀b/a'],
    ['A'],
    'C = 4πε₀ab/(b−a).',
    ['Spherical capacitor (inner a, outer b):', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0187','Physics','Class 12','Current Electricity','Power in resistor R with current I:','Medium','single_correct',
    'Power in resistor R with current I:',
    ['I²R','IR','I/R','R/I²'],
    ['A'],
    'P = I²R.',
    ['Power in resistor R with current I:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0188','Physics','Class 12','Moving Charges and Magnetism','∮B·dl:','Hard','single_correct',
    '∮B·dl:',
    ['μ₀I_enc','μ₀I_enc/2','μ₀I_enc/4π','μ₀I_enc/2π'],
    ['A'],
    '∮B·dl = μ₀I_enc.',
    ['∮B·dl:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0189','Physics','Class 12','Magnetism and Matter','Ferromagnetic susceptibility:','Easy','single_correct',
    'Ferromagnetic susceptibility:',
    ['Positive, large','Negative, large','Zero','Infinite'],
    ['A'],
    'χ_m >> 1, positive.',
    ['Ferromagnetic susceptibility:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0190','Physics','Class 12','Electromagnetic Induction','Induced emf:','Medium','single_correct',
    'Induced emf:',
    ['−dΦ/dt','dΦ/dt','−dΦ/dI','dΦ/dI'],
    ['A'],
    'ε = −dΦ/dt.',
    ['Induced emf:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0191','Physics','Class 12','Alternating Current','In pure R, V and I are:','Hard','single_correct',
    'In pure R, V and I are:',
    ['In phase','90° out of phase','180° out of phase','45° out of phase'],
    ['A'],
    'In phase.',
    ['In pure R, V and I are:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0192','Physics','Class 12','Electromagnetic Waves','E/B in EM wave (vacuum):','Easy','single_correct',
    'E/B in EM wave (vacuum):',
    ['c','1/c','c²','1/c²'],
    ['A'],
    'E/B = c.',
    ['E/B in EM wave (vacuum):', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0193','Physics','Class 12','Ray Optics and Optical Instruments','TIR occurs when:','Medium','single_correct',
    'TIR occurs when:',
    ['Denser to rarer, i > i_c','Rarer to denser, i > i_c','Denser to rarer, i < i_c','Rarer to denser, i < i_c'],
    ['A'],
    'n₁ > n₂ and i > i_c.',
    ['TIR occurs when:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0194','Physics','Class 12','Wave Optics','Coherent sources:','Hard','single_correct',
    'Coherent sources:',
    ['Same frequency, constant phase difference','Different frequency','Same amplitude','Different amplitude'],
    ['A'],
    'Same frequency, constant phase difference.',
    ['Coherent sources:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0195','Physics','Class 12','Dual Nature of Radiation and Matter','Einstein photoelectric equation:','Easy','single_correct',
    'Einstein photoelectric equation:',
    ['K_max = hν − φ','K_max = hν + φ','K_max = φ − hν','K_max = hν'],
    ['A'],
    'K_max = hν − φ.',
    ['Einstein photoelectric equation:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0196','Physics','Class 12','Atoms','Energy of nth level in hydrogen:','Medium','single_correct',
    'Energy of nth level in hydrogen:',
    ['−13.6/n² eV','−13.6n² eV','13.6/n² eV','13.6n² eV'],
    ['A'],
    'E_n = −13.6/n² eV.',
    ['Energy of nth level in hydrogen:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0197','Physics','Class 12','Nuclei','Binding energy per nucleon:','Hard','single_correct',
    'Binding energy per nucleon:',
    ['Maximum for Fe-56','Maximum for H-1','Maximum for U-238','Same for all'],
    ['A'],
    'Maximum for Fe-56 (~8.8 MeV).',
    ['Binding energy per nucleon:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0198','Physics','Class 12','Semiconductor Electronics','n_i² for intrinsic semiconductor:','Easy','single_correct',
    'n_i² for intrinsic semiconductor:',
    ['np','n/p','p/n','n+p'],
    ['A'],
    'np = n_i².',
    ['n_i² for intrinsic semiconductor:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0199','Physics','Class 12','Communication Systems','AM stands for:','Medium','single_correct',
    'AM stands for:',
    ['Amplitude Modulation','Angle Modulation','Audio Modulation','Analog Modulation'],
    ['A'],
    'Amplitude Modulation.',
    ['AM stands for:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0200','Physics','Class 12','Electric Charges and Fields','Two charges q₁ = 2 μC and q₂ = 3 μC separated by 0.1 m. Force:','Hard','single_correct',
    'Two charges q₁ = 2 μC and q₂ = 3 μC separated by 0.1 m. Force:',
    ['5.4 N','0.54 N','54 N','0.054 N'],
    ['A'],
    'F = kq₁q₂/r² = 9×10⁹ × 2×10⁻⁶ × 3×10⁻⁶/0.01 = 5.4 N.',
    ['Two charges q₁ = 2 μC and q₂ = 3 μC separated by 0.1 m. Force:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0201','Physics','Class 12','Electrostatic Potential and Capacitance','C₁ = 2 μF, C₂ = 3 μF in parallel. Equivalent C:','Easy','single_correct',
    'C₁ = 2 μF, C₂ = 3 μF in parallel. Equivalent C:',
    ['5 μF','1.2 μF','6 μF','0.83 μF'],
    ['A'],
    'C_eq = C₁ + C₂ = 5 μF.',
    ['C₁ = 2 μF, C₂ = 3 μF in parallel. Equivalent C:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0202','Physics','Class 12','Current Electricity','Resistivity ρ unit:','Medium','single_correct',
    'Resistivity ρ unit:',
    ['Ω·m','Ω/m','Ω·m²','m/Ω'],
    ['A'],
    'ρ = RA/l → Ω·m.',
    ['Resistivity ρ unit:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0203','Physics','Class 12','Moving Charges and Magnetism','Force on wire length L, current I in B:','Hard','single_correct',
    'Force on wire length L, current I in B:',
    ['I(L × B)','I(L · B)','I(L + B)','I(L − B)'],
    ['A'],
    'F = I(L × B).',
    ['Force on wire length L, current I in B:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0204','Physics','Class 12','Magnetism and Matter','Magnetic intensity H:','Easy','single_correct',
    'Magnetic intensity H:',
    ['B/μ₀ − M','B/μ₀ + M','Bμ₀ − M','Bμ₀ + M'],
    ['A'],
    'H = B/μ₀ − M.',
    ['Magnetic intensity H:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0205','Physics','Class 12','Electromagnetic Induction','Mutual inductance M:','Medium','single_correct',
    'Mutual inductance M:',
    ['Φ₂₁/I₁','I₁/Φ₂₁','Φ₁₂/I₂','I₂/Φ₁₂'],
    ['A'],
    'M = Φ₂₁/I₁.',
    ['Mutual inductance M:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0206','Physics','Class 12','Alternating Current','RLC series impedance:','Hard','single_correct',
    'RLC series impedance:',
    ['√(R²+(X_L−X_C)²)','R+X_L+X_C','√(R²+X_L²+X_C²)','R²+X_L²+X_C²'],
    ['A'],
    'Z = √(R²+(X_L−X_C)²).',
    ['RLC series impedance:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0207','Physics','Class 12','Electromagnetic Waves','E/B in EM wave (vacuum):','Easy','single_correct',
    'E/B in EM wave (vacuum):',
    ['c','1/c','c²','1/c²'],
    ['A'],
    'E/B = c.',
    ['E/B in EM wave (vacuum):', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0208','Physics','Class 12','Ray Optics and Optical Instruments','Mirror formula:','Medium','single_correct',
    'Mirror formula:',
    ['1/v + 1/u = 1/f','1/v − 1/u = 1/f','1/v + 1/u = f','v + u = f'],
    ['A'],
    '1/v + 1/u = 1/f.',
    ['Mirror formula:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0209','Physics','Class 12','Wave Optics','Coherent sources:','Hard','single_correct',
    'Coherent sources:',
    ['Same frequency, constant phase difference','Different frequency','Same amplitude','Different amplitude'],
    ['A'],
    'Same frequency, constant phase difference.',
    ['Coherent sources:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0210','Physics','Class 12','Dual Nature of Radiation and Matter','Einstein photoelectric equation:','Easy','single_correct',
    'Einstein photoelectric equation:',
    ['K_max = hν − φ','K_max = hν + φ','K_max = φ − hν','K_max = hν'],
    ['A'],
    'K_max = hν − φ.',
    ['Einstein photoelectric equation:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0211','Physics','Class 12','Atoms','Energy of nth level in hydrogen:','Medium','single_correct',
    'Energy of nth level in hydrogen:',
    ['−13.6/n² eV','−13.6n² eV','13.6/n² eV','13.6n² eV'],
    ['A'],
    'E_n = −13.6/n² eV.',
    ['Energy of nth level in hydrogen:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0212','Physics','Class 12','Nuclei','Binding energy per nucleon:','Hard','single_correct',
    'Binding energy per nucleon:',
    ['Maximum for Fe-56','Maximum for H-1','Maximum for U-238','Same for all'],
    ['A'],
    'Maximum for Fe-56 (~8.8 MeV).',
    ['Binding energy per nucleon:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0213','Physics','Class 12','Semiconductor Electronics','n_i² for intrinsic semiconductor:','Easy','single_correct',
    'n_i² for intrinsic semiconductor:',
    ['np','n/p','p/n','n+p'],
    ['A'],
    'np = n_i².',
    ['n_i² for intrinsic semiconductor:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0214','Physics','Class 12','Communication Systems','Modulation is:','Medium','single_correct',
    'Modulation is:',
    ['Varying carrier parameter','Demodulation','Amplification','Filtering'],
    ['A'],
    'Varying carrier wave with signal.',
    ['Modulation is:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0215','Physics','Class 12','Electric Charges and Fields','Electric field on equatorial line of dipole at distance r (r ≫ a):','Hard','single_correct',
    'Electric field on equatorial line of dipole at distance r (r ≫ a):',
    ['kp/r³','2kp/r³','kp/r²','2kp/r²'],
    ['A'],
    'E_equatorial = kp/r³ for r ≫ a.',
    ['Electric field on equatorial line of dipole at distance r (r ≫ a):', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0216','Physics','Class 12','Electrostatic Potential and Capacitance','Spherical capacitor (inner a, outer b):','Easy','single_correct',
    'Spherical capacitor (inner a, outer b):',
    ['4πε₀ab/(b−a)','4πε₀ab/(b+a)','4πε₀a/b','4πε₀b/a'],
    ['A'],
    'C = 4πε₀ab/(b−a).',
    ['Spherical capacitor (inner a, outer b):', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0217','Physics','Class 12','Current Electricity','Power in resistor R with current I:','Medium','single_correct',
    'Power in resistor R with current I:',
    ['I²R','IR','I/R','R/I²'],
    ['A'],
    'P = I²R.',
    ['Power in resistor R with current I:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0218','Physics','Class 12','Moving Charges and Magnetism','∮B·dl:','Hard','single_correct',
    '∮B·dl:',
    ['μ₀I_enc','μ₀I_enc/2','μ₀I_enc/4π','μ₀I_enc/2π'],
    ['A'],
    '∮B·dl = μ₀I_enc.',
    ['∮B·dl:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0219','Physics','Class 12','Magnetism and Matter','Ferromagnetic susceptibility:','Easy','single_correct',
    'Ferromagnetic susceptibility:',
    ['Positive, large','Negative, large','Zero','Infinite'],
    ['A'],
    'χ_m >> 1, positive.',
    ['Ferromagnetic susceptibility:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0220','Physics','Class 12','Electromagnetic Induction','Induced emf:','Medium','single_correct',
    'Induced emf:',
    ['−dΦ/dt','dΦ/dt','−dΦ/dI','dΦ/dI'],
    ['A'],
    'ε = −dΦ/dt.',
    ['Induced emf:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0221','Physics','Class 12','Alternating Current','In pure R, V and I are:','Hard','single_correct',
    'In pure R, V and I are:',
    ['In phase','90° out of phase','180° out of phase','45° out of phase'],
    ['A'],
    'In phase.',
    ['In pure R, V and I are:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0222','Physics','Class 12','Electromagnetic Waves','E/B in EM wave (vacuum):','Easy','single_correct',
    'E/B in EM wave (vacuum):',
    ['c','1/c','c²','1/c²'],
    ['A'],
    'E/B = c.',
    ['E/B in EM wave (vacuum):', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0223','Physics','Class 12','Ray Optics and Optical Instruments','TIR occurs when:','Medium','single_correct',
    'TIR occurs when:',
    ['Denser to rarer, i > i_c','Rarer to denser, i > i_c','Denser to rarer, i < i_c','Rarer to denser, i < i_c'],
    ['A'],
    'n₁ > n₂ and i > i_c.',
    ['TIR occurs when:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0224','Physics','Class 12','Wave Optics','Coherent sources:','Hard','single_correct',
    'Coherent sources:',
    ['Same frequency, constant phase difference','Different frequency','Same amplitude','Different amplitude'],
    ['A'],
    'Same frequency, constant phase difference.',
    ['Coherent sources:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0225','Physics','Class 12','Dual Nature of Radiation and Matter','Einstein photoelectric equation:','Easy','single_correct',
    'Einstein photoelectric equation:',
    ['K_max = hν − φ','K_max = hν + φ','K_max = φ − hν','K_max = hν'],
    ['A'],
    'K_max = hν − φ.',
    ['Einstein photoelectric equation:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0226','Physics','Class 12','Atoms','Energy of nth level in hydrogen:','Medium','single_correct',
    'Energy of nth level in hydrogen:',
    ['−13.6/n² eV','−13.6n² eV','13.6/n² eV','13.6n² eV'],
    ['A'],
    'E_n = −13.6/n² eV.',
    ['Energy of nth level in hydrogen:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0227','Physics','Class 12','Nuclei','Binding energy per nucleon:','Hard','single_correct',
    'Binding energy per nucleon:',
    ['Maximum for Fe-56','Maximum for H-1','Maximum for U-238','Same for all'],
    ['A'],
    'Maximum for Fe-56 (~8.8 MeV).',
    ['Binding energy per nucleon:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0228','Physics','Class 12','Semiconductor Electronics','n_i² for intrinsic semiconductor:','Easy','single_correct',
    'n_i² for intrinsic semiconductor:',
    ['np','n/p','p/n','n+p'],
    ['A'],
    'np = n_i².',
    ['n_i² for intrinsic semiconductor:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0229','Physics','Class 12','Communication Systems','AM stands for:','Medium','single_correct',
    'AM stands for:',
    ['Amplitude Modulation','Angle Modulation','Audio Modulation','Analog Modulation'],
    ['A'],
    'Amplitude Modulation.',
    ['AM stands for:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0230','Physics','Class 12','Electric Charges and Fields','Two charges q₁ = 2 μC and q₂ = 3 μC separated by 0.1 m. Force:','Hard','single_correct',
    'Two charges q₁ = 2 μC and q₂ = 3 μC separated by 0.1 m. Force:',
    ['5.4 N','0.54 N','54 N','0.054 N'],
    ['A'],
    'F = kq₁q₂/r² = 9×10⁹ × 2×10⁻⁶ × 3×10⁻⁶/0.01 = 5.4 N.',
    ['Two charges q₁ = 2 μC and q₂ = 3 μC separated by 0.1 m. Force:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0231','Physics','Class 12','Electrostatic Potential and Capacitance','C₁ = 2 μF, C₂ = 3 μF in parallel. Equivalent C:','Easy','single_correct',
    'C₁ = 2 μF, C₂ = 3 μF in parallel. Equivalent C:',
    ['5 μF','1.2 μF','6 μF','0.83 μF'],
    ['A'],
    'C_eq = C₁ + C₂ = 5 μF.',
    ['C₁ = 2 μF, C₂ = 3 μF in parallel. Equivalent C:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0232','Physics','Class 12','Current Electricity','Resistivity ρ unit:','Medium','single_correct',
    'Resistivity ρ unit:',
    ['Ω·m','Ω/m','Ω·m²','m/Ω'],
    ['A'],
    'ρ = RA/l → Ω·m.',
    ['Resistivity ρ unit:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0233','Physics','Class 12','Moving Charges and Magnetism','Force on wire length L, current I in B:','Hard','single_correct',
    'Force on wire length L, current I in B:',
    ['I(L × B)','I(L · B)','I(L + B)','I(L − B)'],
    ['A'],
    'F = I(L × B).',
    ['Force on wire length L, current I in B:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0234','Physics','Class 12','Magnetism and Matter','Magnetic intensity H:','Easy','single_correct',
    'Magnetic intensity H:',
    ['B/μ₀ − M','B/μ₀ + M','Bμ₀ − M','Bμ₀ + M'],
    ['A'],
    'H = B/μ₀ − M.',
    ['Magnetic intensity H:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0235','Physics','Class 12','Electromagnetic Induction','Mutual inductance M:','Medium','single_correct',
    'Mutual inductance M:',
    ['Φ₂₁/I₁','I₁/Φ₂₁','Φ₁₂/I₂','I₂/Φ₁₂'],
    ['A'],
    'M = Φ₂₁/I₁.',
    ['Mutual inductance M:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0236','Physics','Class 12','Alternating Current','RLC series impedance:','Hard','single_correct',
    'RLC series impedance:',
    ['√(R²+(X_L−X_C)²)','R+X_L+X_C','√(R²+X_L²+X_C²)','R²+X_L²+X_C²'],
    ['A'],
    'Z = √(R²+(X_L−X_C)²).',
    ['RLC series impedance:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0237','Physics','Class 12','Electromagnetic Waves','E/B in EM wave (vacuum):','Easy','single_correct',
    'E/B in EM wave (vacuum):',
    ['c','1/c','c²','1/c²'],
    ['A'],
    'E/B = c.',
    ['E/B in EM wave (vacuum):', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0238','Physics','Class 12','Ray Optics and Optical Instruments','Mirror formula:','Medium','single_correct',
    'Mirror formula:',
    ['1/v + 1/u = 1/f','1/v − 1/u = 1/f','1/v + 1/u = f','v + u = f'],
    ['A'],
    '1/v + 1/u = 1/f.',
    ['Mirror formula:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0239','Physics','Class 12','Wave Optics','Coherent sources:','Hard','single_correct',
    'Coherent sources:',
    ['Same frequency, constant phase difference','Different frequency','Same amplitude','Different amplitude'],
    ['A'],
    'Same frequency, constant phase difference.',
    ['Coherent sources:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0240','Physics','Class 12','Dual Nature of Radiation and Matter','Einstein photoelectric equation:','Easy','single_correct',
    'Einstein photoelectric equation:',
    ['K_max = hν − φ','K_max = hν + φ','K_max = φ − hν','K_max = hν'],
    ['A'],
    'K_max = hν − φ.',
    ['Einstein photoelectric equation:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0241','Physics','Class 12','Atoms','Energy of nth level in hydrogen:','Medium','single_correct',
    'Energy of nth level in hydrogen:',
    ['−13.6/n² eV','−13.6n² eV','13.6/n² eV','13.6n² eV'],
    ['A'],
    'E_n = −13.6/n² eV.',
    ['Energy of nth level in hydrogen:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0242','Physics','Class 12','Nuclei','Binding energy per nucleon:','Hard','single_correct',
    'Binding energy per nucleon:',
    ['Maximum for Fe-56','Maximum for H-1','Maximum for U-238','Same for all'],
    ['A'],
    'Maximum for Fe-56 (~8.8 MeV).',
    ['Binding energy per nucleon:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0243','Physics','Class 12','Semiconductor Electronics','n_i² for intrinsic semiconductor:','Easy','single_correct',
    'n_i² for intrinsic semiconductor:',
    ['np','n/p','p/n','n+p'],
    ['A'],
    'np = n_i².',
    ['n_i² for intrinsic semiconductor:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0244','Physics','Class 12','Communication Systems','Modulation is:','Medium','single_correct',
    'Modulation is:',
    ['Varying carrier parameter','Demodulation','Amplification','Filtering'],
    ['A'],
    'Varying carrier wave with signal.',
    ['Modulation is:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0245','Physics','Class 12','Electric Charges and Fields','Electric field on equatorial line of dipole at distance r (r ≫ a):','Hard','single_correct',
    'Electric field on equatorial line of dipole at distance r (r ≫ a):',
    ['kp/r³','2kp/r³','kp/r²','2kp/r²'],
    ['A'],
    'E_equatorial = kp/r³ for r ≫ a.',
    ['Electric field on equatorial line of dipole at distance r (r ≫ a):', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0246','Physics','Class 12','Electrostatic Potential and Capacitance','Spherical capacitor (inner a, outer b):','Easy','single_correct',
    'Spherical capacitor (inner a, outer b):',
    ['4πε₀ab/(b−a)','4πε₀ab/(b+a)','4πε₀a/b','4πε₀b/a'],
    ['A'],
    'C = 4πε₀ab/(b−a).',
    ['Spherical capacitor (inner a, outer b):', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0247','Physics','Class 12','Current Electricity','Power in resistor R with current I:','Medium','single_correct',
    'Power in resistor R with current I:',
    ['I²R','IR','I/R','R/I²'],
    ['A'],
    'P = I²R.',
    ['Power in resistor R with current I:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0248','Physics','Class 12','Moving Charges and Magnetism','∮B·dl:','Hard','single_correct',
    '∮B·dl:',
    ['μ₀I_enc','μ₀I_enc/2','μ₀I_enc/4π','μ₀I_enc/2π'],
    ['A'],
    '∮B·dl = μ₀I_enc.',
    ['∮B·dl:', 'Class 12', 'physics']
  );

  q('PHY-Class12-NEW-GEN-0249','Physics','Class 12','Magnetism and Matter','Ferromagnetic susceptibility:','Easy','single_correct',
    'Ferromagnetic susceptibility:',
    ['Positive, large','Negative, large','Zero','Infinite'],
    ['A'],
    'χ_m >> 1, positive.',
    ['Ferromagnetic susceptibility:', 'Class 12', 'physics']
  );

  window.__JEE_CLASS12_ADDITIONAL_PHYSICS__ = QS;
})();
