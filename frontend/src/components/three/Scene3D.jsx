import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Box, Sphere, Text3D, Center, Text } from '@react-three/drei';


const FloatingCube = ({ position }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef?.current) {
      meshRef.current.rotation.x = state?.clock?.elapsedTime * 0.5;
      meshRef.current.rotation.y = state?.clock?.elapsedTime * 0.2;
      meshRef.current.position.y = position?.[1] + Math.sin(state?.clock?.elapsedTime) * 0.3;
    }
  });

  return (
    <Box ref={meshRef} position={position} args={[1, 1, 1]}>
      <meshStandardMaterial color="#0ea5e9" transparent opacity={0.8} />
    </Box>
  );
};

const FloatingSphere = ({ position, color = "#10b981" }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef?.current) {
      meshRef.current.rotation.z = state?.clock?.elapsedTime * 0.3;
      meshRef.current.position.x = position?.[0] + Math.cos(state?.clock?.elapsedTime * 0.5) * 0.5;
      meshRef.current.position.y = position?.[1] + Math.sin(state?.clock?.elapsedTime * 0.7) * 0.2;
    }
  });

  return (
    <Sphere ref={meshRef} position={position} args={[0.5, 32, 32]}>
      <meshStandardMaterial color={color} transparent opacity={0.9} />
    </Sphere>
  );
};

const AnimatedText = ({ text, position }) => {
  const textRef = useRef();
  const [fontError, setFontError] = useState(false);

  useFrame((state) => {
    if (textRef?.current) {
      textRef.current.rotation.y = Math.sin(state?.clock?.elapsedTime * 0.5) * 0.1;
    }
  });

  // Fallback to regular Text component if 3D text fails
  if (fontError) {
    return (
      <Center position={position}>
        <Text
          ref={textRef}
          fontSize={0.8}
          color="#6366f1"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.googleapis.com/css2?family=Inter:wght@600&display=swap"
        >
          {text}
        </Text>
      </Center>
    );
  }

  return (
    <Center position={position}>
      <Text3D
        ref={textRef}
        font="/fonts/helvetiker_regular.typeface.json"
        size={0.3}
        height={0.1}
        curveSegments={12}
        bevelEnabled
        bevelThickness={0.02}
        bevelSize={0.02}
        bevelOffset={0}
        bevelSegments={5}
        onError={() => {
          console.warn('3D Font loading failed, switching to fallback text');
          setFontError(true);
        }}
      >
        {text}
        <meshStandardMaterial color="#6366f1" />
      </Text3D>
    </Center>
  );
};

// Error boundary wrapper for 3D text
const SafeAnimatedText = ({ text, position }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Reset error state when text changes
    setHasError(false);
  }, [text]);

  if (hasError) {
    return (
      <Center position={position}>
        <Text
          fontSize={0.8}
          color="#6366f1"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.googleapis.com/css2?family=Inter:wght@600&display=swap"
        >
          {text}
        </Text>
      </Center>
    );
  }

  try {
    return (
      <AnimatedText
        text={text}
        position={position}
        onError={() => setHasError(true)}
      />
    );
  } catch (error) {
    console.warn('3D Text rendering error:', error);
    setHasError(true);
    return (
      <Center position={position}>
        <Text
          fontSize={0.8}
          color="#6366f1"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.googleapis.com/css2?family=Inter:wght@600&display=swap"
        >
          {text}
        </Text>
      </Center>
    );
  }
};

const Scene3D = ({ isActive = true, theme = 'ai-devops' }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      if (!isActive) return;

      setMousePosition({
        x: (event?.clientX / window.innerWidth) * 2 - 1,
        y: -(event?.clientY / window.innerHeight) * 2 + 1
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isActive]);

  const cameraPosition = [
    5 + mousePosition?.x * 0.5,
    3 + mousePosition?.y * 0.5,
    5
  ];

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: cameraPosition, fov: 60 }}
        style={{ background: 'transparent' }}
        onError={(error) => {
          console.warn('Canvas error:', error);
        }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <directionalLight position={[-5, 5, 5]} intensity={0.5} />

        {/* Main floating elements */}
        <FloatingCube position={[-2, 0, 0]} />
        <FloatingCube position={[2, 1, -1]} />
        <FloatingSphere position={[0, -1, 1]} color="#f59e0b" />
        <FloatingSphere position={[-1, 2, -2]} color="#ef4444" />
        <FloatingSphere position={[3, -1, 0]} color="#8b5cf6" />

        {/* Animated text with error handling */}
        {theme === 'ai-devops' && (
          <SafeAnimatedText text="AI DevOps" position={[0, 0, 0]} />
        )}

        {/* Interactive particles */}
        {Array.from({ length: 20 }, (_, i) => (
          <FloatingSphere
            key={i}
            position={[
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.5) * 8,
              (Math.random() - 0.5) * 6
            ]}
            color={`hsl(${Math.random() * 360}, 70%, 60%)`}
          />
        ))}

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableRotate={isActive}
          autoRotate={isActive}
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
};

export default Scene3D;