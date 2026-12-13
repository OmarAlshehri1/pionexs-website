import { sceneProfile, sceneProfiles, type SceneProfile } from './profiles';
import { createRoot, extend, useFrame, useThree } from '@react-three/fiber';
import type { RootStore } from '@react-three/fiber';
import { Component, useRef } from 'react';
import type { ReactNode } from 'react';
import {
  ACESFilmicToneMapping,
  Color,
  DataTexture,
  DirectionalLight,
  Group,
  HemisphereLight,
  LinearFilter,
  RepeatWrapping,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  OrthographicCamera,
  PlaneGeometry,
  PMREMGenerator,
  RGBAFormat,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import type { WebGLRenderTarget } from 'three';
import { extrudeSymbol, symbolShapes } from './geometry';
import { subscribeScroll } from '@/motion/scroll';
import { sculptureChoreography, type ChoreographyConcept } from '@/motion/system';
import { autonomousPose, type IdleDirection } from './autonomous';
import { motionPaused, subscribeMotionPreference } from './motion-preference';
import { dampPose, introductoryPose } from './quality';
import { materialDirections, sculpturePalette } from './art-direction';
import type { SceneReview } from './art-direction';

extend({ Group, Mesh, HemisphereLight, DirectionalLight });

class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

type Controls = {
  x: number;
  y: number;
  scroll: number;
  mobile: boolean;
  front: boolean;
  active: boolean;
  concept: ChoreographyConcept;
  journey: boolean;
  profile: SceneProfile;
  selection: number;
  paused: boolean;
  elapsed: number;
  fps: number;
  low: boolean;
  idle: IdleDirection;
};

function brushedTexture(ceramic: boolean, low: boolean) {
  const size = low ? 64 : 128;
  const data = new Uint8Array(size * size * 4);
  let seed = 47;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let y = 0; y < size; y++) {
    const grain = random();
    for (let x = 0; x < size; x++) {
      const value = Math.round(
        128 + (ceramic ? random() - 0.5 : grain - 0.5 + random() * 0.12) * 24,
      );
      const i = (y * size + x) * 4;
      data[i] = data[i + 1] = data[i + 2] = value;
      data[i + 3] = 255;
    }
  }
  const texture = new DataTexture(data, size, size, RGBAFormat);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.magFilter = texture.minFilter = LinearFilter;
  texture.repeat.set(2, 12);
  texture.needsUpdate = true;
  return texture;
}

/** Procedural photographic softboxes; no downloaded HDR, stock image or baked proprietary light rig. */
function studioEnvironment(renderer: WebGLRenderer, low: boolean) {
  const studio = new Scene();
  studio.background = new Color(sculpturePalette.forest).multiplyScalar(0.16);
  const panels = [
    { position: [-3, 4, 4], size: [3, 6], power: 5.5 },
    { position: [4, 1, 2], size: [1.3, 5], power: 3 },
    { position: [0, 5, -3], size: [4, 2], power: 7 },
  ];
  for (const panel of panels) {
    const mesh = new Mesh(
      new PlaneGeometry(...(panel.size as [number, number])),
      new MeshBasicMaterial({
        color: new Color(sculpturePalette.paper).multiplyScalar(panel.power),
      }),
    );
    mesh.position.fromArray(panel.position);
    mesh.lookAt(0, 0, 0);
    studio.add(mesh);
  }
  const pmrem = new PMREMGenerator(renderer);
  const target = pmrem.fromScene(studio, 0.04, 0.1, 30, { size: low ? 64 : 128 });
  pmrem.dispose();
  studio.traverse((object) => {
    if (object instanceof Mesh) {
      object.geometry.dispose();
      (object.material as MeshBasicMaterial).dispose();
    }
  });
  return target;
}

function shadowTexture() {
  const size = 64,
    data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const radius = Math.hypot((x - 31.5) / 31.5, (y - 31.5) / 31.5);
      data[(y * size + x) * 4 + 3] = Math.round(Math.pow(Math.max(0, 1 - radius), 2.4) * 180);
    }
  const texture = new DataTexture(data, size, size, RGBAFormat);
  texture.needsUpdate = true;
  return texture;
}

