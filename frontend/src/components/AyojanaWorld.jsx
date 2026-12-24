
import { Canvas, useFrame } from "@react-three/fiber";
import { Cloud, OrbitControls } from "@react-three/drei";
import { useRef } from "react";

const mountainData = [
  [-9, 2, -12, 5, 10],
  [-6, 2, -14, 5, 11],
  [-2, 2, -13, 5, 8],
  [3, 2, -15, 6, 12],
  [8, 2, -13, 5, 10],
  [12, 2, -15, 5, 11],
];

function Mountains() {
  return (
    <group>
      {mountainData.map(([x, y, z, radius, height], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh position={[0, height / 2, 0]}>
            <coneGeometry args={[radius, height, 7]} />
            <meshStandardMaterial
              color={i % 2 ? "#526b68" : "#405c57"}
              roughness={1}
            />
          </mesh>
          <mesh position={[0, height * 0.65, 0.05]}>
            <coneGeometry args={[radius * 0.48, height * 0.35, 7]} />
            <meshStandardMaterial color="#87958a" roughness={1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Tree({ position, scale = 1, color = "#244b35" }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.12, 0.23, 2, 8]} />
        <meshStandardMaterial color="#49382b" roughness={1} />
      </mesh>

      {[1.7, 2.35, 2.9].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <coneGeometry args={[1.05 - i * 0.16, 1.7, 9]} />
          <meshStandardMaterial
            color={color}
            roughness={1}
          />
        </mesh>
      ))}
    </group>
  );
}

function Forest() {
  const trees = [
    [-10, -0.5, -5, 1.7],
    [-8, -0.5, -7, 1.3],
    [-6.5, -0.5, -4, 1.1],
    [9, -0.5, -6, 1.6],
    [11, -0.5, -4, 1.8],
    [7.5, -0.5, -8, 1.1],
    [-12, -0.5, 1, 2],
    [12, -0.5, 1, 2],
  ];

  return (
    <group>
      {trees.map(([x, y, z, scale], i) => (
        <Tree
          key={i}
          position={[x, y, z]}
          scale={scale}
          color={i % 2 ? "#31563b" : "#244b35"}
        />
      ))}

      {/* Foreground tree canopy */}
      {[-8, -6, -4, -2].map((x, i) => (
        <mesh
          key={i}
          position={[x, 7 - (i % 2), -1]}
          scale={[1.8, 1.2, 1.3]}
        >
          <sphereGeometry args={[1, 12, 10]} />
          <meshStandardMaterial color="#23432d" roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

function Waterfall() {
  const water = useRef();

  useFrame(({ clock }) => {
    if (water.current) {
      water.current.material.opacity =
        0.65 + Math.sin(clock.elapsedTime * 2) * 0.08;
    }
  });

  return (
    <group position={[-5.5, 1.2, -8]}>
      {/* Rock behind waterfall */}
      <mesh position={[0, 1.2, -0.3]}>
        <boxGeometry args={[2.8, 5.5, 1.3]} />
        <meshStandardMaterial color="#53665c" roughness={1} />
      </mesh>

      {/* Waterfall */}
      <mesh ref={water} position={[0, 0.8, 0.42]}>
        <planeGeometry args={[1.5, 4.5, 12, 20]} />
        <meshStandardMaterial
          color="#91d5db"
          transparent
          opacity={0.7}
          roughness={0.15}
          metalness={0.2}
        />
      </mesh>

      {/* Water at the bottom */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.7, 0.5]}
      >
        <circleGeometry args={[1.7, 32]} />
        <meshStandardMaterial
          color="#63aeb4"
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
}

function River() {
  const river = useRef();

  useFrame(({ clock }) => {
    if (river.current) {
      river.current.material.emissiveIntensity =
        0.12 + Math.sin(clock.elapsedTime * 1.5) * 0.04;
    }
  });

  return (
    <group>
      <mesh
        ref={river}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.78, -1.8]}
      >
        <planeGeometry args={[5, 13, 32, 32]} />
        <meshStandardMaterial
          color="#397e86"
          roughness={0.18}
          metalness={0.3}
          emissive="#174b50"
          emissiveIntensity={0.15}
        />
      </mesh>
    </group>
  );
}

function Pavilion() {
  return (
    <group position={[1.5, -0.15, -7]}>
      {/* Floor */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[5.5, 0.3, 4]} />
        <meshStandardMaterial color="#94704c" roughness={0.8} />
      </mesh>

      {/* Main roof */}
      <mesh position={[0, 3.1, 0]}>
        <coneGeometry args={[4, 1.7, 4]} />
        <meshStandardMaterial color="#59423b" roughness={0.9} />
      </mesh>

      {/* Roof base */}
      <mesh position={[0, 2.45, 0]}>
        <boxGeometry args={[5.5, 0.2, 4.1]} />
        <meshStandardMaterial color="#76513a" />
      </mesh>

      {/* Wooden pillars */}
      {[-2.25, 2.25].map((x) =>
        [-1.5, 1.5].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 1.3, z]}>
            <cylinderGeometry args={[0.11, 0.15, 2.5, 12]} />
            <meshStandardMaterial color="#a77b4f" />
          </mesh>
        ))
      )}

      {/* Warm event lights */}
      {[-2, -1, 0, 1, 2].map((x) => (
        <mesh key={x} position={[x, 2.15, 1.8]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshStandardMaterial
            color="#ffcf84"
            emissive="#ff9d38"
            emissiveIntensity={3}
          />
        </mesh>
      ))}

      <pointLight
        position={[0, 2.1, 0]}
        color="#ffb65c"
        intensity={7}
        distance={12}
      />

      <pointLight
        position={[0, 1.5, 2.5]}
        color="#ffcf8a"
        intensity={3}
        distance={8}
      />
    </group>
  );
}

function Person({ position, bodyColor, backpackColor, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      {/* Legs */}
      {[-0.14, 0.14].map((x) => (
        <mesh key={x} position={[x, 0.48, 0]}>
          <capsuleGeometry args={[0.09, 0.55, 4, 8]} />
          <meshStandardMaterial color="#343b37" roughness={0.9} />
        </mesh>
      ))}

      {/* Body */}
      <mesh position={[0, 1.05, 0]}>
        <capsuleGeometry args={[0.28, 0.65, 5, 12]} />
        <meshStandardMaterial color={bodyColor} roughness={0.85} />
      </mesh>

      {/* Backpack */}
      <mesh position={[0, 1.13, -0.25]}>
        <boxGeometry args={[0.4, 0.58, 0.22]} />
        <meshStandardMaterial color={backpackColor} roughness={1} />
      </mesh>

      {/* Arms */}
      {[-0.34, 0.34].map((x) => (
        <mesh
          key={x}
          position={[x, 1.0, 0]}
          rotation={[0, 0, x > 0 ? -0.12 : 0.12]}
        >
          <capsuleGeometry args={[0.075, 0.55, 4, 8]} />
          <meshStandardMaterial color={bodyColor} />
        </mesh>
      ))}

      {/* Neck */}
      <mesh position={[0, 1.65, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.16, 12]} />
        <meshStandardMaterial color="#b98162" />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.88, 0]}>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color="#b98162" roughness={0.9} />
      </mesh>

      {/* Hair */}
      <mesh position={[0, 2.01, -0.035]}>
        <sphereGeometry
          args={[0.225, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]}
        />
        <meshStandardMaterial color="#30251e" roughness={1} />
      </mesh>
    </group>
  );
}

