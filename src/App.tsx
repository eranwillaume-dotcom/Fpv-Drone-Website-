import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { Cpu, Crosshair, Zap, Shield, Target, Menu, ChevronRight, Activity, Radio, Minimize2 } from 'lucide-react';

// --- Constants & Assets ---
const ASSETS = {
  BACKGROUND: '/src/assets/images/lunar_background_1777964862044.png',
  FRAME: '/src/assets/images/drone_frame_1777964878412.png',
  MOTOR: '/src/assets/images/drone_motor_1777964895532.png',
  STACK: '/src/assets/images/drone_stack_1777964912529.png',
  CAMERA: '/src/assets/images/drone_camera_1777964938383.png',
  FULL: '/src/assets/images/drone_full_hero_1777964958697.png',
};

const COMPONENTS = [
  {
    id: 'frame',
    name: 'CARBON X-CHASSIS',
    image: ASSETS.FRAME,
    specs: ['ULTRA-LIGHTWEIGHT', 'GRADE 4 CARBON', 'REINFORCED JOINTS'],
    callout: '01',
    metric: 'WEIGHT: 142G',
  },
  {
    id: 'stack',
    name: 'NEURAL FLIGHT CORE',
    image: ASSETS.STACK,
    specs: ['F7 PROCESSOR', 'BLHELI_32 ESC', '6S COMPATIBLE'],
    callout: '02',
    metric: 'LATENCY: <1MS',
  },
  {
    id: 'motors',
    name: 'TITAN BRUSHLESS PRO',
    image: ASSETS.MOTOR,
    specs: ['2807 STATOR', '1800KV GOLD EDITION', 'CURVED MAGNETS'],
    callout: '03',
    metric: 'THRUST: 2400G',
  },
  {
    id: 'camera',
    name: 'EAGLE EYE OPTICS',
    image: ASSETS.CAMERA,
    specs: ['low-latency digital', '120FPS 4K', 'tactical IR sensor'],
    callout: '04',
    metric: 'FOV: 155°',
  },
];

// --- Utility Components ---

const HUDOverlay = () => (
  <div className="fixed inset-0 pointer-events-none z-50 mix-blend-overlay opacity-30">
    <div className="absolute top-8 left-8 border-l border-t border-gold w-12 h-12" />
    <div className="absolute top-8 right-8 border-r border-t border-gold w-12 h-12" />
    <div className="absolute bottom-8 left-8 border-l border-b border-gold w-12 h-12" />
    <div className="absolute bottom-8 right-8 border-r border-b border-gold w-12 h-12" />
    
    <div className="absolute top-1/2 left-4 -translate-y-1/2 space-y-4">
      <div className="w-1 h-32 bg-gold/20" />
      <div className="w-1 h-8 bg-gold" />
      <div className="w-1 h-32 bg-gold/20" />
    </div>
    
    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-8 font-mono text-[10px] tracking-[0.2em] text-gold">
      <span>XY-45.2 // Z-TRACKING</span>
      <div className="w-24 h-px bg-gold/30" />
      <span>STABLE_LOCK_ACQUIRED</span>
    </div>
  </div>
);

const Navbar = () => (
  <nav className="fixed top-0 inset-x-0 h-24 px-8 flex items-center justify-between z-[100] bg-gradient-to-b from-black/80 to-transparent">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 border border-gold flex items-center justify-center group cursor-pointer hover:bg-gold transition-colors">
        <Menu className="w-5 h-5 text-gold group-hover:text-black" />
      </div>
      <span className="font-display font-bold text-xl tracking-tighter">X-1 TACTICAL</span>
    </div>
    <div className="hidden md:flex items-center gap-12 font-display text-[10px] font-medium tracking-[0.3em] text-white/50">
      <a href="#" className="hover:text-gold transition-colors">CONFIGURATION</a>
      <a href="#" className="hover:text-gold transition-colors">TELEMETRY</a>
      <a href="#" className="hover:text-gold transition-colors">ORDER UNIT</a>
    </div>
    <div className="w-10 h-10 border border-white/20 flex items-center justify-center font-mono text-[10px] text-white/50">
      US_EN
    </div>
  </nav>
);

