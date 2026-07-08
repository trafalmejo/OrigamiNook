import React, { useState, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float, Text } from '@react-three/drei';
import { useSpring, a } from '@react-spring/three';
import * as THREE from 'three';

// Flap Component: Creates a triangle that can be hinged along its base
const Flap = ({ position, rotationZ, foldAngle, color, zIndex }) => {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-1, 0); // Bottom left
    s.lineTo(1, 0);  // Bottom right
    s.lineTo(0, 1);  // Tip
    s.lineTo(-1, 0); // Close
    return s;
  }, []);
  
  return (
    <group position={position} rotation-z={rotationZ}>
      {/* 
        Apply the fold hinge. We offset the Z position slightly so when the flaps 
        fold flat (180 degrees) they stack on top of each other without glitching.
      */}
      <a.group rotation-x={foldAngle} position-z={zIndex}>
        <mesh>
          <shapeGeometry args={[shape]} />
          <meshStandardMaterial 
            color={color} 
            side={THREE.DoubleSide} 
            roughness={0.4}
          />
        </mesh>
      </a.group>
    </group>
  );
};

const OrigamiEnvelope = ({ step }) => {
  const groupRef = useRef();
  
  // Final step spinning animation
  useFrame((state, delta) => {
    if (step === 5 && groupRef.current) {
      groupRef.current.rotation.z -= delta * 0.5;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, Math.PI / 6, 0.05);
    } else if (groupRef.current) {
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, 0.1);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0, 0.1);
    }
  });

  // Define spring animations based on the current step
  // Note: Math.PI folds the flap 180 degrees (completely flat over the center)
  const springs = useSpring({
    sideFolds: step >= 1 ? Math.PI : 0,
    bottomFold: step >= 2 ? Math.PI : 0,
    topFold: step >= 4 ? Math.PI : 0,
    letterPos: step >= 3 ? [0, 0, 0.025] : [0, 3, 0.5],
    letterOpacity: step >= 3 ? 1 : 0,
    floatHeight: step === 5 ? 0.5 : 0,
    config: { mass: 1, tension: 100, friction: 15 }
  });

  return (
    <a.group ref={groupRef} position-y={springs.floatHeight}>
      {/* The Central Square Base */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[2, 2]} />
        <meshStandardMaterial color="#f1f5f9" side={THREE.DoubleSide} />
      </mesh>

      {/* The 4 Hinged Flaps */}
      {/* Left Flap */}
      <Flap 
        position={[-1, 0, 0]} 
        rotationZ={Math.PI / 2} 
        foldAngle={springs.sideFolds} 
        color="#e2e8f0" 
        zIndex={0.01} 
      />
      {/* Right Flap */}
      <Flap 
        position={[1, 0, 0]} 
        rotationZ={-Math.PI / 2} 
        foldAngle={springs.sideFolds} 
        color="#e2e8f0" 
        zIndex={0.02} 
      />
      {/* Bottom Flap */}
      <Flap 
        position={[0, -1, 0]} 
        rotationZ={Math.PI} 
        foldAngle={springs.bottomFold} 
        color="#cbd5e1" 
        zIndex={0.03} 
      />
      {/* Top Flap (Seals the envelope) */}
      <Flap 
        position={[0, 1, 0]} 
        rotationZ={0} 
        foldAngle={springs.topFold} 
        color="#94a3b8" 
        zIndex={0.05} 
      />

      {/* The Secret Letter */}
      <a.mesh position={springs.letterPos}>
        <planeGeometry args={[1.6, 1.2]} />
        <a.meshStandardMaterial 
          color="#fef08a" 
          transparent 
          opacity={springs.letterOpacity}
          side={THREE.DoubleSide}
        />
        {/* Simple text on the letter */}
        <Text
          position={[0, 0, 0.01]}
          fontSize={0.2}
          color="#854d0e"
          anchorX="center"
          anchorY="middle"
        >
          Origami App
        </Text>
      </a.mesh>
    </a.group>
  );
};

const STEPS = [
  { title: "The Canvas", desc: "Start with a flat, cross-shaped piece of paper." },
  { title: "Fold Sides", desc: "Crease the left and right flaps inwards." },
  { title: "Fold Bottom", desc: "Bring the bottom flap up to form the pocket." },
  { title: "Insert Letter", desc: "Place your message securely inside the pocket." },
  { title: "Seal Envelope", desc: "Fold the top flap down to seal it shut." },
  { title: "Send it Off!", desc: "Your envelope is ready. (Drag to rotate!)" }
];

export default function App() {
  const [step, setStep] = useState(0);

  return (
    <>
      <div className="header">
        <h1>OrigamiFlow 3D</h1>
        <p>Interactive Market Prototype (Envelope Model)</p>
      </div>

      <div className="canvas-container">
        {/* Adjusted camera to look slightly down on the XY plane where our envelope lies */}
        <Canvas camera={{ position: [0, -4, 5], fov: 45 }}>
          <color attach="background" args={['#0f172a']} />
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, -10, 10]} intensity={1.5} castShadow />
          <Environment preset="city" />
          
          <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
            <OrigamiEnvelope step={step} />
          </Float>

          <ContactShadows position={[0, 0, -2]} opacity={0.4} scale={10} blur={2} far={4} />
          <OrbitControls 
            enablePan={false} 
            minPolarAngle={0} 
            maxPolarAngle={Math.PI / 1.5} 
            makeDefault
          />
        </Canvas>
      </div>

      <div className="ui-overlay">
        <div className="step-indicator">Step {step + 1} of 6</div>
        <h2 className="step-title">{STEPS[step].title}</h2>
        <p style={{ textAlign: 'center', margin: '0 0 8px 0', color: '#cbd5e1' }}>
          {STEPS[step].desc}
        </p>
        
        <div className="controls">
          <button 
            disabled={step === 0} 
            onClick={() => setStep(s => Math.max(0, s - 1))}
            style={{ background: step === 0 ? '#475569' : '#334155' }}
          >
            Previous
          </button>
          <button 
            disabled={step === STEPS.length - 1} 
            onClick={() => setStep(s => Math.min(STEPS.length - 1, s + 1))}
          >
            {step === STEPS.length - 2 ? "Finish" : "Next Step"}
          </button>
        </div>
      </div>
    </>
  );
}
