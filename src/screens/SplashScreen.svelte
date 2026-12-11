<script>
  import { onMount } from 'svelte'
  import OpinIALogo from '../components/OpinIALogo.svelte'
  import { CustomEase, gsap } from '../lib/gsap.js'

  let { children } = $props()
  let layer
  let content = $state()

  const entryDuration = 0.640
  const introDuration = 3.140
  const squareDelay = entryDuration - 0.200
  const leftEnd = introDuration * 0.093634554140
  const rightEnd = introDuration * 0.093857085987
  const squareStart = introDuration * 0.126712579618
  const squareEnd = introDuration * 0.316115047771
  const dropStart = introDuration * 0.519936703822
  const dropEnd = introDuration * 0.716257563694

  onMount(() => {
    const ctx = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const logo = layer.querySelector('.frame-94')
        const left = logo.querySelector('.vector-left')
        const right = logo.querySelector('.vector-right')
        const square = logo.querySelector('.vector-center')
        const repeat = content ? 0 : -1
        const vectorEase = CustomEase.create('', '0.38,0,0.6,1')
        const coverEase = CustomEase.create('', '0.42,0,0.58,1')
        const splash = gsap.timeline()

        splash
          .set(logo, { willChange: 'transform' }, 0)
          .to(logo, {
            '--logo-entry-rise': 0,
            '--logo-entry-overshoot': -1,
            '--logo-entry-bounce': -1,
            duration: entryDuration * 0.72,
            ease: CustomEase.create('', '0.18,0.68,0.26,1'),
          }, 0)
          .to(logo, {
            '--logo-entry-overshoot': 0,
            '--logo-entry-bounce': 1,
            duration: entryDuration * 0.18,
            ease: CustomEase.create('', '0.40,0,0.35,1'),
          })
          .to(logo, {
            '--logo-entry-bounce': 0,
            duration: entryDuration * 0.10,
            ease: CustomEase.create('', '0.35,0,0.30,1'),
          })
          .set(logo, { willChange: 'auto' })

        // The vectors and the cover repeat on the same cycle with different start times.
        const vectors = gsap.timeline({ repeat, repeatDelay: introDuration - rightEnd })
          .to(left, { '--logo-vector-x': '-191px', duration: leftEnd, ease: vectorEase }, 0)
          .to(right, { '--logo-vector-x': '204.47938537597656px', duration: rightEnd, ease: vectorEase }, 0)

        const cover = gsap.timeline({ repeat, repeatDelay: introDuration - dropEnd })
          .to(square, { '--logo-cover-progress': 1, duration: squareEnd - squareStart, ease: coverEase }, squareStart)
          .set(layer, { willChange: 'transform' }, dropStart)
          .to(layer, { '--splash-offset': `${100 * 875 / 874}%`, duration: dropEnd - dropStart, ease: coverEase }, dropStart)
          .set(layer, { willChange: 'auto' }, dropEnd)

        if (content) cover.set(content, { visibility: 'visible' }, dropStart)
        splash.add(vectors, entryDuration).add(cover, squareDelay)
      })

      return () => media.revert()
    })

    return () => ctx.revert()
  })
</script>

<main class="frame-1" class:with-next-screen={Boolean(children)} data-node-id="10:427">
  <div class="splash-layer" bind:this={layer} data-node-id="33:4179" aria-hidden={children ? true : undefined}>
    <OpinIALogo />
  </div>
  {#if children}
    <div class="splash-content" bind:this={content}>
      {@render children()}
    </div>
  {/if}
</main>

<style>
  .frame-1 {
    position: relative;
    min-block-size: 100dvh;
    overflow: clip;
    container-type: inline-size;
    --splash-background: var(--splash-base) url('../assets/splash/background.png') center / cover no-repeat;
    background: var(--splash-background);
  }

  .with-next-screen {
    background: var(--splash-base);
  }

  .splash-layer {
    position: fixed;
    inset: 0 0 auto;
    z-index: 2;
    block-size: 100dvh;
    overflow: clip;
    background: var(--splash-background);
  }

  @media (prefers-reduced-motion: no-preference) {
    .splash-layer {
      --splash-offset: 0%;
      transform: translateY(var(--splash-offset));
    }

    .splash-content {
      visibility: hidden;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .with-next-screen .splash-layer {
      display: none;
    }
  }
</style>