function Sculpture({
  mesh,
  controls,
  report,
  ready,
  lighting,
}: {
  mesh: Mesh;
  controls: Controls;
  report: (data: {
    pose: string;
    idlePose: string;
    lightPose: string;
    pointer: string;
    scrollPose: string;
    frames: number;
    triangles: number;
    calls: number;
    lowered: boolean;
  }) => void;
  ready: () => void;
  lighting: string;
}) {
  const group = useRef<Group>(null);
  const keyLight = useRef<DirectionalLight>(null);
  const fillLight = useRef<DirectionalLight>(null);
  const rimLight = useRef<DirectionalLight>(null);
  const { invalidate, gl, setDpr } = useThree();
  const samples = useRef({ slow: 0, frames: 0, lowered: false });
  useFrame((_, delta) => {
    if (!group.current || !controls.active) return;
    const base = introductoryPose(controls.x, controls.y, 0, controls.mobile);
    const choreography = sculptureChoreography(controls.scroll, controls.mobile, controls.concept);
    const travel = Math.sin(controls.scroll * Math.PI * 5);
    const journey = controls.journey;
    const profile = sceneProfiles[controls.profile];
    const idle = journey
      ? autonomousPose(controls.elapsed, controls.idle, controls.low)
      : autonomousPose(0);
    const target = controls.front
      ? { x: 0, y: 0, z: 0, offsetY: 0, scale: 1 }
      : {
          x: base.x + choreography.x + idle.x + profile.pitch,
          y:
            base.y +
            choreography.y +
            (journey ? travel * 0.17 : 0) +
            idle.y +
            (profile.yaw + controls.selection * profile.selectionYaw),
          z:
            base.z +
            choreography.z +
            (journey ? Math.sin(controls.scroll * Math.PI * 4) * 0.025 : 0) +
            idle.z,
          offsetY: journey ? idle.offsetY : choreography.offsetY,
          scale: journey ? 1 - Math.sin(controls.scroll * Math.PI * 3) * 0.035 : choreography.scale,
        };
    const rotation = group.current.rotation;
    group.current.position.x = dampPose(group.current.position.x, idle.offsetX, delta);
    if (journey && ['studio', 'silk'].includes(lighting)) {
      const phase = controls.elapsed * 0.45;
      if (keyLight.current) {
        keyLight.current.position.x = -3 + Math.sin(phase) * 0.6;
        keyLight.current.intensity =
          (lighting === 'silk' ? 1.35 : 1.85) + Math.sin(phase * 0.7) * 0.09;
      }
      if (fillLight.current)
        fillLight.current.intensity =
          (lighting === 'silk' ? 0.8 : 0.6) + Math.sin(phase * 0.8) * 0.035;
      if (rimLight.current) {
        rimLight.current.position.x = 2 + Math.sin(phase * 0.6) * 0.4;
        rimLight.current.intensity =
          (lighting === 'silk' ? 1.25 : 1.65) + Math.sin(phase * 0.55) * 0.06;
      }
    }
    rotation.x = dampPose(rotation.x, target.x, delta);
    rotation.y = dampPose(rotation.y, target.y, delta);
    rotation.z = dampPose(rotation.z, target.z, delta);
    group.current.position.y = dampPose(group.current.position.y, target.offsetY, delta);
    group.current.scale.setScalar(dampPose(group.current.scale.x, target.scale, delta));
    const error =
      Math.abs(rotation.x - target.x) +
      Math.abs(rotation.y - target.y) +
      Math.abs(rotation.z - target.z) +
      Math.abs(group.current.position.y - target.offsetY) +
      Math.abs(group.current.scale.x - target.scale) +
      Math.abs(group.current.position.x - idle.offsetX);
    if (error > 0.0003 && (!journey || controls.paused)) invalidate();
    report({
      pose: `${rotation.x.toFixed(4)},${rotation.y.toFixed(4)}`,
      idlePose: `${idle.offsetX.toFixed(4)},${idle.offsetY.toFixed(4)},${idle.y.toFixed(4)}`,
      lightPose: `${keyLight.current?.position.x.toFixed(4)},${keyLight.current?.intensity.toFixed(4)}`,
      pointer: `${controls.x.toFixed(3)},${controls.y.toFixed(3)}`,
      scrollPose: controls.scroll.toFixed(5),
      frames: ++samples.current.frames,
      triangles: gl.info.render.triangles,
      calls: gl.info.render.calls,
      lowered: samples.current.lowered,
    });
    // Downgrade once after sustained slow moving frames, never upgrade/restart an idle loop.
    if (delta > (controls.journey && !controls.paused ? 1.8 / controls.fps : 0.045) && delta < 0.25)
      samples.current.slow++;
    if (samples.current.slow > 18 && !samples.current.lowered) {
      samples.current.lowered = true;
      setDpr(1);
    }
  });
  return (
    <>
      <hemisphereLight args={[sculpturePalette.paper, sculpturePalette.forest, 0.65]} />
      <directionalLight
        ref={keyLight}
        position={lighting === 'raking' ? [-5, 1, 2] : [-3, 5, 5]}
        color={sculpturePalette.paper}
        intensity={lighting === 'soft' ? 1.1 : 2.1}
      />
      <directionalLight
        ref={fillLight}
        position={[4, 0, 3]}
        color={sculpturePalette.sand}
        intensity={lighting === 'soft' ? 1.2 : 0.5}
      />
      <directionalLight
        ref={rimLight}
        position={[2, 4, -3]}
        color={sculpturePalette.paper}
        intensity={lighting === 'raking' ? 3 : 1.6}
      />
      <group ref={group} rotation={controls.front ? [0, 0, 0] : [0.055, -0.26, -0.025]}>
        <primitive object={mesh} onAfterRender={ready} />
      </group>
    </>
  );
}

