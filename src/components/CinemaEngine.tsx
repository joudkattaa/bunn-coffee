"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const FILM_ASSETS = [
  "/images/journey-branch.jpg",     // 0: Branch opening -> dive into cherry
  "/images/journey-harvest.jpg",    // 1: Hand-harvesting crimson cherries
  "/images/journey-green.jpg",      // 2: Washed green origin beans
  "/images/hero-bean.jpg",          // 3: Rotating macro roasted bean
  "/images/journey-roast.jpg",      // 4: Drum roasting + billowing smoke
  "/images/journey-grind.jpg",      // 5: Precision espresso grinding
  "/images/journey-extraction.jpg", // 6: Molten espresso extraction & pour
];

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform sampler2D uTex0;
  uniform sampler2D uTex1;
  uniform sampler2D uTex2;
  uniform sampler2D uTex3;
  uniform sampler2D uTex4;
  uniform sampler2D uTex5;
  uniform sampler2D uTex6;

  uniform vec2 uAsp0;
  uniform vec2 uAsp1;
  uniform vec2 uAsp2;
  uniform vec2 uAsp3;
  uniform vec2 uAsp4;
  uniform vec2 uAsp5;
  uniform vec2 uAsp6;

  uniform float uProgress;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec2 uResolution;

  // Compact smooth hash + 2D value noise + FBM for organic smoke & transitions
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

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.03 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  // Aspect-correct object-cover UV transform with camera zoom, focus, pan, and rotation
  vec2 coverUv(vec2 uv, float imgAspect, float viewAspect, float zoom, vec2 focus, float rot) {
    vec2 p = uv - 0.5;

    // Gentle rotation around center (used for the macro bean scene)
    if (abs(rot) > 0.0001) {
      float c = cos(rot);
      float s = sin(rot);
      p = mat2(c, -s, s, c) * p;
    }

    // Object-cover aspect normalization
    if (viewAspect > imgAspect) {
      p.y *= imgAspect / viewAspect;
    } else {
      p.x *= viewAspect / imgAspect;
    }

    p /= zoom;
    p += focus;
    return p;
  }

  vec3 sampleSafe(sampler2D tex, vec2 uv) {
    return texture2D(tex, clamp(uv, 0.002, 0.998)).rgb;
  }

  // Color-grading per cinematic chapter so all 7 scenes share one cohesive film LUT
  vec3 gradeScene(vec3 col, int idx, float localT, vec2 uv) {
    if (idx == 0) {
      // Forest green dawn + rich crimson cherry pop
      col *= vec3(0.96, 1.0, 0.92);
      col = mix(col, col * vec3(1.12, 0.95, 0.82), smoothstep(0.0, 0.85, uv.y) * 0.25);
    } else if (idx == 1) {
      // Warm golden harvest sunlight
      col = mix(col, col * vec3(1.08, 0.97, 0.86), 0.35);
    } else if (idx == 2) {
      // Botanical sage & creamy linen clarity
      col *= vec3(0.96, 0.98, 0.9);
      col = pow(max(col, vec3(0.0)), vec3(1.04));
    } else if (idx == 3) {
      // Rotating studio roasted bean with sweeping caramel rim highlight
      float sweepPos = -0.35 + localT * 1.7;
      float sheen = exp(-pow((uv.x + uv.y * 0.45 - sweepPos) * 4.2, 2.0));
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col += vec3(0.32, 0.19, 0.09) * sheen * smoothstep(0.06, 0.45, luma) * 0.85;
      col = mix(vec3(0.07, 0.035, 0.02), col * 1.08, 0.94);
    } else if (idx == 4) {
      // Drum roasting warm amber furnace contrast
      float heat = smoothstep(0.75, 0.0, uv.y) * (0.14 + 0.06 * sin(uTime * 3.1));
      col = pow(max(col, vec3(0.0)), vec3(1.06));
      col += vec3(0.42, 0.18, 0.05) * heat;
    } else if (idx == 5) {
      // Precision brass burr chiaroscuro
      col *= vec3(1.04, 0.96, 0.86);
      col = pow(max(col, vec3(0.0)), vec3(1.08));
    } else if (idx == 6) {
      // Deep moody espresso chiaroscuro & rich caramel crema lift (removes bright tray glare)
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      vec3 darkBase = col * vec3(0.56, 0.40, 0.28);
      vec3 cremaTone = col * vec3(1.12, 0.82, 0.56);
      float warmMask = smoothstep(0.06, 0.22, col.r - col.b);
      col = mix(darkBase, cremaTone, warmMask);
      col = mix(col, vec3(0.08, 0.04, 0.02), (1.0 - warmMask) * smoothstep(0.55, 0.95, luma) * 0.58);
      col = pow(max(col, vec3(0.0)), vec3(1.16));
    }
    return col;
  }

  vec3 getSceneColor(int idx, float localT, vec2 screenUv, float viewAspect, vec2 parallax) {
    // Organic optical camera path per beat
    if (idx == 0) {
      // Start lush wide branch -> smoothly dive straight into central ripe cherry cluster
      float ease = smoothstep(0.0, 1.0, localT);
      float zoom = mix(1.02, 1.88, ease * ease * 0.72 + ease * 0.28);
      vec2 focus = mix(vec2(0.50, 0.50), vec2(0.525, 0.48), ease) + parallax * 0.028;
      vec2 uv = coverUv(screenUv, uAsp0.x / uAsp0.y, viewAspect, zoom, focus, -0.02 * ease);
      return gradeScene(sampleSafe(uTex0, uv), 0, localT, screenUv);
    } else if (idx == 1) {
      float zoom = mix(1.08, 1.38, localT);
      vec2 focus = mix(vec2(0.46, 0.50), vec2(0.54, 0.46), localT) + parallax * 0.024;
      vec2 uv = coverUv(screenUv, uAsp1.x / uAsp1.y, viewAspect, zoom, focus, 0.02 * (localT - 0.5));
      return gradeScene(sampleSafe(uTex1, uv), 1, localT, screenUv);
    } else if (idx == 2) {
      float zoom = mix(1.10, 1.42, localT);
      vec2 focus = mix(vec2(0.38, 0.52), vec2(0.44, 0.48), localT) + parallax * 0.022;
      vec2 uv = coverUv(screenUv, uAsp2.x / uAsp2.y, viewAspect, zoom, focus, -0.03 * localT);
      return gradeScene(sampleSafe(uTex2, uv), 2, localT, screenUv);
    } else if (idx == 3) {
      // Rotating hero coffee bean with subtle zoom & perspective drift
      float zoom = mix(0.96, 1.34, smoothstep(0.0, 1.0, localT));
      float rot = mix(-0.34, 0.44, localT) + parallax.x * 0.06;
      vec2 focus = vec2(0.50, 0.50) + parallax * 0.02;
      vec2 uv = coverUv(screenUv, uAsp3.x / uAsp3.y, viewAspect, zoom, focus, rot);
      // Seamless deep espresso fill outside zoomed-out corners
      vec3 c = sampleSafe(uTex3, uv);
      float inBounds =
        smoothstep(0.0, 0.08, uv.x) *
        smoothstep(1.0, 0.92, uv.x) *
        smoothstep(0.0, 0.08, uv.y) *
        smoothstep(1.0, 0.92, uv.y);
      c = mix(vec3(0.065, 0.035, 0.02), c, inBounds);
      return gradeScene(c, 3, localT, screenUv);
    } else if (idx == 4) {
      float zoom = mix(1.05, 1.36, localT);
      vec2 focus = mix(vec2(0.50, 0.54), vec2(0.50, 0.44), localT) + parallax * 0.025;
      vec2 uv = coverUv(screenUv, uAsp4.x / uAsp4.y, viewAspect, zoom, focus, 0.015 * sin(localT * 3.14159));
      return gradeScene(sampleSafe(uTex4, uv), 4, localT, screenUv);
    } else if (idx == 5) {
      // Vertical tracking glide following cascading espresso grinds
      float zoom = mix(1.12, 1.28, localT);
      vec2 focus = mix(vec2(0.50, 0.62), vec2(0.50, 0.36), localT) + parallax * 0.022;
      vec2 uv = coverUv(screenUv, uAsp5.x / uAsp5.y, viewAspect, zoom, focus, 0.0);
      return gradeScene(sampleSafe(uTex5, uv), 5, localT, screenUv);
    } else {
      // Close-up extraction pour & swirling crema
      float zoom = mix(1.38, 1.12, smoothstep(0.0, 1.0, localT));
      vec2 focus = mix(vec2(0.49, 0.48), vec2(0.50, 0.50), localT) + parallax * 0.018;
      vec2 uv = coverUv(screenUv, uAsp6.x / uAsp6.y, viewAspect, zoom, focus, -0.02 * (1.0 - localT));
      return gradeScene(sampleSafe(uTex6, uv), 6, localT, screenUv);
    }
  }

  void main() {
    float viewAspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 parallax = vec2(-uPointer.x, -uPointer.y) * 0.85;

    // 7 continuous chapters spanning progress 0..1 (6 smooth transitions)
    float seg = clamp(uProgress, 0.0, 0.9999) * 6.0;
    float idxF = floor(seg);
    float frac = seg - idxF;
    int idx = int(idxF);

    // Wide organic cross-dissolve centered around the end of each beat
    float tBlend = smoothstep(0.58, 1.0, frac);

    // Subtle radial optical zoom-blur push during transition seams
    vec2 dir = vUv - 0.5;
    float dist = length(dir);
    float swirl = fbm(vUv * 4.5 + vec2(uTime * 0.06, uProgress * 2.5));
    vec2 warpOut = vUv + dir * (-tBlend * 0.095) + (swirl - 0.5) * tBlend * 0.045;
    vec2 warpIn = vUv + dir * ((1.0 - tBlend) * 0.085) + (swirl - 0.5) * (1.0 - tBlend) * 0.035;

    vec3 colA = vec3(0.0);
    vec3 colB = vec3(0.0);
    float localA = clamp(frac * 0.85 + 0.15, 0.0, 1.0);
    float localB = clamp(frac * 0.25, 0.0, 1.0);

    if (idx == 0) {
      colA = getSceneColor(0, frac, warpOut, viewAspect, parallax);
      colB = getSceneColor(1, localB, warpIn, viewAspect, parallax);
    } else if (idx == 1) {
      colA = getSceneColor(1, localA, warpOut, viewAspect, parallax);
      colB = getSceneColor(2, localB, warpIn, viewAspect, parallax);
    } else if (idx == 2) {
      colA = getSceneColor(2, localA, warpOut, viewAspect, parallax);
      colB = getSceneColor(3, localB, warpIn, viewAspect, parallax);
    } else if (idx == 3) {
      colA = getSceneColor(3, localA, warpOut, viewAspect, parallax);
      colB = getSceneColor(4, localB, warpIn, viewAspect, parallax);
    } else if (idx == 4) {
      colA = getSceneColor(4, localA, warpOut, viewAspect, parallax);
      colB = getSceneColor(5, localB, warpIn, viewAspect, parallax);
    } else {
      colA = getSceneColor(5, localA, warpOut, viewAspect, parallax);
      colB = getSceneColor(6, localB, warpIn, viewAspect, parallax);
    }

    // Organic feathered dissolve mask using FBM noise + gentle radial iris
    float maskEdge = smoothstep(0.0, 1.0, tBlend * 1.35 - swirl * 0.25 - dist * 0.12 + 0.1);
    vec3 col = mix(colA, colB, maskEdge);

    // Subtle warm caramel light-leak pulse right across transition seams
    float seamGlow = sin(tBlend * 3.14159) * (0.14 + 0.08 * smoothstep(0.6, 0.0, dist));
    vec3 leakColor = (idx == 0) ? vec3(0.42, 0.16, 0.10) : vec3(0.55, 0.33, 0.16);
    col += leakColor * seamGlow * (0.55 + 0.45 * swirl);

    // Live volumetric GLSL smoke rising organically during Roasting (progress ~0.55..0.82)
    float smokeWeight = smoothstep(0.50, 0.64, uProgress) * (1.0 - smoothstep(0.75, 0.87, uProgress));
    if (smokeWeight > 0.005) {
      vec2 sUv1 = vec2(vUv.x * 3.1 + sin(vUv.y * 2.5 + uTime * 0.28) * 0.18, vUv.y * 2.3 - uTime * 0.24);
      vec2 sUv2 = vec2(vUv.x * 5.2 - uTime * 0.08, vUv.y * 3.6 - uTime * 0.38);
      float s = fbm(sUv1) * 0.65 + fbm(sUv2) * 0.35;
      float vertMask = smoothstep(0.0, 0.45, vUv.y) * smoothstep(1.05, 0.2, vUv.y);
      float smokeAmt = smoothstep(0.32, 0.82, s) * vertMask * smokeWeight * 0.56;
      vec3 smokeCol = mix(vec3(0.84, 0.68, 0.50), vec3(0.95, 0.89, 0.81), smoothstep(0.15, 0.85, vUv.y));
      col = mix(col, smokeCol, smokeAmt);
    }

    // Delicate curling espresso steam wisps during final Extraction (progress ~0.85..1.0)
    float steamWeight = smoothstep(0.82, 0.94, uProgress);
    if (steamWeight > 0.005) {
      vec2 stUv = vec2(
        (vUv.x - 0.5) * 6.5 + sin(vUv.y * 6.0 - uTime * 0.9) * 0.42,
        vUv.y * 3.0 - uTime * 0.42
      );
      float steamN = fbm(stUv);
      float centerPlume = exp(-pow((vUv.x - 0.5) * 3.4, 2.0));
      float hMask = smoothstep(0.38, 0.62, vUv.y) * smoothstep(1.02, 0.64, vUv.y);
      float steamAmt = smoothstep(0.42, 0.84, steamN) * centerPlume * hMask * steamWeight * 0.34;
      col += vec3(0.95, 0.89, 0.80) * steamAmt;
    }

    // Atmospheric cinema vignette + edge darkening for crisp floating typography
    float vig = smoothstep(0.98, 0.24, length((vUv - 0.5) * vec2(1.18, 1.25)));
    col *= mix(0.42, 1.0, vig);

    // Subtle bottom & top scrims protecting minimal text & nav legibility
    float botScrim = smoothstep(0.36, 0.0, vUv.y) * 0.62;
    float topScrim = smoothstep(0.76, 1.0, vUv.y) * 0.46;
    col = mix(col, vec3(0.06, 0.032, 0.018), max(botScrim, topScrim));

    // Fine subtle analog film grain
    float grain = (hash(vUv * uResolution + fract(uTime) * 100.0) - 0.5) * 0.028;
    col = clamp(col + grain, 0.0, 1.0);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function seededRandom(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface CinemaQuadProps {
  progressRef: React.MutableRefObject<number>;
}

function CinemaQuad({ progressRef }: CinemaQuadProps) {
  const { size, pointer } = useThree();
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const smoothP = useRef(0);
  const smoothPtr = useRef(new THREE.Vector2(0, 0));

  const textures = useMemo(() => {
    const loader = new THREE.TextureLoader();
    return FILM_ASSETS.map((src) => {
      const tex = loader.load(src);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    });
  }, []);

  // Ambient dust motes / forest pollen / roasting embers
  const particleData = useMemo(() => {
    const rand = seededRandom(8241);
    const count = 110;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 2.4;
      positions[i * 3 + 1] = (rand() - 0.5) * 2.2;
      positions[i * 3 + 2] = 0.05;
      speeds[i] = 0.045 + rand() * 0.14;
      phases[i] = rand() * Math.PI * 2;
    }
    return { positions, speeds, phases, count };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTex0: { value: textures[0] },
      uTex1: { value: textures[1] },
      uTex2: { value: textures[2] },
      uTex3: { value: textures[3] },
      uTex4: { value: textures[4] },
      uTex5: { value: textures[5] },
      uTex6: { value: textures[6] },
      uAsp0: { value: new THREE.Vector2(1344, 756) },
      uAsp1: { value: new THREE.Vector2(1344, 756) },
      uAsp2: { value: new THREE.Vector2(1344, 756) },
      uAsp3: { value: new THREE.Vector2(1344, 756) },
      uAsp4: { value: new THREE.Vector2(1344, 756) },
      uAsp5: { value: new THREE.Vector2(1344, 756) },
      uAsp6: { value: new THREE.Vector2(1600, 1067) },
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(1440, 900) },
    }),
    [textures]
  );

  useEffect(() => {
    return () => {
      textures.forEach((t) => t.dispose());
    };
  }, [textures]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    smoothP.current = THREE.MathUtils.lerp(
      smoothP.current,
      progressRef.current,
      1 - Math.exp(-dt * 5.2)
    );
    smoothPtr.current.x = THREE.MathUtils.lerp(
      smoothPtr.current.x,
      pointer.x,
      1 - Math.exp(-dt * 3.8)
    );
    smoothPtr.current.y = THREE.MathUtils.lerp(
      smoothPtr.current.y,
      pointer.y,
      1 - Math.exp(-dt * 3.8)
    );

    if (matRef.current) {
      matRef.current.uniforms.uProgress.value = smoothP.current;
      matRef.current.uniforms.uTime.value = t;
      matRef.current.uniforms.uPointer.value.copy(smoothPtr.current);
      matRef.current.uniforms.uResolution.value.set(size.width, size.height);
    }

    // Dynamic ambient dust / ember / grind particles synchronized to current act
    if (particlesRef.current) {
      const p = smoothP.current;
      const isRoast = THREE.MathUtils.smoothstep(p, 0.56, 0.66) * (1 - THREE.MathUtils.smoothstep(p, 0.74, 0.84));
      const isGrind = THREE.MathUtils.smoothstep(p, 0.73, 0.80) * (1 - THREE.MathUtils.smoothstep(p, 0.86, 0.93));
      const dir = isGrind > 0.35 ? -1 : 1;

      const posAttr = particlesRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      for (let i = 0; i < particleData.count; i++) {
        let x = posAttr.getX(i);
        let y = posAttr.getY(i);
        const speed = particleData.speeds[i] * (1 + isRoast * 1.9 + isGrind * 2.6);
        y += dir * speed * dt;
        x += Math.sin(t * 0.6 + particleData.phases[i]) * 0.03 * dt;
        if (y > 1.15) y = -1.15;
        if (y < -1.15) y = 1.15;
        if (x > 1.25) x = -1.25;
        if (x < -1.25) x = 1.25;
        posAttr.setXYZ(i, x, y, 0.05);
      }
      posAttr.needsUpdate = true;

      const pMat = particlesRef.current.material as THREE.PointsMaterial;
      pMat.opacity = 0.24 + isRoast * 0.48 + isGrind * 0.26;
      if (isRoast > 0.3) {
        pMat.color.setHex(0xe89b52); // glowing roasting embers
      } else if (isGrind > 0.3) {
        pMat.color.setHex(0x8e5d3a); // coffee micro-fines
      } else {
        pMat.color.setHex(0xe6d3b2); // golden morning pollen / mist motes
      }
    }
  });

  return (
    <>
      <mesh frustumCulled={false}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={uniforms}
          depthTest={false}
          depthWrite={false}
        />
      </mesh>

      <points ref={particlesRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particleData.positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#e6d3b2"
          size={3.2}
          sizeAttenuation={false}
          transparent
          opacity={0.28}
          depthTest={false}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

interface CinemaEngineProps {
  progressRef: React.MutableRefObject<number>;
  onContextLost?: () => void;
}

export function CinemaEngine({
  progressRef,
  onContextLost,
}: CinemaEngineProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      orthographic
      camera={{ position: [0, 0, 1], zoom: 1, near: 0.1, far: 10 }}
      gl={{
        antialias: false,
        powerPreference: "high-performance",
        alpha: false,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onContextLost?.();
        });
      }}
      className="h-full w-full block"
    >
      <CinemaQuad progressRef={progressRef} />
    </Canvas>
  );
}
