<script>
  import OpinIALogo from '../components/OpinIALogo.svelte'

  let { children } = $props()
</script>

<main class="frame-1" class:with-next-screen={Boolean(children)} data-node-id="10:427">
  <div class="splash-layer" data-node-id="33:4179" aria-hidden={children ? true : undefined}>
    <OpinIALogo />
  </div>
  {#if children}
    <div class="splash-content">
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
    --intro-entry-duration: 640ms;
    --intro-duration: 3140ms;
    --intro-square-delay: calc(var(--intro-entry-duration) - 200ms);
    --intro-repetitions: infinite;
    --splash-background: var(--splash-base) url('../assets/splash/background.png') center / cover no-repeat;
    background: var(--splash-background);
  }

  .with-next-screen {
    --intro-repetitions: 1;
    background: var(--splash-base);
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

  .splash-content {
    animation: splash-reveal 0s step-end calc(var(--intro-square-delay) + var(--intro-duration) * 0.519936703822) both;
  }

  /* Reveal the content on the same frame the splash starts to slide down. */
  @keyframes splash-reveal {
    from { visibility: hidden; }
    to { visibility: visible; }
  }

  /* The square covers the screen at 992.60125ms, then holds for 640ms before the drop. */
  @keyframes splash-drop {
    0%, 51.9936703822% {
      transform: translateY(0);
      animation-timing-function: cubic-bezier(0.42, 0, 0.58, 1);
    }
    71.6257563694%, 100% {
      transform: translateY(calc(100% * 875 / 874));
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .splash-layer,
    .splash-content {
      animation: none;
    }

    .with-next-screen .splash-layer {
      display: none;
    }
  }
</style>