export async function mountSculpture(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  quality: { low: boolean; dpr: number },
  review: SceneReview = {},
) {
  const viewport = canvas.parentElement!;
  const stage = viewport.closest<HTMLElement>('.brand-presentation')!;
  // R3F calls setSize without updateStyle=false. CSS owns dimensions under style-src-attr none.
  const renderer = new WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  // WebGLRenderer installs setSize as an instance function, so a prototype override
  // would be shadowed. Wrap the actual instance method and prohibit CSS writes.
  const releaseContext = renderer.forceContextLoss.bind(renderer);
  let contextReleased = false;
  renderer.forceContextLoss = () => {
    if (contextReleased || context.isContextLost()) return;
    contextReleased = true;
    releaseContext();
  };
  const resizeDrawingBuffer = renderer.setSize.bind(renderer);
  renderer.setSize = (width, height) => resizeDrawingBuffer(width, height, false);
  renderer.setClearColor(0, 0);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const root = createRoot(canvas);
  const scene = new Scene();
  let store: RootStore | undefined;
  let environment: WebGLRenderTarget | undefined;
  let closed = false;
  let visible = true;
  let readyFrame = 0;
  const abort = new AbortController();
  const geometries: { dispose: () => void }[] = [];
  const controls: Controls = {
    x: 0,
    y: 0,
    scroll: 0,
    mobile: false,
    front: review.front ?? false,
    active: true,
    journey: sceneProfiles[sceneProfile(stage.dataset.sceneProfile)].ambient,
    profile: sceneProfile(stage.dataset.sceneProfile),
    selection: 0,
    paused: motionPaused(),
    elapsed: 0,
    fps: quality.low ? 18 : 24,
    low: quality.low,
    idle: review.idle ?? 'suspended',
    concept:
      stage.closest<HTMLElement>('[data-choreography]')?.dataset.choreography === 'recede'
        ? 'recede'
        : 'threshold',
  };
  let ambientTimer: ReturnType<typeof setTimeout> | undefined;
  let ambientStamp = performance.now();
  const scheduleAmbient = () => {
    if (ambientTimer) clearTimeout(ambientTimer);
    ambientTimer = undefined;
    if (!controls.journey || controls.paused || !controls.active || controls.front) return;
    ambientStamp = performance.now();
    ambientTimer = setTimeout(() => {
      const now = performance.now();
      controls.elapsed += Math.min(0.12, (now - ambientStamp) / 1000);
      store?.getState().invalidate();
      canvas.dataset.cadence = String(controls.fps);
      scheduleAmbient();
    }, 1000 / controls.fps);
  };
  const preference = () => {
    controls.paused = motionPaused();
    scheduleAmbient();
    if (controls.active) store?.getState().invalidate();
  };
  const unsubscribePreference = subscribeMotionPreference(preference);
  const active = () => {
    controls.active = visible && !document.hidden && !closed;
    scheduleAmbient();
    if (store) {
      store.getState().setFrameloop(controls.active ? 'demand' : 'never');
      if (controls.active) {
        scroll();
        store.getState().invalidate();
      }
    }
  };
  const fail = () => {
    stage.dataset.scene = 'failed';
    cleanup();
  };
  const lost = (event: Event) => {
    event.preventDefault();
    fail();
  };
  const resize = new ResizeObserver(() => {
    void configure().catch(fail);
  });
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    active();
  });
  const wake = () => {
    if (controls.active) store?.getState().invalidate();
  };
  const selectPractice = (event: Event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || !input.name.startsWith('practice-explorer')) return;
    controls.selection = Number(input.value);
    wake();
  };
  let pointerClientX = Number.NaN;
  let pointerClientY = Number.NaN;
  const pointer = (event: PointerEvent) => {
    if (
      !controls.active ||
      controls.profile === 'legal' ||
      event.pointerType !== 'mouse' ||
      controls.mobile
    )
      return;
    // WebKit can send pointermove after scroll with unchanged viewport coordinates.
    // Preserve the last intentional pointer input while the scroll layer moves the object.
    if (event.clientX === pointerClientX && event.clientY === pointerClientY) return;
    pointerClientX = event.clientX;
    pointerClientY = event.clientY;
    const rect = stage.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      leave();
      return;
    }
    controls.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    controls.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    wake();
  };
  const leave = () => {
    if (controls.x === 0 && controls.y === 0) return;
    controls.x = controls.y = 0;
    wake();
  };
  let heroTop = 0,
    heroHeight = 1;
  const measureHero = () => {
    const rect = (stage.closest('.hero-opening') ?? stage).getBoundingClientRect();
    heroTop = rect.top + scrollY;
    heroHeight = rect.height;
  };
  const scroll = () => {
    if (!controls.active) return;
    controls.scroll =
      controls.profile === 'legal'
        ? 0
        : stage.closest('.home-journey')
          ? Number(stage.dataset.journeyProgress ?? 0)
          : Math.max(0, Math.min(1, (scrollY - heroTop) / (heroHeight * 0.8)));
    wake();
  };
  const journeyUpdate = () => {
    const next = Number(stage.dataset.journeyProgress ?? 0);
    const changed = Math.abs(next - controls.scroll) > 0.0001;
    controls.scroll = next;
    if (changed && controls.active && controls.paused) wake();
  };
  let unsubscribeScroll = () => {};
  const heroResize = new ResizeObserver(measureHero);
  async function configure() {
    if (closed) return;
    const width = stage.offsetWidth;
    const height = stage.offsetHeight;
    controls.mobile = matchMedia('(max-width: 767px), (pointer: coarse)').matches;
    const aspect = width / Math.max(height, 1);
    const distance = controls.mobile ? 7.7 : 8.5;
    const camera = review.orthographic
      ? new OrthographicCamera(-2.25 * aspect, 2.25 * aspect, 2.25, -2.25, 0.1, 40)
      : new PerspectiveCamera(controls.mobile ? 33 : 30, aspect, 0.1, 40);
    // Extend the single drawing surface below the stage without moving the canvas in CSS.
    // Off-axis framing preserves the approved original viewport/FOV/resting projection.
    const drawingHeight = viewport.offsetHeight;
    if (camera instanceof PerspectiveCamera && drawingHeight > height)
      camera.setViewOffset(width, height, 0, 0, width, drawingHeight);
    (camera as typeof camera & { manual: boolean }).manual = true;
    camera.position.set(
      0,
      review.front ? 0 : 0.08,
      Math.max(distance, 3.35 / (2 * Math.tan((30 * Math.PI) / 360) * aspect)),
    );
    camera.lookAt(new Vector3(0, 0, 0));
    await root.configure({
      gl: renderer,
      scene,
      camera,
      size: { width, height: drawingHeight, top: 0, left: 0 },
      dpr: quality.dpr,
      frameloop: controls.active ? 'demand' : 'never',
    });
    wake();
  }
  function cleanup() {
    if (closed) return;
    closed = true;
    abort.abort();
    if (ambientTimer) clearTimeout(ambientTimer);
    unsubscribePreference();
    cancelAnimationFrame(readyFrame);
    resize.disconnect();
    visibility.disconnect();
    canvas.removeEventListener('webglcontextlost', lost);
    document.removeEventListener('change', selectPractice);
    document.removeEventListener('pointermove', pointer);
    stage.removeEventListener('pointerleave', leave);
    stage.removeEventListener('brandjourneyupdate', journeyUpdate);
    unsubscribeScroll();
    heroResize.disconnect();
    document.removeEventListener('visibilitychange', active);
    store?.getState().setFrameloop('never');
    root.unmount();
    environment?.dispose();
    geometries.forEach((resource) => resource.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
  }
  try {
    canvas.addEventListener('webglcontextlost', lost);
    renderer.debug.onShaderError = fail;
    const response = await fetch('/brand/symbol.svg', { signal: abort.signal });
    if (!response.ok) throw new Error('Symbol unavailable');
    performance.mark('brand-geometry-start');
    const geometry = extrudeSymbol(
      symbolShapes(await response.text()),
      review.bevel,
      review.depth,
      quality.low,
    );
    performance.mark('brand-geometry-end');
    performance.measure('brand-geometry', 'brand-geometry-start', 'brand-geometry-end');
    geometries.push(geometry);
    const direction = materialDirections[review.material ?? 'champagne'];
    const grain = brushedTexture(review.material === 'ceramic', quality.low);
    geometries.push(grain);
    const surface = new MeshPhysicalMaterial({
      color: sculpturePalette.sand,
      metalness: direction.metalness,
      roughness: direction.roughness,
      bumpMap: grain,
      bumpScale: direction.bumpScale,
      envMapIntensity: direction.environment,
      anisotropy: quality.low || review.material === 'ceramic' ? 0 : 0.22,
      anisotropyRotation: Math.PI / 2,
      clearcoat: quality.low ? 0 : 0.08,
      clearcoatRoughness: 0.55,
    });
    const edge = surface.clone();
    edge.roughness += 0.08;
    edge.color.multiplyScalar(0.87);
    geometries.push(surface, edge);
    const silhouette = new MeshBasicMaterial({ color: '#ffffff', toneMapped: false });
    geometries.push(silhouette);
    const mesh = new Mesh(geometry, review.silhouette ? [silhouette, silhouette] : [surface, edge]);
    // Separate geometry and environment preparation so input can run between tasks.
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
    if (closed) return cleanup;
    performance.mark('brand-environment-start');
    environment = studioEnvironment(renderer, quality.low);
    performance.measure('brand-environment', 'brand-environment-start');
    scene.environment = environment.texture;
    const shadow = shadowTexture();
    const floorGeometry = new PlaneGeometry(4.4, 2.2);
    const floorMaterial = new MeshBasicMaterial({
      map: shadow,
      transparent: true,
      depthWrite: false,
      opacity: 0.6,
    });
    const floor = new Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0.05, -1.84, 0);
    if (!review.silhouette) scene.add(floor);
    geometries.push(shadow, floorGeometry, floorMaterial);
    await configure();
    if (closed) return cleanup;
    const ready = () => {
      if (stage.dataset.scene === 'ready' || readyFrame || closed) return;
      readyFrame = requestAnimationFrame(() => {
        if (!closed) {
          stage.dataset.scene = 'ready';
          performance.mark('brand-scene-ready');
          canvas.dataset.triangles = String(renderer.info.render.triangles);
          canvas.dataset.calls = String(renderer.info.render.calls);
          canvas.dataset.gpuGeometries = String(renderer.info.memory.geometries);
          canvas.dataset.gpuTextures = String(renderer.info.memory.textures);
          canvas.dataset.gpuPrograms = String(renderer.info.programs?.length ?? 0);
          canvas.dataset.parallelShaders = String(
            renderer.extensions.has('KHR_parallel_shader_compile'),
          );
        }
      });
    };
    store = root.render(
      <SceneBoundary onFailure={fail}>
        <Sculpture
          mesh={mesh}
          controls={controls}
          report={(data) => {
            canvas.dataset.pose = data.pose;
            canvas.dataset.idlePose = data.idlePose;
            canvas.dataset.lightPose = data.lightPose;
            canvas.dataset.pointer = data.pointer;
            canvas.dataset.scrollPose = data.scrollPose;
            canvas.dataset.frames = String(data.frames);
            canvas.dataset.triangles = String(data.triangles);
            canvas.dataset.calls = String(data.calls);
            if (data.lowered) controls.fps = controls.low ? 12 : 18;
            if (data.lowered) canvas.dataset.quality = 'adaptive-low';
          }}
          ready={ready}
          lighting={review.lighting ?? (controls.journey ? 'studio' : 'gallery')}
        />
      </SceneBoundary>,
    );
    canvas.dataset.quality = quality.low ? 'low' : 'high';
    resize.observe(stage);
    resize.observe(viewport);
    visibility.observe(viewport);
    document.addEventListener('change', selectPractice);
    document.addEventListener('pointermove', pointer, { passive: true });
    stage.addEventListener('pointerleave', leave, { passive: true });
    if (stage.closest('.home-journey')) stage.addEventListener('brandjourneyupdate', journeyUpdate);
    measureHero();
    heroResize.observe(stage.closest('.hero-opening') ?? stage);
    unsubscribeScroll = subscribeScroll(scroll);
    document.addEventListener('visibilitychange', active);
    scroll();
    active();
    return cleanup;
  } catch (error) {
    cleanup();
    throw error;
  }
}
