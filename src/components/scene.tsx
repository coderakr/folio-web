"use client";
import { Suspense, useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";

function Screen({
  source,
  personalize = false,
}: {
  source: string;
  personalize?: boolean;
}) {
  const [texture, alternate] = useTexture([
    source,
    "/screenshots/library-v2.webp",
  ]);
  const overlay = useRef<THREE.MeshBasicMaterial>(null);
  texture.colorSpace = alternate.colorSpace = THREE.SRGBColorSpace;
  useFrame(({ clock }) => {
    if (overlay.current)
      overlay.current.opacity = personalize
        ? (Math.sin(clock.elapsedTime * 0.55) + 1) * 0.5
        : 0;
  });
  return (
    <>
      <mesh position={[0, 0, 0.191]}>
        <planeGeometry args={[2.28, 4.053]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.193]}>
        <planeGeometry args={[2.28, 4.053]} />
        <meshBasicMaterial
          ref={overlay}
          map={alternate}
          transparent
          opacity={0}
          toneMapped={false}
        />
      </mesh>
    </>
  );
}
function Phone({
  source,
  personalize = false,
}: {
  source: string;
  personalize?: boolean;
}) {
  return (
    <group>
      <RoundedBox args={[2.51, 4.53, 0.29]} radius={0.22} smoothness={5}>
        <meshStandardMaterial
          color="#656773"
          metalness={0.95}
          roughness={0.24}
        />
      </RoundedBox>
      <RoundedBox
        args={[2.43, 4.44, 0.08]}
        radius={0.19}
        smoothness={5}
        position={[0, 0, 0.145]}
      >
        <meshStandardMaterial
          color="#090b0c"
          metalness={0.45}
          roughness={0.15}
        />
      </RoundedBox>
      <Screen source={source} personalize={personalize} />
      <mesh position={[0, 2.115, 0.198]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.023, 0.3, 4, 8]} />
        <meshStandardMaterial color="#26272b" />
      </mesh>
      <RoundedBox
        args={[0.045, 0.48, 0.07]}
        radius={0.02}
        position={[1.267, 0.65, 0]}
      >
        <meshStandardMaterial color="#868795" metalness={1} roughness={0.2} />
      </RoundedBox>
      <RoundedBox
        args={[0.045, 0.7, 0.07]}
        radius={0.02}
        position={[-1.267, 0.6, 0]}
      >
        <meshStandardMaterial color="#868795" metalness={1} roughness={0.2} />
      </RoundedBox>
    </group>
  );
}
function Paper({
  position,
  rotation,
  color = "#e4e1ed",
  scale = 1,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  color?: string;
  scale?: number;
}) {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(0.95, 1.3, 16, 16);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 3) * 0.12);
    geo.computeVertexNormals();
    return geo;
  }, []);
  return (
    <Float speed={1.25} rotationIntensity={0.22} floatIntensity={0.5}>
      <group position={position} rotation={rotation} scale={scale}>
        <mesh geometry={geometry}>
          <meshStandardMaterial
            color={color}
            roughness={0.6}
            side={THREE.DoubleSide}
          />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[-0.03, 0.25 - i * 0.14, 0.085]}>
            <planeGeometry
              args={[i === 0 ? 0.43 : 0.64, i === 0 ? 0.055 : 0.018]}
            />
            <meshBasicMaterial color="#85849b" side={THREE.DoubleSide} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}
