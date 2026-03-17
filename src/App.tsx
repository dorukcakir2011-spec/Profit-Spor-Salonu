import React, { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, PresentationControls, Sparkles, MeshReflectorMaterial, ScrollControls, Scroll, useScroll, PerspectiveCamera } from '@react-three/drei';
import { Activity, MapPin, MessageSquare, Info, HomeIcon, Star, Phone, Clock, DumbbellIcon, User, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import * as THREE from 'three';

// --- 3D Models ---
import { Barbell, Bench, SquatRack, Dumbbell, Kettlebell, WeightPlate, PunchingBag, CyberGymScene } from './components/Models';

// --- Scene Component ---
function Scene() {
  const scroll = useScroll();
  const cameraGroup = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (!cameraGroup.current) return;
    const offset = scroll.offset; // 0 to 1
    
    // Move camera forward based on scroll
    // Total distance is -100
    const targetZ = -offset * 100;
    cameraGroup.current.position.z = THREE.MathUtils.damp(cameraGroup.current.position.z, targetZ, 4, delta);
    
    // Rotate camera slightly based on scroll
    const targetRotY = Math.sin(offset * Math.PI * 4) * 0.05;
    cameraGroup.current.rotation.y = THREE.MathUtils.damp(cameraGroup.current.rotation.y, targetRotY, 4, delta);
  });

  return (
    <>
      <group ref={cameraGroup}>
        <PerspectiveCamera makeDefault position={[0, 1.5, 5]} fov={50} />
        <pointLight position={[0, 0, 5]} intensity={2} color="#00E676" distance={15} />
        <spotLight position={[0, 10, 5]} angle={0.4} penumbra={1} intensity={3} color="#00E676" castShadow />
      </group>

      {/* Environment */}
      <color attach="background" args={['#020202']} />
      <fogExp2 attach="fog" args={['#020202', 0.03]} />
      <ambientLight intensity={0.2} />
      
      <CyberGymScene />

      {/* Hero - Rotating Barbell (z = 0) */}
      <Float position={[0, 1.5, 0]} rotationIntensity={0.2} floatIntensity={1} speed={2}>
        <PresentationControls global rotation={[0, 0, 0]} polar={[-0.2, 0.2]} azimuth={[-0.5, 0.5]} config={{ mass: 2, tension: 400 }} snap={{ mass: 4, tension: 400 }}>
          <Barbell scale={1.2} />
        </PresentationControls>
      </Float>

      {/* About - Bench Setup (z = -20) */}
      <group position={[2, -2.5, -20]} rotation={[0, -Math.PI / 4, 0]}>
        <Bench scale={1.5} />
        <Dumbbell position={[-1, 0.3, 0]} scale={1.5} animate={false} />
        <Dumbbell position={[1, 0.3, 0]} scale={1.5} animate={false} />
      </group>

      {/* Equipment - Squat Rack (z = -40) */}
      <group position={[-2, -2.5, -40]} rotation={[0, Math.PI / 6, 0]}>
        <SquatRack scale={1.5} />
        <Barbell position={[0, 4.35, 0]} scale={1.5} animate={false} />
        <WeightPlate position={[-1.2, 0.15, 0]} scale={1.5} animate={false} />
        <WeightPlate position={[1.2, 0.15, 0]} scale={1.5} animate={false} />
      </group>

      {/* Trainers - Functional Zone (z = -60) */}
      <group position={[2, -2.5, -60]}>
        <PunchingBag position={[0, 2.5, 0]} scale={1.5} />
        <Kettlebell position={[-1.5, 0.5, 0]} scale={1.5} animate={false} />
        <Kettlebell position={[-2.5, 0.5, -1]} scale={1.5} animate={false} />
      </group>

      {/* Membership - Abstract Core (z = -80) */}
      <Float position={[-2, 1.5, -80]} rotationIntensity={1} floatIntensity={2} speed={2}>
        <mesh>
          <torusKnotGeometry args={[1.5, 0.4, 128, 32]} />
          <meshStandardMaterial color="#00E676" metalness={0.9} roughness={0.1} emissive="#00E676" emissiveIntensity={0.5} wireframe />
        </mesh>
      </Float>

      {/* Contact - End of Hall (z = -100) */}
      <Float position={[0, 1.5, -100]} rotationIntensity={0.5} floatIntensity={1} speed={1}>
        <mesh>
          <icosahedronGeometry args={[2, 2]} />
          <meshStandardMaterial color="#111" metalness={1} roughness={0} wireframe />
        </mesh>
        <pointLight intensity={5} color="#00E676" distance={20} />
      </Float>

      {/* Floor Reflection */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, -50]}>
        <planeGeometry args={[20, 120]} />
        <MeshReflectorMaterial
          blur={[400, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={80}
          roughness={0.2}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#050505"
          metalness={0.9}
        />
      </mesh>
      
      <Sparkles count={300} scale={[15, 10, 120]} position={[0, 0, -50]} size={2} speed={0.2} opacity={0.2} color="#00E676" />
    </>
  );
}

