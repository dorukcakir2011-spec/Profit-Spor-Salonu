import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, PresentationControls } from '@react-three/drei';
import { motion } from 'motion/react';
import { LocationPin } from '../components/Models';
import { MapPin, Phone, Clock, Activity } from 'lucide-react';

export default function Contact() {
  return (
    <section className="min-h-screen pt-32 pb-20 px-8 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
      <div className="h-[500px] w-full relative rounded-3xl overflow-hidden border border-white/10 bg-dark">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#00E676" />
          <Suspense fallback={null}>
            <Environment preset="city" />
            <PresentationControls global rotation={[0, 0, 0]} polar={[-0.2, 0.2]} azimuth={[-0.5, 0.5]}>
              <Float rotationIntensity={0.2} floatIntensity={1.5} speed={2}>
                <LocationPin scale={1.5} />
              </Float>
            </PresentationControls>
          </Suspense>
        </Canvas>
      </div>
      
      <div className="space-y-10 relative z-10">
        <motion.h2 initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="font-sans font-black text-5xl md:text-6xl uppercase">
          İletişim
        </motion.h2>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-green/10 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-green" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Adres</h3>
              <p className="text-white/70">Yıldız Mahallesi 200/17 Sokak Nu:38/A<br/>35390 Buca/İzmir</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-green/10 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6 text-green" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Telefon</h3>
              <p className="text-white/70 text-lg">(0232) 453 58 12</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-green/10 flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6 text-green" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Çalışma Saatleri</h3>
              <p className="text-white/70">Her gün açık<br/>Kapanış saati: 00:00</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-green/10 flex items-center justify-center shrink-0">
              <Activity className="w-6 h-6 text-green" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Popüler Saatler</h3>
              <p className="text-white/70">Salı günleri 18:00 - 21:00 arası normalden daha yoğun.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
