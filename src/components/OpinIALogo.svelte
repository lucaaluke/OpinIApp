<div class="frame-94" data-node-id="33:3801" role="img" aria-label="OpinIA">
  <div data-node-id="33:3727">
    <span class="vector vector-left" data-node-id="33:3728"></span>
    <span class="vector vector-right" data-node-id="33:3729"></span>
  </div>
  <span class="vector vector-center" data-node-id="33:3730"></span>
</div>

<style>
  .frame-94 {
    /* Frame 94 sits half a pixel below the center of the Figma reference. */
    position: absolute;
    inset-block-start: calc(50% + 0.5px);
    inset-inline-start: 50%;
    transform: translate(-50%, -50%);
    inline-size: min(100%, 402px);
    aspect-ratio: 402 / 183;
    color: var(--neutral-b);
    animation: logo-enter var(--intro-entry-duration) both;
    --logo-cover-scale: 32.566890716552734;
  }

  @supports (transform: scale(calc(100vw / 1px))) {
    .frame-94 {
      /* Grow further only if the viewport exceeds the authored square's bounds. */
      --logo-size-ratio: min(1, calc(100cqw / 402px));
      --logo-cover-scale: max(
        32.566890716552734,
        calc((100cqw / var(--logo-size-ratio) + 4.13886642456055px) / 23.356945037841797px),
        calc((100dvh / var(--logo-size-ratio) + 1.78302955627441px) / 28.59969139099121px)
      );
    }
  }

  .vector {
    position: absolute;
    background: currentColor;
    transform-origin: center;
    animation-duration: var(--intro-duration);
    animation-delay: var(--intro-entry-duration);
    animation-timing-function: linear;
    animation-iteration-count: var(--intro-repetitions);
    animation-fill-mode: both;
  }

  .vector-left,
  .vector-right {
    inset-block-start: 0;
    inline-size: calc(74.3734359741211 / 402 * 100%);
    block-size: calc(180.5866241455078 / 183 * 100%);
    -webkit-mask: var(--vector-shape) center / 100% 100% no-repeat;
    mask: var(--vector-shape) center / 100% 100% no-repeat;
  }

  .vector-left {
    inset-inline-start: calc(117 / 402 * 100%);
    --vector-shape: url('../assets/splash/logo-left.svg');
    animation-name: logo-vector-left;
  }

  .vector-right {
    inset-inline-start: calc(214.52061462402344 / 402 * 100%);
    --vector-shape: url('../assets/splash/logo-right.svg');
    animation-name: logo-vector-right;
  }

  .vector-center {
    inset-inline-start: calc(191.39096069335938 / 402 * 100%);
    inset-block-start: calc(75.80863952636719 / 183 * 100%);
    inline-size: calc(23.356945037841797 / 402 * 100%);
    block-size: calc(28.59969139099121 / 183 * 100%);
    animation-name: logo-vector-center;
    animation-delay: var(--intro-square-delay);
  }

  @keyframes logo-enter {
    0% {
      transform: translate(-50%, calc(100dvh - 50%));
      animation-timing-function: cubic-bezier(0.18, 0.68, 0.26, 1);
    }

    72% {
      transform: translate(-50%, calc(-50% - var(--spacing-s) - var(--spacing-xxs)));
      animation-timing-function: cubic-bezier(0.40, 0, 0.35, 1);
    }

    90% {
      transform: translate(-50%, calc(-50% + var(--spacing-xxs)));
      animation-timing-function: cubic-bezier(0.35, 0, 0.30, 1);
    }

    100% {
      transform: translate(-50%, -50%);
    }
  }

  /* The parentheses start immediately and keep their original travel time. */
  @keyframes logo-vector-left {
    0% {
      transform: translateX(0);
      animation-timing-function: cubic-bezier(0.38, 0, 0.6, 1);
    }
    9.3634554140%, 100% {
      transform: translateX(calc(-191 / 74.3734359741211 * 100%));
    }
  }

  @keyframes logo-vector-right {
    0% {
      transform: translateX(0);
      animation-timing-function: cubic-bezier(0.38, 0, 0.6, 1);
    }
    9.3857085987%, 100% {
      transform: translateX(calc(204.47938537597656 / 74.3734359741211 * 100%));
    }
  }

  @keyframes logo-vector-center {
    0%, 12.6712579618% {
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.42, 0, 0.58, 1);
    }
    31.6115047771%, 100% {
      transform: scale(var(--logo-cover-scale));
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .frame-94,
    .vector {
      animation-name: none;
    }
  }
</style>