function Characters() {
  return (
    <group position={[0, -0.8, 3.5]}>
      <Person
        position={[-2.2, 0, 0]}
        bodyColor="#b77d50"
        backpackColor="#354f3d"
        scale={1.15}
      />

      <Person
        position={[-0.75, 0, 0.5]}
        bodyColor="#d5a46e"
        backpackColor="#70513a"
        scale={0.92}
      />

      <Person
        position={[0.95, 0, 0.3]}
        bodyColor="#536d87"
        backpackColor="#344c42"
        scale={1.02}
      />

      <Person
        position={[2.5, 0, 0.1]}
        bodyColor="#a65e45"
        backpackColor="#4e4136"
        scale={1.1}
      />
    </group>
  );
}

function Pathway() {
  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.83, 2]}
      >
        <planeGeometry args={[6, 12]} />
        <meshStandardMaterial color="#88745c" roughness={1} />
      </mesh>

      {[-3.2, 3.2].map((x) => (
        <group key={x} position={[x, -0.5, 0]}>
          {[-1, 1, 3].map((z) => (
            <mesh key={z} position={[0, 0, z]}>
              <boxGeometry args={[0.2, 0.4, 0.2]} />
              <meshStandardMaterial color="#e6b96f" emissive="#e6a44c" emissiveIntensity={1.2} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function Environment() {
  return (
    <>
      <color attach="background" args={["#d39c82"]} />
      <fog attach="fog" args={["#a7a18b", 14, 33]} />

      <ambientLight intensity={1.1} />

      <directionalLight
        position={[-5, 9, 6]}
        intensity={2.2}
        color="#ffe1bd"
        castShadow
      />

      <directionalLight
        position={[6, 5, -5]}
        intensity={1}
        color="#e5a3a0"
      />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.95, -2]}
      >
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#49664b" roughness={1} />
      </mesh>

      <Mountains />
      <Forest />
      <Waterfall />
      <River />
      <Pathway />
      <Pavilion />
      <Characters />

      <Cloud position={[-7, 6, -11]} speed={0.15} opacity={0.45} />
      <Cloud position={[6, 7, -13]} speed={0.12} opacity={0.4} />
    </>
  );
}

function AyojanaWorld() {
  return (
    <div className="ayojana-world">
      <Canvas
        shadows
        camera={{
          position: [0, 4.2, 13],
          fov: 48,
        }}
        dpr={[1, 1.5]}
        gl={{ antialias: true }}
      >
        <Environment />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false}
          target={[0, 1.1, -3]}
        />
      </Canvas>
    </div>
  );
}

export default AyojanaWorld;
