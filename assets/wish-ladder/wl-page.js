'use strict';
// The game loads only when a visitor asks for it, as on the Mirage Bloom page.
const wlLoad = document.querySelector('#wl-load');
if (wlLoad) wlLoad.addEventListener('click', () => {
  const stage = document.querySelector('#wl-stage');
  const frame = document.createElement('iframe');
  frame.title = 'Wish Ladder, a game about typing wishes to save a mountain goat';
  frame.src = 'wish-ladder-game.html?embed=1';
  frame.allow = 'autoplay';
  stage.classList.add('loaded');
  stage.replaceChildren(frame);
  frame.addEventListener('load', () => frame.focus());
});
