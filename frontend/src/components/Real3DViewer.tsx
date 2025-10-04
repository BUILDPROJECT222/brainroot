import React, { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { motion } from 'framer-motion';

interface Real3DViewerProps {
  modelPath: string;
  className?: string;
}

// Component untuk memuat dan menampilkan model GLB
function Model({ modelPath }: { modelPath: string }) {
  const { scene } = useGLTF(modelPath);
  const modelRef = useRef<any>(null);
  const [hovered, setHovered] = useState(false);

  // Animasi rotasi otomatis
  useFrame((state) => {
    if (modelRef.current) {
      modelRef.current.rotation.y += 0.01;
      modelRef.current.scale.setScalar(hovered ? 1.1 : 1);
    }
  });

  return (
    <group ref={modelRef}>
      <primitive 
        object={scene} 
        scale={[2, 2, 2]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      />
    </group>
  );
}

// Loading component
function LoadingSpinner() {
  return (
    <div className="absolute inset-0 flex items-center justify-center z-20">
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"
        />
        <p className="text-white/60">Loading 3D Model...</p>
        <p className="text-gray-400 text-xs mt-2">tungtungsahur.glb</p>
      </div>
    </div>
  );
}

// Error component
function ErrorDisplay({ error }: { error: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center z-20">
      <div className="text-center">
        <div className="text-red-400 text-4xl mb-4">⚠️</div>
        <p className="text-red-400 mb-2">Failed to load model</p>
        <p className="text-gray-400 text-sm">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-red-600/20 border border-red-500/50 rounded-lg text-red-400 hover:bg-red-600/30 transition-colors"
        >
          Retry
        </button>
      </div>
    </div>
  );
}

const Real3DViewer: React.FC<Real3DViewerProps> = ({ modelPath, className = "" }) => {
  const [error, setError] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className={`relative bg-gradient-to-br from-gray-900/50 to-purple-900/50 backdrop-blur-sm rounded-2xl border border-purple-500/20 overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5"></div>
      
      {/* Header */}
      <div className="relative z-10 p-6 border-b border-purple-500/20">
        <h3 className="text-xl font-bold text-white mb-2">3D Asset Viewer</h3>
        <p className="text-gray-300 text-sm">Interactive 3D model - Drag to rotate, scroll to zoom</p>
      </div>

      {/* 3D Model Container */}
      <div className="relative h-96 bg-gradient-to-br from-gray-800/30 to-purple-800/30">
        {error ? (
          <ErrorDisplay error={error} />
        ) : (
          <Canvas
            camera={{ position: [0, 0, 5], fov: 50 }}
            style={{ background: 'transparent' }}
            onError={() => setError('Failed to load 3D model')}
          >
            <Suspense fallback={null}>
              {/* Lighting */}
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 5]} intensity={1} />
              <pointLight position={[-10, -10, -5]} intensity={0.5} color="#ff6b6b" />
              
              {/* Environment */}
              <Environment preset="sunset" />
              
              {/* Model */}
              <Model modelPath={modelPath} />
              
              {/* Shadows */}
              <ContactShadows 
                position={[0, -2, 0]} 
                opacity={0.4} 
                scale={10} 
                blur={2} 
                far={4.5} 
              />
              
              {/* Controls */}
              <OrbitControls 
                enablePan={false}
                enableZoom={true}
                enableRotate={true}
                minDistance={3}
                maxDistance={10}
                autoRotate={true}
                autoRotateSpeed={0.5}
              />
            </Suspense>
          </Canvas>
        )}
        
        {/* Loading overlay */}
        <Suspense fallback={<LoadingSpinner />}>
          <div />
        </Suspense>
      </div>

      {/* Controls Info */}
      <div className="relative z-10 p-4 border-t border-purple-500/20 bg-black/20">
        <div className="flex items-center justify-center space-x-4">
          <div className="flex items-center space-x-2 text-sm text-gray-300">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span>Drag to rotate</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-300">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span>Scroll to zoom</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-300">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Auto rotate</span>
          </div>
        </div>
      </div>

      {/* Footer info */}
      <div className="relative z-10 p-4 border-t border-purple-500/20 bg-black/20">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Model: tungtungsahur.glb</span>
          <span className="text-purple-400">✨ Live 3D</span>
        </div>
        <div className="text-xs text-gray-500 mt-1">
          Path: {modelPath}
        </div>
      </div>
    </motion.div>
  );
};

export default Real3DViewer;