// --- Navigation Component ---
function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-4 flex justify-between items-center bg-black/50 backdrop-blur-xl border-b border-white/5">
      <div className="flex items-center">
        <div className="flex items-center gap-3">
          <Activity className="w-6 h-6 text-green drop-shadow-[0_0_10px_rgba(0,230,118,0.8)]" />
          <span className="text-xl font-black tracking-[0.2em] uppercase text-white">Profit</span>
        </div>
        
        {/* Logo ile Ana Sayfa arasındaki çizgi */}
        <div className="hidden md:block w-px h-6 bg-white/20 mx-6" />
        
        {/* Menü öğeleri arasındaki boşluk azaltıldı (gap-5) */}
        <div className="hidden md:flex gap-6 items-center">
          {['Ana Sayfa', 'Hakkımızda', 'Ekipmanlar', 'Eğitmenler', 'Planlar', 'İletişim'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace('ı', 'i').replace('ş', 's').replace('ğ', 'g').replace(' ', '')}`} className="text-base font-bold tracking-[0.1em] uppercase text-white/60 hover:text-green transition-colors pointer-events-auto">
              {item}
            </a>
          ))}
        </div>
      </div>
      
      {/* Hemen Katıl butonu menü boyutlarıyla uyumlu hale getirildi */}
      <button className="border border-green text-green px-8 py-2.5 rounded-none font-bold uppercase tracking-[0.1em] text-base hover:bg-green hover:text-black transition-all pointer-events-auto shadow-[0_0_10px_rgba(0,230,118,0.2)] hover:shadow-[0_0_20px_rgba(0,230,118,0.5)]">
        Hemen Katıl
      </button>
    </nav>
  );
}

// --- Main App Component ---
function App() {
  return (
    <div className="w-full h-screen bg-[#020202] text-white font-sans selection:bg-green selection:text-black overflow-hidden">
      <Navigation />
      
      <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}>
        <ScrollControls pages={6} damping={0.2}>
          <Scene />
          
          <Scroll html style={{ width: '100%' }}>
            {/* Hero Section */}
            <section id="anasayfa" className="h-screen w-full flex items-center justify-center flex-col text-center px-4 relative pointer-events-none">
              <motion.h1 
                initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="font-sans font-black text-7xl md:text-9xl tracking-tighter leading-none uppercase text-white drop-shadow-2xl"
              >
                PROFIT<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green to-emerald-400 drop-shadow-[0_0_30px_rgba(0,230,118,0.4)]">SPOR MERKEZİ</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="mt-8 text-xl md:text-2xl text-white/70 font-medium tracking-[0.3em] uppercase"
              >
                "Güçlü Antrenman. Elit Seviye."
              </motion.p>
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 80 }}
                transition={{ duration: 1, delay: 1.2 }}
                className="mt-12 mb-8 w-[2px] bg-gradient-to-b from-green to-transparent"
              />
              <motion.a 
                href="#planlar"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.5 }}
                className="inline-block bg-green text-black px-12 py-5 font-black uppercase tracking-[0.2em] hover:bg-white transition-all pointer-events-auto shadow-[0_0_30px_rgba(0,230,118,0.4)] hover:shadow-[0_0_50px_rgba(0,230,118,0.8)]"
              >
                Hemen Katıl
              </motion.a>
            </section>

            {/* About Section */}
            <section id="hakkimizda" className="h-screen w-full flex items-center justify-start px-8 md:px-24 pointer-events-none">
              <motion.div 
                initial={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1 }}
                viewport={{ once: true, margin: "-20%" }}
                className="max-w-xl bg-black/40 backdrop-blur-2xl p-12 border border-green/20 shadow-[0_0_50px_rgba(0,230,118,0.05)] pointer-events-auto relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-green shadow-[0_0_20px_rgba(0,230,118,1)]" />
                <h2 className="text-6xl font-black uppercase mb-6 text-white tracking-tight">Elit <span className="text-green drop-shadow-[0_0_10px_rgba(0,230,118,0.5)]">Merkez</span></h2>
                <p className="text-white/60 text-lg leading-relaxed font-light">
                  Yeraltına hoş geldiniz. Mükemmelliği arayanlar için tasarlanmış birinci sınıf, yüksek teknolojili bir fitness tesisi. 
                  Siber olarak geliştirilmiş ortamımız, saf gücü en son teknolojiyle birleştiriyor.
                </p>
              </motion.div>
            </section>

            {/* Equipment Section */}
            <section id="ekipmanlar" className="h-screen w-full flex items-center justify-end px-8 md:px-24 pointer-events-none">
              <motion.div 
                initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1 }}
                viewport={{ once: true, margin: "-20%" }}
                className="max-w-xl bg-black/40 backdrop-blur-2xl p-12 border border-green/20 shadow-[0_0_50px_rgba(0,230,118,0.05)] text-right pointer-events-auto relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-1 h-full bg-green shadow-[0_0_20px_rgba(0,230,118,1)]" />
                <h2 className="text-6xl font-black uppercase mb-6 text-white tracking-tight">Yeni Nesil <span className="text-green drop-shadow-[0_0_10px_rgba(0,230,118,0.5)]">Cephanelik</span></h2>
                <p className="text-white/60 text-lg leading-relaxed font-light">
                  Son teknoloji biyomekanik makineler ve yarışma standartlarında serbest ağırlıklarla donatıldı. 
                  Her bir ekipman, elit performans için özenle seçildi.
                </p>
              </motion.div>
            </section>

            {/* Trainers Section */}
            <section id="egitmenler" className="h-screen w-full flex items-center justify-center px-8 pointer-events-none">
              <motion.div 
                initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1 }}
                viewport={{ once: true, margin: "-20%" }}
                className="w-full max-w-7xl pointer-events-auto"
              >
                <h2 className="text-6xl font-black uppercase mb-16 text-center text-white tracking-tight">Elit <span className="text-green drop-shadow-[0_0_10px_rgba(0,230,118,0.5)]">Eğitmenler</span></h2>
                <div className="grid md:grid-cols-3 gap-8">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="bg-black/40 backdrop-blur-2xl p-10 border border-white/5 hover:border-green/50 transition-all duration-500 relative group">
                      <div className="absolute inset-0 bg-gradient-to-b from-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="w-24 h-24 bg-black border border-green/50 mx-auto mb-8 flex items-center justify-center shadow-[0_0_20px_rgba(0,230,118,0.2)] group-hover:shadow-[0_0_30px_rgba(0,230,118,0.5)] transition-shadow">
                        <User className="w-10 h-10 text-green" />
                      </div>
                      <h3 className="text-2xl font-black text-center mb-2 uppercase tracking-wide">Eğitmen {i}</h3>
                      <p className="text-green text-center text-xs font-bold tracking-[0.2em] uppercase mb-6">Usta Koç</p>
                      <p className="text-white/50 text-center text-sm font-light leading-relaxed">Donanımlı</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* Plans Section */}
            <section id="planlar" className="h-screen w-full flex items-center justify-center px-8 pointer-events-none">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1 }}
                viewport={{ once: true, margin: "-20%" }}
                className="w-full max-w-5xl pointer-events-auto"
              >
                <h2 className="text-6xl font-black uppercase mb-16 text-center text-white tracking-tight">Erişim <span className="text-green drop-shadow-[0_0_10px_rgba(0,230,118,0.5)]">Protokolleri</span></h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-black/40 backdrop-blur-2xl p-12 border border-white/10 hover:border-green/30 transition-all">
                    <h3 className="text-2xl font-black uppercase mb-2 tracking-wide">Standart Erişim</h3>
                    <div className="text-5xl font-black text-white mb-8">₺999<span className="text-xl text-white/30 font-medium">/ay</span></div>
                    <ul className="space-y-5 mb-10 text-white/60 font-light">
                      <li className="flex items-center gap-4"><Check className="text-green w-5 h-5" /> 7/24 Tesise Erişim</li>
                      <li className="flex items-center gap-4"><Check className="text-green w-5 h-5" /> Standart Ekipmanlar</li>
                      <li className="flex items-center gap-4"><Check className="text-green w-5 h-5" /> Soyunma Odası</li>
                    </ul>
                    <button className="w-full py-5 border border-white/20 text-white font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors text-sm">Planı Seç</button>
                  </div>
                  <div className="bg-black/60 backdrop-blur-2xl p-12 border border-green shadow-[0_0_40px_rgba(0,230,118,0.15)] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-green/10 blur-3xl" />
                    <div className="absolute top-8 right-8 bg-green text-black text-[10px] font-black px-4 py-1 uppercase tracking-[0.2em]">Elit</div>
                    <h3 className="text-2xl font-black uppercase mb-2 tracking-wide">Prime Protokolü</h3>
                    <div className="text-5xl font-black text-green mb-8 drop-shadow-[0_0_10px_rgba(0,230,118,0.5)]">₺1999<span className="text-xl text-green/50 font-medium">/ay</span></div>
                    <ul className="space-y-5 mb-10 text-white/80 font-light">
                      <li className="flex items-center gap-4"><Check className="text-green w-5 h-5" /> Tüm Standart Özellikler</li>
                      <li className="flex items-center gap-4"><Check className="text-green w-5 h-5" /> Kişisel Antrenör (2x/ay)</li>
                      <li className="flex items-center gap-4"><Check className="text-green w-5 h-5" /> Dinlenme Salonu Erişimi</li>
                      <li className="flex items-center gap-4"><Check className="text-green w-5 h-5" /> Beslenme Protokolü</li>
                    </ul>
                    <button className="w-full py-5 bg-green text-black font-black uppercase tracking-[0.2em] hover:bg-white transition-colors text-sm shadow-[0_0_20px_rgba(0,230,118,0.3)]">Planı Seç</button>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* Contact Section */}
            <section id="iletisim" className="h-screen w-full flex items-center justify-center px-8 pointer-events-none">
              <motion.div 
                initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1 }}
                viewport={{ once: true, margin: "-20%" }}
                className="bg-black/60 backdrop-blur-3xl p-16 border border-white/5 max-w-5xl w-full text-center pointer-events-auto relative overflow-hidden"
              >
                <div className="absolute -top-40 -left-40 w-80 h-80 bg-green/10 blur-[100px]" />
                <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-green/10 blur-[100px]" />
                
                <h2 className="text-6xl font-black uppercase mb-12 text-white tracking-tight relative z-10">Bağlantı <span className="text-green drop-shadow-[0_0_10px_rgba(0,230,118,0.5)]">Kur</span></h2>
                <div className="grid md:grid-cols-3 gap-12 mb-16 relative z-10">
                  <div className="flex flex-col items-center gap-6">
                    <div className="w-16 h-16 border border-green/30 flex items-center justify-center bg-black/50 shadow-[0_0_15px_rgba(0,230,118,0.1)]"><MapPin className="text-green w-6 h-6" /></div>
                    <p className="text-white/60 font-light tracking-wide">Yıldız Mahallesi 200/17 Sokak Nu:38/A<br/>35390 Buca/İzmir</p>
                  </div>
                  <div className="flex flex-col items-center gap-6">
                    <div className="w-16 h-16 border border-green/30 flex items-center justify-center bg-black/50 shadow-[0_0_15px_rgba(0,230,118,0.1)]"><Phone className="text-green w-6 h-6" /></div>
                    <p className="text-white/60 font-light tracking-wide">0 (232) 453 58 12<br/>7/24 Destek Hattı</p>
                  </div>
                  <div className="flex flex-col items-center gap-6">
                    <div className="w-16 h-16 border border-green/30 flex items-center justify-center bg-black/50 shadow-[0_0_15px_rgba(0,230,118,0.1)]"><MessageSquare className="text-green w-6 h-6" /></div>
                    <p className="text-white/60 font-light tracking-wide">iletisim@profitsport.com<br/>Şifreli Kanal</p>
                  </div>
                </div>
                <p className="text-white/30 text-xs font-bold tracking-[0.2em] uppercase relative z-10">&copy; 2026 Profit Spor Merkezi. Tüm Sistemler Aktif.</p>
              </motion.div>
            </section>
          </Scroll>
        </ScrollControls>
      </Canvas>
    </div>
  );
}

export default App;
