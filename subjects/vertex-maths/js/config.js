// Site-wide settings that a deployer may want to change. Leave SUPPORT empty to hide the contact line.
export const SUPPORT = {name: '', email: ''};
export const SITE = {name: 'Vertex Maths', tagline: 'Think like a problem solver.'};
/**
 * Bumped with every release; shown in the footer. sw.js has its own VERSION (the cache names), which must start
 * with this one (e.g. '2.1.0-2' for '2.1.0'; tests/precache.test.mjs checks): bump both together.
 */
export const VERSION = '2.0.0';
