import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, PresentationControls } from '@react-three/drei';
import { motion } from 'motion/react';
import { DiamondStar } from '../components/Models';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Smyrna k",
    time: "3 ay önce",
    text: "Yıllardır memnuniyetle geldiğim profit spor salonunu rahatlıkla tavsiye ederim. Alet çeşitliliği, temizliği, havalandırması, hocaların bilgisi ve ilgisi çok iyi. 2 katlı üst kattaki makinelerin dışında alt katta da makineler var.",
    reply: "O zaman tempo ✌✌✌ çok teşekkür ederiz"
  },
  {
    name: "Mustafa Tahir Ünder",
    time: "3 ay önce",
    text: "Hocalar içinse dediğim gibi Kır saçlı fit hocam ve uzun boylu baya iri hoca onlar sizlere daha ılımlı daha yardımcı oluyorlar. Salon yenilenmiş.",
    reply: "Değerli yorumlarınız için teşekkürler. Tüm salonda yenileme çalışması yapıldı. Buyrun tekrar gelin misafirimiz olun."
  },
  {
    name: "Eren Uzuner",
    time: "3 ay önce",
    text: "Gerçekten hoş ve tatlı bir salon iyi arkadaşlıklar edinip hemde sporumu keyifle yaptığım bir yer uzun zamandır gittiğim gerçekten hoş karşılandığım aletleri falan da gerçekten iyi bir salon tavsiye ederim.",
    reply: "Yorumlarınız değerli ✌"
  }
];

export default function Reviews() {
  return (
    <section className="min-h-screen pt-32 pb-20 px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-12 mb-16 items-center">
        <div className="flex-1">
          <motion.h2 initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="font-sans font-black text-5xl md:text-6xl uppercase mb-6">
            Üye Yorumları
          </motion.h2>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex items-center gap-8 bg-dark p-8 rounded-3xl border border-green/20 inline-flex">
            <div className="text-7xl font-black text-green">4,7</div>
            <div>
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} className={`w-6 h-6 ${i < 4 ? 'text-green fill-green' : 'text-green/50 fill-green/50'}`} />)}
              </div>
              <div className="text-white/60 text-sm font-bold uppercase tracking-wider">161 Google Yorumu</div>
            </div>
          </motion.div>
        </div>
        <div className="w-full md:w-1/3 h-[300px] relative">
          <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[5, 5, 5]} intensity={2} color="#00E676" />
            <Suspense fallback={null}>
              <Environment preset="city" />
              <PresentationControls global rotation={[0, 0, 0]}>
                <Float rotationIntensity={1} floatIntensity={2} speed={2}>
                  <DiamondStar scale={1.5} />
                </Float>
              </PresentationControls>
            </Suspense>
          </Canvas>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {reviews.map((review, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="bg-dark p-8 rounded-3xl border border-white/5 hover:border-green/30 transition-colors flex flex-col h-full">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-green/20 flex items-center justify-center text-green font-bold text-xl">
                {review.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold">{review.name}</h3>
                <div className="text-white/40 text-xs">{review.time}</div>
              </div>
            </div>
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-green fill-green" />)}
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6 flex-1">"{review.text}"</p>
            <div className="bg-darker p-4 rounded-xl border border-white/5">
              <div className="text-xs text-green font-bold mb-2 uppercase">İşletme Yanıtı</div>
              <p className="text-white/60 text-sm italic">{review.reply}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
