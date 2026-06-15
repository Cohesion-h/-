import React, { useState, useEffect, useRef } from 'react';
import { 
  Zap, ArrowRight, RefreshCw, Layers, Sliders, Play, 
  HelpCircle, Sparkles, Activity, Key, Globe, Eye, ChevronRight
} from 'lucide-react';
import { SUPPRESSED_PHYSICS_TOPICS } from '../data/cases';

interface PhysicsSandboxProps {
  onBack: () => void;
}

export default function PhysicsSandbox({ onBack }: PhysicsSandboxProps) {
  const [selectedTopicId, setSelectedTopicId] = useState('phys-06');
  
  // Wave Simulation States
  const [frequency, setFrequency] = useState<number>(7.83); // Hz
  const [amplitude, setAmplitude] = useState<number>(35);
  const [waveType, setWaveType] = useState<'longitudinal' | 'transverse'>('longitudinal');
  const [resonanceLogged, setResonanceLogged] = useState<string>('');
  
  // Arabic Root Calculator States
  const [arabicRoot, setArabicRoot] = useState('علم');
  const [permetationsList, setPermetationsList] = useState<string[]>([]);
  const [gematriaSum, setGematriaSum] = useState<number>(110); // Default for 'علم' (ع=70, ل=30, م=40)

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Gematria lookup table (حساب الجمل الكبير)
  const gematriaValues: { [key: string]: number } = {
    'أ': 1, 'ا': 1, 'ب': 2, 'ج': 3, 'د': 4, 'ه': 5, 'هـ': 5, 'و': 6, 'ز': 7, 'ح': 8, 'ط': 9,
    'ي': 10, 'ك': 20, 'ل': 30, 'م': 40, 'ن': 50, 'س': 60, 'ع': 70, 'ف': 80, 'ص': 90,
    'ق': 100, 'ر': 200, 'ش': 300, 'ت': 400, 'ث': 500, 'خ': 600, 'ذ': 700, 'ض': 800, 'ظ': 900,
    'غ': 1000, 'ء': 1, 'ئ': 1, 'ؤ': 1, 'ة': 5, 'ى': 10
  };

  // Compute permutations of 3 letters representing the roots
  const computeRootAlgebra = (rootString: string) => {
    const cleanRoot = rootString.replace(/\s+/g, '').trim();
    if (cleanRoot.length !== 3) {
      setPermetationsList([]);
      return;
    }

    const l1 = cleanRoot[0];
    const l2 = cleanRoot[1];
    const l3 = cleanRoot[2];

    // Mathematical permutations (6 transitions)
    const perms = [
      l1 + l2 + l3,
      l1 + l3 + l2,
      l2 + l1 + l3,
      l2 + l3 + l1,
      l3 + l1 + l2,
      l3 + l2 + l1
    ];

    // De-duplicate in case of repeated letters
    const docUnique = Array.from(new Set(perms));
    setPermetationsList(docUnique);

    // Dynamic Gematria sum
    let sum = 0;
    for (const char of cleanRoot) {
      sum += gematriaValues[char] || 0;
    }
    setGematriaSum(sum);
  };

  useEffect(() => {
    computeRootAlgebra(arabicRoot);
  }, [arabicRoot]);

  // Hook to draw waves on HTML5 canvas in real-time
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let offset = 0;

    const render = () => {
      // Dynamically scale canvas pixels to actual container scale to prevent smartphone stretch/blur
      if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const midY = height / 2;

      ctx.strokeStyle = '#8abfea';
      ctx.lineWidth = 1.5;

      if (waveType === 'transverse') {
        // Hertzian waves representation (Slinky up and down curves)
        ctx.beginPath();
        for (let x = 0; x < width; x++) {
          const angle = (x / width) * frequency * Math.PI * 2 + offset;
          const y = midY + Math.sin(angle) * amplitude;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        // Draw node compression grids and labels
        ctx.fillStyle = 'rgba(138, 191, 234, 0.1)';
        ctx.fillRect(0, midY - amplitude, width, amplitude * 2);
      } else {
        // Scalar Longitudinal/Aetheric Waves (Compression & rarefaction dots)
        const densityMultiplier = frequency;
        const numDots = 280;
        
        ctx.fillStyle = '#8abfea';
        for (let i = 0; i < numDots; i++) {
          const baseIdx = (i / numDots) * width;
          // Compression shift based on longitudinal displacement
          const displacement = Math.sin((baseIdx / width) * densityMultiplier * Math.PI * 2 + offset) * amplitude;
          const x = baseIdx + displacement;
          
          // Draw columns of particles to represent air/ether compression
          for (let yOffset = -25; yOffset <= 25; yOffset += 8) {
            const y = midY + yOffset + Math.random() * 2;
            const size = Math.abs(displacement) < 5 ? 2.2 : 1.2; // Show compressed particles as bigger core nodes
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Check specialized resonance targets
      if (Math.abs(frequency - 7.83) < 0.1) {
        setResonanceLogged('Atmospheric Schumann Cavity Resonance Lock (7.83 Hz) acquired. Suppressed Aether conduction initialized.');
      } else if (Math.abs(frequency - 33.3) < 0.1) {
        setResonanceLogged('Cleopatra’s Alchemical Chrysopoeia lock (33.3 Hz). Golden ratio alignment.');
      } else if (Math.abs(frequency - 432) < 5) {
        setResonanceLogged('Natural Cohesion harmonic (432 Hz). Water EZ structure activated.');
      } else {
        setResonanceLogged('');
      }

      offset -= 0.12; // Controls velocity of waves
      animationId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationId);
  }, [frequency, amplitude, waveType]);

  const activeTopic = SUPPRESSED_PHYSICS_TOPICS.find(t => t.id === selectedTopicId) || SUPPRESSED_PHYSICS_TOPICS[0];

  return (
    <div className="min-h-screen bg-brand-bg text-[#e3e2e6] font-sans p-6" dir="rtl">
      
      {/* HUD navigation bar */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between border-b border-[#d0d7de]/15 pb-4 mb-6 gap-4">
        <div className="flex items-center gap-3">
          <Zap className="w-8 h-8 text-[#8abfea] animate-bounce" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-white">مختبر الفيزياء المقموعة واللسان العربي الموحد</h1>
              <span className="text-[9px] bg-emerald-950 text-emerald-400 border border-emerald-900/60 px-2 py-0.5 rounded font-mono font-bold animate-pulse">SUPPRESSED PHYSICS LAB</span>
            </div>
            <p className="text-xs text-slate-400">فحص وتجربة فيزياء الأثير والرفع الصوتي والجبر اللغوي للأرقام</p>
          </div>
        </div>

        <button 
          onClick={onBack}
          id="exit-physics-btn"
          className="px-4 py-2 bg-gradient-to-l from-slate-900 to-slate-800 border border-[#d0d7de]/15 rounded-lg text-xs font-bold text-white hover:text-[#8abfea] hover:border-[#8abfea] transition-all cursor-pointer flex items-center gap-2"
        >
          <span>الخروج للوحة المركزية</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Area: Live Interactive Wave Sandbox & Arabic Permuter */}
        <section className="lg:col-span-8 space-y-8">
          
          {/* Wave Sandbox Simulator */}
          <div className="glass-panel p-6 rounded-2xl border border-[#d0d7de]/12 space-y-6">
            <div className="flex justify-between items-center border-b border-[#d0d7de]/10 pb-3">
              <div>
                <span className="text-[10px] text-[#8abfea] font-mono block font-bold">ATMOSPHERIC WAVE EMULATOR</span>
                <h3 className="text-md font-black text-white">محاكي رنين الموجات العددية الطولية (Scalar Waves)</h3>
              </div>
              
              {/* Type toggle buttons */}
              <div className="flex gap-1.5 bg-[#0d0e11] p-1 rounded-lg border border-[#d0d7de]/10 text-[10px] font-bold">
                <button 
                  onClick={() => setWaveType('longitudinal')}
                  className={`px-3 py-1.5 rounded transition-all cursor-pointer ${waveType === 'longitudinal' ? 'bg-[#8abfea] text-[#001e30]' : 'text-slate-400'}`}
                >
                  طولية (أثيرية عدديّة)
                </button>
                <button 
                  onClick={() => setWaveType('transverse')}
                  className={`px-3 py-1.5 rounded transition-all cursor-pointer ${waveType === 'transverse' ? 'bg-[#8abfea] text-[#001e30]' : 'text-slate-400'}`}
                >
                  مستعرضة (كهرومغناطيسية هيرتز)
                </button>
              </div>
            </div>

            {/* Simulated scope screen */}
            <div className="bg-[#0d0e11] p-4 rounded-xl border border-[#d0d7de]/8 relative overflow-hidden">
              <div className="absolute top-2 right-2 text-[9px] font-mono text-slate-500 select-none">
                SARDAL OSCILLOSCOPE CH-01
              </div>
              <canvas 
                ref={canvasRef} 
                width={700} 
                height={160} 
                className="w-full h-40 bg-transparent block"
              />
              {/* Overlay HUD indicators */}
              <div className="absolute bottom-2 left-2 flex gap-4 text-[9px] font-mono text-slate-500">
                <div>FREQ: <span className="text-[#8abfea] font-bold">{frequency} Hz</span></div>
                <div>AMP: <span className="text-[#8abfea] font-bold">{amplitude} uV</span></div>
                <div>MEDIUM: <span className="text-emerald-400 font-bold">KWT-AETHER-VOID</span></div>
              </div>
            </div>

            {/* Special Resonance acquired log block */}
            {resonanceLogged && (
              <div className="p-3 bg-emerald-950/20 border border-emerald-900/60 rounded-lg flex gap-3 text-xs text-emerald-400 animate-pulse">
                <Sparkles className="w-5 h-5 shrink-0" />
                <span className="font-semibold leading-relaxed">{resonanceLogged}</span>
              </div>
            )}

            {/* Interaction sliders for controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1 bg-brand-surface/60 p-4 rounded-xl border border-[#d0d7de]/8">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-bold">تعديل التردد الحركي الفردي (Frequency Hz)</span>
                  <span className="font-mono text-[#8abfea] font-bold">{frequency} Hz</span>
                </div>
                <input 
                  type="range" 
                  min="0.1" 
                  max="100" 
                  step="0.05"
                  value={frequency} 
                  onChange={e => setFrequency(parseFloat(e.target.value))}
                  className="w-full accent-[#8abfea] bg-[#1b1b1f] h-1.5 rounded cursor-pointer"
                />
                <div className="flex gap-2 justify-end pt-1">
                  <button 
                    onClick={() => setFrequency(7.83)}
                    className="text-[9px] bg-[#0d0e11] border border-[#d0d7de]/10 rounded px-1.5 py-0.5 hover:text-white transition-colors"
                  >
                    رنين شومان (7.83)
                  </button>
                  <button 
                    onClick={() => setFrequency(33.3)}
                    className="text-[9px] bg-[#0d0e11] border border-[#d0d7de]/10 rounded px-1.5 py-0.5 hover:text-white transition-colors"
                  >
                    النسبة الذهبية (33.3)
                  </button>
                  <button 
                    onClick={() => setFrequency(432)}
                    className="text-[9px] bg-[#0d0e11] border border-[#d0d7de]/10 rounded px-1.5 py-0.5 hover:text-white transition-colors"
                  >
                    مكثف الماء (432)
                  </button>
                </div>
              </div>

              <div className="space-y-1 bg-brand-surface/60 p-4 rounded-xl border border-[#d0d7de]/8">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-bold">تعديل شدة واهتزاز المجال (Amplitude)</span>
                  <span className="font-mono text-[#8abfea] font-bold">{amplitude} uV</span>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="80" 
                  value={amplitude} 
                  onChange={e => setAmplitude(parseInt(e.target.value))}
                  className="w-full accent-[#8abfea] bg-[#1b1b1f] h-1.5 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Arabic root algebraic permutation engine */}
          <div className="glass-panel p-6 rounded-2xl border border-[#d0d7de]/12 space-y-6">
            <div>
              <span className="text-[10px] text-[#8abfea] font-mono block font-bold">ALU-ARABIC ROOT COMPILER</span>
              <h3 className="text-md font-black text-white">محرك الجبر اللغوي وحساب الجُمَّل (الأصالة الرمزية)</h3>
              <p className="text-xs text-slate-400 mt-1">اكتب أي جذر ثلاثي عربي واكتشف التصاريف الستة الهندسية ومجموعه الرمزي</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Inputs */}
              <div className="md:col-span-5 space-y-3 p-4 bg-slate-900 rounded-xl border border-[#d0d7de]/8">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">أدخل جذراً ثلاثياً (3 حروف عربية):</label>
                  <input 
                    type="text" 
                    maxLength={3}
                    value={arabicRoot}
                    onChange={e => setArabicRoot(e.target.value.replace(/[^أ-ي]/g, ''))} // Filter only arabic characters
                    className="w-full bg-[#0d0e11] border border-[#d0d7de]/12 text-center text-xl font-black text-amber-500 p-2 tracking-widest focus:outline-none"
                    placeholder="علم"
                  />
                </div>
                
                {/* Result Sum */}
                <div className="flex justify-between items-center bg-[#1b1b1f] px-3 py-2 rounded text-xs font-mono">
                  <span className="text-slate-400">الوزن الجبري (حساب الجُمَّل الكلي):</span>
                  <span className="text-2xl font-black text-[#8abfea]">{gematriaSum} KWD-V</span>
                </div>
              </div>

              {/* Permutation displays */}
              <div className="md:col-span-7 space-y-3.5">
                <span className="text-[10px] text-slate-500 font-mono block uppercase font-bold">الجوانب الستة للجذر اللغوي (مقاومة الذوبان):</span>
                <div className="grid grid-cols-3 gap-2 text-center">
                  {permetationsList.map((perm, pIdx) => (
                    <div key={pIdx} className="p-2.5 bg-brand-surface border border-orange-500/10 rounded-lg hover:border-orange-500/40 hover:bg-[#1b1b1f] transition-all group">
                      <div className="text-lg font-black text-white group-hover:text-orange-400 transition-colors">{perm}</div>
                      <div className="text-[8px] text-slate-500 font-mono mt-1">توليد {pIdx + 1}</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Right Area: Suppressed Physics Topics Selector & Details */}
        <section className="lg:col-span-4 space-y-6">
          
          {/* Suppressed topics links */}
          <div className="glass-panel rounded-2xl border border-[#d0d7de]/12 p-6 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#8abfea]" />
              <span>قائمة الشواهد والأدلة العلمية</span>
            </h3>

            <div className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-y-auto h-auto lg:h-[260px] pb-3 lg:pb-0 pr-1 scrollbar-thin">
              {SUPPRESSED_PHYSICS_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => setSelectedTopicId(topic.id)}
                  className={`w-[230px] lg:w-full shrink-0 text-right p-3 rounded-xl border transition-all cursor-pointer block group ${
                    selectedTopicId === topic.id 
                    ? 'bg-[#8abfea]/10 border-[#8abfea] text-[#8abfea]' 
                    : 'border-[#d0d7de]/10 bg-brand-surface/40 hover:bg-brand-surface text-slate-300'
                  }`}
                  id={`phys-card-btn-${topic.id}`}
                >
                  <h4 className="text-xs font-black group-hover:text-[#8abfea] transition-colors whitespace-normal leading-relaxed">{topic.titleAr}</h4>
                  <p className="text-[9px] text-[#c1c7cf] mt-1 font-mono">{topic.title}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Active Topic detailed box */}
          <div className="glass-panel rounded-2xl border border-[#d0d7de]/12 p-6 space-y-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-12 h-12 bg-gradient-to-br from-[#8abfea]/5 to-transparent" />
            
            <div>
              <span className="text-[9px] text-slate-500 font-mono block">TOPIC INVESTIGATION FILE</span>
              <h4 className="text-md font-bold text-white mt-1">{activeTopic.titleAr}</h4>
              <p className="text-[10px] text-slate-400 font-mono uppercase border-b border-[#d0d7de]/8 pb-2.5 mb-3">{activeTopic.title}</p>
            </div>

            <div className="space-y-3.5 text-xs text-slate-300 leading-relaxed">
              <p>{activeTopic.description}</p>
              
              <div className="p-3 bg-[#0d0e11] rounded-lg border border-orange-500/10">
                <span className="text-[9px] text-orange-400 font-mono font-bold block mb-1">الأدلة المادية المسجلة:</span>
                <p className="text-slate-400 leading-normal">{activeTopic.evidence}</p>
              </div>

              <div className="p-3 bg-[#0d0e11] rounded-lg border border-[#8abfea]/10">
                <span className="text-[9px] text-[#8abfea] font-mono font-semibold block mb-1">المكافئ والمحاكاة التقنية المعاصرة:</span>
                <p className="text-slate-400 leading-normal">{activeTopic.modernAnalog}</p>
              </div>
            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