// --- Main App Component ---

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={containerRef} className="relative bg-black min-h-[800vh]">
      <HUDOverlay />
      <Navbar />
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0">
        <motion.div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url(${ASSETS.BACKGROUND})`,
            scale: useTransform(smoothScroll, [0, 1], [1, 1.2]),
            filter: useTransform(smoothScroll, [0, 0.1], ["brightness(0.3) blur(0px)", "brightness(0.6) blur(0px)"])
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
        {/* Volumetric Fog Effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.05)_0%,transparent_70%)]" />
      </div>

      {/* --- Section 1: Intro --- */}
      <section className="sticky top-0 h-screen flex flex-col items-center justify-center z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.5, delay: 0.5 }}
           className="text-center space-y-6"
        >
          <motion.div 
            className="font-display text-[10px] tracking-[0.8em] text-gold mb-4"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            SYSTEM_BOOTING // VERSION 4.0
          </motion.div>
          <h1 className="font-display font-bold text-7xl md:text-9xl tracking-tighter leading-none">
            PRECISION.<br />POWER.
          </h1>
          <div className="flex items-center justify-center gap-12 mt-12">
            <div className="w-12 h-px bg-gold/50" />
            <span className="font-display text-sm tracking-[0.5em] text-gold">DOMINANCE.</span>
            <div className="w-12 h-px bg-gold/50" />
          </div>
        </motion.div>
        
        <motion.div 
          style={{ opacity: useTransform(smoothScroll, [0, 0.05], [1, 0]) }}
          className="absolute bottom-12 flex flex-col items-center gap-4 cursor-pointer"
        >
          <span className="font-display text-[10px] tracking-widest text-white/30 italic font-medium uppercase">SCROLL_TO_ASSEMBLE</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-px h-12 bg-white/20"
          />
        </motion.div>
      </section>

      {/* --- Section 2: Assembly Sequence --- */}
      <section className="relative h-[500vh] z-10">
        {/* We use the current scroll position to drive which component is "assembled" */}
        {COMPONENTS.map((part, index) => {
          const start = 0.15 + (index * 0.15);
          const end = start + 0.15;
          
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const opacity = useTransform(smoothScroll, [start - 0.05, start, end, end + 0.05], [0, 1, 1, 0]);
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const y = useTransform(smoothScroll, [start - 0.05, start, end], [100, 0, -50]);
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const scale = useTransform(smoothScroll, [start, end], [0.8, 1.2]);

          return (
            <motion.div 
              key={part.id}
              style={{ opacity, y }}
              className="sticky top-0 h-screen flex items-center justify-center pointer-events-none"
            >
              <div className="relative w-full max-w-6xl px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="relative aspect-square">
                  {/* Decorative Elements */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    className="absolute inset-0 border border-gold/10 rounded-full scale-125" 
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.img 
                      style={{ scale }}
                      src={part.image} 
                      alt={part.name}
                      className="w-full h-full object-contain mix-blend-screen"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-3xl text-gold font-bold italic">{part.callout}</span>
                    <div className="h-px flex-1 bg-gold/30" />
                  </div>
                  
                  <div className="space-y-2 text-left">
                    <h2 className="font-display text-5xl font-bold tracking-tighter">{part.name}</h2>
                    <p className="font-mono text-xs text-gold/60 tracking-widest uppercase">{part.metric}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {part.specs.map((spec) => (
                      <div key={spec} className="flex items-center gap-3 text-white/50">
                        <div className="w-1 h-1 bg-gold" />
                        <span className="font-display text-[10px] tracking-[0.2em] uppercase">{spec}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-8 flex items-center gap-8">
                    <div className="flex flex-col gap-1">
                      <div className="w-24 h-1 bg-gold/10 relative overflow-hidden">
                        <motion.div 
                          initial={{ x: '-100%' }}
                          whileInView={{ x: '0%' }}
                          transition={{ duration: 1.5, delay: 0.2 }}
                          className="absolute inset-0 bg-gold" 
                        />
                      </div>
                      <span className="font-mono text-[8px] text-white/40 italic">STABILITY_CHECK: 99.8%</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* --- Section 3: Full Reveal & Hero --- */}
      <section className="sticky top-0 h-screen flex flex-col items-center justify-center z-20">
        <motion.div 
          style={{ 
            opacity: useTransform(smoothScroll, [0.8, 0.85, 0.95, 1], [0, 1, 1, 0.5]),
            scale: useTransform(smoothScroll, [0.8, 1], [0.9, 1.1])
          }}
          className="relative w-full max-w-7xl aspect-video flex items-center justify-center px-12"
        >
          <img 
            src={ASSETS.FULL} 
            alt="X-1 Full Tactical Drone"
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
          
          {/* Hero Callouts */}
          <div className="absolute top-1/4 left-1/4 hidden md:block">
            <div className="flex flex-col gap-2">
              <div className="w-32 h-px bg-gold" />
              <div className="pl-2 border-l border-gold/50">
                <span className="block font-display text-[10px] text-gold tracking-widest font-bold uppercase">STEALTH COATING</span>
                <span className="block font-mono text-[8px] text-white/40 uppercase">RADAR_CROSS_SECTION: MIN</span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-1/4 right-1/4 hidden md:block text-right">
            <div className="flex flex-col items-end gap-2">
              <div className="w-32 h-px bg-gold" />
              <div className="pr-2 border-r border-gold/50">
                <span className="block font-display text-[10px] text-gold tracking-widest font-bold uppercase">OMNI-DIRECTIONAL</span>
                <span className="block font-mono text-[8px] text-white/40 uppercase">SENSORS: 360° ACTIVE</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
           style={{ opacity: useTransform(smoothScroll, [0.88, 0.92], [0, 1]) }}
           className="mt-12 text-center"
        >
          <p className="font-display font-medium text-4xl tracking-tighter mb-8 max-w-2xl px-6 uppercase">
            A PIECE OF TACTICAL ART FOR THE ELITE EXPLORER.
          </p>
          <button className="px-10 py-4 bg-gold text-black font-display font-bold text-xs tracking-[0.3em] uppercase hover:bg-white transition-colors cursor-pointer">
            CONFIGURE YOUR UNIT
          </button>
        </motion.div>
      </section>

      {/* --- Section 4: Specifications Grid --- */}
      <section className="relative min-h-screen bg-black/90 p-12 md:p-24 z-30">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4 border-l border-gold/20 pl-8">
              <Activity className="w-8 h-8 text-gold mb-4" />
              <h3 className="font-display text-lg font-bold tracking-[0.1em] uppercase">PERFORMANCE</h3>
              <p className="font-sans text-sm text-white/40 leading-relaxed uppercase tracking-widest">
                Top speed of 180 km/h with a 0-100 time of 0.8 seconds. Engineered for brutal efficiency and extreme maneuvers.
              </p>
            </div>
            <div className="space-y-4 border-l border-gold/20 pl-8">
              <Radio className="w-8 h-8 text-gold mb-4" />
              <h3 className="font-display text-lg font-bold tracking-[0.1em] uppercase">LINK STABILITY</h3>
              <p className="font-sans text-sm text-white/40 leading-relaxed uppercase tracking-widest">
                AES-256 encrypted digital link with a range of 10km. No latency, no interference, pure tactical clarity.
              </p>
            </div>
            <div className="space-y-4 border-l border-gold/20 pl-8">
              <Shield className="w-8 h-8 text-gold mb-4" />
              <h3 className="font-display text-lg font-bold tracking-[0.1em] uppercase">ARMOR GRADE</h3>
              <p className="font-sans text-sm text-white/40 leading-relaxed uppercase tracking-widest">
                T-700 High Modulus carbon fiber frame with titanium fasteners. Built to withstand high-impact tactical deployment.
              </p>
            </div>
          </div>
          
          <div className="pt-24 border-t border-white/10 flex flex-col md:flex-row justify-between gap-12">
            <div className="space-y-2">
              <span className="font-display font-bold text-4xl tracking-tighter">X-1 TACTICAL</span>
              <p className="font-mono text-[10px] text-white/20 uppercase tracking-[0.4em]">© 2026 NEXUS DEFENSE SYSTEMS</p>
            </div>
            <div className="flex gap-12 font-display text-[10px] tracking-[0.2em] font-medium text-white/40">
              <div className="space-y-4">
                <p className="text-gold">NAVIGATE</p>
                <div className="flex flex-col gap-2">
                  <a href="#" className="hover:text-white transition-colors">GALLERY</a>
                  <a href="#" className="hover:text-white transition-colors">TECHNICAL DATA</a>
                  <a href="#" className="hover:text-white transition-colors">SUPPORT</a>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-gold">LEGAL</p>
                <div className="flex flex-col gap-2">
                  <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
                  <a href="#" className="hover:text-white transition-colors">LICENSE</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Background Particles layer (CSS only) */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-20">
        <div className="absolute w-[2px] h-[2px] bg-gold rounded-full top-[10%] left-[20%] animate-pulse" />
        <div className="absolute w-[1px] h-[1px] bg-white rounded-full top-[40%] left-[80%] animate-pulse delay-700" />
        <div className="absolute w-[3px] h-[3px] bg-gold rounded-full top-[70%] left-[30%] animate-pulse delay-1000" />
      </div>
    </div>
  );
}
