// Fresh Biology · the redrawn biology diagrams from Coordinated Science, shown in the Biology lessons that teach the
// same thing (one drawing, kept in one place: subjects/coordinated-science/diagrams-bio.js).
// lessons: the Biology lessons each one belongs in; replaces: the older Biology labelled diagrams (gis-diagrams.js)
// it stands in for in those lessons (they stay on the Diagrams page for labelling practice).
import {BIO_DG} from '../../../coordinated-science/diagrams-bio.js?v=2';

const USE = {
  'B1.1': [['lesson-t01', 'lesson-t01-detail-life', 'lesson-t01-batch-life-processes', 'lesson-t01-batch-metabolism']],
  'B2.1': [['lesson-t02', 'lesson-t02-detail-cells', 'lesson-gis-y10-cell-structure'], ['plant-cell', 'animal-cell']],
  'B2.2': [['lesson-magnification', 'lesson-gis-y9-magnification', 'lesson-gis-y10-microscopes', 'lesson-t02-detail-units']],
  'B3.1': [['lesson-t03', 'lesson-t03-detail-diffusion', 'lesson-gis-y10-diffusion']],
  'B3.2': [['lesson-osmosis', 'lesson-t03-detail-osmosis-core', 'lesson-t03-detail-water-potential', 'lesson-gis-y10-osmosis']],
  'B3.3': [['lesson-t03-detail-active', 'lesson-t03-detail-carriers', 'lesson-gis-y10-active-transport']],
  'B4.1': [['lesson-t04-detail-food-tests', 'lesson-gis-y9-food-tests-1', 'lesson-gis-y9-food-tests-2']],
  'B5.1': [['lesson-t05-conditions', 'lesson-t05-temperature', 'lesson-enzyme', 'lesson-gis-y9-enzymes-temperature']],
  'B6.1': [['lesson-t06', 'lesson-t06-detail-photosynthesis', 'lesson-gis-y10-photosynthesis']],
  'B6.2': [['lesson-t06-detail-investigations', 'lesson-gis-y10-leaf-structure'], ['leaf']],
  'B7.1': [['lesson-t07-detail-diet', 'lesson-gis-y9-balanced-diet', 'lesson-gis-y9-food-groups-1', 'lesson-gis-y9-food-groups-2']],
  'B7.2': [['lesson-t07', 'lesson-t07-detail-digestion', 'lesson-gis-y9-digestive-system'], ['digestive']],
  'B7.3': [['lesson-t07-detail-absorption', 'lesson-gis-y9-enzymes-intro', 'lesson-gis-y9-stomach-liver']],
  'B8.1': [['lesson-t08', 'lesson-t08-detail-vascular', 'lesson-gis-y10-xylem-phloem'], ['root-stem']],
  'B8.2': [['lesson-t08-detail-vascular', 'lesson-gis-y10-active-transport']],
  'B8.3': [['lesson-gis-y10-transpiration', 'lesson-gis-y10-measuring-transpiration', 'lesson-t08']],
  'B8.4': [['lesson-t08-detail-translocation', 'lesson-gis-y10-translocation']],
  'B9.1': [['lesson-gis-y11-circulatory-systems', 'lesson-t09-detail-double']],
  'B9.2': [['lesson-t09', 'lesson-t09-detail-circulation', 'lesson-gis-y11-heart'], ['heart']],
  'B9.3': [['lesson-gis-y11-blood-vessels', 'lesson-t09-detail-circulation'], ['vessels']],
  'B9.4': [['lesson-gis-y11-blood', 'lesson-t09-detail-double']],
  'B10.1': [['lesson-t10', 'lesson-t10-detail-defences', 'lesson-gis-y10-disease-intro']],
  'B11.1': [['lesson-t11', 'lesson-t11-detail-exchange', 'lesson-gis-y11-breathing-system'], ['alveolus']],
  'B12.1': [['lesson-t12', 'lesson-t12-detail-respiration', 'lesson-gis-y10-aerobic-respiration', 'lesson-gis-y11-respiration-recap']],
  'B13.1': [['lesson-t14-detail-nerves', 'lesson-gis-y11-reflex-synapse', 'lesson-gis-y11-nervous-system'], ['reflex']],
  'B13.2': [['lesson-t14-detail-hormones', 'lesson-gis-y11-hormones']],
  'B13.3': [['lesson-gis-y11-blood-glucose', 'lesson-t14-detail-feedback']],
  'B14.1': [['lesson-t15', 'lesson-t15-detail-drugs', 'lesson-gis-y10-antibiotics']],
  'B15.1': [['lesson-t16-detail-reproduction', 'lesson-gis-y10-microbe-reproduction']],
  'B15.2': [['lesson-t16', 'lesson-t16-detail-reproduction', 'lesson-gis-y10-plant-reproduction']],
  'B15.3': [['lesson-t16-detail-flower', 'lesson-gis-y10-plant-reproduction', 'lesson-gis-y10-pollination'], ['flower']],
  'B15.4': [['lesson-t16-detail-human', 'lesson-gis-y11-reproductive-systems'], ['male', 'female']],
  'B15.5': [['lesson-gis-y10-stis']],
  'B16.1': [['lesson-t17', 'lesson-t17-detail-genes']],
  'B16.2': [['lesson-gis-y11-mitosis-meiosis', 'lesson-t17-detail-genes']],
  'B16.3': [['lesson-t17-detail-crosses', 'lesson-gis-y11-genetic-diagrams']],
  'B17.1': [['lesson-t18-detail-variation', 'lesson-gis-y11-variation']],
  'B17.2': [['lesson-t18', 'lesson-t18-detail-selection', 'lesson-gis-y11-natural-selection']],
  'B18.1': [['lesson-t19-detail-energy', 'lesson-gis-y10-food-chains']],
  'B18.2': [['lesson-t19', 'lesson-gis-y10-food-chains', 'lesson-gis-y10-pyramids']],
  'B18.3': [['lesson-gis-y10-carbon-cycle', 'lesson-t19-detail-cycles'], ['carbon']],
  'B19.1': [['lesson-t20-detail-food-habitat', 'lesson-gis-y10-food-supply']],
  'B19.2': [['lesson-t20', 'lesson-t20-detail-conservation', 'lesson-gis-y10-conservation']],
};

export const ART = Object.fromEntries(Object.entries(USE).filter(([id]) => BIO_DG[id]).map(([id, [lessons, replaces]]) =>
  ['cs-' + id, {...BIO_DG[id], lessons, replaces: replaces || []}]));
