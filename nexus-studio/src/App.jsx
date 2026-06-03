import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, AnimatePresence, useMotionValueEvent } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { TorusKnot, Sphere, MeshDistortMaterial, Icosahedron, Torus, Float } from '@react-three/drei';
import { ArrowUpRight, Code, Layers, Cpu, Globe, Mail, Phone, MapPin, Send, Sparkles, Zap, Shield, Crown } from 'lucide-react';
import * as THREE from 'three';

// ==========================================
// 1. LE NOYAU 3D COMPORTEMENTAL AVEC LUMINOSITÉ BOOSTÉE
// ==========================================

// Les vagues océaniques réactives au scroll (Plus visibles et électriques)
const BackgroundWaves = ({ activeSection }) => {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const { position } = meshRef.current.geometry.attributes;
    
    const speedMultiplier = activeSection === 0 ? 1.8 : 0.8;
    const waveHeight = activeSection === 3 ? 0.6 : 0.3;

    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const y = position.getY(i);
      const z = Math.sin(x * 0.3 + t * speedMultiplier) * Math.cos(y * 0.3 + t * speedMultiplier) * waveHeight;
      position.setZ(i, z);
    }
    position.needsUpdate = true;
  });

  // Couleurs néons vives pour les lignes du maillage
  const waveColor = activeSection === 2 ? "#D946EF" : activeSection === 3 ? "#10B981" : "#06B6D4";

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2.2, 0, 0]} position={[0, -1.8, -2]}>
      <planeGeometry args={[45, 45, 40, 40]} />
      <meshStandardMaterial 
        color={waveColor} 
        wireframe 
        transparent 
        opacity={0.35} 
        emissive={waveColor}
        emissiveIntensity={0.4}
      />
    </mesh>
  );
};

// L'objet 3D central Métamorphique (Glow & High Contrast)
const MorphingCore = ({ activeSection }) => {
  const groupRef = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    let targetPos = [0, 0, 0];
    let targetRotation = [t * 0.25, t * 0.35, t * 0.1];

    if (activeSection === 0) { targetPos = [0, 0.3, 1.2]; } 
    if (activeSection === 1) { targetPos = [1.8, 0, 0.5]; } 
    if (activeSection === 2) { targetPos = [-1.8, 0, 0.5]; } 
    if (activeSection === 3) { targetPos = [0, 0.6, -0.5]; } 
    if (activeSection === 4) { targetPos = [0, -2.5, -3]; } 

    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetPos[0], 0.08);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetPos[1], 0.08);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetPos[2], 0.08);
    
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotation[0], 0.06);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotation[1], 0.06);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotation[2], 0.06);
  });

  return (
    <group ref={groupRef}>
      <Float speed={4} rotationIntensity={2} floatIntensity={2.5}>
        
        {/* SECTION 0 : Le Blob Cyan Électrique */}
        <group scale={activeSection === 0 ? 1.5 : 0} visible={activeSection === 0}>
          <Sphere args={[1, 64, 64]}>
            <MeshDistortMaterial 
              color="#00F0FF" 
              distort={0.45} 
              speed={4} 
              roughness={0.05} 
              metalness={0.8}
              emissive="#003C4F"
              emissiveIntensity={1.2}
            />
          </Sphere>
        </group>

        {/* SECTION 1 : Le Nœud Violet Néon ultra-brillant */}
        <group scale={activeSection === 1 ? 1.1 : 0} visible={activeSection === 1}>
          <TorusKnot args={[0.55, 0.22, 150, 20]}>
            <meshStandardMaterial 
              color="#A855F7" 
              wireframe 
              roughness={0.1} 
              metalness={0.9} 
              emissive="#6366F1"
              emissiveIntensity={2}
            />
          </TorusKnot>
        </group>

        {/* SECTION 2 : Le Cristal Icosaèdre Rose Fluo */}
        <group scale={activeSection === 2 ? 1.3 : 0} visible={activeSection === 2}>
          <Icosahedron args={[1, 0]}>
            <meshStandardMaterial 
              color="#FF007F" 
              roughness={0.02} 
              metalness={0.9} 
              flatShading 
              emissive="#99004C"
              emissiveIntensity={1.5}
            />
          </Icosahedron>
        </group>

        {/* SECTION 3 : Le Portail Émeraude Phosphorique */}
        <group scale={activeSection === 3 ? 1.6 : 0} visible={activeSection === 3}>
          <Torus args={[0.75, 0.18, 16, 100]}>
            <meshStandardMaterial 
              color="#10B981" 
              roughness={0.1} 
              metalness={0.95} 
              emissive="#044E34"
              emissiveIntensity={1.8}
            />
          </Torus>
        </group>

      </Float>
    </group>
  );
};

