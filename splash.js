/**
 * The startup splash: a concrete wall, an industrial skyline, a black square
 * growing from the exact centre, then the PROUN mark.
 *
 * The three exports are the payload the Host injects into the page's index
 * HTML. CSS drives the whole timeline, so the splash still ends and hides
 * itself when the small script below fails or is blocked.
 */

import { readFileSync } from 'node:fs'

const CITY = readFileSync(new URL('./city.svg', import.meta.url), 'utf8')

const P = 'dsh-proun'

/** @returns {string} head CSS for the splash. */
export function splashStyle() {
  return `
#${P}-splash{position:fixed;inset:0;z-index:2147483000;overflow:hidden;background:#F1EFE9;pointer-events:auto;animation:${P}-out 260ms ease-out 2500ms both}
#${P}-splash .${P}-field{position:absolute;inset:0;background-image:radial-gradient(120% 90% at 28% 18%,rgba(255,255,255,.6),rgba(255,255,255,0) 62%),radial-gradient(90% 70% at 76% 72%,rgba(150,142,124,.12),rgba(150,142,124,0) 72%),url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='180' height='180' filter='url(%23n)' opacity='0.06'/></svg>")}
#${P}-splash .${P}-city{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;display:block}
#${P}-splash .${P}-square{position:absolute;left:50%;top:50%;width:100vmax;height:100vmax;background:#0A0A09;transform:translate(-50%,-50%) scale(.015);animation:${P}-grow 840ms cubic-bezier(.65,0,.35,1) 260ms both}
#${P}-splash .${P}-word{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font:600 62px/1 "Segoe UI",system-ui,-apple-system,sans-serif;color:#A9853F;white-space:nowrap;opacity:0;letter-spacing:92px;padding-left:92px;animation:${P}-word 300ms cubic-bezier(.22,.61,.36,1) 1100ms both}
@keyframes ${P}-grow{from{transform:translate(-50%,-50%) scale(.015)}to{transform:translate(-50%,-50%) scale(1)}}
@keyframes ${P}-word{from{opacity:0;letter-spacing:92px;padding-left:92px}to{opacity:1;letter-spacing:18px;padding-left:18px}}
@keyframes ${P}-out{from{opacity:1;visibility:visible}to{opacity:0;visibility:hidden}}
@media (prefers-reduced-motion:reduce){#${P}-splash{animation-duration:1ms;animation-delay:0ms}}
`.trim()
}

/** @returns {string} the splash markup, injected right after `<body>`. */
export function splashMarkup() {
  const city = CITY.replace('<svg ', '<svg class="' + P + '-city" ')
  return `<div id="${P}-splash" aria-hidden="true">`
    + `<div class="${P}-field"></div>${city}`
    + `<div class="${P}-square"></div>`
    + `<div class="${P}-word">PROUN</div>`
    + '</div>'
}

/**
 * @param {boolean} oncePerDay - skip the animation when it already played today.
 * @returns {string} the body script that skips or cleans up the splash.
 */
export function splashScript(oncePerDay) {
  return `(function(){try{`
    + `var el=document.getElementById('${P}-splash');if(!el)return;`
    + `var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;`
    + `var now=new Date();var stamp=now.getFullYear()+'-'+(now.getMonth()+1)+'-'+now.getDate();`
    + `var key='dsh-proun-day';var played=false;try{played=${oncePerDay}&&localStorage.getItem(key)===stamp}catch(e){}`
    + `if(played||reduce){el.remove();return}`
    + `setTimeout(function(){try{localStorage.setItem(key,stamp)}catch(e){}`
    + `if(el.parentNode)el.remove()},2900)`
    + `}catch(e){}})()`
}
