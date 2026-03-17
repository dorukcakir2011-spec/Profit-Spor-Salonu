import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, PresentationControls } from '@react-three/drei';
import { motion } from 'motion/react';
import { Kettlebell } from '../components/Models';

export default function About() {
  return (
    <section className="min-h-screen pt-32 pb-20 px-8 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
      <div className="space-y-8 relative z-10">
        <motion.h2 initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="font-sans font-black text-5xl md:text-6xl uppercase">
          Hakkımızda
        </motion.h2>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="w-20 h-1 bg-green" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="space-y-6 text-white/70 text-lg font-light leading-relaxed">
          <p>
            Profit Sport Center olarak, Buca Yıldız Mahallesi'nde 2 katlı geniş tesisimizle hizmetinizdeyiz. Hem alt katta hem de üst katta bulunan zengin makine çeşitliliğimizle sıra beklemeden antrenman yapmanın keyfini çıkarın.
          </p>
          <p>
            Yenilenen salonumuz, güçlü havalandırma ve klima sistemleriyle her mevsim ferah bir spor deneyimi sunar. Temizlik ve hijyen, salonumuzun en önemli önceliklerinden biridir.
          </p>
          <p>
            Deneyimli, ilgili ve samimi eğitmen kadromuz (kır saçlı fit hocamız ve uzun boylu iri hocamız dahil!) hedeflerinize ulaşmanız için her adımda yanınızda. Burada sadece spor yapmaz, harika arkadaşlıklar edinirsiniz.
          </p>
        </motion.div>
      </div>
      <div className="h-[500px] w-full relative rounded-3xl overflow-hidden border border-white/10 bg-dark">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#00E676" />
          <Suspense fallback={null}>
            <Environment preset="city" />
            <PresentationControls global rotation={[0, -0.5, 0]} polar={[-0.4, 0.2]} azimuth={[-1, 0.75]}>
              <Float rotationIntensity={0.5} floatIntensity={2} speed={2}>
                <Kettlebell scale={1.2} />
              </Float>
            </PresentationControls>
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
}