// ==========================================
// 2. COMPOSANT TILT INTERACTIF
// ==========================================
const Interactive3DCard = ({ children }) => {
  const cardRef = useRef(null);
  const [rotX, setRotX] = useState(0);
  const [rotY, setRotY] = useState(0);

  const handleMouseMove = (e) => {
    const box = cardRef.current.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    setRotX(-y / (box.height / 20));
    setRotY(x / (box.width / 20));
  };

  return (
    <div ref={cardRef} onMouseMove={handleMouseMove} onMouseLeave={() => { setRotX(0); setRotY(0); }} style={{ perspective: 1500 }} className="w-full h-full">
      <motion.div animate={{ rotateX: rotX, rotateY: rotY }} transition={{ type: 'spring', stiffness: 350, damping: 25 }} style={{ transformStyle: 'preserve-3d' }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
};

// ==========================================
// 3. ARCHITECTURE DE L'APPLICATION
// ==========================================
export default function UltimatePremiumWebsite() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.18) setActiveSection(0);
    else if (latest >= 0.18 && latest < 0.42) setActiveSection(1);
    else if (latest >= 0.42 && latest < 0.68) setActiveSection(2);
    else if (latest >= 0.68 && latest < 0.88) setActiveSection(3);
    else setActiveSection(4);
  });

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  return (
    // Fond d'écran enrichi d'un dégradé Cyber-Océan profond pour donner du relief aux éléments
    <div className="bg-gradient-to-b from-[#04020d] via-[#02050f] to-[#080414] text-white antialiased selection:bg-cyan-500/40 font-sans relative">
      
      {/* 3D ENGINE VIEWPORT (Lumières drastiquement augmentées) */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 4.2], fov: 60 }}>
          <ambientLight intensity={1.5} />
          <pointLight position={[8, 8, 8]} intensity={3.5} color="#00FFFF" />
          <pointLight position={[-8, -8, -8]} intensity={2.5} color="#FF00FF" />
          <directionalLight position={[0, 6, 3]} intensity={2.5} color="#ffffff" />
          <BackgroundWaves activeSection={activeSection} />
          <MorphingCore activeSection={activeSection} />
        </Canvas>
      </div>

      {/* PROGRESS BAR ultra-lumineuse */}
      <motion.div className="fixed top-0 left-0 right-0 h-[6px] bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-emerald-400 origin-left z-50 shadow-[0_0_25px_rgba(6,182,212,0.8)]" style={{ scaleX }} />

      {/* PRELOADER */}
      <AnimatePresence>
        {loading && (
          <motion.div exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.6 }} className="fixed inset-0 bg-[#030208] z-50 flex flex-col items-center justify-center">
            <motion.h1 initial={{ letterSpacing: '0.1em', opacity: 0 }} animate={{ letterSpacing: '0.4em', opacity: 1 }} className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-fuchsia-400 mb-4 tracking-widest">NEXUS CORE</motion.h1>
            <div className="w-40 h-[3px] bg-white/10 rounded-full overflow-hidden"><motion.div initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }} className="w-full h-full bg-gradient-to-r from-cyan-400 to-fuchsia-500" /></div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER FLOATING */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-5xl backdrop-blur-xl bg-black/60 border border-white/10 px-8 py-4 rounded-2xl flex items-center justify-between shadow-[0_15px_50px_rgba(0,0,0,0.5)]">
        <span className="text-2xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent tracking-tighter shadow-sm">NΞXUS</span>
        <div className="hidden md:flex gap-8 text-xs font-black tracking-widest uppercase">
          {['Intro', 'DNA', 'Engine', 'Gallery'].map((t, idx) => (
            <span key={t} className={`transition-all duration-300 cursor-pointer ${activeSection === idx ? 'text-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.6)] scale-105' : 'text-neutral-400 hover:text-white'}`}>{t}</span>
          ))}
        </div>
        <div className="w-3 h-3 rounded-full animate-pulse bg-cyan-400 shadow-[0_0_15px_#00FFFF]" />
      </nav>

      {/* SECTION 0 : HERO */}
      <section className="min-h-screen flex items-center justify-center relative z-10 px-4">
        <div className="max-w-5xl mx-auto text-center pointer-events-none">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, duration: 0.8 }}>
            <span className="px-5 py-2 rounded-full text-xs font-black tracking-[0.3em] uppercase bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 inline-block mb-6 shadow-[0_0_40px_rgba(6,182,212,0.3)]">Generative Web Architecture</span>
            <h1 className="text-6xl md:text-[7.5rem] font-black tracking-tighter leading-none mb-8 text-white uppercase select-none drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
              Shape the <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-purple-500 filter drop-shadow-[0_0_30px_rgba(244,63,94,0.3)]">Unseen</span>
            </h1>
            <p className="max-w-xl mx-auto text-neutral-300 text-base md:text-lg tracking-wide leading-relaxed font-medium mb-10 drop-shadow-sm">
              Découvrez une expérience sensorielle où le code réagit à la micro-seconde pour altérer la géométrie pure.
            </p>
            <button className="pointer-events-auto px-10 py-5 rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-white font-black text-xs uppercase tracking-widest hover:scale-105 hover:shadow-[0_0_35px_rgba(6,182,212,0.5)] transition-all shadow-xl active:scale-95">
              S'infiltrer sous la surface
            </button>
          </motion.div>
        </div>
      </section>

      {/* SECTION 1 : ABOUT */}
      <section className="min-h-screen flex items-center relative z-10 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 w-full items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="space-y-6 bg-black/40 p-8 rounded-3xl border border-white/10 backdrop-blur-md shadow-2xl">
            <div className="flex items-center gap-3 text-purple-400 font-black text-xs uppercase tracking-widest"><Zap size={16} className="text-purple-400 filter drop-shadow-[0_0_8px_#A855F7]"/> Écosystème structurel</div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase">Des Maillages <br/><span className="text-purple-400">Sans Compromis</span></h2>
            <p className="text-neutral-300 text-sm md:text-base leading-relaxed max-w-md">
              Nos algorithmes sculptent des structures géométriques légères et ultra-rapides. Chaque vertex est calculé via le GPU pour garantir un rendu à 120fps constants, même sur mobile.
            </p>
          </motion.div>
          <div className="h-20 md:h-auto" />
        </div>
      </section>

      {/* SECTION 2 : SERVICES */}
      <section className="min-h-screen flex items-center relative z-10 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 w-full items-center">
          <div className="h-20 md:h-auto order-2 md:order-1" />
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="space-y-8 order-1 md:order-2 md:pl-12">
            <div className="flex items-center gap-3 text-fuchsia-400 font-black text-xs uppercase tracking-widest"><Shield size={16} className="text-fuchsia-400 filter drop-shadow-[0_0_8px_#FF007F]"/> Fonctionnalités Noyau</div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase">Modules d'Impact</h2>
            
            <div className="space-y-4">
              {[
                { title: "Shaders Mathématiques Customisés", desc: "Des filtres visuels haut de gamme codés sur-mesure en GLSL.", color: "border-fuchsia-500/30" },
                { title: "Cinématiques Synchrones", desc: "Chaque interaction utilisateur provoque une onde de choc visuelle.", color: "border-purple-500/30" }
              ].map((item, i) => (
                <div key={i} className={`p-6 rounded-xl bg-black/50 border ${item.color} backdrop-blur-xl shadow-xl transition-all hover:border-fuchsia-500/60`}>
                  <h4 className="text-lg font-black text-white mb-2 tracking-wide">{item.title}</h4>
                  <p className="text-xs md:text-sm text-neutral-300 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 : PORTFOLIO */}
      <section className="min-h-screen py-32 px-4 relative z-10 max-w-6xl mx-auto flex flex-col justify-center">
        <div className="text-center mb-16">
          <span className="text-emerald-400 text-xs font-black uppercase tracking-[0.3em] block mb-2"><Crown size={16} className="inline mr-2 text-emerald-400 filter drop-shadow-[0_0_8px_#10B981]"/> Chefs-d'œuvre</span>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Galerie Moléculaire</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 pt-12">
          {[
            { title: "Neuro Wallet System", cat: "Web3 / Cryptography", img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80", border: "hover:border-cyan-500/50" },
            { title: "Overdrive Interface", cat: "UIUX / Automotive", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80", border: "hover:border-emerald-500/50" }
          ].map((proj, idx) => (
            <Interactive3DCard key={idx}>
              <div className={`group relative aspect-[16/10] rounded-3xl overflow-hidden border border-white/10 bg-neutral-950 cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-all ${proj.border}`}>
                <img src={proj.img} alt={proj.title} className="w-full h-full object-cover opacity-30 group-hover:scale-105 group-hover:opacity-60 transition-all duration-700 ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-8 flex flex-col justify-end" style={{ transform: 'translateZ(40px)' }}>
                  <span className="text-xs font-black tracking-widest text-cyan-400 uppercase mb-2 drop-shadow-[0_20px_50px_rgba(6,182,212,0.5)]">{proj.cat}</span>
                  <h3 className="text-2xl md:text-3xl font-black uppercase text-white flex items-center justify-between drop-shadow-md">{proj.title} <ArrowUpRight size={24} className="text-white group-hover:text-cyan-400 transition-colors"/></h3>
                </div>
              </div>
            </Interactive3DCard>
          ))}
        </div>
      </section>

      {/* SECTION 4 : CONTACT */}
      <section className="min-h-screen py-32 px-4 relative z-10 max-w-5xl mx-auto flex flex-col justify-center">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-2 space-y-4 bg-black/30 p-6 rounded-3xl border border-white/5 backdrop-blur-md">
            <h2 className="text-4xl md:text-5xl font-black uppercase leading-none tracking-tight">Ouvrir <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">Le Canal</span></h2>
            <p className="text-neutral-300 text-sm md:text-base leading-relaxed">Prêt à injecter une dose d'esthétique mathématique vibrante dans votre infrastructure numérique ? Envoyez le brief de votre vision.</p>
          </div>
          <div className="lg:col-span-3 p-8 rounded-3xl backdrop-blur-2xl bg-black/60 border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.7)]">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <input type="text" className="w-full bg-white/[0.05] border border-white/20 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-400 text-white transition-colors" placeholder="Nom/Entreprise" />
                <input type="email" className="w-full bg-white/[0.05] border border-white/20 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-fuchsia-400 text-white transition-colors" placeholder="Adresse Email" />
              </div>
              <textarea rows={4} className="w-full bg-white/[0.05] border border-white/20 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-400 text-white resize-none transition-colors" placeholder="Description de la vision..." />
              <button className="w-full py-4.5 bg-gradient-to-r from-cyan-400 via-purple-500 to-fuchsia-500 text-white text-xs uppercase tracking-widest font-black rounded-xl hover:shadow-[0_0_30px_rgba(244,63,94,0.4)] hover:scale-[1.02] transition-all flex items-center justify-center gap-2 shadow-lg">
                Transmettre la requête <Send size={14}/>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 px-4 bg-black/60 text-center text-[11px] tracking-[0.25em] uppercase text-neutral-500 font-bold relative z-10">
        &copy; 2026 NEXUS SYSTEMS. ALL QUANTUM CODE REGISTERED.
      </footer>
    </div>
  );
}