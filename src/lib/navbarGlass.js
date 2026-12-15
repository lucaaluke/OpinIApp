// The shader works in CSS pixels. Only the cropped texture and output buffer
// use device pixels, so refraction has the same width on Retina displays.
const vertexSource = `
attribute vec2 a_position;
varying vec2 v_uv;

void main() {
  v_uv = vec2(a_position.x * 0.5 + 0.5, 0.5 - a_position.y * 0.5);
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

const fragmentSource = `
precision highp float;

uniform sampler2D u_texture;
uniform vec3 u_glassTint;
uniform vec2 u_size;
uniform vec4 u_map;
uniform float u_mapRadius;
uniform vec4 u_crop;
varying vec2 v_uv;

vec2 roundedOffset(vec2 point, vec2 size, float radius) {
  vec2 center = size * 0.5;
  vec2 inner = max(center - radius, vec2(0.0));
  vec2 centered = point - center;
  return centered - clamp(centered, -inner, inner);
}

float mapDistance(vec2 point) {
  return length(roundedOffset(point - u_map.xy, u_map.zw, u_mapRadius)) - u_mapRadius;
}

void main() {
  vec2 p = v_uv * u_size;
  float radius = min(u_size.x, u_size.y) * 0.5;
  vec2 radial = roundedOffset(p, u_size, radius);
  float distanceFromCenter = length(radial);
  float inside = radius - distanceFromCenter;
  float mask = smoothstep(0.0, 1.0, inside) * (1.0 - smoothstep(-1.0, 0.0, mapDistance(p)));
  if (mask <= 0.0) discard;

  vec2 outward = radial / max(distanceFromCenter, 0.001);
  float rim = 1.0 - smoothstep(0.0, 18.0, inside);
  float deflection = 15.0 * rim * rim * smoothstep(0.0, 2.5, inside);
  vec2 bent = p - outward * deflection;
  // Fade back to the original sample where the refraction would leave the map.
  bent = mix(bent, p, smoothstep(-3.0, 0.0, mapDistance(bent)));
  vec4 sampleColor = texture2D(u_texture, (bent - u_crop.xy) / u_crop.zw);

  float band = (inside - 1.7) / 1.15;
  float gleam = exp(-band * band) * pow(max(0.0, -outward.y), 2.0);
  vec3 glass = mix(sampleColor.rgb, u_glassTint, 0.04 + gleam * 0.55);
  gl_FragColor = vec4(glass, sampleColor.a * mask);
}
`

function compile(gl, kind, source) {
  const shader = gl.createShader(kind)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader
  gl.deleteShader(shader)
  return null
}

function createRenderer(canvas) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: false,
  })
  if (!gl || gl.isContextLost()) return null

  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource)
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource)
  const program = gl.createProgram()
  if (vertex && fragment && program) {
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
  }
  gl.deleteShader(vertex)
  gl.deleteShader(fragment)
  if (!program || !gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }

  const buffer = gl.createBuffer()
  const texture = gl.createTexture()
  if (!buffer || !texture) {
    gl.deleteBuffer(buffer)
    gl.deleteTexture(texture)
    gl.deleteProgram(program)
    return null
  }
  gl.useProgram(program)
  const tint = getComputedStyle(canvas).getPropertyValue('--neutral-100').trim()
  const channels = tint.match(/[\da-f]{2}/gi).map(channel => parseInt(channel, 16) / 255)
  gl.uniform3fv(gl.getUniformLocation(program, 'u_glassTint'), channels)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'a_position')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

  const size = gl.getUniformLocation(program, 'u_size')
  const map = gl.getUniformLocation(program, 'u_map')
  const mapRadius = gl.getUniformLocation(program, 'u_mapRadius')
  const crop = gl.getUniformLocation(program, 'u_crop')
  let textureWidth = 0
  let textureHeight = 0

  return {
    draw(source, bar, view, region, radius, scale) {
      if (gl.isContextLost()) return false
      const width = Math.ceil(bar.width * scale)
      const height = Math.ceil(bar.height * scale)
      if (canvas.width !== width) canvas.width = width
      if (canvas.height !== height) canvas.height = height
      gl.viewport(0, 0, width, height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(size, bar.width, bar.height)
      gl.uniform4f(map, view.left - bar.left, view.top - bar.top, view.width, view.height)
      gl.uniform1f(mapRadius, radius)
      gl.uniform4f(crop, region.left - bar.left, region.top - bar.top, region.width, region.height)
      const needsAllocation = textureWidth !== source.width || textureHeight !== source.height
      if (needsAllocation) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source)
        textureWidth = source.width
        textureHeight = source.height
      } else {
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, source)
      }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      return !needsAllocation || gl.getError() === gl.NO_ERROR
    },
    destroy() {
      gl.deleteTexture(texture)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}

export function attachNavbarGlass(bar, canvas, { map, clip }) {
  const mapCanvas = map.getCanvas()
  const buffer = document.createElement('canvas')
  const context = buffer.getContext('2d')
  if (!context) return () => {}

  let renderer
  let queued = 0
  let unavailable = false
  let mapContextLost = false
  let checkedPixels = false
  const overscan = 18

  function showRefraction(visible) {
    canvas.hidden = !visible
  }

  function draw() {
    queued = 0
    if (unavailable || mapContextLost) return

    const barRect = bar.getBoundingClientRect()
    const mapRect = mapCanvas.getBoundingClientRect()
    const clipRect = clip.getBoundingClientRect()
    if (!barRect.width || !barRect.height || !mapRect.width || !mapRect.height || !mapCanvas.width || !mapCanvas.height ||
        barRect.bottom <= clipRect.top || barRect.top >= clipRect.bottom ||
        barRect.right <= clipRect.left || barRect.left >= clipRect.right) {
      showRefraction(false)
      return
    }

    const left = Math.max(mapRect.left, barRect.left - overscan)
    const top = Math.max(mapRect.top, barRect.top - overscan)
    const width = Math.min(mapRect.right, barRect.right + overscan) - left
    const height = Math.min(mapRect.bottom, barRect.bottom + overscan) - top
    if (width <= 0 || height <= 0) {
      showRefraction(false)
      return
    }

    try {
      renderer ??= createRenderer(canvas)
      if (!renderer) throw new Error('WebGL unavailable')
      // Limit the small overlay's pixel budget without changing its alignment.
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      const targetWidth = Math.ceil(width * scale)
      const targetHeight = Math.ceil(height * scale)
      if (buffer.width !== targetWidth) buffer.width = targetWidth
      if (buffer.height !== targetHeight) buffer.height = targetHeight
      const pixelX = mapCanvas.width / mapRect.width
      const pixelY = mapCanvas.height / mapRect.height

      context.clearRect(0, 0, targetWidth, targetHeight)
      context.drawImage(
        mapCanvas,
        (left - mapRect.left) * pixelX, (top - mapRect.top) * pixelY, width * pixelX, height * pixelY,
        0, 0, targetWidth, targetHeight,
      )

      if (!checkedPixels) {
        // Some GPUs return blank pixels for cross-context canvas copies.
        const [r, g, b, alpha] = context.getImageData(targetWidth >> 1, targetHeight >> 1, 1, 1).data
        if (!alpha || r + g + b < 12) {
          showRefraction(false)
          return
        }
        checkedPixels = true
      }

      const radius = Math.min(
        parseFloat(getComputedStyle(clip).borderTopLeftRadius) || 0,
        clipRect.width / 2,
        clipRect.height / 2,
      )
      if (!renderer.draw(buffer, barRect, clipRect, { left, top, width, height }, radius, scale)) {
        throw new Error('Map texture unavailable')
      }
      showRefraction(true)
    } catch {
      unavailable = true
      showRefraction(false)
    }
  }

  function schedule() {
    if (!queued && !unavailable && !mapContextLost) queued = requestAnimationFrame(draw)
  }

  function loseMapContext() {
    mapContextLost = true
    showRefraction(false)
  }

  function restoreMapContext() {
    mapContextLost = false
    checkedPixels = false
    schedule()
  }

  function loseGlassContext(event) {
    event.preventDefault()
    unavailable = true
    renderer = null
    showRefraction(false)
  }

  function restoreGlassContext() {
    unavailable = false
    schedule()
  }

  const resize = new ResizeObserver(schedule)
  resize.observe(bar)
  resize.observe(clip)
  map.on('render', schedule)
  map.on('webglcontextlost', loseMapContext)
  map.on('webglcontextrestored', restoreMapContext)
  canvas.addEventListener('webglcontextlost', loseGlassContext)
  canvas.addEventListener('webglcontextrestored', restoreGlassContext)
  window.addEventListener('scroll', schedule, { passive: true, capture: true })
  window.addEventListener('resize', schedule)
  window.visualViewport?.addEventListener('resize', schedule)
  window.visualViewport?.addEventListener('scroll', schedule)
  schedule()

  return () => {
    cancelAnimationFrame(queued)
    resize.disconnect()
    map.off('render', schedule)
    map.off('webglcontextlost', loseMapContext)
    map.off('webglcontextrestored', restoreMapContext)
    canvas.removeEventListener('webglcontextlost', loseGlassContext)
    canvas.removeEventListener('webglcontextrestored', restoreGlassContext)
    window.removeEventListener('scroll', schedule, true)
    window.removeEventListener('resize', schedule)
    window.visualViewport?.removeEventListener('resize', schedule)
    window.visualViewport?.removeEventListener('scroll', schedule)
    renderer?.destroy()
    showRefraction(false)
  }
}
