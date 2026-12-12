/** The video page's player listens for this, so the header menu and the hero can start the film with sound. */
export const PLAY_FILM = "smem:play-film";
export function playFilm() {
  window.dispatchEvent(new Event(PLAY_FILM));
}
