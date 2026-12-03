<script>
  import OpinIALogo from '../components/OpinIALogo.svelte'

  let { children } = $props()
</script>

<main class="frame-1" class:with-next-screen={Boolean(children)} data-node-id="10:427">
  {@render children?.()}
  <div class="splash-layer" data-node-id="33:4179" aria-hidden={children ? true : undefined}>
    <OpinIALogo />
  </div>
</main>

<style>
  .frame-1 {
    position: relative;
    min-block-size: 100dvh;
    overflow: clip;
    container-type: inline-size;
    --intro-entry-duration: 640ms;
    --intro-duration: 3140ms;
    --intro-square-delay: calc(var(--intro-entry-duration) - 200ms);
    --intro-repetitions: infinite;
    --splash-background: url('../assets/splash/background.png') center / cover no-repeat;
    background: var(--splash-background);
  }

  .with-next-screen {
    --intro-repetitions: 1;
  }

  .splash-layer {
    position: fixed;
    inset: 0 0 auto;
    z-index: 2;
    block-size: 100dvh;
    overflow: clip;
    background: var(--splash-background);
    animation: splash-drop var(--intro-duration) linear both;
    animation-delay: var(--intro-square-delay);
    animation-iteration-count: var(--intro-repetitions);
  }

  /* The square covers the screen at 992.60125ms, then holds for 640ms before the drop. */
  @keyframes splash-drop {
    0%, 51.9936703822% {
      translate: 0 0;
      animation-timing-function: cubic-bezier(0.42, 0, 0.58, 1);
    }
    71.6257563694%, 100% {
      translate: 0 calc(100% * 875 / 874);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .splash-layer {
      animation: none;
    }

    .with-next-screen .splash-layer {
      display: none;
    }
  }
</style>
