/**
 * Browser half: the four-colour palette plus one decorative mark.
 *
 * Every value is an override layer, not a registered theme, so the native
 * Appearance choice keeps working: dark mode gets the graphite night palette,
 * light mode gets the white-on-white one, and switching the bundle off restores
 * the stock palette exactly.
 *
 * Only these four inks are used: graphite, ivory, vermilion, dark gold.
 */

window.__ModuleLoader__.load({
  id: 'dsh-suprematism-skin',
  factory() {
    /** token -> { light, dark } */
    const tokens = {
      // --- surfaces -----------------------------------------------------------
      '--dsw-alias-bg-base': { dark: '#121211', light: '#F1EFE9' },
      '--dsw-alias-bg-layer-1': { dark: '#191918', light: '#F7F5EF' },
      '--dsw-alias-bg-layer-2': { dark: '#1C1B19', light: '#FCFAF4' },
      '--dsw-alias-bg-layer-3': { dark: '#22211E', light: '#FFFFFF' },
      '--dsw-alias-bg-overlay': { dark: '#1C1B19', light: '#FCFAF4' },
      '--dsw-alias-bg-skeleton': { dark: 'rgba(237,231,218,.06)', light: 'rgba(20,18,15,.06)' },

      // --- hairlines (the only depth cue) -------------------------------------
      '--dsw-alias-border-l1': { dark: 'rgba(237,231,218,.10)', light: 'rgba(20,18,15,.12)' },
      '--dsw-alias-border-l2': { dark: 'rgba(237,231,218,.14)', light: 'rgba(20,18,15,.16)' },
      '--dsw-alias-border-l3': { dark: 'rgba(237,231,218,.18)', light: 'rgba(20,18,15,.20)' },
      '--dsw-alias-border-l4': { dark: 'rgba(237,231,218,.22)', light: 'rgba(20,18,15,.26)' },
      '--dsw-alias-border-inverted': { dark: 'rgba(20,18,15,.10)', light: 'rgba(255,255,255,.14)' },
      '--dsw-alias-border-inverted2': { dark: 'rgba(20,18,15,.14)', light: 'rgba(255,255,255,.20)' },

      // --- ink ----------------------------------------------------------------
      '--dsw-alias-label-primary': { dark: '#EDE7DA', light: '#14120F' },
      '--dsw-alias-label-primary-dimmed': { dark: '#D9D2C3', light: '#2A2620' },
      '--dsw-alias-label-primary-foreground': { dark: '#121211', light: '#FBF8F0' },
      '--dsw-alias-label-primary-inverted': { dark: '#1C1B19', light: '#F7F5EF' },
      '--dsw-alias-label-secondary': { dark: '#C2BCAF', light: '#4A443A' },
      '--dsw-alias-label-tertiary': { dark: '#9A948A', light: '#6E675B' },
      '--dsw-alias-label-caption': { dark: '#827C72', light: '#8A8376' },
      '--dsw-alias-label-dimmed': { dark: '#6B675E', light: '#B4AD9F' },
      '--dsw-alias-label-on-color': { dark: '#FBF5EC', light: '#FFF9F0' },
      '--dsw-alias-label-shimmer': { dark: 'rgba(237,231,218,.35)', light: 'rgba(20,18,15,.18)' },

      // --- vermilion: action and state ---------------------------------------
      '--dsw-alias-brand-primary': { dark: '#B23225', light: '#A32B20' },
      '--dsw-alias-brand-text': { dark: '#F6EFE4', light: '#FFF9F0' },
      '--dsw-alias-brand-primary-invert': { dark: '#F1EFE9', light: '#14120F' },
      '--dsw-alias-button-primary-fill': { dark: '#B23225', light: '#A32B20' },
      '--dsw-alias-button-primary-hover': { dark: '#C2402F', light: '#8E2419' },
      '--dsw-alias-button-primary-dimmed': { dark: '#6E251D', light: '#D9B3AC' },
      '--dsw-focus-ring-color': { dark: '#B23225', light: '#A32B20' },

      // --- interaction: every hover/selection wash is vermilion --------------
      '--dsw-alias-interactive-bg-hover': { dark: 'rgba(178,50,37,.12)', light: 'rgba(163,43,32,.08)' },
      '--dsw-alias-interactive-bg-active': { dark: 'rgba(178,50,37,.22)', light: 'rgba(163,43,32,.15)' },
      '--dsw-alias-interactive-bg-hover-solid': { dark: '#321C18', light: '#EFE3DF' },
      '--dsw-alias-interactive-bg-hover-accent': { dark: 'rgba(178,50,37,.30)', light: 'rgba(163,43,32,.20)' },
      '--dsw-alias-interactive-bg-hover-danger': { dark: 'rgba(196,69,58,.16)', light: 'rgba(163,43,32,.12)' },
      '--dsw-alias-turn-trigger-bg': { dark: 'rgba(178,50,37,.08)', light: 'rgba(163,43,32,.05)' },
      '--dsw-alias-turn-trigger-bg-hover': { dark: 'rgba(178,50,37,.14)', light: 'rgba(163,43,32,.10)' },

      // --- chrome -------------------------------------------------------------
      '--dsw-specific-sidebar-fill': { dark: '#161615', light: '#E9E5DB' },
      // The selected conversation: the bright vermilion block from the design.
      '--dsw-specific-sidebar-nav-item-active': { dark: '#B23225', light: '#A32B20' },
      '--dsw-specific-sidebar-nav-item-active-accent': { dark: '#C2402F', light: '#7E1C14' },
      // Selection surfaces used by lists (sessions, files, menus) and cards.
      '--dsw-specific-selector': { dark: '#B23225', light: '#EFE3DF' },
      '--dsw-alias-border-selected': { dark: '#C2402F', light: '#A32B20' },
      '--dsw-alias-bg-multi-select': { dark: '#B23225', light: '#EFE3DF' },
      '--dsw-specific-menu': { dark: 'rgba(20,20,19,.96)', light: 'rgba(252,250,244,.97)' },
      '--dsw-menu-surface-fill': { dark: 'rgba(20,20,19,.96)', light: 'rgba(252,250,244,.97)' },
      '--dsw-alias-menu-group-header-fill': { dark: 'rgba(20,20,19,.97)', light: 'rgba(252,250,244,.98)' },
      '--dsw-specific-bubble': { dark: '#171716', light: '#F7F5EF' },
      '--dsw-specific-bubble-highlight': { dark: '#201F1C', light: '#F0ECE2' },
      '--dsw-specific-input-major': { dark: '#171716', light: '#FBF9F3' },
      '--dsw-alias-card-fill': { dark: '#191918', light: '#F7F5EF' },
      '--dsw-alias-card-fill-hover': { dark: '#241E1A', light: '#F0ECE2' },
      '--dsw-alias-card-tile-fill': { dark: 'rgba(237,231,218,.05)', light: 'rgba(20,18,15,.04)' },

      // --- code ---------------------------------------------------------------
      '--dsw-alias-markdown-code-block': { dark: '#161615', light: '#EDE9DE' },
      '--dsw-alias-markdown-code-block-banner': { dark: '#1B1A18', light: '#E7E1D3' },
      '--dsw-alias-markdown-inline-code': { dark: '#232220', light: '#E7E1D3' },
      '--dsw-alias-markdown-citation': { dark: '#1F1E1B', light: '#E9E4D8' },
      '--dsw-alias-markdown-tag': { dark: '#1F1E1B', light: '#E9E4D8' },

      // --- states (gold carries "done", vermilion carries "failed") ----------
      '--dsw-alias-state-error-primary': { dark: '#C4453A', light: '#A32B20' },
      '--dsw-alias-state-error-secondary': { dark: '#C4453A', light: '#A32B20' },
      '--dsw-alias-state-success-primary': { dark: '#A9853F', light: '#7A5C1E' },
      '--dsw-alias-state-success-secondary': { dark: '#B9964B', light: '#8A6A24' },
      '--dsw-alias-state-success-tertiary': { dark: '#3A3222', light: '#EDE4CC' },
      '--dsw-alias-state-warn-primary': { dark: '#D0A34C', light: '#A67C22' },
      '--dsw-alias-state-warn-secondary': { dark: '#C9A24A', light: '#8A6A24' },
      '--dsw-alias-state-warn-label': { dark: '#D0A34C', light: '#8A6A24' },
      '--dsw-alias-state-warn-tertiary': { dark: '#3A3222', light: '#F0E6CE' },
      '--dsw-alias-state-business-primary': { dark: '#C9A24A', light: '#7A5C1E' },
      '--dsw-alias-state-business-tertiary': { dark: '#3A3222', light: '#EDE4CC' },
      '--dsw-alias-state-idle-primary': { dark: '#6B675E', light: '#B4AD9F' },
      '--dsw-alias-state-done-primary': { dark: '#A9853F', light: '#7A5C1E' },
      '--dsw-alias-link': { dark: '#C8A24E', light: '#7A5C1E' },
      '--dsw-alias-toast-bg': { dark: '#232220', light: '#232220' },
      '--dsw-alias-toast-label': { dark: '#F2ECDF', light: '#F2ECDF' },
      '--dsw-alias-toast-action': { dark: '#C9A24A', light: '#C9A24A' },
      '--dsw-alias-tooltip-bg': { dark: '#232220', light: '#232220' },
      '--dsw-alias-tooltip-label': { dark: '#F2ECDF', light: '#F2ECDF' },
      '--dsw-alias-tooltip-key-bg': { dark: '#332F29', light: '#332F29' },
      '--dsw-alias-hovercard-bg': { dark: '#201F1C', light: '#F0ECE2' },
      '--dsw-alias-hovercard-label-primary': { dark: '#F2ECDF', light: '#14120F' },
      '--dsw-alias-hovercard-label-secondary': { dark: '#C2BCAF', light: '#4A443A' },
      '--dsw-alias-hovercard-label-tertiary': { dark: '#9A948A', light: '#6E675B' },
      '--dsw-alias-hovercard-state-done': { dark: '#A9853F', light: '#7A5C1E' },
      '--dsw-alias-hovercard-state-error': { dark: '#C4453A', light: '#A32B20' },
      '--dsw-alias-switch-thumb': { dark: '#C9C3B6', light: '#FFFDF7' },
      '--dsw-alias-trajectory-accent': { dark: '#B23225', light: '#A32B20' },
      '--dsw-alias-scrollbar-bg-l1': { dark: '#A9853F', light: '#8A6A24' },
      '--dsw-alias-scrollbar-bg-l2': { dark: '#B9964B', light: '#7A5C1E' },
      '--dsw-alias-scrollbar-hover-l1': { dark: '#C8A24E', light: '#A67C22' },
      '--dsw-alias-scrollbar-hover-l2': { dark: '#D6B268', light: '#8A6A24' },
      '--dsw-alias-chart-messages': { dark: '#B23225', light: '#A32B20' },
      '--dsw-alias-chart-system': { dark: '#A9853F', light: '#7A5C1E' },
      '--dsw-alias-chart-tools': { dark: '#C2BCAF', light: '#4A443A' },
      '--dsw-alias-illustration-background': { dark: '#191918', light: '#F7F5EF' },
      '--dsw-alias-illustration-backing': { dark: '#22211E', light: '#E9E5DB' },
      '--dsw-alias-illustration-surface': { dark: '#2C2B27', light: '#DED9CC' },
      '--dsw-alias-illustration-detail': { dark: '#6B675E', light: '#8A8376' },
      '--dsw-alias-illustration-shadow': { dark: '#22211E', light: '#E9E5DB' },
      '--dsw-alias-illustration-inset': { dark: '#22211E', light: '#E9E5DB' },

      // --- geometry: square corners, no blur, no shadow -----------------------
      '--dsw-radius-xs': { dark: '0px', light: '0px' },
      '--dsw-radius-sm': { dark: '0px', light: '0px' },
      '--dsw-radius-md': { dark: '0px', light: '0px' },
      '--dsw-radius-lg': { dark: '0px', light: '0px' },
      '--dsw-radius-xl': { dark: '0px', light: '0px' },
      '--dsw-radius-panel': { dark: '0px', light: '0px' },
      '--dsw-shadow-lv1': { dark: 'none', light: 'none' },
      '--dsw-shadow-lv1-blur': { dark: 'none', light: 'none' },
      '--dsw-shadow-lv2': { dark: 'none', light: 'none' },
      '--dsw-shadow-lv3': { dark: 'none', light: 'none' },
      '--dsw-menu-backdrop-filter': { dark: 'none', light: 'none' },
    }

    const WEDGE_ID = 'dsh-proun-wedge'
    const STYLE_ID = 'dsh-proun-selection'

    const RULER = (ink, a1, a2) => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='100'%3E`
      + `%3Cg fill='%23${ink}'%3E`
      + `%3Crect y='0' width='7' height='1.6' opacity='${a2}'/%3E`
      + `%3Crect y='10' width='3' height='1' opacity='${a1}'/%3E`
      + `%3Crect y='20' width='3' height='1' opacity='${a1}'/%3E`
      + `%3Crect y='30' width='3' height='1' opacity='${a1}'/%3E`
      + `%3Crect y='40' width='3' height='1' opacity='${a1}'/%3E`
      + `%3Crect y='50' width='5' height='1.2' opacity='0.72'/%3E`
      + `%3Crect y='60' width='3' height='1' opacity='${a1}'/%3E`
      + `%3Crect y='70' width='3' height='1' opacity='${a1}'/%3E`
      + `%3Crect y='80' width='3' height='1' opacity='${a1}'/%3E`
      + `%3Crect y='90' width='3' height='1' opacity='${a1}'/%3E`
      + `%3C/g%3E%3C/svg%3E")`

    /**
     * Three surfaces do not read a token that is private to them, so they need
     * a class-level rule each (the only class-level rules in the bundle):
     *
     * - the session row paints its selected state with the generic hover wash,
     *   which every hover in the app also uses;
     * - the send button uses the info-fill pair (blue) and an on-color glyph;
     * - the account avatar keeps a circle radius of its own.
     *
     * The scrollbar is rebuilt as a workbench ruler: a fixed tick strip on the
     * left of the bar (short every unit, medium every five, long every ten) and
     * the thumb reduced to a slider riding its right edge.
     */
    const PATCH_CSS = [
      'body[data-ds-dark-theme] [class*="sessionRow"][class*="selected"],',
      'body[data-ds-dark-theme] [class*="searchResultRow"][class*="selected"]{background-color:#B23225!important;color:#FBF5EC}',
      '[class*="sessionRow"][class*="selected"],',
      '[class*="searchResultRow"][class*="selected"]{background-color:#A32B20!important;color:#FFF9F0}',

      'body[data-ds-dark-theme] [class*="trailing"] [class*="primary"]{background:#D8D2C6!important;color:#14120F!important;border-radius:0!important}',
      'body[data-ds-dark-theme] [class*="trailing"] [class*="primary"]:hover:not(:disabled){background:#EDE7DA!important}',
      '[class*="trailing"] [class*="primary"]{background:#C2BCAF!important;color:#14120F!important;border-radius:0!important}',
      '[class*="trailing"] [class*="primary"]:hover:not(:disabled){background:#D8D2C6!important}',

      '[class*="avatar"]{border-radius:0!important;background:#B23225!important}',
      '[class*="avatar"] img{border-radius:0!important}',
      '[class*="footArea"] img[class*="image"]{border-radius:0!important;background:#B23225!important;object-fit:cover;',
      'content:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'64\' height=\'64\'%3E%3Crect width=\'64\' height=\'64\' fill=\'%23B23225\'/%3E%3C/svg%3E")}',

      'body{--dsh-scrollbar-width:12px}',
      '::-webkit-scrollbar{width:12px;height:12px}',
      '::-webkit-scrollbar-track{background:transparent ' + RULER('A9853F', '0.45', '0.95') + ' repeat-y left top;background-size:12px 100px}',
      '::-webkit-scrollbar-thumb{border-left:7px solid transparent;border-radius:0;corner-shape:round;background:#C8A24E;background-clip:padding-box}',
      '::-webkit-scrollbar-thumb:hover{background:#D6B268;background-clip:padding-box}',
      'body:not([data-ds-dark-theme]) ::-webkit-scrollbar-track{background-image:' + RULER('8A6A24', '0.5', '1') + '}',
      'body:not([data-ds-dark-theme]) ::-webkit-scrollbar-thumb{background:#8A6A24;background-clip:padding-box}',
    ].join('')


    function mountStyle() {
      if (document.getElementById(STYLE_ID)) return () => {}
      const el = document.createElement('style')
      el.id = STYLE_ID
      el.textContent = PATCH_CSS
      document.head.appendChild(el)
      return () => el.remove()
    }

    /**
     * The corner wedge from the design: one 45-degree cut in the bottom-right,
     * purely decorative. Hidden on narrow windows so it never crowds the
     * composer, and removed again when the bundle is disabled.
     */
    function mountWedge() {
      if (document.getElementById(WEDGE_ID)) return () => {}
      if (window.innerWidth < 1280) return () => {}
      const el = document.createElement('div')
      el.id = WEDGE_ID
      el.setAttribute('aria-hidden', 'true')
      el.style.cssText = [
        'position:fixed', 'right:16px', 'bottom:0', 'width:174px', 'height:174px',
        'pointer-events:none', 'z-index:2147482000', 'background:#8E2419',
        'clip-path:polygon(100% 0,100% 100%,0 100%)',
      ].join(';')
      document.body.appendChild(el)
      return () => el.remove()
    }

    return {
      inject: ['theme'],
      apply(ctx) {
        ctx.effect(() => ctx.theme.overrideTokens('dsh-suprematism-skin', tokens))
        ctx.effect(() => mountStyle())
        ctx.effect(() => mountWedge())
      },
    }
  },
})
