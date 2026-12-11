import { practiceSections } from './view.mjs';

const section = location.hash.slice(1);
const destination = new URL('../', location.href);
destination.hash = '/exam/' + (Object.hasOwn(practiceSections, section) ? section : 'pseudocode');
location.replace(destination);
