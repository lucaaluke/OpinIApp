<script>
  import { tick } from 'svelte'
  import SplashScreen from './screens/SplashScreen.svelte'
  import DiscussioneLive from './screens/DiscussioneLive.svelte'
  import MeScreen from './screens/MeScreen.svelte'
  import OpinionsScreen from './screens/OpinionsScreen.svelte'
  import HistoryScreen from './screens/HistoryScreen.svelte'
  import MapScreen from './screens/MapScreen.svelte'
  import SettingsScreen from './screens/SettingsScreen.svelte'
  import LiveTabBar from './components/LiveTabBar.svelte'
  import { opinions } from './lib/opinions.js'
  import { days } from './lib/profileWeek.js'
  import { setTheme } from './lib/theme.js'

  const themeKey = 'opinia-theme'
  let dark = $state(false)
  try {
    dark = localStorage.getItem(themeKey) === 'dark'
  } catch {
    // The theme switch still works when storage is disabled.
  }

  setTheme({
    get dark() {
      return dark
    },
    toggle() {
      dark = !dark
      try {
        localStorage.setItem(themeKey, dark ? 'dark' : 'light')
      } catch {
        // Keep the new theme for the current page.
      }
    },
  })

  $effect.pre(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  })

  const screens = {
    aggiornamenti: DiscussioneLive,
    me: MeScreen,
    opinioni: OpinionsScreen,
    cronologia: HistoryScreen,
    mappa: MapScreen,
    impostazioni: SettingsScreen,
  }

  function readRoute() {
    const [section, slug, ...rest] = window.location.hash.slice(1).split('/')
    if (section === 'opinioni') {
      return { section, opinion: rest.length ? null : opinions.find(entry => entry.slug === slug) ?? null }
    }
    if (section === 'me') {
      return { section, opinion: slug && !rest.length ? days.find(day => day.opinion?.slug === slug)?.opinion ?? null : null }
    }
    return { section: !slug && !rest.length && Object.hasOwn(screens, section) ? section : 'aggiornamenti', opinion: null }
  }

  let route = $state.raw(readRoute())
  let glassMap = $state.raw(null)
  let settingsBackHref = $state('#aggiornamenti')
  let historyBackHref = $state('#me')
  let Screen = $derived(screens[route.section])

  async function syncSection() {
    const next = readRoute()
    const previous = route
    if (previous.section === next.section && previous.opinion === next.opinion) return
    if (next.section === 'impostazioni') {
      settingsBackHref = '#' + previous.section + (previous.opinion ? '/' + previous.opinion.slug : '')
    }
    if (next.section === 'cronologia' && previous.section !== 'impostazioni') {
      historyBackHref = '#' + previous.section + (previous.opinion ? '/' + previous.opinion.slug : '')
    }
    route = next
    await tick()

    if (next.section === previous.section && !next.opinion && previous.opinion) {
      const link = document.querySelector(`[data-opinion-link="${previous.opinion.slug}"]`)
      if (link) {
        link.focus()
        return
      }
    }

    window.scrollTo(0, 0)
    document.querySelector(next.opinion ? '[data-opinion-detail-focus]' : '.live-header h1, .settings-heading')?.focus({ preventScroll: true })
  }
</script>

<svelte:window onhashchange={syncSection} />

<div class="app-shell">
  <SplashScreen>
    <div class="app-screen" class:full-viewport={route.opinion || route.section === 'impostazioni' || route.section === 'mappa'}>
      {#if route.section === 'opinioni'}
        <OpinionsScreen opinion={route.opinion} />
      {:else if route.section === 'me'}
        <MeScreen opinion={route.opinion} />
      {:else if route.section === 'impostazioni'}
        <SettingsScreen backHref={settingsBackHref} />
      {:else if route.section === 'cronologia'}
        <HistoryScreen backHref={historyBackHref} />
      {:else if route.section === 'mappa'}
        <MapScreen onGlassMapChange={map => (glassMap = map)} />
      {:else}
        <Screen />
      {/if}
    </div>
    {#if !route.opinion}
      <LiveTabBar active={route.section} map={route.section === 'mappa' ? glassMap : null} />
    {/if}
  </SplashScreen>
</div>

<style>
  .app-shell {
    --app-layout-width: 402px;
    --navbar-height: 80px;
    --navbar-bottom: max(
      clamp(var(--spacing-s), 6dvh, var(--spacing-xxl)),
      env(safe-area-inset-bottom)
    );
  }

  .app-screen {
    isolation: isolate;
    box-sizing: border-box;
    min-block-size: 100dvh;
    padding-block-end: calc(var(--navbar-height) + var(--navbar-bottom) + var(--spacing-m));
    background: var(--app-background);
  }

  /* Keep the gradient sized to the viewport even on long, scrolling pages. */
  .app-screen::before {
    content: '';
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background-image: var(--app-background-image);
  }

  .full-viewport {
    padding-block-end: 0;
  }
</style>
