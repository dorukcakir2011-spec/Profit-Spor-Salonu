import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, ContactShadows, PresentationControls } from '@react-three/drei';
import { motion } from 'motion/react';
import { Dumbbell } from '../components/Dumbbell';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#00E676" />
          <Suspense fallback={null}>
            <Environment preset="city" />
            <PresentationControls global rotation={[0, 0.3, 0]} polar={[-0.4, 0.2]} azimuth={[-1, 0.75]} config={{ mass: 2, tension: 400 }} snap={{ mass: 4, tension: 400 }}>
              <Float rotationIntensity={0.4} floatIntensity={2} speed={1.5}>
                <Dumbbell scale={0.8} />
              </Float>
            </PresentationControls>
            <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2} far={4} color="#00E676" />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 text-center pointer-events-none flex flex-col items-center mt-20 px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }} className="flex items-center gap-2 bg-dark/50 backdrop-blur-md px-4 py-2 rounded-full border border-green/30 mb-6">
          <Star className="w-4 h-4 text-green fill-green" />
          <span className="text-green font-bold">4.7</span>
          <span className="text-white/70 text-sm">(161 Yorum)</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }} className="font-sans font-black text-6xl md:text-8xl lg:text-9xl tracking-tighter leading-none uppercase">
          PROFIT<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green to-emerald-300">SPORT CENTER</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.6 }} className="mt-6 text-xl text-white/80 font-light max-w-lg">
          Yıldız, Buca'nın en donanımlı ve samimi spor salonu. Hedeflerine bizimle ulaş.
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.8 }} className="mt-10 pointer-events-auto">
          <Link to="/iletisim" className="bg-green text-darker px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white transition-colors">
            Hemen Katıl
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
