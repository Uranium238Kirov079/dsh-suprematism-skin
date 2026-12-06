/**
 * Host half: inject the splash into the page's index HTML before the shell
 * paints, so the first frame is the concrete wall rather than the app canvas.
 *
 * A deployment that serves the page from somewhere else (no
 * `webserver/index-inject`) simply gets no splash; the palette comes from the
 * browser half either way.
 */

import { splashMarkup, splashScript, splashStyle } from './splash.js'

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {{ splash?: boolean, oncePerDay?: boolean }} [config]
 */
export function apply(ctx, config = {}) {
  if (config.splash === false) return
  const oncePerDay = config.oncePerDay !== false

  ctx.on('webserver/index-inject', (table) => {
    table.push({ kind: 'style', text: splashStyle() })
    table.push({ kind: 'html', placement: 'body', html: splashMarkup() })
    table.push({ kind: 'script', placement: 'body', text: splashScript(oncePerDay) })
  })
}