function Folder({
  position,
  color,
}: {
  position: [number, number, number];
  color: string;
}) {
  return (
    <group position={position} rotation={[-0.15, -0.25, -0.08]}>
      <RoundedBox args={[1.03, 0.72, 0.08]} radius={0.05}>
        <meshStandardMaterial color={color} metalness={0.35} roughness={0.3} />
      </RoundedBox>
      <RoundedBox
        args={[0.4, 0.16, 0.07]}
        radius={0.03}
        position={[-0.27, 0.38, 0]}
      >
        <meshStandardMaterial color={color} />
      </RoundedBox>
      <RoundedBox
        args={[0.96, 0.59, 0.04]}
        radius={0.035}
        position={[0, -0.03, 0.1]}
        rotation={[-0.18, 0, 0]}
      >
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.8}
          metalness={0.35}
          roughness={0.2}
        />
      </RoundedBox>
    </group>
  );
}
function Composition({
  stage = -1,
  compact = false,
  progressRef,
  onReady,
}: {
  stage?: number;
  compact?: boolean;
  progressRef?: RefObject<number>;
  onReady?: () => void;
}) {
  const group = useRef<THREE.Group>(null);
  const annotation = useRef<THREE.Group>(null);
  const folders = useRef<THREE.Group>(null);
  const documents = useRef<THREE.Group>(null);
  useEffect(() => {
    onReady?.();
  }, [onReady]);
  const page = useRef<THREE.Group>(null);
  const source =
    stage === 1 || stage === 2
      ? "/screenshots/reader.webp"
      : stage === 0
        ? "/screenshots/home.webp"
        : "/screenshots/dark-library.webp";
  useFrame(({ pointer, clock, camera }) => {
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      10 - (progressRef?.current ?? 0) * 0.7,
      0.025,
    );
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        -0.2 + pointer.x * 0.18 + Math.max(stage, 0) * 0.07,
        0.035,
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        0.08 - pointer.y * 0.08,
        0.035,
      );
      group.current.position.y = Math.sin(clock.elapsedTime * 0.65) * 0.09;
    }
    if (folders.current)
      folders.current.scale.setScalar(
        THREE.MathUtils.lerp(
          folders.current.scale.x,
          stage === 0 ? 1 : 0,
          0.055,
        ),
      );
    if (documents.current)
      documents.current.scale.setScalar(
        THREE.MathUtils.lerp(
          documents.current.scale.x,
          stage === 0 ? 0 : 1,
          0.055,
        ),
      );
    if (page.current)
      page.current.rotation.y =
        stage === 1 ? Math.sin(clock.elapsedTime * 0.7) * 0.7 : 0.15;
    if (annotation.current)
      annotation.current.scale.x = THREE.MathUtils.lerp(
        annotation.current.scale.x,
        stage === 2 ? 1 : 0,
        0.045,
      );
  });
  return (
    <group ref={group} rotation={[0.08, -0.2, -0.1]} scale={compact ? 0.83 : 1}>
      <Phone source={source} personalize={stage === 3} />
      {compact && (
        <>
          <Paper
            position={[-1.75, 0.7, -0.4]}
            rotation={[0.15, 0.4, -0.3]}
            scale={0.8}
          />
          <Paper
            position={[1.5, -1.1, -0.6]}
            rotation={[-0.2, -0.2, 0.25]}
            scale={0.65}
          />
        </>
      )}
      {!compact && (
        <>
          <group ref={folders} scale={0}>
            <Folder position={[-2, 0.55, 0.1]} color="#8a8cb7" />
            <Folder position={[1.85, -0.65, 0.3]} color="#6f738e" />
            <Folder position={[1.9, 1.5, -0.6]} color="#b8afd6" />
          </group>
          <group ref={documents} scale={1}>
            <Paper
              position={[-2.05, 1.18, -0.15]}
              rotation={[0.2, 0.32, -0.34]}
              scale={1.1}
            />
            <group ref={page} position={[1.6, -0.5, 0.45]}>
              <Paper
                position={[0.4, 0, 0]}
                rotation={[0.25, -0.25, 0.25]}
                color="#c7c6e4"
                scale={1.05}
              />
            </group>
            <Paper
              position={[1.65, 1.9, -1.3]}
              rotation={[-0.3, -0.35, 0.35]}
              scale={0.65}
            />
          </group>
          <group position={[-1.8, -1.85, -0.3]} rotation={[0.4, 0.2, -0.3]}>
            {[0, 1, 2].map((i) => (
              <RoundedBox
                key={i}
                args={[1.16, 0.13, 0.85]}
                radius={0.035}
                position={[i * 0.025, i * 0.16, 0]}
              >
                <meshStandardMaterial
                  color={["#6e6c99", "#cecadc", "#9994b6"][i]}
                  roughness={0.55}
                />
              </RoundedBox>
            ))}
          </group>
          {
            <group
              ref={annotation}
              scale={[0, 1, 1]}
              position={[1.4, 0.4, 0.7]}
              rotation={[0, 0, 0.1]}
            >
              {[0, 1, 2].map((i) => (
                <mesh key={i} position={[0, -i * 0.2, 0]}>
                  <planeGeometry args={[1, 0.11]} />
                  <meshBasicMaterial
                    color="#bca7fa"
                    transparent
                    opacity={0.6}
                  />
                </mesh>
              ))}
            </group>
          }
          <mesh position={[-1.6, 2.1, -0.3]} rotation={[0, 0.4, -0.3]}>
            <boxGeometry args={[0.24, 0.53, 0.045]} />
            <meshStandardMaterial
              color="#a78bfa"
              metalness={0.45}
              roughness={0.3}
            />
          </mesh>
          {Array.from({ length: 16 }, (_, i) => (
            <mesh
              key={i}
              position={[
                Math.sin(i * 2.4) * 3.3,
                Math.cos(i * 1.7) * 2.9,
                -1 - Math.abs(Math.sin(i)) * 2,
              ]}
            >
              <sphereGeometry args={[0.012 + (i % 3) * 0.005, 8, 8]} />
              <meshBasicMaterial color="#a7a4d2" />
            </mesh>
          ))}
        </>
      )}
    </group>
  );
}
export default function Scene({
  stage,
  compact,
  active = true,
  onReady,
  onUnavailable,
  progressRef,
}: {
  stage?: number;
  compact?: boolean;
  active?: boolean;
  onReady?: () => void;
  onUnavailable?: () => void;
  progressRef?: RefObject<number>;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 10], fov: 37 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          "webglcontextlost",
          () => onUnavailable?.(),
          { once: true },
        );
      }}
    >
      <ambientLight intensity={1.8} />
      <directionalLight position={[2, 4, 5]} intensity={4} color="#f5f0ff" />
      <directionalLight position={[-4, 0, 2]} intensity={3} color="#818cf8" />
      <pointLight position={[0, -4, 3]} intensity={12} color="#a78bfa" />
      <Suspense fallback={null}>
        <Composition
          stage={stage}
          compact={compact}
          progressRef={progressRef}
          onReady={onReady}
        />
      </Suspense>
    </Canvas>
  );
}
