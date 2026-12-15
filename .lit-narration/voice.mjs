// The Literature narrator: Kokoro 82M v1.0, full precision, the af_heart voice used by the illustrated story.
export const VOICE = 'af_heart', SPEED = 1.0, DTYPE = 'fp32';
// The lesson films (english-study-desk/course/films, ids "film-…") use the male voice matched to the Fresh physics films.
export const FILM_VOICE = 'am_fenrir', FILM_SPEED = 1.05;
export const voiceFor = id => id.startsWith('film-') ? { voice: FILM_VOICE, speed: FILM_SPEED } : { voice: VOICE, speed: SPEED };
