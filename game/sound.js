// ═══ Sound: silent for now ═══
// The engine calls SND for music, sound effects, rain and the vista's duck. HOMEBOUND 2's synthesiser and sequencer
// (its game/audio.js and game/score.js) were left behind on purpose: HOMEBOUND 3 wants a sweeping, cinematic sound,
// not the Amiga's, and that choice is still open (ENGINE.md, "Still open"). Until it's made, every call is answered
// and nothing plays. A real SND replaces this file and keeps these names.
const SND = {
  music: true,
  start(){},                                   // unlock audio on the first gesture (browsers need one)
  sfx(name){},                                 // a sound effect by name: 'jump', 'land', 'orb', 'win', the menus' ticks…
  setSong(name){},                             // a level's song, the title's
  rain(level, muffled){},                      // rain's loudness 0..1, muffled indoors
  duck(amount){},                              // the music lowered while he takes in a view
  toggleMusic(){ return SND.music = !SND.music; },
};
