<script>
  import leftVector from '../assets/splash/logo-left.svg'
  import rightVector from '../assets/splash/logo-right.svg'
  import centerVector from '../assets/splash/logo-center.svg'

  const inkId = $props.id()
  const ink = `url(#${inkId})`
</script>

<svg class="frame-94" data-node-id="33:3801" width="402" height="183" viewBox="0 0 402 183" role="img" aria-label="OpinIA">
  <defs>
    <filter id={inkId} color-interpolation-filters="sRGB">
      <feFlood flood-color="currentColor" />
      <feComposite in2="SourceAlpha" operator="in" />
    </filter>
  </defs>
  <g data-node-id="33:3727">
    <image
      class="vector vector-left"
      data-node-id="33:3728"
      href={leftVector}
      x="117"
      y="0"
      width="74.3734359741211"
      height="180.5866241455078"
      filter={ink}
    />
    <image
      class="vector vector-right"
      data-node-id="33:3729"
      href={rightVector}
      x="214.52061462402344"
      y="0"
      width="74.3734359741211"
      height="180.5866241455078"
      filter={ink}
    />
  </g>
  <image
    class="vector vector-center"
    data-node-id="33:3730"
    href={centerVector}
    x="191.39096069335938"
    y="75.80863952636719"
    width="23.356945037841797"
    height="28.59969139099121"
    filter={ink}
  />
</svg>

<style>
  .frame-94 {
    /* Frame 94 sits half a pixel below the center of the Figma reference. */
    position: absolute;
    inset-block-start: calc(50% + 0.5px);
    inset-inline-start: 50%;
    translate: -50% -50%;
    max-inline-size: 100%;
    block-size: auto;
    overflow: visible;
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
    transform-box: fill-box;
    transform-origin: center;
    animation-duration: var(--intro-duration);
    animation-delay: var(--intro-entry-duration);
    animation-timing-function: linear;
    animation-iteration-count: var(--intro-repetitions);
    animation-fill-mode: both;
  }

  .vector-left {
    animation-name: logo-vector-left;
  }

  .vector-right {
    animation-name: logo-vector-right;
  }

  .vector-center {
    animation-name: logo-vector-center;
    animation-delay: var(--intro-square-delay);
  }

  @keyframes logo-enter {
    0% {
      translate: -50% calc(100dvh - 50%);
      animation-timing-function: cubic-bezier(0.18, 0.68, 0.26, 1);
    }

    72% {
      translate: -50% calc(-50% - var(--spacing-s) - var(--spacing-xxs));
      animation-timing-function: cubic-bezier(0.40, 0, 0.35, 1);
    }

    90% {
      translate: -50% calc(-50% + var(--spacing-xxs));
      animation-timing-function: cubic-bezier(0.35, 0, 0.30, 1);
    }

    100% {
      translate: -50% -50%;
    }
  }

  /* The parentheses start immediately and keep their original travel time. */
  @keyframes logo-vector-left {
    0% {
      transform: translateX(0);
      animation-timing-function: cubic-bezier(0.38, 0, 0.6, 1);
    }
    9.3634554140%, 100% {
      transform: translateX(-191px);
    }
  }

  @keyframes logo-vector-right {
    0% {
      transform: translateX(0);
      animation-timing-function: cubic-bezier(0.38, 0, 0.6, 1);
    }
    9.3857085987%, 100% {
      transform: translateX(204.47938537597656px);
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
