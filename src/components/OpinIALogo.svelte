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
  }

  @media (prefers-reduced-motion: no-preference) {
    .frame-94 {
      /* Keep the animated distances responsive to the viewport and spacing tokens. */
      --logo-entry-rise: 1;
      --logo-entry-overshoot: 0;
      --logo-entry-bounce: 0;
      transform: translateY(calc(
        100dvh * var(--logo-entry-rise) +
        var(--spacing-s) * var(--logo-entry-overshoot) +
        var(--spacing-xxs) * var(--logo-entry-bounce)
      ));
    }

    .vector-left,
    .vector-right {
      --logo-vector-x: 0px;
      transform: translateX(var(--logo-vector-x));
    }

    .vector-center {
      --logo-cover-progress: 0;
      transform: scale(calc(1 + (var(--logo-cover-scale) - 1) * var(--logo-cover-progress)));
    }
  }
</style>
