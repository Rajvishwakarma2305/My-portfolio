import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
    vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);

    float dist = length(p - m);
    float glow = exp(-dist * 2.5) * 0.24;

    float t = uTime * 0.22 + uScroll * 1.8;
    float n1 = noise(p * 2.4 + vec2(t, -t * 0.45));
    float n2 = noise(p * 4.8 - vec2(t * 0.55, t * 0.38) + n1);
    float band = smoothstep(0.32, 0.9, n2 + glow);

    vec3 obsidian = vec3(0.012, 0.012, 0.012); // #030303
    vec3 coral    = vec3(1.000, 0.549, 0.349); // #ff8c59
    vec3 cobalt   = vec3(0.145, 0.388, 0.922); // #2563eb
    vec3 violet   = vec3(0.486, 0.227, 0.929); // #7c3aed

    vec3 scrollTint = mix(coral, violet, smoothstep(0.15, 0.85, uScroll));
    vec3 col = mix(obsidian, scrollTint * 0.16, band * smoothstep(0.08, 0.88, vUv.x));
    col += mix(cobalt, coral, uScroll) * 0.10 * smoothstep(0.75, 0.0, vUv.x) * n1;
    col += coral * exp(-dist * 3.8) * 0.14;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function ShaderPlayground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setSupported(false);
      return;
    }

    const probe = document.createElement('canvas');
    const glProbe = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!glProbe) {
      setSupported(false);
      return;
    }

    const isSoftwareGl = (() => {
      const ext = glProbe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : glProbe.RENDERER;
      const gpu = String(glProbe.getParameter(param) || '');
      glProbe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setSupported(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.72, 0.52) },
      uResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
    });

    scene.add(new THREE.Mesh(geometry, material));

    const targetMouse = new THREE.Vector2(0.72, 0.52);

    const onPointerMove = (e: PointerEvent) => {
      targetMouse.x = THREE.MathUtils.clamp(e.clientX / Math.max(window.innerWidth, 1), 0, 1);
      targetMouse.y = THREE.MathUtils.clamp(1 - e.clientY / Math.max(window.innerHeight, 1), 0, 1);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      uniforms.uTime.value += delta;
      const docHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const targetScroll = THREE.MathUtils.clamp(window.scrollY / docHeight, 0, 1);
      uniforms.uScroll.value = THREE.MathUtils.damp(uniforms.uScroll.value, targetScroll, 5, delta);
      uniforms.uMouse.value.x = THREE.MathUtils.damp(uniforms.uMouse.value.x, targetMouse.x, 4, delta);
      uniforms.uMouse.value.y = THREE.MathUtils.damp(uniforms.uMouse.value.y, targetMouse.y, 4, delta);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!supported) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#030303]"
        style={{
          backgroundImage:
            'radial-gradient(at 75% 38%, rgba(255, 140, 89, 0.14), transparent 50%)',
        }}
      />
    );
  }

  return <div ref={containerRef} aria-hidden="true" className="absolute inset-0" />;
}
