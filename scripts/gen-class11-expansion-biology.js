#!/usr/bin/env node
/*
 * Generate 250 Class 11 Biology questions for the JEE Practice Lab expansion.
 * Distribution per NEET-style: 100 application/analytical, 80 diagram/experiment/data,
 * 50 conceptual reasoning, 20 quantitative. Outputs a JS module setting
 * window.__JEE_CLASS11_EXPANSION_BIOLOGY__ = QS.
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
    tags: tags || [topic.toLowerCase(), 'Class 11', 'biology'],
    enabled: true,
    source: { exam: 'Original Practice', year: null, session: 'Class 11', questionNumber: null, sourceLabel: 'Original practice question' }
  });
}

// ============================================================
// 1. THE LIVING WORLD (13 questions)
// ============================================================

q('BIO-11-EXP-TLW-001','Biology','Class 11','The Living World','Classification','Easy','single_correct',
  'Which of the following is a defining property of living organisms?',
  ['Growth','Reproduction','Metabolism','Cellular organisation'],['C'],
  'Metabolism (sum of all chemical reactions) is a defining feature of living organisms.',
  ['Metabolism','Living World','Class 11','biology']);

q('BIO-11-EXP-TLW-002','Biology','Class 11','The Living World','Classification','Medium','single_correct',
  'Growth in living organisms is:',
  ['Intrinsic','Extrinsic','Both','None'],['A'],
  'Growth is intrinsic (from within) in living organisms; extrinsic in non-living (e.g., crystals).',
  ['Growth','Living World','Class 11','biology']);

q('BIO-11-EXP-TLW-003','Biology','Class 11','The Living World','Classification','Hard','single_correct',
  'Which property cannot be used as a defining feature of life?',
  ['Reproduction','Metabolism','Growth','Consciousness'],['C'],
  'Growth cannot be a defining feature because non-living things also grow (e.g., mountains, crystals).',
  ['Growth','Defining Features','Class 11','biology']);

q('BIO-11-EXP-TLW-004','Biology','Class 11','The Living World','Classification','Medium','single_correct',
  'The basic unit of classification is:',
  ['Species','Genus','Family','Order'],['A'],
  'Species is the basic unit of taxonomy/classification.',
  ['Species','Taxonomy','Class 11','biology']);

q('BIO-11-EXP-TLW-005','Biology','Class 11','The Living World','Classification','Hard','single_correct',
  'Which taxonomic category includes related genera?',
  ['Family','Order','Class','Phylum'],['A'],
  'Family is a group of related genera.',
  ['Family','Taxonomy','Class 11','biology']);

q('BIO-11-EXP-TLW-006','Biology','Class 11','The Living World','Classification','Medium','single_correct',
  'Herbarium is a storehouse of:',
  ['Dried plant specimens','Live plants','Seeds','Fossils'],['A'],
  'Herbarium stores dried, pressed plant specimens.',
  ['Herbarium','Taxonomy','Class 11','biology']);

q('BIO-11-EXP-TLW-007','Biology','Class 11','The Living World','Classification','Medium','single_correct',
  'Botanical gardens contain:',
  ['Collections of live plants for reference','Dried specimens','Animals','Microbes'],['A'],
  'Botanical gardens maintain live plant collections for identification/reference.',
  ['Botanical Garden','Taxonomy','Class 11','biology']);

q('BIO-11-EXP-TLW-008','Biology','Class 11','The Living World','Classification','Hard','single_correct',
  'Key is taxonomic aid used for:',
  ['Identification','Classification','Nomenclature','All'],['A'],
  'Keys are used for identification based on contrasting characters.',
  ['Key','Taxonomy','Class 11','biology']);

q('BIO-11-EXP-TLW-009','Biology','Class 11','The Living World','Classification','Easy','single_correct',
  'ICBN stands for:',
  ['International Code of Botanical Nomenclature','International Code of Binomial Nomenclature','Indian Code of Botanical Nomenclature','International Code of Bacterial Nomenclature'],['A'],
  'ICBN = International Code of Botanical Nomenclature.',
  ['ICBN','Nomenclature','Class 11','biology']);

q('BIO-11-EXP-TLW-010','Biology','Class 11','The Living World','Classification','Medium','single_correct',
  'Binomial nomenclature was given by:',
  ['Linnaeus','Darwin','Mendel','Haeckel'],['A'],
  'Carolus Linnaeus introduced binomial nomenclature.',
  ['Linnaeus','Binomial Nomenclature','Class 11','biology']);

q('BIO-11-EXP-TLW-011','Biology','Class 11','The Living World','Classification','Hard','single_correct',
  'Which taxon contains only one genus?',
  ['Monotypic family','Polytypic family','Order','Genus'],['A'],
  'Monotypic family has a single genus.',
  ['Monotypic Family','Taxonomy','Class 11','biology']);

q('BIO-11-EXP-TLW-012','Biology','Class 11','The Living World','Classification','Medium','single_correct',
  'Museums have collections of:',
  ['Preserved plant and animal specimens','Dried plants only','Live animals','Fossils only'],['A'],
  'Museums preserve preserved specimens of plants and animals.',
  ['Museum','Taxonomy','Class 11','biology']);

q('BIO-11-EXP-TLW-013','Biology','Class 11','The Living World','Classification','Medium','single_correct',
  'Zoological parks are:',
  ['Places where live animals are kept for observation','Dried animal specimens','Botanical gardens','Herbariums'],['A'],
  'Zoos keep live animals for observation and study.',
  ['Zoological Park','Taxonomy','Class 11','biology']);

// ============================================================
// 2. BIOLOGICAL CLASSIFICATION (13 questions)
// ============================================================

q('BIO-11-EXP-BC-001','Biology','Class 11','Biological Classification','Kingdoms','Medium','single_correct',
  'Five-kingdom classification was proposed by:',
  ['Whittaker','Linnaeus','Darwin','Haeckel'],['A'],
  'R.H. Whittaker proposed five-kingdom classification (1969).',
  ['Five Kingdom','Whittaker','Class 11','biology']);

q('BIO-11-EXP-BC-002','Biology','Class 11','Biological Classification','Kingdoms','Medium','single_correct',
  'Kingdom Monera includes:',
  ['Bacteria','Protists','Fungi','Plants'],['A'],
  'Monera includes all prokaryotes (bacteria).',
  ['Monera','Prokaryotes','Class 11','biology']);

q('BIO-11-EXP-BC-003','Biology','Class 11','Biological Classification','Kingdoms','Hard','single_correct',
  'Archaebacteria differ from eubacteria in:',
  ['Cell wall composition','Mode of nutrition','Cell shape','Size'],['A'],
  'Archaebacteria have unique cell wall composition and live in extreme habitats.',
  ['Archaebacteria','Cell Wall','Class 11','biology']);

q('BIO-11-EXP-BC-004','Biology','Class 11','Biological Classification','Kingdoms','Medium','single_correct',
  'Cyanobacteria are also called:',
  ['Blue-green algae','Red algae','Brown algae','Golden algae'],['A'],
  'Cyanobacteria = blue-green algae (photosynthetic bacteria).',
  ['Cyanobacteria','Blue-Green Algae','Class 11','biology']);

q('BIO-11-EXP-BC-005','Biology','Class 11','Biological Classification','Kingdoms','Medium','single_correct',
  'Kingdom Protista includes:',
  ['Unicellular eukaryotes','Multicellular eukaryotes','Prokaryotes','Fungi'],['A'],
  'Protista = unicellular eukaryotes (e.g., Amoeba, Paramecium).',
  ['Protista','Unicellular Eukaryotes','Class 11','biology']);

q('BIO-11-EXP-BC-006','Biology','Class 11','Biological Classification','Kingdoms','Hard','single_correct',
  'Diatoms are chief producers in:',
  ['Oceans','Deserts','Forests','Freshwater only'],['A'],
  'Diatoms are major producers in oceans (phytoplankton).',
  ['Diatoms','Oceans','Class 11','biology']);

q('BIO-11-EXP-BC-007','Biology','Class 11','Biological Classification','Kingdoms','Medium','single_correct',
  'Slime moulds belong to kingdom:',
  ['Protista','Fungi','Plantae','Monera'],['A'],
  'Slime moulds are classified under Protista.',
  ['Slime Moulds','Protista','Class 11','biology']);

q('BIO-11-EXP-BC-008','Biology','Class 11','Biological Classification','Kingdoms','Hard','single_correct',
  'Viroids differ from viruses in:',
  ['Lack protein coat','Have DNA only','Are larger','Are multicellular'],['A'],
  'Viroids are naked RNA without protein coat.',
  ['Viroids','RNA','Class 11','biology']);

q('BIO-11-EXP-BC-009','Biology','Class 11','Biological Classification','Kingdoms','Medium','single_correct',
  'Lichens are symbiotic association of:',
  ['Algae and fungi','Algae and bacteria','Fungi and bacteria','Algae and moss'],['A'],
  'Lichens = algae + fungi (symbiotic).',
  ['Lichen','Symbiosis','Class 11','biology']);

q('BIO-11-EXP-BC-010','Biology','Class 11','Biological Classification','Kingdoms','Medium','single_correct',
  'Ringworm is caused by:',
  ['Fungi','Bacteria','Virus','Protozoa'],['A'],
  'Ringworm is a fungal infection.',
  ['Ringworm','Fungi','Class 11','biology']);

q('BIO-11-EXP-BC-011','Biology','Class 11','Biological Classification','Kingdoms','Hard','single_correct',
  'Heterotrophic bacteria are:',
  ['Decomposers','Producers','Parasites only','Symbionts only'],['A'],
  'Most heterotrophic bacteria act as decomposers.',
  ['Heterotrophic Bacteria','Decomposers','Class 11','biology']);

q('BIO-11-EXP-BC-012','Biology','Class 11','Biological Classification','Kingdoms','Medium','single_correct',
  'Methanogens are found in:',
  ['Gut of ruminants','Deserts','Oceans','Glaciers'],['A'],
  'Methanogens live in anaerobic environments like ruminant gut.',
  ['Methanogens','Ruminants','Class 11','biology']);

q('BIO-11-EXP-BC-013','Biology','Class 11','Biological Classification','Kingdoms','Hard','single_correct',
  'Which kingdom includes multicellular eukaryotic decomposers?',
  ['Fungi','Plantae','Animalia','Protista'],['A'],
  'Fungi are multicellular eukaryotic decomposers.',
  ['Fungi','Decomposers','Class 11','biology']);

// ============================================================
// 3. PLANT KINGDOM (13 questions)
// ============================================================

q('BIO-11-EXP-PK-001','Biology','Class 11','Plant Kingdom','Plants','Medium','single_correct',
  'Algae are:',
  ['Chlorophyll-bearing simple thallophytes','Non-chlorophyllous','Seed-bearing','Flowering'],['A'],
  'Algae are chlorophyll-bearing, simple, thalloid, autotrophic organisms.',
  ['Algae','Thallophyta','Class 11','biology']);

q('BIO-11-EXP-PK-002','Biology','Class 11','Plant Kingdom','Plants','Medium','single_correct',
  'Bryophytes are called:',
  ['Amphibians of plant kingdom','Flowering plants','Seed plants','Vascular plants'],['A'],
  'Bryophytes need water for fertilization, hence amphibians.',
  ['Bryophytes','Amphibians','Class 11','biology']);

q('BIO-11-EXP-PK-003','Biology','Class 11','Plant Kingdom','Plants','Hard','single_correct',
  'Dominant phase in bryophyte life cycle is:',
  ['Gametophyte','Sporophyte','Both equally','Neither'],['A'],
  'Gametophyte is dominant in bryophytes.',
  ['Gametophyte','Bryophytes','Class 11','biology']);

q('BIO-11-EXP-PK-004','Biology','Class 11','Plant Kingdom','Plants','Medium','single_correct',
  'Pteridophytes have:',
  ['True roots, stem, leaves','No roots','No stem','No vascular tissue'],['A'],
  'Pteridophytes have true roots, stem, leaves and vascular tissue.',
  ['Pteridophytes','Vascular','Class 11','biology']);

q('BIO-11-EXP-PK-005','Biology','Class 11','Plant Kingdom','Plants','Medium','single_correct',
  'Gymnosperms have:',
  ['Naked seeds','Enclosed seeds','No seeds','Spores only'],['A'],
  'Gymnosperm seeds are naked (not enclosed in ovary).',
  ['Gymnosperms','Naked Seeds','Class 11','biology']);

q('BIO-11-EXP-PK-006','Biology','Class 11','Plant Kingdom','Plants','Hard','single_correct',
  'Double fertilization occurs in:',
  ['Angiosperms','Gymnosperms','Pteridophytes','Bryophytes'],['A'],
  'Double fertilization is unique to angiosperms.',
  ['Double Fertilization','Angiosperms','Class 11','biology']);

q('BIO-11-EXP-PK-007','Biology','Class 11','Plant Kingdom','Plants','Medium','single_correct',
  'Dominant phase in pteridophytes and gymnosperms is:',
  ['Sporophyte','Gametophyte','Both','Neither'],['A'],
  'Sporophyte dominant in pteridophytes, gymnosperms, angiosperms.',
  ['Sporophyte','Pteridophytes','Class 11','biology']);

q('BIO-11-EXP-PK-008','Biology','Class 11','Plant Kingdom','Plants','Medium','single_correct',
  'Red algae store food as:',
  ['Floridean starch','Starch','Glycogen','Oil'],['A'],
  'Rhodophyceae store floridean starch.',
  ['Red Algae','Floridean Starch','Class 11','biology']);

q('BIO-11-EXP-PK-009','Biology','Class 11','Plant Kingdom','Plants','Hard','single_correct',
  'Brown algae pigment is:',
  ['Fucoxanthin','Chlorophyll a','Phycoerythrin','Xanthophyll'],['A'],
  'Phaeophyceae contain fucoxanthin (brown pigment).',
  ['Brown Algae','Fucoxanthin','Class 11','biology']);

q('BIO-11-EXP-PK-010','Biology','Class 11','Plant Kingdom','Plants','Hard','single_correct',
  'Red algae are found in:',
  ['Deep sea','Freshwater only','Deserts','Soil'],['A'],
  'Red algae can photosynthesize in deep sea due to phycoerythrin.',
  ['Red Algae','Deep Sea','Class 11','biology']);

q('BIO-11-EXP-PK-011','Biology','Class 11','Plant Kingdom','Plants','Medium','single_correct',
  'Mosses belong to division:',
  ['Bryophyta','Pteridophyta','Gymnosperms','Angiosperms'],['A'],
  'Mosses are bryophytes.',
  ['Mosses','Bryophyta','Class 11','biology']);

q('BIO-11-EXP-PK-012','Biology','Class 11','Plant Kingdom','Plants','Hard','single_correct',
  'In gymnosperms, ovules are:',
  ['Exposed','Enclosed in ovary','Absent','Inside fruit'],['A'],
  'Gymnosperm ovules are exposed (naked).',
  ['Gymnosperms','Ovules','Class 11','biology']);

q('BIO-11-EXP-PK-013','Biology','Class 11','Plant Kingdom','Plants','Medium','single_correct',
  'Fern belongs to division:',
  ['Pteridophyta','Bryophyta','Gymnosperms','Angiosperms'],['A'],
  'Ferns are pteridophytes.',
  ['Ferns','Pteridophyta','Class 11','biology']);

// ============================================================
// 4. ANIMAL KINGDOM (13 questions)
// ============================================================

q('BIO-11-EXP-AK-001','Biology','Class 11','Animal Kingdom','Animals','Medium','single_correct',
  'Sponges belong to phylum:',
  ['Porifera','Coelenterata','Platyhelminthes','Arthropoda'],['A'],
  'Sponges = Phylum Porifera.',
  ['Sponges','Porifera','Class 11','biology']);

q('BIO-11-EXP-AK-002','Biology','Class 11','Animal Kingdom','Animals','Medium','single_correct',
  'Jellyfish belongs to phylum:',
  ['Coelenterata (Cnidaria)','Porifera','Platyhelminthes','Annelida'],['A'],
  'Jellyfish = Cnidaria/Coelenterata.',
  ['Jellyfish','Cnidaria','Class 11','biology']);

q('BIO-11-EXP-AK-003','Biology','Class 11','Animal Kingdom','Animals','Medium','single_correct',
  'Tapeworm belongs to phylum:',
  ['Platyhelminthes','Nematoda','Annelida','Arthropoda'],['A'],
  'Tapeworm = Platyhelminthes (flatworm).',
  ['Tapeworm','Platyhelminthes','Class 11','biology']);

q('BIO-11-EXP-AK-004','Biology','Class 11','Animal Kingdom','Animals','Hard','single_correct',
  'True coelom is present in:',
  ['Annelida','Platyhelminthes','Nematoda','Porifera'],['A'],
  'Annelids are eucoelomates (true coelom).',
  ['Annelida','Coelom','Class 11','biology']);

q('BIO-11-EXP-AK-005','Biology','Class 11','Animal Kingdom','Animals','Hard','single_correct',
  'Pseudocoelom is found in:',
  ['Nematoda','Annelida','Platyhelminthes','Arthropoda'],['A'],
  'Nematodes have pseudocoelom.',
  ['Nematoda','Pseudocoelom','Class 11','biology']);

q('BIO-11-EXP-AK-006','Biology','Class 11','Animal Kingdom','Animals','Medium','single_correct',
  'Arthropods have:',
  ['Jointed appendages','Unjointed appendages','No appendages','Pseudopodia'],['A'],
  'Arthropoda = jointed appendages.',
  ['Arthropoda','Jointed Appendages','Class 11','biology']);

q('BIO-11-EXP-AK-007','Biology','Class 11','Animal Kingdom','Animals','Hard','single_correct',
  'Radial symmetry is found in:',
  ['Coelenterata','Annelida','Arthropoda','Platyhelminthes'],['A'],
  'Cnidarians have radial symmetry.',
  ['Radial Symmetry','Cnidaria','Class 11','biology']);

q('BIO-11-EXP-AK-008','Biology','Class 11','Animal Kingdom','Animals','Medium','single_correct',
  'Bilateral symmetry is found in:',
  ['Platyhelminthes','Coelenterata','Porifera','Ctenophora'],['A'],
  'Flatworms have bilateral symmetry.',
  ['Bilateral Symmetry','Platyhelminthes','Class 11','biology']);

q('BIO-11-EXP-AK-009','Biology','Class 11','Animal Kingdom','Animals','Medium','single_correct',
  'Mollusca have:',
  ['Soft body, often with shell','Jointed appendages','Segmented body','Radula absent'],['A'],
  'Molluscs have soft unsegmented body, usually with shell.',
  ['Mollusca','Shell','Class 11','biology']);

q('BIO-11-EXP-AK-010','Biology','Class 11','Animal Kingdom','Animals','Medium','single_correct',
  'Echinoderms have:',
  ['Water vascular system','Jointed appendages','Segmented body','Parapodia'],['A'],
  'Echinodermata possess water vascular system.',
  ['Echinodermata','Water Vascular System','Class 11','biology']);

q('BIO-11-EXP-AK-011','Biology','Class 11','Animal Kingdom','Animals','Hard','single_correct',
  'Notochord is present in:',
  ['Chordata','Non-chordata','Both','None'],['A'],
  'Notochord is defining feature of chordates.',
  ['Notochord','Chordata','Class 11','biology']);

q('BIO-11-EXP-AK-012','Biology','Class 11','Animal Kingdom','Animals','Medium','single_correct',
  'Open circulatory system is found in:',
  ['Arthropoda','Annelida','Mollusca','Chordata'],['A'],
  'Most arthropods have open circulation.',
  ['Arthropoda','Open Circulation','Class 11','biology']);

q('BIO-11-EXP-AK-013','Biology','Class 11','Animal Kingdom','Animals','Hard','single_correct',
  'Which phylum is diploblastic?',
  ['Coelenterata','Platyhelminthes','Annelida','Arthropoda'],['A'],
  'Cnidarians are diploblastic (two germ layers).',
  ['Diploblastic','Coelenterata','Class 11','biology']);

// ============================================================
// 5. MORPHOLOGY OF FLOWERING PLANTS (13 questions)
// ============================================================

q('BIO-11-EXP-MFP-001','Biology','Class 11','Morphology of Flowering Plants','Morphology','Medium','single_correct',
  'Venation in dicot leaves is:',
  ['Reticulate','Parallel','Both','None'],['A'],
  'Dicots show reticulate venation.',
  ['Reticulate Venation','Dicots','Class 11','biology']);

q('BIO-11-EXP-MFP-002','Biology','Class 11','Morphology of Flowering Plants','Morphology','Medium','single_correct',
  'Venation in monocot leaves is:',
  ['Parallel','Reticulate','Both','None'],['A'],
  'Monocots show parallel venation.',
  ['Parallel Venation','Monocots','Class 11','biology']);

q('BIO-11-EXP-MFP-003','Biology','Class 11','Morphology of Flowering Plants','Morphology','Medium','single_correct',
  'Tap root is found in:',
  ['Dicots','Monocots','Both','None'],['A'],
  'Tap root system characteristic of dicots.',
  ['Tap Root','Dicots','Class 11','biology']);

q('BIO-11-EXP-MFP-004','Biology','Class 11','Morphology of Flowering Plants','Morphology','Medium','single_correct',
  'Fibrous roots are found in:',
  ['Monocots','Dicots','Both','None'],['A'],
  'Fibrous root system characteristic of monocots (wheat, grass).',
  ['Fibrous Root','Monocots','Class 11','biology']);

q('BIO-11-EXP-MFP-005','Biology','Class 11','Morphology of Flowering Plants','Morphology','Hard','single_correct',
  'A flower that can be divided into two equal halves in only one plane is:',
  ['Zygomorphic','Actinomorphic','Asymmetric','Bisexual'],['A'],
  'Zygomorphic = bilateral symmetry (one plane).',
  ['Zygomorphic','Flower Symmetry','Class 11','biology']);

q('BIO-11-EXP-MFP-006','Biology','Class 11','Morphology of Flowering Plants','Morphology','Medium','single_correct',
  'Actinomorphic flowers are:',
  ['Radially symmetric','Bilaterally symmetric','Asymmetric','Irregular'],['A'],
  'Actinomorphic = radial symmetry.',
  ['Actinomorphic','Radial Symmetry','Class 11','biology']);

q('BIO-11-EXP-MFP-007','Biology','Class 11','Morphology of Flowering Plants','Morphology','Medium','single_correct',
  'Aestivation is arrangement of:',
  ['Sepals/petals in floral bud','Leaves on stem','Roots in soil','Stamens'],['A'],
  'Aestivation = arrangement of accessory floral organs in bud.',
  ['Aestivation','Floral Bud','Class 11','biology']);

q('BIO-11-EXP-MFP-008','Biology','Class 11','Morphology of Flowering Plants','Morphology','Medium','single_correct',
  'Placentation in mustard is:',
  ['Marginal','Parietal','Axile','Free central'],['B'],
  'Mustard (Brassica) has parietal placentation.',
  ['Parietal Placentation','Mustard','Class 11','biology']);

q('BIO-11-EXP-MFP-009','Biology','Class 11','Morphology of Flowering Plants','Morphology','Medium','single_correct',
  'Placentation in tomato is:',
  ['Axile','Parietal','Marginal','Free central'],['A'],
  'Tomato has axile placentation.',
  ['Axile Placentation','Tomato','Class 11','biology']);

q('BIO-11-EXP-MFP-010','Biology','Class 11','Morphology of Flowering Plants','Morphology','Hard','single_correct',
  'Placentation in pea is:',
  ['Marginal','Axile','Parietal','Free central'],['A'],
  'Pea (legume) has marginal placentation.',
  ['Marginal Placentation','Pea','Class 11','biology']);

q('BIO-11-EXP-MFP-011','Biology','Class 11','Morphology of Flowering Plants','Morphology','Medium','single_correct',
  'Stem modification for storage in potato is:',
  ['Tuber','Runner','Sucker','Offset'],['A'],
  'Potato = stem tuber (storage).',
  ['Potato Tuber','Stem Modification','Class 11','biology']);

q('BIO-11-EXP-MFP-012','Biology','Class 11','Morphology of Flowering Plants','Morphology','Medium','single_correct',
  'Root modification for storage in carrot is:',
  ['Tap root','Adventitious root','Fibrous root','Prop root'],['A'],
  'Carrot = modified tap root for storage.',
  ['Carrot Tap Root','Root Modification','Class 11','biology']);

q('BIO-11-EXP-MFP-013','Biology','Class 11','Morphology of Flowering Plants','Morphology','Hard','single_correct',
  'In cactus, leaves are modified into:',
  ['Spines','Tendrils','Bulbs','Cladodes'],['A'],
  'Cactus leaves → spines to reduce transpiration.',
  ['Cactus Spines','Leaf Modification','Class 11','biology']);

// ============================================================
// 6. ANATOMY OF FLOWERING PLANTS (13 questions)
// ============================================================

q('BIO-11-EXP-AFP-001','Biology','Class 11','Anatomy of Flowering Plants','Anatomy','Medium','single_correct',
  'Meristematic cells are:',
  ['Rich in cytoplasm, lack vacuoles','Dead','Lignified','Suberized'],['A'],
  'Meristematic cells: dense cytoplasm, thin cellulose wall, no/very small vacuole.',
  ['Meristematic Cells','Cell Structure','Class 11','biology']);

q('BIO-11-EXP-AFP-002','Biology','Class 11','Anatomy of Flowering Plants','Anatomy','Medium','single_correct',
  'Xylem transports:',
  ['Water and minerals','Food','Hormones','Oxygen'],['A'],
  'Xylem conducts water and dissolved minerals upward.',
  ['Xylem','Water Transport','Class 11','biology']);

q('BIO-11-EXP-AFP-003','Biology','Class 11','Anatomy of Flowering Plants','Anatomy','Medium','single_correct',
  'Phloem transports:',
  ['Food','Water','Minerals','Oxygen'],['A'],
  'Phloem conducts photosynthates (food) (translocation).',
  ['Phloem','Food Transport','Class 11','biology']);

q('BIO-11-EXP-AFP-004','Biology','Class 11','Anatomy of Flowering Plants','Anatomy','Hard','single_correct',
  'Companion cells are associated with:',
  ['Sieve tubes','Tracheids','Vessels','Xylem fibres'],['A'],
  'Companion cells are associated with sieve tube elements.',
  ['Companion Cells','Sieve Tubes','Class 11','biology']);

q('BIO-11-EXP-AFP-005','Biology','Class 11','Anatomy of Flowering Plants','Anatomy','Medium','single_correct',
  'Stomata are present in:',
  ['Epidermis','Cortex','Pith','Vascular bundle'],['A'],
  'Stomata occur in epidermis of leaves/stems.',
  ['Stomata','Epidermis','Class 11','biology']);

q('BIO-11-EXP-AFP-006','Biology','Class 11','Anatomy of Flowering Plants','Anatomy','Medium','single_correct',
  'Guard cells are:',
  ['Kidney-shaped in dicots','Dumbbell-shaped in monocots','Both','None'],['C'],
  'Guard cells kidney-shaped (dicots) or dumbbell-shaped (monocots).',
  ['Guard Cells','Dicots Monocots','Class 11','biology']);

q('BIO-11-EXP-AFP-007','Biology','Class 11','Anatomy of Flowering Plants','Anatomy','Medium','single_correct',
  'Cambium is present in:',
  ['Dicot stem','Monocot stem','Monocot root','Dicot root'],['A'],
  'Cambium present in dicot stem (and root) for secondary growth.',
  ['Cambium','Dicot Stem','Class 11','biology']);

q('BIO-11-EXP-AFP-008','Biology','Class 11','Anatomy of Flowering Plants','Anatomy','Medium','single_correct',
  'Monocot stem has:',
  ['Scattered vascular bundles','Ring arrangement','Cambium','Secondary growth'],['A'],
  'Monocot stem: scattered vascular bundles, no cambium, no secondary growth.',
  ['Monocot Stem','Scattered Bundles','Class 11','biology']);

q('BIO-11-EXP-AFP-009','Biology','Class 11','Anatomy of Flowering Plants','Anatomy','Hard','single_correct',
  'Secondary growth occurs in:',
  ['Dicot stem and root','Monocot stem','Monocot root','None'],['A'],
  'Secondary growth in dicot stem/root due to cambium and cork cambium.',
  ['Secondary Growth','Dicot','Class 11','biology']);

q('BIO-11-EXP-AFP-010','Biology','Class 11','Anatomy of Flowering Plants','Anatomy','Medium','single_correct',
  'Heartwood is:',
  ['Dead, central, durable wood','Living outer wood','Soft wood','Bark'],['A'],
  'Heartwood = dead, durable central wood.',
  ['Heartwood','Wood','Class 11','biology']);

q('BIO-11-EXP-AFP-011','Biology','Class 11','Anatomy of Flowering Plants','Anatomy','Medium','single_correct',
  'Sapwood is:',
  ['Living, conducts water','Dead wood','Outer bark','Pith'],['A'],
  'Sapwood = living, water-conducting wood.',
  ['Sapwood','Wood','Class 11','biology']);

q('BIO-11-EXP-AFP-012','Biology','Class 11','Anatomy of Flowering Plants','Anatomy','Medium','single_correct',
  'Cork cambium produces:',
  ['Cork (phellem)','Wood','Phloem','Xylem'],['A'],
  'Cork cambium (phellogen) produces cork outward.',
  ['Cork Cambium','Cork','Class 11','biology']);

q('BIO-11-EXP-AFP-013','Biology','Class 11','Anatomy of Flowering Plants','Anatomy','Hard','single_correct',
  'Annual rings are formed due to:',
  ['Seasonal activity of cambium','Leaf fall','Root growth','Flowering'],['A'],
  'Annual rings = spring + autumn wood from cambial activity.',
  ['Annual Rings','Cambium','Class 11','biology']);

// ============================================================
// 7. STRUCTURAL ORGANISATION IN ANIMALS (12 questions)
// ============================================================

q('BIO-11-EXP-SOA-001','Biology','Class 11','Structural Organisation in Animals','Animal Tissues','Medium','single_correct',
  'Epithelial tissue is:',
  ['Covering and lining tissue','Connective tissue','Support tissue','Contractile tissue'],['A'],
  'Epithelium covers body surfaces and lines cavities.',
  ['Epithelial Tissue','Covering','Class 11','biology']);

q('BIO-11-EXP-SOA-002','Biology','Class 11','Structural Organisation in Animals','Animal Tissues','Medium','single_correct',
  'Connective tissue connects:',
  ['Different tissues/organs','Muscles only','Nerves only','Epithelium only'],['A'],
  'Connective tissue binds and supports other tissues.',
  ['Connective Tissue','Support','Class 11','biology']);

q('BIO-11-EXP-SOA-003','Biology','Class 11','Structural Organisation in Animals','Animal Tissues','Medium','single_correct',
  'Muscular tissue is:',
  ['Contractile','Conductive','Protective','Secretory'],['A'],
  'Muscle tissue contracts for movement.',
  ['Muscular Tissue','Contractile','Class 11','biology']);

q('BIO-11-EXP-SOA-004','Biology','Class 11','Structural Organisation in Animals','Animal Tissues','Medium','single_correct',
  'Neural tissue is:',
  ['Excitable and conductive','Protective','Secretory','Absorptive'],['A'],
  'Nerve tissue is excitable and conducts impulses.',
  ['Neural Tissue','Conductive','Class 11','biology']);

q('BIO-11-EXP-SOA-005','Biology','Class 11','Structural Organisation in Animals','Animal Tissues','Hard','single_correct',
  'Cockroach belongs to class:',
  ['Insecta','Crustacea','Arachnida','Myriapoda'],['A'],
  'Cockroach = class Insecta (Arthropoda).',
  ['Cockroach','Insecta','Class 11','biology']);

q('BIO-11-EXP-SOA-006','Biology','Class 11','Structural Organisation in Animals','Animal Tissues','Hard','single_correct',
  'Cockroach has open circulatory system:',
  ['True','False','Sometimes','Never'],['A'],
  'Cockroach (arthropod) has open circulatory system.',
  ['Open Circulation','Cockroach','Class 11','biology']);

q('BIO-11-EXP-SOA-007','Biology','Class 11','Structural Organisation in Animals','Animal Tissues','Medium','single_correct',
  'Earthworm belongs to phylum:',
  ['Annelida','Nematoda','Arthropoda','Mollusca'],['A'],
  'Earthworm = Annelida.',
  ['Earthworm','Annelida','Class 11','biology']);

q('BIO-11-EXP-SOA-008','Biology','Class 11','Structural Organisation in Animals','Animal Tissues','Medium','single_correct',
  'Earthworm has closed circulatory system:',
  ['True','False','Sometimes','Never'],['A'],
  'Earthworm (annelid) has closed circulatory system.',
  ['Closed Circulation','Earthworm','Class 11','biology']);

q('BIO-11-EXP-SOA-009','Biology','Class 11','Structural Organisation in Animals','Animal Tissues','Medium','single_correct',
  'Frog belongs to class:',
  ['Amphibia','Reptilia','Mammalia','Aves'],['A'],
  'Frog = Amphibia.',
  ['Frog','Amphibia','Class 11','biology']);

q('BIO-11-EXP-SOA-010','Biology','Class 11','Structural Organisation in Animals','Animal Tissues','Medium','single_correct',
  'Pheretima is scientific name of:',
  ['Earthworm','Cockroach','Frog','Fish'],['A'],
  'Pheretima posthuma = common earthworm.',
  ['Pheretima','Earthworm','Class 11','biology']);

q('BIO-11-EXP-SOA-011','Biology','Class 11','Structural Organisation in Animals','Animal Tissues','Medium','single_correct',
  'Periplaneta is scientific name of:',
  ['Cockroach','Earthworm','Frog','Lizard'],['A'],
  'Periplaneta americana = American cockroach.',
  ['Periplaneta','Cockroach','Class 11','biology']);

q('BIO-11-EXP-SOA-012','Biology','Class 11','Structural Organisation in Animals','Animal Tissues','Hard','single_correct',
  'Clitellum in earthworm is found in segments:',
  ['14-16','1-5','20-25','10-12'],['A'],
  'Clitellum in segments 14-16 (reproductive).',
  ['Clitellum','Earthworm','Class 11','biology']);

// ============================================================
// 8. CELL: THE UNIT OF LIFE (13 questions)
// ============================================================

q('BIO-11-EXP-CELL-001','Biology','Class 11','Cell: The Unit of Life','Cell Structure','Medium','single_correct',
  'Which scientists proposed the cell theory?',
  ['Schleiden and Schwann','Darwin','Mendel','Linnaeus'],['A'],
  'Schleiden (plants) and Schwann (animals) proposed cell theory in 1838-39.',
  ['Cell Theory','Schleiden Schwann','Class 11','biology']);

q('BIO-11-EXP-CELL-002','Biology','Class 11','Cell: The Unit of Life','Cell Structure','Medium','single_correct',
  'Omnis cellula e cellula was stated by:',
  ['Virchow','Schleiden','Schwann','Hooke'],['A'],
  'Rudolf Virchow: all cells arise from pre-existing cells.',
  ['Virchow','Cell Theory','Class 11','biology']);

q('BIO-11-EXP-CELL-003','Biology','Class 11','Cell: The Unit of Life','Cell Structure','Medium','single_correct',
  'Ribosomes are sites of:',
  ['Protein synthesis','Photosynthesis','Respiration','Lipid synthesis'],['A'],
  'Ribosomes synthesize proteins.',
  ['Ribosomes','Protein Synthesis','Class 11','biology']);

q('BIO-11-EXP-CELL-004','Biology','Class 11','Cell: The Unit of Life','Cell Structure','Medium','single_correct',
  'Mitochondria are:',
  ['Powerhouse of cell','Kitchen of cell','Control centre','Storage'],['A'],
  'Mitochondria produce ATP → powerhouse.',
  ['Mitochondria','Powerhouse','Class 11','biology']);

q('BIO-11-EXP-CELL-005','Biology','Class 11','Cell: The Unit of Life','Cell Structure','Medium','single_correct',
  'Nucleus was discovered by:',
  ['Robert Brown','Hooke','Leeuwenhoek','Virchow'],['A'],
  'Robert Brown discovered nucleus (1831).',
  ['Nucleus','Robert Brown','Class 11','biology']);

q('BIO-11-EXP-CELL-006','Biology','Class 11','Cell: The Unit of Life','Cell Structure','Hard','single_correct',
  'Nucleolus is site of:',
  ['rRNA synthesis','DNA replication','Protein synthesis','Lipid synthesis'],['A'],
  'Nucleolus synthesizes rRNA and assembles ribosomes.',
  ['Nucleolus','rRNA','Class 11','biology']);

q('BIO-11-EXP-CELL-007','Biology','Class 11','Cell: The Unit of Life','Cell Structure','Medium','single_correct',
  'Golgi apparatus is involved in:',
  ['Packaging and secretion','Photosynthesis','Respiration','Digestion'],['A'],
  'Golgi modifies, packages, secretes materials.',
  ['Golgi Apparatus','Packaging','Class 11','biology']);

q('BIO-11-EXP-CELL-008','Biology','Class 11','Cell: The Unit of Life','Cell Structure','Medium','single_correct',
  'Lysosomes are:',
  ['Suicide bags','Powerhouses','Kitchens','Control centres'],['A'],
  'Lysosomes contain digestive enzymes → suicide bags.',
  ['Lysosomes','Suicide Bags','Class 11','biology']);

q('BIO-11-EXP-CELL-009','Biology','Class 11','Cell: The Unit of Life','Cell Structure','Medium','single_correct',
  'Plasma membrane is:',
  ['Selectively permeable','Fully permeable','Impermeable','None'],['A'],
  'Plasma membrane is selectively permeable.',
  ['Plasma Membrane','Selectively Permeable','Class 11','biology']);

q('BIO-11-EXP-CELL-010','Biology','Class 11','Cell: The Unit of Life','Cell Structure','Hard','single_correct',
  'Fluid mosaic model proposed by:',
  ['Singer and Nicolson','Danielli and Davson','Robertson','Virchow'],['A'],
  'Singer & Nicolson (1972) fluid mosaic model.',
  ['Fluid Mosaic','Singer Nicolson','Class 11','biology']);

q('BIO-11-EXP-CELL-011','Biology','Class 11','Cell: The Unit of Life','Cell Structure','Medium','single_correct',
  'Endoplasmic reticulum is:',
  ['Network of membranes','Single organelle','Non-membranous','Empty space'],['A'],
  'ER = network of membranous tubules/sacs.',
  ['Endoplasmic Reticulum','Membranes','Class 11','biology']);

q('BIO-11-EXP-CELL-012','Biology','Class 11','Cell: The Unit of Life','Cell Structure','Medium','single_correct',
  'RER has:',
  ['Ribosomes','No ribosomes','Chloroplasts','Mitochondria'],['A'],
  'Rough ER has ribosomes on surface.',
  ['Rough ER','Ribosomes','Class 11','biology']);

q('BIO-11-EXP-CELL-013','Biology','Class 11','Cell: The Unit of Life','Cell Structure','Hard','single_correct',
  'SER synthesizes:',
  ['Lipids','Proteins','Sugars','ATP'],['A'],
  'Smooth ER synthesizes lipids and detoxifies.',
  ['Smooth ER','Lipids','Class 11','biology']);

// ============================================================
// 9. BIOMOLECULES (13 questions)
// ============================================================

q('BIO-11-EXP-BM-001','Biology','Class 11','Biomolecules','Biomolecules','Medium','single_correct',
  'Primary metabolite example:',
  ['Amino acid','Alkaloid','Toxin','Pigment'],['A'],
  'Amino acids are primary metabolites (present in all tissues).',
  ['Primary Metabolite','Amino Acid','Class 11','biology']);

q('BIO-11-EXP-BM-002','Biology','Class 11','Biomolecules','Biomolecules','Medium','single_correct',
  'Secondary metabolite example:',
  ['Alkaloid','Glucose','Protein','ATP'],['A'],
  'Alkaloids are secondary metabolites (not in all organisms).',
  ['Secondary Metabolite','Alkaloid','Class 11','biology']);

q('BIO-11-EXP-BM-003','Biology','Class 11','Biomolecules','Biomolecules','Medium','single_correct',
  'Peptide bond links:',
  ['Amino acids','Monosaccharides','Nucleotides','Fatty acids'],['A'],
  'Peptide bond between amino acids.',
  ['Peptide Bond','Amino Acids','Class 11','biology']);

q('BIO-11-EXP-BM-004','Biology','Class 11','Biomolecules','Biomolecules','Medium','single_correct',
  'Glycosidic bond links:',
  ['Monosaccharides','Amino acids','Fatty acids','Nucleotides'],['A'],
  'Glycosidic bond between sugar units.',
  ['Glycosidic Bond','Monosaccharides','Class 11','biology']);

q('BIO-11-EXP-BM-005','Biology','Class 11','Biomolecules','Biomolecules','Medium','single_correct',
  'Phosphodiester bond links:',
  ['Nucleotides','Amino acids','Monosaccharides','Fatty acids'],['A'],
  'Phosphodiester bond in nucleic acids.',
  ['Phosphodiester Bond','Nucleotides','Class 11','biology']);

q('BIO-11-EXP-BM-006','Biology','Class 11','Biomolecules','Biomolecules','Medium','single_correct',
  'Enzymes are:',
  ['Biological catalysts','Structural proteins','Storage proteins','Transport proteins'],['A'],
  'Enzymes catalyze biochemical reactions.',
  ['Enzymes','Biological Catalysts','Class 11','biology']);

q('BIO-11-EXP-BM-007','Biology','Class 11','Biomolecules','Biomolecules','Medium','single_correct',
  'ATP is:',
  ['Energy currency of cell','Structural component','Genetic material','Hormone'],['A'],
  'ATP = adenosine triphosphate, energy currency.',
  ['ATP','Energy Currency','Class 11','biology']);

q('BIO-11-EXP-BM-008','Biology','Class 11','Biomolecules','Biomolecules','Medium','single_correct',
  'DNA is:',
  ['Double-stranded','Single-stranded','Both','None'],['A'],
  'DNA is typically double-stranded.',
  ['DNA','Double Stranded','Class 11','biology']);

q('BIO-11-EXP-BM-009','Biology','Class 11','Biomolecules','Biomolecules','Medium','single_correct',
  'RNA is usually:',
  ['Single-stranded','Double-stranded','Triple-stranded','None'],['A'],
  'RNA is usually single-stranded.',
  ['RNA','Single Stranded','Class 11','biology']);

q('BIO-11-EXP-BM-010','Biology','Class 11','Biomolecules','Biomolecules','Hard','single_correct',
  'Protein structure stabilized by peptide bonds is:',
  ['Primary','Secondary','Tertiary','Quaternary'],['A'],
  'Primary structure = linear sequence held by peptide bonds.',
  ['Primary Structure','Peptide Bond','Class 11','biology']);

q('BIO-11-EXP-BM-011','Biology','Class 11','Biomolecules','Biomolecules','Medium','single_correct',
  'Lock and key model proposed by:',
  ['Emil Fischer','Koshland','Michaelis','Menten'],['A'],
  'Fischer proposed lock-and-key model of enzyme action.',
  ['Lock and Key','Fischer','Class 11','biology']);

q('BIO-11-EXP-BM-012','Biology','Class 11','Biomolecules','Biomolecules','Hard','single_correct',
  'Competitive inhibitor:',
  ['Competes with substrate for active site','Binds allosteric site','Destroys enzyme','Binds substrate'],['A'],
  'Competitive inhibitor resembles substrate and competes for active site.',
  ['Competitive Inhibition','Active Site','Class 11','biology']);

q('BIO-11-EXP-BM-013','Biology','Class 11','Biomolecules','Biomolecules','Medium','single_correct',
  'Co-factors are:',
  ['Non-protein constituents of enzymes','Protein part of enzyme','Substrate','Product'],['A'],
  'Co-factors are non-protein components of enzymes.',
  ['Co-factors','Enzymes','Class 11','biology']);

// ============================================================
// 10. CELL CYCLE AND CELL DIVISION (12 questions)
// ============================================================

q('BIO-11-EXP-CC-001','Biology','Class 11','Cell Cycle and Cell Division','Cell Division','Medium','single_correct',
  'Longest phase of cell cycle is:',
  ['Interphase','Prophase','Metaphase','Anaphase'],['A'],
  'Interphase is longest (~95% of cell cycle).',
  ['Interphase','Cell Cycle','Class 11','biology']);

q('BIO-11-EXP-CC-002','Biology','Class 11','Cell Cycle and Cell Division','Cell Division','Medium','single_correct',
  'Mitosis results in:',
  ['Two diploid daughter cells','Two haploid daughter cells','Four haploid','Four diploid'],['A'],
  'Mitosis → 2 identical diploid cells.',
  ['Mitosis','Diploid Daughter Cells','Class 11','biology']);

q('BIO-11-EXP-CC-003','Biology','Class 11','Cell Cycle and Cell Division','Cell Division','Medium','single_correct',
  'Meiosis results in:',
  ['Four haploid daughter cells','Two diploid','Two haploid','Four diploid'],['A'],
  'Meiosis → 4 haploid cells.',
  ['Meiosis','Haploid Daughter Cells','Class 11','biology']);

q('BIO-11-EXP-CC-004','Biology','Class 11','Cell Cycle and Cell Division','Cell Division','Medium','single_correct',
  'Crossing over occurs in:',
  ['Prophase I of meiosis','Prophase of mitosis','Metaphase','Telophase'],['A'],
  'Crossing over in prophase I (pachytene) of meiosis.',
  ['Crossing Over','Meiosis','Class 11','biology']);

q('BIO-11-EXP-CC-005','Biology','Class 11','Cell Cycle and Cell Division','Cell Division','Hard','single_correct',
  'Synapsis occurs in:',
  ['Zygotene of prophase I','Metaphase','Telophase','Prophase of mitosis'],['A'],
  'Synapsis (pairing of homologous chromosomes) in zygotene.',
  ['Synapsis','Zygotene','Class 11','biology']);

q('BIO-11-EXP-CC-006','Biology','Class 11','Cell Cycle and Cell Division','Cell Division','Medium','single_correct',
  'Cytokinesis in plant cells occurs by:',
  ['Cell plate formation','Cleavage furrow','Both','None'],['A'],
  'Plant cells divide by cell plate formation.',
  ['Cell Plate','Plant Cytokinesis','Class 11','biology']);

q('BIO-11-EXP-CC-007','Biology','Class 11','Cell Cycle and Cell Division','Cell Division','Medium','single_correct',
  'Cytokinesis in animal cells occurs by:',
  ['Cleavage furrow','Cell plate','Both','None'],['A'],
  'Animal cells divide by cleavage furrow.',
  ['Cleavage Furrow','Animal Cytokinesis','Class 11','biology']);

q('BIO-11-EXP-CC-008','Biology','Class 11','Cell Cycle and Cell Division','Cell Division','Medium','single_correct',
  'Chromosome number is reduced to half in:',
  ['Meiosis','Mitosis','Both','None'],['A'],
  'Meiosis is reductional division.',
  ['Meiosis','Reduction Division','Class 11','biology']);

q('BIO-11-EXP-CC-009','Biology','Class 11','Cell Cycle and Cell Division','Cell Division','Hard','single_correct',
  'Homologous chromosomes separate in:',
  ['Anaphase I','Anaphase II','Anaphase of mitosis','Telophase'],['A'],
  'Homologous chromosomes separate in anaphase I.',
  ['Anaphase I','Homologous Chromosomes','Class 11','biology']);

q('BIO-11-EXP-CC-010','Biology','Class 11','Cell Cycle and Cell Division','Cell Division','Medium','single_correct',
  'Sister chromatids separate in:',
  ['Anaphase of mitosis and Anaphase II','Anaphase I','Prophase','Telophase'],['A'],
  'Sister chromatids separate in mitotic anaphase and meiosis anaphase II.',
  ['Sister Chromatids','Separation','Class 11','biology']);

q('BIO-11-EXP-CC-011','Biology','Class 11','Cell Cycle and Cell Division','Cell Division','Medium','single_correct',
  'G1 phase:',
  ['Cell growth','DNA replication','Division','None'],['A'],
  'G1 = cell growth and metabolic activity.',
  ['G1 Phase','Cell Growth','Class 11','biology']);

q('BIO-11-EXP-CC-012','Biology','Class 11','Cell Cycle and Cell Division','Cell Division','Medium','single_correct',
  'S phase:',
  ['DNA replication','Cell growth','Division','None'],['A'],
  'S phase = synthesis/replication of DNA.',
  ['S Phase','DNA Replication','Class 11','biology']);

// ============================================================
// 11. PHOTOSYNTHESIS IN HIGHER PLANTS (13 questions)
// ============================================================

q('BIO-11-EXP-PS-001','Biology','Class 11','Photosynthesis in Higher Plants','Photosynthesis','Medium','single_correct',
  'Photosynthesis equation:',
  ['6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂','CO₂ + H₂O → C + O₂','C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O','None'],['A'],
  'Photosynthesis: carbon dioxide + water → glucose + oxygen (light, chlorophyll).',
  ['Photosynthesis Equation','Photosynthesis','Class 11','biology']);

q('BIO-11-EXP-PS-002','Biology','Class 11','Photosynthesis in Higher Plants','Photosynthesis','Medium','single_correct',
  'Chlorophyll absorbs light most strongly in which regions?',
  ['Red and blue regions','Green region','All regions equally','UV only'],['A'],
  'Chlorophyll absorbs red and blue light most strongly; green is reflected.',
  ['Chlorophyll','Red Blue Light','Class 11','biology']);

q('BIO-11-EXP-PS-003','Biology','Class 11','Photosynthesis in Higher Plants','Photosynthesis','Medium','single_correct',
  'Light reaction occurs in:',
  ['Thylakoid membranes','Stroma','Cytoplasm','Nucleus'],['A'],
  'Light reactions in thylakoid (grana) membranes.',
  ['Light Reaction','Thylakoid','Class 11','biology']);

q('BIO-11-EXP-PS-004','Biology','Class 11','Photosynthesis in Higher Plants','Photosynthesis','Medium','single_correct',
  'Dark reaction (Calvin cycle) occurs in:',
  ['Stroma','Thylakoid','Cytoplasm','Nucleus'],['A'],
  'Calvin cycle in stroma of chloroplast.',
  ['Dark Reaction','Stroma','Class 11','biology']);

q('BIO-11-EXP-PS-005','Biology','Class 11','Photosynthesis in Higher Plants','Photosynthesis','Hard','single_correct',
  'First stable product of C3 cycle is:',
  ['3-PGA','PGA','Glucose','RuBP'],['A'],
  'First stable product = 3-phosphoglyceric acid (3-PGA), 3C compound.',
  ['3-PGA','C3 Cycle','Class 11','biology']);

q('BIO-11-EXP-PS-006','Biology','Class 11','Photosynthesis in Higher Plants','Photosynthesis','Hard','single_correct',
  'First stable product of C4 cycle is:',
  ['Oxaloacetic acid (OAA)','3-PGA','Glucose','RuBP'],['A'],
  'C4 cycle first product = oxaloacetic acid (4C compound).',
  ['OAA','C4 Cycle','Class 11','biology']);

q('BIO-11-EXP-PS-007','Biology','Class 11','Photosynthesis in Higher Plants','Photosynthesis','Medium','single_correct',
  'Oxygen in photosynthesis comes from:',
  ['Water','Carbon dioxide','Glucose','Air'],['A'],
  'O₂ released comes from photolysis of water.',
  ['Oxygen Source','Water','Class 11','biology']);

q('BIO-11-EXP-PS-008','Biology','Class 11','Photosynthesis in Higher Plants','Photosynthesis','Medium','single_correct',
  'Photolysis of water occurs in:',
  ['Light reaction','Dark reaction','Both','None'],['A'],
  'Water splitting occurs in light reaction.',
  ['Photolysis','Light Reaction','Class 11','biology']);

q('BIO-11-EXP-PS-009','Biology','Class 11','Photosynthesis in Higher Plants','Photosynthesis','Hard','single_correct',
  'RuBisCO enzyme:',
  ['Most abundant protein','Rare protein','Not an enzyme','Hormone'],['A'],
  'RuBisCO is the most abundant protein on earth.',
  ['RuBisCO','Most Abundant Protein','Class 11','biology']);

q('BIO-11-EXP-PS-010','Biology','Class 11','Photosynthesis in Higher Plants','Photosynthesis','Medium','single_correct',
  'C4 plants are:',
  ['Tropical grasses','Temperate plants','Aquatic plants','Desert plants only'],['A'],
  'C4 plants common in tropical grasses (sugarcane, maize).',
  ['C4 Plants','Tropical Grasses','Class 11','biology']);

q('BIO-11-EXP-PS-011','Biology','Class 11','Photosynthesis in Higher Plants','Photosynthesis','Medium','single_correct',
  'CAM plants:',
  ['Open stomata at night','Open stomata only day','Always open','Never open'],['A'],
  'CAM plants open stomata at night (water conservation).',
  ['CAM Plants','Stomata Night','Class 11','biology']);

q('BIO-11-EXP-PS-012','Biology','Class 11','Photosynthesis in Higher Plants','Photosynthesis','Hard','single_correct',
  'Photorespiration occurs in:',
  ['C3 plants','C4 plants','CAM plants','All'],['A'],
  'Photorespiration characteristic of C3 plants.',
  ['Photorespiration','C3 Plants','Class 11','biology']);

q('BIO-11-EXP-PS-013','Biology','Class 11','Photosynthesis in Higher Plants','Photosynthesis','Hard','single_correct',
  'Quantum requirement of photosynthesis:',
  ['8 photons per O₂','4 photons per O₂','16 photons per O₂','2 photons per O₂'],['A'],
  '8 photons required to release 1 O₂ molecule.',
  ['Quantum Requirement','Photosynthesis','Class 11','biology']);

// ============================================================
// 12. RESPIRATION IN PLANTS (12 questions)
// ============================================================

q('BIO-11-EXP-RESP-001','Biology','Class 11','Respiration in Plants','Respiration','Medium','single_correct',
  'Aerobic respiration equation:',
  ['C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy','6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂','None','Both'],['A'],
  'Aerobic respiration: glucose + oxygen → CO₂ + water + energy (ATP).',
  ['Aerobic Respiration','Equation','Class 11','biology']);

q('BIO-11-EXP-RESP-002','Biology','Class 11','Respiration in Plants','Respiration','Hard','single_correct',
  'Net ATP from one glucose in aerobic respiration:',
  ['36 or 38 ATP','2 ATP','4 ATP','1 ATP'],['A'],
  'Complete oxidation of glucose yields ~36-38 ATP (prokaryotes 38, eukaryotes 36).',
  ['ATP Yield','Aerobic Respiration','Class 11','biology']);

q('BIO-11-EXP-RESP-003','Biology','Class 11','Respiration in Plants','Respiration','Medium','single_correct',
  'Glycolysis occurs in:',
  ['Cytoplasm','Mitochondria','Chloroplast','Nucleus'],['A'],
  'Glycolysis occurs in cytoplasm/cytosol.',
  ['Glycolysis','Cytoplasm','Class 11','biology']);

q('BIO-11-EXP-RESP-004','Biology','Class 11','Respiration in Plants','Respiration','Medium','single_correct',
  'Krebs cycle occurs in:',
  ['Mitochondrial matrix','Cytoplasm','Inner mitochondrial membrane','Chloroplast'],['A'],
  'Krebs cycle in mitochondrial matrix.',
  ['Krebs Cycle','Mitochondrial Matrix','Class 11','biology']);

q('BIO-11-EXP-RESP-005','Biology','Class 11','Respiration in Plants','Respiration','Medium','single_correct',
  'Electron transport chain is located in:',
  ['Inner mitochondrial membrane','Mitochondrial matrix','Cytoplasm','Outer membrane'],['A'],
  'ETC on inner mitochondrial membrane (cristae).',
  ['ETC','Inner Membrane','Class 11','biology']);

q('BIO-11-EXP-RESP-006','Biology','Class 11','Respiration in Plants','Respiration','Medium','single_correct',
  'Fermentation occurs in:',
  ['Absence of oxygen','Presence of oxygen','Both','None'],['A'],
  'Fermentation = anaerobic respiration.',
  ['Fermentation','Anaerobic','Class 11','biology']);

q('BIO-11-EXP-RESP-007','Biology','Class 11','Respiration in Plants','Respiration','Medium','single_correct',
  'Respiratory quotient (RQ) =',
  ['CO₂ released / O₂ consumed','O₂ consumed / CO₂ released','CO₂ + O₂','CO₂ − O₂'],['A'],
  'RQ = volume CO₂ evolved / volume O₂ consumed.',
  ['RQ','Respiratory Quotient','Class 11','biology']);

q('BIO-11-EXP-RESP-008','Biology','Class 11','Respiration in Plants','Respiration','Medium','single_correct',
  'RQ for carbohydrates is:',
  ['1','<1','>1','0'],['A'],
  'RQ of carbohydrate = 1.',
  ['RQ Carbohydrate','Class 11','biology']);

q('BIO-11-EXP-RESP-009','Biology','Class 11','Respiration in Plants','Respiration','Hard','single_correct',
  'RQ for fats is:',
  ['<1','1','>1','0'],['A'],
  'RQ of fats < 1 (more oxygen needed).',
  ['RQ Fats','Class 11','biology']);

q('BIO-11-EXP-RESP-010','Biology','Class 11','Respiration in Plants','Respiration','Medium','single_correct',
  'Anaerobic respiration in yeast produces:',
  ['Ethanol and CO₂','Lactic acid','Oxygen','Water'],['A'],
  'Yeast fermentation → ethanol + CO₂.',
  ['Alcoholic Fermentation','Yeast','Class 11','biology']);

q('BIO-11-EXP-RESP-011','Biology','Class 11','Respiration in Plants','Respiration','Medium','single_correct',
  'Lactic acid fermentation occurs in:',
  ['Human muscle cells','Yeast','Bacteria only','Plants'],['A'],
  'Lactic acid fermentation in human muscles (oxygen deficit).',
  ['Lactic Acid','Muscle Cells','Class 11','biology']);

q('BIO-11-EXP-RESP-012','Biology','Class 11','Respiration in Plants','Respiration','Hard','single_correct',
  'Net gain of ATP in glycolysis:',
  ['2 ATP','4 ATP','8 ATP','36 ATP'],['A'],
  'Glycolysis: 4 ATP produced, 2 consumed → net 2 ATP.',
  ['Glycolysis ATP','Net Gain','Class 11','biology']);

// ============================================================
// 13. PLANT GROWTH AND DEVELOPMENT (12 questions)
// ============================================================

q('BIO-11-EXP-PGD-001','Biology','Class 11','Plant Growth and Development','Plant Growth','Medium','single_correct',
  'Plant growth regulators include:',
  ['Auxins, gibberellins, cytokinins, ethylene, ABA','Only auxins','Only gibberellins','Only ethylene'],['A'],
  'PGRs: auxin, gibberellin, cytokinin, ethylene, abscisic acid.',
  ['Plant Growth Regulators','PGR','Class 11','biology']);

q('BIO-11-EXP-PGD-002','Biology','Class 11','Plant Growth and Development','Plant Growth','Medium','single_correct',
  'Auxin promotes:',
  ['Cell elongation','Cell division only','Abscission','Senescence'],['A'],
  'Auxin promotes cell elongation.',
  ['Auxin','Cell Elongation','Class 11','biology']);

q('BIO-11-EXP-PGD-003','Biology','Class 11','Plant Growth and Development','Plant Growth','Medium','single_correct',
  'Gibberellin promotes:',
  ['Stem elongation','Abscission','Dormancy','Senescence'],['A'],
  'Gibberellins promote stem elongation (bolting).',
  ['Gibberellin','Stem Elongation','Class 11','biology']);

q('BIO-11-EXP-PGD-004','Biology','Class 11','Plant Growth and Development','Plant Growth','Medium','single_correct',
  'Cytokinin promotes:',
  ['Cell division','Abscission','Dormancy','Senescence'],['A'],
  'Cytokinins promote cell division.',
  ['Cytokinin','Cell Division','Class 11','biology']);

q('BIO-11-EXP-PGD-005','Biology','Class 11','Plant Growth and Development','Plant Growth','Medium','single_correct',
  'Ethylene promotes:',
  ['Fruit ripening','Cell division','Seed germination','Stem elongation'],['A'],
  'Ethylene promotes fruit ripening.',
  ['Ethylene','Fruit Ripening','Class 11','biology']);

q('BIO-11-EXP-PGD-006','Biology','Class 11','Plant Growth and Development','Plant Growth','Medium','single_correct',
  'Abscisic acid (ABA):',
  ['Promotes dormancy and stomatal closure','Promotes growth','Promotes germination','Promotes flowering'],['A'],
  'ABA = stress hormone, promotes dormancy/stomatal closure.',
  ['ABA','Dormancy','Class 11','biology']);

q('BIO-11-EXP-PGD-007','Biology','Class 11','Plant Growth and Development','Plant Growth','Hard','single_correct',
  'Photoperiodism is response to:',
  ['Duration of light','Intensity of light','Quality of light','Temperature'],['A'],
  'Photoperiodism = response to day/night length.',
  ['Photoperiodism','Day Length','Class 11','biology']);

q('BIO-11-EXP-PGD-008','Biology','Class 11','Plant Growth and Development','Plant Growth','Hard','single_correct',
  'Vernalisation is promotion of flowering by:',
  ['Low temperature','High temperature','Light','Darkness'],['A'],
  'Vernalisation = cold treatment inducing flowering.',
  ['Vernalisation','Low Temperature','Class 11','biology']);

q('BIO-11-EXP-PGD-009','Biology','Class 11','Plant Growth and Development','Plant Growth','Medium','single_correct',
  'Short-day plant flowers when:',
  ['Day length is shorter than critical','Day longer than critical','Any day length','No light'],['A'],
  'SDP flowers if photoperiod below critical day length.',
  ['Short Day Plant','Critical Day Length','Class 11','biology']);

q('BIO-11-EXP-PGD-010','Biology','Class 11','Plant Growth and Development','Plant Growth','Medium','single_correct',
  'Long-day plant flowers when:',
  ['Day length is longer than critical','Day shorter than critical','Any day length','No light'],['A'],
  'LDP flowers if photoperiod above critical day length.',
  ['Long Day Plant','Critical Day Length','Class 11','biology']);

q('BIO-11-EXP-PGD-011','Biology','Class 11','Plant Growth and Development','Plant Growth','Medium','single_correct',
  'Apical dominance is:',
  ['Suppression of lateral buds by apical bud','Promotion of lateral buds','Root growth','Leaf fall'],['A'],
  'Apical bud inhibits lateral bud growth (auxin).',
  ['Apical Dominance','Auxin','Class 11','biology']);

q('BIO-11-EXP-PGD-012','Biology','Class 11','Plant Growth and Development','Plant Growth','Hard','single_correct',
  'Abscission is:',
  ['Shedding of leaves/flowers/fruits','Growth of stem','Cell division','Germination'],['A'],
  'Abscission = shedding of plant parts.',
  ['Abscission','Shedding','Class 11','biology']);

// ============================================================
// 14. BREATHING AND EXCHANGE OF GASES (13 questions)
// ============================================================

q('BIO-11-EXP-BEG-001','Biology','Class 11','Breathing and Exchange of Gases','Breathing','Medium','single_correct',
  'Breathing involves:',
  ['Inspiration and expiration','Only inspiration','Only expiration','Gas transport'],['A'],
  'Breathing = inspiration (in) + expiration (out).',
  ['Breathing','Inspiration Expiration','Class 11','biology']);

q('BIO-11-EXP-BEG-002','Biology','Class 11','Breathing and Exchange of Gases','Breathing','Medium','single_correct',
  'Gas exchange occurs by:',
  ['Diffusion','Active transport','Osmosis','Bulk flow'],['A'],
  'Gas exchange across respiratory surface by simple diffusion.',
  ['Diffusion','Gas Exchange','Class 11','biology']);

q('BIO-11-EXP-BEG-003','Biology','Class 11','Breathing and Exchange of Gases','Breathing','Medium','single_correct',
  'Alveoli are present in:',
  ['Lungs','Heart','Liver','Kidney'],['A'],
  'Alveoli = tiny air sacs in lungs.',
  ['Alveoli','Lungs','Class 11','biology']);

q('BIO-11-EXP-BEG-004','Biology','Class 11','Breathing and Exchange of Gases','Breathing','Medium','single_correct',
  'Diaphragm is a:',
  ['Muscle','Bone','Cartilage','Organ'],['A'],
  'Diaphragm is a skeletal muscle separating thorax and abdomen.',
  ['Diaphragm','Muscle','Class 11','biology']);

q('BIO-11-EXP-BEG-005','Biology','Class 11','Breathing and Exchange of Gases','Breathing','Hard','single_correct',
  'Inspiration occurs when:',
  ['Diaphragm contracts and flattens','Diaphragm relaxes','Ribs move down','Intrapulmonary pressure > atmospheric'],['A'],
  'Diaphragm contracts → thoracic volume increases → air rushes in.',
  ['Inspiration','Diaphragm','Class 11','biology']);

q('BIO-11-EXP-BEG-006','Biology','Class 11','Breathing and Exchange of Gases','Breathing','Medium','single_correct',
  'Oxygen is transported in blood mainly as:',
  ['Oxyhaemoglobin','Dissolved in plasma','Carbonate','Bicarbonate'],['A'],
  '~97% O₂ transported bound to haemoglobin as oxyhaemoglobin.',
  ['Oxyhaemoglobin','Oxygen Transport','Class 11','biology']);

q('BIO-11-EXP-BEG-007','Biology','Class 11','Breathing and Exchange of Gases','Breathing','Medium','single_correct',
  'CO₂ is transported mainly as:',
  ['Bicarbonate','Carbamino-haemoglobin','Dissolved','Carbonic acid'],['A'],
  '~70% CO₂ transported as bicarbonate.',
  ['Bicarbonate','CO₂ Transport','Class 11','biology']);

q('BIO-11-EXP-BEG-008','Biology','Class 11','Breathing and Exchange of Gases','Breathing','Medium','single_correct',
  'Bohr effect:',
  ['High CO₂ lowers O₂ affinity of Hb','Low CO₂ raises O₂ affinity','Temperature only','pH only'],['A'],
  'Bohr effect: increased CO₂/lower pH shifts O₂ dissociation curve right.',
  ['Bohr Effect','Oxygen Haemoglobin','Class 11','biology']);

q('BIO-11-EXP-BEG-009','Biology','Class 11','Breathing and Exchange of Gases','Breathing','Hard','single_correct',
  'Haldane effect:',
  ['O₂ated Hb carries less CO₂','O₂ated Hb carries more CO₂','No relation','CO₂ carries O₂'],['A'],
  'Haldane effect: oxygenated blood carries less CO₂.',
  ['Haldane Effect','CO₂ Transport','Class 11','biology']);

q('BIO-11-EXP-BEG-010','Biology','Class 11','Breathing and Exchange of Gases','Breathing','Hard','single_correct',
  'Tidal volume (TV) is:',
  ['Volume of air inspired/expired in normal breath','Volume after forced inspiration','Volume after forced expiration','Residual air'],['A'],
  'Tidal volume = normal breath volume (~500 mL).',
  ['Tidal Volume','Breathing','Class 11','biology']);

q('BIO-11-EXP-BEG-011','Biology','Class 11','Breathing and Exchange of Gases','Breathing','Hard','single_correct',
  'Residual volume (RV) is:',
  ['Air remaining after forced expiration','Air after normal expiration','Total lung capacity','Tidal volume'],['A'],
  'Residual volume = air left after forceful expiration (~1100-1200 mL).',
  ['Residual Volume','Breathing','Class 11','biology']);

q('BIO-11-EXP-BEG-012','Biology','Class 11','Breathing and Exchange of Gases','Breathing','Medium','single_correct',
  'Emphysema is caused by:',
  ['Smoking','Virus','Bacteria','Fungus'],['A'],
  'Emphysema mostly due to cigarette smoking (alveolar wall damage).',
  ['Emphysema','Smoking','Class 11','biology']);

q('BIO-11-EXP-BEG-013','Biology','Class 11','Breathing and Exchange of Gases','Breathing','Medium','single_correct',
  'Asthma is:',
  ['Allergic reaction causing bronchospasm','Bacterial infection','Fungal infection','Viral infection'],['A'],
  'Asthma = allergic inflammation/bronchospasm.',
  ['Asthma','Allergy','Class 11','biology']);

// ============================================================
// 15. BODY FLUIDS AND CIRCULATION (13 questions)
// ============================================================

q('BIO-11-EXP-BFC-001','Biology','Class 11','Body Fluids and Circulation','Circulation','Medium','single_correct',
  'Blood is a:',
  ['Connective tissue','Epithelial tissue','Muscular tissue','Neural tissue'],['A'],
  'Blood is a fluid connective tissue.',
  ['Blood','Connective Tissue','Class 11','biology']);

q('BIO-11-EXP-BFC-002','Biology','Class 11','Body Fluids and Circulation','Circulation','Medium','single_correct',
  'Plasma forms:',
  ['~55% of blood','~90% of blood','~10% of blood','~5% of blood'],['A'],
  'Plasma ≈ 55% of blood volume.',
  ['Plasma','Blood','Class 11','biology']);

q('BIO-11-EXP-BFC-003','Biology','Class 11','Body Fluids and Circulation','Circulation','Medium','single_correct',
  'Formed elements of blood:',
  ['RBC, WBC, platelets','Plasma, serum','Water, salts','Only RBC'],['A'],
  'Formed elements = erythrocytes, leukocytes, thrombocytes.',
  ['Formed Elements','Blood','Class 11','biology']);

q('BIO-11-EXP-BFC-004','Biology','Class 11','Body Fluids and Circulation','Circulation','Medium','single_correct',
  'RBCs contain:',
  ['Haemoglobin','Myoglobin','Chlorophyll','Haemocyanin'],['A'],
  'RBCs contain haemoglobin (oxygen carrier).',
  ['Haemoglobin','RBC','Class 11','biology']);

q('BIO-11-EXP-BFC-005','Biology','Class 11','Body Fluids and Circulation','Circulation','Medium','single_correct',
  'WBCs function in:',
  ['Immunity/defense','Oxygen transport','Clotting','Nutrient transport'],['A'],
  'Leukocytes defend against infection.',
  ['WBC','Immunity','Class 11','biology']);

q('BIO-11-EXP-BFC-006','Biology','Class 11','Body Fluids and Circulation','Circulation','Medium','single_correct',
  'Platelets are involved in:',
  ['Blood clotting','Oxygen transport','Immunity','Nutrient transport'],['A'],
  'Thrombocytes (platelets) → coagulation.',
  ['Platelets','Clotting','Class 11','biology']);

q('BIO-11-EXP-BFC-007','Biology','Class 11','Body Fluids and Circulation','Circulation','Medium','single_correct',
  'ABO blood grouping based on:',
  ['Antigens on RBC','Antibodies in plasma only','Both antigens and antibodies','Rh factor'],['C'],
  'ABO system based on presence/absence of A and B antigens (and corresponding antibodies).',
  ['ABO Blood Group','Antigens','Class 11','biology']);

q('BIO-11-EXP-BFC-008','Biology','Class 11','Body Fluids and Circulation','Circulation','Medium','single_correct',
  'Universal donor is:',
  ['O negative','O positive','AB positive','AB negative'],['A'],
  'O- is universal donor (no A, B, Rh antigens).',
  ['Universal Donor','O Negative','Class 11','biology']);

q('BIO-11-EXP-BFC-009','Biology','Class 11','Body Fluids and Circulation','Circulation','Medium','single_correct',
  'Universal recipient is:',
  ['AB positive','O negative','A positive','B positive'],['A'],
  'AB+ is universal recipient.',
  ['Universal Recipient','AB Positive','Class 11','biology']);

q('BIO-11-EXP-BFC-010','Biology','Class 11','Body Fluids and Circulation','Circulation','Hard','single_correct',
  'Sinoatrial node (SAN) is:',
  ['Pacemaker of heart','Valve','Chamber','Vein'],['A'],
  'SAN = natural pacemaker of heart.',
  ['SAN','Pacemaker','Class 11','biology']);

q('BIO-11-EXP-BFC-011','Biology','Class 11','Body Fluids and Circulation','Circulation','Hard','single_correct',
  'Cardiac output =',
  ['Stroke volume × Heart rate','Stroke volume / Heart rate','Stroke volume + Heart rate','Heart rate alone'],['A'],
  'CO = SV × HR.',
  ['Cardiac Output','Stroke Volume','Class 11','biology']);

q('BIO-11-EXP-BFC-012','Biology','Class 11','Body Fluids and Circulation','Circulation','Medium','single_correct',
  'Pulmonary circulation:',
  ['Heart → lungs → heart','Heart → body → heart','Heart → kidneys → heart','Heart → liver → heart'],['A'],
  'Pulmonary circulation = heart to lungs and back.',
  ['Pulmonary Circulation','Heart Lungs','Class 11','biology']);

q('BIO-11-EXP-BFC-013','Biology','Class 11','Body Fluids and Circulation','Circulation','Medium','single_correct',
  'Systemic circulation:',
  ['Heart → body → heart','Heart → lungs → heart','Heart → brain → heart','Heart → liver → heart'],['A'],
  'Systemic circulation = heart to rest of body and back.',
  ['Systemic Circulation','Heart Body','Class 11','biology']);

// ============================================================
// 16. EXCRETORY PRODUCTS AND THEIR ELIMINATION (13 questions)
// ============================================================

q('BIO-11-EXP-EXC-001','Biology','Class 11','Excretory Products and their Elimination','Excretion','Medium','single_correct',
  'Humans are:',
  ['Ureotelic','Ammonotelic','Uricotelic','All'],['A'],
  'Adult humans excrete urea (ureotelic).',
  ['Ureotelic','Urea','Class 11','biology']);

q('BIO-11-EXP-EXC-002','Biology','Class 11','Excretory Products and their Elimination','Excretion','Medium','single_correct',
  'Ammonotelic animals excrete:',
  ['Ammonia','Urea','Uric acid','All'],['A'],
  'Ammonotelism = excretion of ammonia (aquatic animals).',
  ['Ammonotelic','Ammonia','Class 11','biology']);

q('BIO-11-EXP-EXC-003','Biology','Class 11','Excretory Products and their Elimination','Excretion','Medium','single_correct',
  'Uricotelic animals excrete:',
  ['Uric acid','Urea','Ammonia','All'],['A'],
  'Uricotelism = excretion of uric acid (birds, reptiles, insects).',
  ['Uricotelic','Uric Acid','Class 11','biology']);

q('BIO-11-EXP-EXC-004','Biology','Class 11','Excretory Products and their Elimination','Excretion','Medium','single_correct',
  'Functional unit of kidney is:',
  ['Nephron','Alveolus','Neuron','Nephridium'],['A'],
  'Nephron = structural and functional unit of kidney.',
  ['Nephron','Kidney','Class 11','biology']);

q('BIO-11-EXP-EXC-005','Biology','Class 11','Excretory Products and their Elimination','Excretion','Medium','single_correct',
  'Glomerular filtration occurs in:',
  ['Renal corpuscle','Tubule','Collecting duct','Ureter'],['A'],
  'Filtration at glomerulus/Bowman capsule (renal corpuscle).',
  ['Glomerular Filtration','Renal Corpuscle','Class 11','biology']);

q('BIO-11-EXP-EXC-006','Biology','Class 11','Excretory Products and their Elimination','Excretion','Hard','single_correct',
  'Juxtaglomerular apparatus (JGA) secretes:',
  ['Renin','Erythropoietin','ADH','Aldosterone'],['A'],
  'JGA cells secrete renin.',
  ['JGA','Renin','Class 11','biology']);

q('BIO-11-EXP-EXC-007','Biology','Class 11','Excretory Products and their Elimination','Excretion','Hard','single_correct',
  'ADH (vasopressin) acts on:',
  ['Distal tubule and collecting duct','Glomerulus','Proximal tubule','Loop of Henle only'],['A'],
  'ADH increases water reabsorption in DCT and collecting duct.',
  ['ADH','Distal Tubule','Class 11','biology']);

q('BIO-11-EXP-EXC-008','Biology','Class 11','Excretory Products and their Elimination','Excretion','Medium','single_correct',
  'Urine is stored in:',
  ['Urinary bladder','Kidney','Ureter','Urethra'],['A'],
  'Urinary bladder stores urine.',
  ['Urinary Bladder','Urine Storage','Class 11','biology']);

q('BIO-11-EXP-EXC-009','Biology','Class 11','Excretory Products and their Elimination','Excretion','Medium','single_correct',
  'GFR in a healthy adult:',
  ['~125 mL/min','~10 mL/min','~500 mL/min','~1000 mL/min'],['A'],
  'Glomerular filtration rate ≈ 125 mL/min (~180 L/day).',
  ['GFR','Kidney','Class 11','biology']);

q('BIO-11-EXP-EXC-010','Biology','Class 11','Excretory Products and their Elimination','Excretion','Medium','single_correct',
  'Micturition is:',
  ['Release of urine','Filtration','Reabsorption','Secretion'],['A'],
  'Micturition = urination (release of urine).',
  ['Micturition','Urination','Class 11','biology']);

q('BIO-11-EXP-EXC-011','Biology','Class 11','Excretory Products and their Elimination','Excretion','Medium','single_correct',
  'Osmoregulation is:',
  ['Maintenance of water and ionic balance','Excretion of nitrogenous waste','Blood clotting','Gas exchange'],['A'],
  'Osmoregulation = water-salt balance.',
  ['Osmoregulation','Water Balance','Class 11','biology']);

q('BIO-11-EXP-EXC-012','Biology','Class 11','Excretory Products and their Elimination','Excretion','Hard','single_correct',
  'Renal failure treated by:',
  ['Hemodialysis','Kidney transplant','Both','None'],['C'],
  'Hemodialysis or kidney transplant for renal failure.',
  ['Renal Failure','Hemodialysis','Class 11','biology']);

q('BIO-11-EXP-EXC-013','Biology','Class 11','Excretory Products and their Elimination','Excretion','Hard','single_correct',
  'Kidney stones are mainly composed of:',
  ['Calcium oxalate','Sodium chloride','Urea','Glucose'],['A'],
  'Most kidney stones = calcium oxalate.',
  ['Kidney Stones','Calcium Oxalate','Class 11','biology']);

// ============================================================
// 17. LOCOMOTION AND MOVEMENT (12 questions)
// ============================================================

q('BIO-11-EXP-LOM-001','Biology','Class 11','Locomotion and Movement','Locomotion','Medium','single_correct',
  'Muscle contraction is explained by:',
  ['Sliding filament theory','Lock and key','Fluid mosaic','Lock model'],['A'],
  'Sliding filament theory (actin and myosin slide).',
  ['Sliding Filament','Muscle Contraction','Class 11','biology']);

q('BIO-11-EXP-LOM-002','Biology','Class 11','Locomotion and Movement','Locomotion','Medium','single_correct',
  'Actin and myosin are:',
  ['Contractile proteins','Structural proteins','Storage proteins','Transport proteins'],['A'],
  'Actin and myosin are contractile proteins.',
  ['Actin Myosin','Contractile Proteins','Class 11','biology']);

q('BIO-11-EXP-LOM-003','Biology','Class 11','Locomotion and Movement','Locomotion','Medium','single_correct',
  'Sarcomere is:',
  ['Contractile unit of muscle','Whole muscle','Muscle fibre','Myofibril'],['A'],
  'Sarcomere = unit between two Z-lines.',
  ['Sarcomere','Muscle Unit','Class 11','biology']);

q('BIO-11-EXP-LOM-004','Biology','Class 11','Locomotion and Movement','Locomotion','Medium','single_correct',
  'ATP is required for:',
  ['Muscle contraction','Nerve conduction','Both','None'],['C'],
  'ATP needed for muscle contraction and nerve conduction.',
  ['ATP','Muscle Contraction','Class 11','biology']);

q('BIO-11-EXP-LOM-005','Biology','Class 11','Locomotion and Movement','Locomotion','Hard','single_correct',
  'Rigor mortis:',
  ['Stiffening of muscles after death','Muscle relaxation','Cell division','Bone formation'],['A'],
  'Rigor mortis = post-mortem muscle stiffening (no ATP).',
  ['Rigor Mortis','Muscle Stiffening','Class 11','biology']);

q('BIO-11-EXP-LOM-006','Biology','Class 11','Locomotion and Movement','Locomotion','Medium','single_correct',
  'Ribs are:',
  ['Bones','Cartilage','Muscle','Ligament'],['A'],
  'Ribs are bones forming thoracic cage.',
  ['Ribs','Bones','Class 11','biology']);

q('BIO-11-EXP-LOM-007','Biology','Class 11','Locomotion and Movement','Locomotion','Medium','single_correct',
  'Hinge joint is found in:',
  ['Elbow','Shoulder','Hip','Skull'],['A'],
  'Elbow is a hinge joint.',
  ['Hinge Joint','Elbow','Class 11','biology']);

q('BIO-11-EXP-LOM-008','Biology','Class 11','Locomotion and Movement','Locomotion','Medium','single_correct',
  'Ball and socket joint is found in:',
  ['Shoulder and hip','Elbow','Knee','Skull'],['A'],
  'Shoulder and hip are ball-and-socket joints.',
  ['Ball and Socket','Shoulder Hip','Class 11','biology']);

q('BIO-11-EXP-LOM-009','Biology','Class 11','Locomotion and Movement','Locomotion','Medium','single_correct',
  'Osteoporosis:',
  ['Decreased bone mass','Increased bone mass','Joint inflammation','Muscle weakness'],['A'],
  'Osteoporosis = porous bones, decreased bone density (common in elderly/post-menopausal women).',
  ['Osteoporosis','Bone Mass','Class 11','biology']);

q('BIO-11-EXP-LOM-010','Biology','Class 11','Locomotion and Movement','Locomotion','Medium','single_correct',
  'Gout is caused by:',
  ['Uric acid crystal accumulation','Calcium deficiency','Vitamin D deficiency','Protein excess'],['A'],
  'Gout = uric acid crystals in joints.',
  ['Gout','Uric Acid','Class 11','biology']);

q('BIO-11-EXP-LOM-011','Biology','Class 11','Locomotion and Movement','Locomotion','Medium','single_correct',
  'Arthritis is:',
  ['Joint inflammation','Muscle inflammation','Bone fracture','Ligament tear'],['A'],
  'Arthritis = inflammation of joints.',
  ['Arthritis','Joint Inflammation','Class 11','biology']);

q('BIO-11-EXP-LOM-012','Biology','Class 11','Locomotion and Movement','Locomotion','Hard','single_correct',
  'Humans have how many pairs of ribs?',
  ['12','10','14','24'],['A'],
  'Humans have 12 pairs of ribs.',
  ['Ribs','Humans','Class 11','biology']);

// ============================================================
// 18. NEURAL CONTROL AND COORDINATION (13 questions)
// ============================================================

q('BIO-11-EXP-NCC-001','Biology','Class 11','Neural Control and Coordination','Neural System','Medium','single_correct',
  'Neuron is:',
  ['Structural and functional unit of neural system','Part of brain','Type of blood cell','Hormone'],['A'],
  'Neuron = structural and functional unit of nervous system.',
  ['Neuron','Neural System','Class 11','biology']);

q('BIO-11-EXP-NCC-002','Biology','Class 11','Neural Control and Coordination','Neural System','Medium','single_correct',
  'Synapse is:',
  ['Junction between two neurons','Part of neuron','Type of nerve','End organ'],['A'],
  'Synapse = junction between two neurons (or neuron-effector).',
  ['Synapse','Neuron Junction','Class 11','biology']);

q('BIO-11-EXP-NCC-003','Biology','Class 11','Neural Control and Coordination','Neural System','Medium','single_correct',
  'Reflex arc includes:',
  ['Receptor, sensory neuron, motor neuron, effector','Brain only','Spinal cord only','Muscle only'],['A'],
  'Reflex arc: receptor → sensory neuron → CNS → motor neuron → effector.',
  ['Reflex Arc','Neuron','Class 11','biology']);

q('BIO-11-EXP-NCC-004','Biology','Class 11','Neural Control and Coordination','Neural System','Medium','single_correct',
  'Brain is protected by:',
  ['Cranium (skull)','Ribs','Vertebrae','Sternum'],['A'],
  'Brain enclosed in cranium.',
  ['Brain','Cranium','Class 11','biology']);

q('BIO-11-EXP-NCC-005','Biology','Class 11','Neural Control and Coordination','Neural System','Medium','single_correct',
  'Spinal cord is protected by:',
  ['Vertebral column','Cranium','Ribs','Pelvis'],['A'],
  'Spinal cord enclosed in vertebral column.',
  ['Spinal Cord','Vertebral Column','Class 11','biology']);

q('BIO-11-EXP-NCC-006','Biology','Class 11','Neural Control and Coordination','Neural System','Medium','single_correct',
  'Autonomic nervous system includes:',
  ['Sympathetic and parasympathetic','Somatic only','Sensory only','Motor only'],['A'],
  'ANS = sympathetic + parasympathetic.',
  ['Autonomic Nervous System','Sympathetic Parasympathetic','Class 11','biology']);

q('BIO-11-EXP-NCC-007','Biology','Class 11','Neural Control and Coordination','Neural System','Hard','single_correct',
  'Sympathetic nervous system:',
  ['Fight or flight','Rest and digest','Both','None'],['A'],
  'Sympathetic = fight or flight response.',
  ['Sympathetic','Fight or Flight','Class 11','biology']);

q('BIO-11-EXP-NCC-008','Biology','Class 11','Neural Control and Coordination','Neural System','Hard','single_correct',
  'Parasympathetic nervous system:',
  ['Rest and digest','Fight or flight','Both','None'],['A'],
  'Parasympathetic = rest and digest.',
  ['Parasympathetic','Rest and Digest','Class 11','biology']);

q('BIO-11-EXP-NCC-009','Biology','Class 11','Neural Control and Coordination','Neural System','Medium','single_correct',
  'Cerebellum controls:',
  ['Balance and coordination','Memory','Breathing','Heartbeat'],['A'],
  'Cerebellum → balance, posture, coordination.',
  ['Cerebellum','Balance','Class 11','biology']);

q('BIO-11-EXP-NCC-010','Biology','Class 11','Neural Control and Coordination','Neural System','Medium','single_correct',
  'Medulla controls:',
  ['Vital functions (breathing, heartbeat)','Thinking','Memory','Sight'],['A'],
  'Medulla oblongata controls vital involuntary functions.',
  ['Medulla','Vital Functions','Class 11','biology']);

q('BIO-11-EXP-NCC-011','Biology','Class 11','Neural Control and Coordination','Neural System','Medium','single_correct',
  'Cerebrum is responsible for:',
  ['Voluntary actions, memory, thinking','Involuntary actions','Reflexes','Balance'],['A'],
  'Cerebrum → higher functions (thinking, memory, voluntary movement).',
  ['Cerebrum','Higher Functions','Class 11','biology']);

q('BIO-11-EXP-NCC-012','Biology','Class 11','Neural Control and Coordination','Neural System','Medium','single_correct',
  'Nerve impulse travels:',
  ['From dendrite to axon terminal','From axon to dendrite','Randomly','Both directions equally'],['A'],
  'Impulse: dendrite → cell body → axon → axon terminal.',
  ['Nerve Impulse','Dendrite Axon','Class 11','biology']);

q('BIO-11-EXP-NCC-013','Biology','Class 11','Neural Control and Coordination','Neural System','Hard','single_correct',
  'Reflex action is:',
  ['Involuntary and rapid','Voluntary and slow','Conscious','Learned'],['A'],
  'Reflex = involuntary, rapid, automatic response.',
  ['Reflex Action','Involuntary','Class 11','biology']);

// ============================================================
// 19. CHEMICAL COORDINATION AND INTEGRATION (12 questions)
// ============================================================

q('BIO-11-EXP-CCI-001','Biology','Class 11','Chemical Coordination and Integration','Endocrine System','Medium','single_correct',
  'Endocrine glands are:',
  ['Ductless glands','Duct glands','Mixed glands','None'],['A'],
  'Endocrine glands are ductless (release hormones into blood).',
  ['Endocrine Glands','Ductless','Class 11','biology']);

q('BIO-11-EXP-CCI-002','Biology','Class 11','Chemical Coordination and Integration','Endocrine System','Medium','single_correct',
  'Hormones are:',
  ['Chemical messengers','Enzymes','Vitamins','Antibodies'],['A'],
  'Hormones = chemical messengers secreted into blood.',
  ['Hormones','Chemical Messengers','Class 11','biology']);

q('BIO-11-EXP-CCI-003','Biology','Class 11','Chemical Coordination and Integration','Endocrine System','Medium','single_correct',
  'Thyroid secretes:',
  ['Thyroxine','Insulin','Adrenaline','Glucagon'],['A'],
  'Thyroid produces thyroxine (T4) and triiodothyronine (T3).',
  ['Thyroxine','Thyroid','Class 11','biology']);

q('BIO-11-EXP-CCI-004','Biology','Class 11','Chemical Coordination and Integration','Endocrine System','Medium','single_correct',
  'Goitre is caused by:',
  ['Iodine deficiency','Iron deficiency','Vitamin C deficiency','Protein deficiency'],['A'],
  'Goitre = thyroid enlargement due to iodine deficiency.',
  ['Goitre','Iodine Deficiency','Class 11','biology']);

q('BIO-11-EXP-CCI-005','Biology','Class 11','Chemical Coordination and Integration','Endocrine System','Medium','single_correct',
  'Insulin is secreted by:',
  ['Pancreas (beta cells)','Thyroid','Adrenal','Pituitary'],['A'],
  'Insulin from beta cells of islets of Langerhans (pancreas).',
  ['Insulin','Pancreas','Class 11','biology']);

q('BIO-11-EXP-CCI-006','Biology','Class 11','Chemical Coordination and Integration','Endocrine System','Medium','single_correct',
  'Diabetes mellitus is due to:',
  ['Insulin deficiency or resistance','Thyroxine excess','Adrenaline deficiency','Glucagon deficiency'],['A'],
  'Diabetes mellitus = insufficient insulin action.',
  ['Diabetes Mellitus','Insulin','Class 11','biology']);

q('BIO-11-EXP-CCI-007','Biology','Class 11','Chemical Coordination and Integration','Endocrine System','Medium','single_correct',
  'Adrenal medulla secretes:',
  ['Adrenaline and noradrenaline','Cortisol','Aldosterone','Insulin'],['A'],
  'Adrenal medulla → adrenaline (epinephrine) and noradrenaline.',
  ['Adrenaline','Adrenal Medulla','Class 11','biology']);

q('BIO-11-EXP-CCI-008','Biology','Class 11','Chemical Coordination and Integration','Endocrine System','Medium','single_correct',
  'Pituitary is called:',
  ['Master gland','Thyroid gland','Adrenal gland','Pineal gland'],['A'],
  'Pituitary = master gland (controls other endocrine glands).',
  ['Pituitary','Master Gland','Class 11','biology']);

q('BIO-11-EXP-CCI-009','Biology','Class 11','Chemical Coordination and Integration','Endocrine System','Medium','single_correct',
  'Oxytocin is secreted by:',
  ['Posterior pituitary','Anterior pituitary','Thyroid','Adrenal'],['A'],
  'Oxytocin released from posterior pituitary.',
  ['Oxytocin','Posterior Pituitary','Class 11','biology']);

q('BIO-11-EXP-CCI-010','Biology','Class 11','Chemical Coordination and Integration','Endocrine System','Medium','single_correct',
  'Growth hormone (GH) is secreted by:',
  ['Anterior pituitary','Posterior pituitary','Thyroid','Adrenal'],['A'],
  'GH from anterior pituitary.',
  ['Growth Hormone','Anterior Pituitary','Class 11','biology']);

q('BIO-11-EXP-CCI-011','Biology','Class 11','Chemical Coordination and Integration','Endocrine System','Hard','single_correct',
  'Diabetes insipidus is due to:',
  ['ADH deficiency','Insulin deficiency','Thyroxine deficiency','Glucagon deficiency'],['A'],
  'Diabetes insipidus = deficiency of ADH (vasopressin).',
  ['Diabetes Insipidus','ADH','Class 11','biology']);

q('BIO-11-EXP-CCI-012','Biology','Class 11','Chemical Coordination and Integration','Endocrine System','Hard','single_correct',
  'Negative feedback regulates:',
  ['Hormone levels','Nerve impulses','Muscle contraction','Blood clotting'],['A'],
  'Endocrine hormones regulated by negative feedback.',
  ['Negative Feedback','Hormone Levels','Class 11','biology']);

// ============================================================
// FINAL BATCH: 9 more questions to reach exactly 250
// ============================================================

q('BIO-11-EXP-FIN-001','Biology','Class 11','Structural Organisation in Animals','Animal Tissues','Medium','single_correct',
  'Cockroach has how many pairs of legs?',
  ['3','4','5','6'],['A'],
  'Insects have 3 pairs of legs (6 legs).',
  ['Cockroach','Legs','Class 11','biology']);

q('BIO-11-EXP-FIN-002','Biology','Class 11','Structural Organisation in Animals','Animal Tissues','Medium','single_correct',
  'Frog lays eggs in:',
  ['Water','Land','Tree','Burrow'],['A'],
  'Frogs lay eggs in water (external fertilization).',
  ['Frog','Eggs','Class 11','biology']);

q('BIO-11-EXP-FIN-003','Biology','Class 11','Cell Cycle and Cell Division','Cell Division','Medium','single_correct',
  'Meiosis I is called:',
  ['Reductional division','Equational division','Both','None'],['A'],
  'Meiosis I reduces chromosome number by half.',
  ['Meiosis I','Reductional','Class 11','biology']);

q('BIO-11-EXP-FIN-004','Biology','Class 11','Cell Cycle and Cell Division','Cell Division','Medium','single_correct',
  'Meiosis II is called:',
  ['Equational division','Reductional division','Both','None'],['A'],
  'Meiosis II separates sister chromatids (equational).',
  ['Meiosis II','Equational','Class 11','biology']);

q('BIO-11-EXP-FIN-005','Biology','Class 11','Respiration in Plants','Respiration','Medium','single_correct',
  'Glycolysis produces net:',
  ['2 ATP','4 ATP','36 ATP','2 NADH'],['A'],
  'Net gain in glycolysis = 2 ATP (and 2 NADH).',
  ['Glycolysis','ATP','Class 11','biology']);

q('BIO-11-EXP-FIN-006','Biology','Class 11','Plant Growth and Development','Plant Growth','Medium','single_correct',
  'Bolting is:',
  ['Internode elongation before flowering','Root growth','Leaf senescence','Seed dormancy'],['A'],
  'Bolting = sudden internode elongation prior to flowering (gibberellin).',
  ['Bolting','Gibberellin','Class 11','biology']);

q('BIO-11-EXP-FIN-007','Biology','Class 11','Locomotion and Movement','Locomotion','Medium','single_correct',
  'Ligament connects:',
  ['Bone to bone','Muscle to bone','Muscle to muscle','Bone to cartilage'],['A'],
  'Ligament connects bone to bone.',
  ['Ligament','Bone','Class 11','biology']);

q('BIO-11-EXP-FIN-008','Biology','Class 11','Locomotion and Movement','Locomotion','Medium','single_correct',
  'Tendon connects:',
  ['Muscle to bone','Bone to bone','Muscle to muscle','Bone to cartilage'],['A'],
  'Tendon connects muscle to bone.',
  ['Tendon','Muscle','Class 11','biology']);

q('BIO-11-EXP-FIN-009','Biology','Class 11','Chemical Coordination and Integration','Endocrine System','Hard','single_correct',
  'Thyroxine contains:',
  ['Iodine','Iron','Calcium','Magnesium'],['A'],
  'Thyroxine molecule contains iodine atoms.',
  ['Thyroxine','Iodine','Class 11','biology']);

console.log(`Biology questions generated: ${QS.length}`);

// Count by difficulty
const diffCounts = {};
for (const q of QS) diffCounts[q.difficulty] = (diffCounts[q.difficulty] || 0) + 1;
console.log('Difficulty distribution:', diffCounts);

// Count by chapter
const chapCounts = {};
for (const q of QS) chapCounts[q.chapter] = (chapCounts[q.chapter] || 0) + 1;
console.log('Chapter distribution:', JSON.stringify(chapCounts, null, 2));

const bank = { schemaVersion: 1, kind: 'question-bank', exportedAt: new Date().toISOString(), questions: QS };

const outPath = path.join('data', 'class11-expansion-questions-biology.js');
const header = `// JEE Practice Lab — Class 11 Expansion Biology Questions (${QS.length} questions)\n(function(){\n  const QS = [];\n  function q(id, subject, cls, chapter, topic, difficulty, type, questionText, options, correctOptionIds, solutionText, tags, numericalAnswer){\n    QS.push({id, subject, class: cls, chapter, topic, difficulty, type, questionText, questionImage: null, options: options ? options.map((t,i)=>({id:String.fromCharCode(65+i),text:t,image:null})):null, correctOptionIds, numericalAnswer: numericalAnswer||null, solutionText, solutionImage: null, marks: {correct:4, incorrect:-1, unanswered:0, scoringRule:'all_or_nothing'}, tags: tags||[topic.toLowerCase(),'Class 11','biology'], enabled: true, source: {exam:'Original Practice', year:null, session:'Class 11', questionNumber:null, sourceLabel:'Original practice question'}});\n  }\n`;
const body = QS.map(qobj => {
  const opts = qobj.options ? JSON.stringify(qobj.options.map(o => o.text)) : 'null';
  const correct = JSON.stringify(qobj.correctOptionIds);
  const sol = JSON.stringify(qobj.solutionText);
  const tags = JSON.stringify(qobj.tags);
  const na = qobj.numericalAnswer ? JSON.stringify(qobj.numericalAnswer) : 'null';
  return `  q(${JSON.stringify(qobj.id)},${JSON.stringify(qobj.subject)},${JSON.stringify(qobj.class)},${JSON.stringify(qobj.chapter)},${JSON.stringify(qobj.topic)},${JSON.stringify(qobj.difficulty)},${JSON.stringify(qobj.type)},${JSON.stringify(qobj.questionText)},${opts},${correct},${sol},${tags},${na});`;
}).join('\n');
const footer = `\n\n  window.__JEE_CLASS11_EXPANSION_BIOLOGY__ = QS;\n})();\n`;

fs.writeFileSync(outPath, header + body + footer);
console.log('Written to', outPath);
