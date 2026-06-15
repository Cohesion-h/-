import React, { useState } from 'react';
import { 
  Terminal, Shield, Coins, Layers, MessageSquare, Zap, Clock, 
  MapPin, AlertTriangle, ChevronRight, Search, FileText, Check, 
  Eye, CornerDownLeft, Lock, Unlock, HelpCircle, RefreshCw, Activity, ShieldAlert
} from 'lucide-react';
import { THREADS, COLD_CASES } from '../data/cases';
import PhysicsSandbox from './PhysicsSandbox';
import ApotheosisVisualizer from './ApotheosisVisualizer';

interface HistoricalForensicsProps {
  onBack: () => void;
}

export default function HistoricalForensics({ onBack }: HistoricalForensicsProps) {
  const [forensicTab, setForensicTab] = useState<'cases' | 'physics' | 'modern'>('cases');
  const [selectedThreadId, setSelectedThreadId] = useState<string>('thread-01');
  const [selectedCaseId, setSelectedCaseId] = useState<string>('case-01');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Decryptor puzzle state
  const [cipherInput, setCipherInput] = useState('WKH WUXWK LV ZLWVHQVHG EB WKHP'); // Decrypts using ROT-3 to "THE TRUTH IS WITNESSED BY THEM"
  const [decryptionKey, setDecryptionKey] = useState<number>(3); // ROT shift key
  const [customPlaintext, setCustomPlaintext] = useState('');
  const [customShift, setCustomShift] = useState(3);

  // Substitution logic helper
  const performROT = (text: string, shift: number) => {
    return text.split('').map(char => {
      const code = char.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 + shift) % 26) + 65);
      }
      if (code >= 97 && code <= 122) {
        return String.fromCharCode(((code - 97 + shift) % 26) + 97);
      }
      return char;
    }).join('');
  };

  const getThreadIcon = (iconName: string) => {
    switch (iconName) {
      case 'Dna': return <Shield className="w-4 h-4 text-orange-500" />;
      case 'Coins': return <Coins className="w-4 h-4 text-emerald-500" />;
      case 'Layers': return <Layers className="w-4 h-4 text-red-500" />;
      case 'MessageSquareOff': return <MessageSquare className="w-4 h-4 text-blue-500" />;
      case 'Zap': return <Zap className="w-4 h-4 text-purple-500" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const activeThread = THREADS.find(t => t.id === selectedThreadId) || THREADS[0];
  const activeCase = COLD_CASES.find(c => c.id === selectedCaseId) || COLD_CASES[0];

  // Filtering cases by search
  const filteredCases = COLD_CASES.filter(c => {
    const matchSearch = c.titleAr.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        c.summary.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        c.details.some(d => d.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchSearch;
  });

  return (
    <div className="min-h-screen bg-brand-bg text-[#e3e2e6] font-sans p-6" dir="rtl">
      
      {/* HUD navigation bar */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between border-b border-[#d0d7de]/15 pb-4 mb-6 gap-4">
        <div className="flex items-center gap-3">
          <Terminal className="w-8 h-8 text-orange-500 animate-pulse" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-white">وثائق التحقيق الجنائي الكرونولوجي للحقائق</h1>
              <span className="text-[9px] bg-orange-500/10 text-orange-500 border border-orange-500/30 px-2 py-0.5 rounded font-mono font-bold animate-pulse">EPISTEMIC CRYPT</span>
            </div>
            <p className="text-xs text-slate-400 font-medium">قراءة وتحليل هياكل القوة الباطنية والفيزياء الكونية من بابل إلى شبكات الحوسبة</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          {/* Sub tabs for navigating inside forensics */}
          <div className="flex overflow-x-auto scrollbar-none whitespace-nowrap bg-[#0d0e11] p-1 rounded-lg border border-[#d0d7de]/10 text-xs font-bold gap-1 w-full sm:w-auto">
            <button 
              onClick={() => setForensicTab('cases')}
              id="subtab-cases-btn"
              className={`px-3 py-1.5 rounded transition-all shrink-0 cursor-pointer ${forensicTab === 'cases' ? 'bg-orange-500 text-[#121316] font-bold shadow-[0_0_8px_rgba(245,158,11,0.3)]' : 'text-slate-400 hover:text-white'}`}
            >
              ملفات القضايا الـ 10
            </button>
            <button 
              onClick={() => setForensicTab('physics')}
              id="subtab-physics-btn"
              className={`px-3 py-1.5 rounded transition-all shrink-0 cursor-pointer ${forensicTab === 'physics' ? 'bg-orange-500 text-[#121316] font-bold shadow-[0_0_8px_rgba(245,158,11,0.3)]' : 'text-slate-400 hover:text-white'}`}
            >
              مختبر الفيزياء واللسان
            </button>
            <button 
              onClick={() => setForensicTab('modern')}
              id="subtab-modern-btn"
              className={`px-3 py-1.5 rounded transition-all shrink-0 cursor-pointer ${forensicTab === 'modern' ? 'bg-orange-500 text-[#121316] font-bold shadow-[0_0_8px_rgba(245,158,11,0.3)]' : 'text-slate-400 hover:text-white'}`}
            >
              مخطط الروابط الكرونولوجية الكبرى
            </button>
          </div>

          <button 
            onClick={onBack}
            id="back-launcher-btn"
            className="px-4 py-2 bg-gradient-to-l from-slate-900 to-slate-800 border border-[#d0d7de]/15 rounded-lg text-xs font-bold text-white hover:text-orange-400 hover:border-orange-500 transition-all cursor-pointer flex items-center gap-2 shrink-0"
          >
            <span>الخروج للمنفذ</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Render selected forensic tabs */}

        {/* TAB 1: COLD CASES (CHRONO-LOOM) */}
        {forensicTab === 'cases' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            <section className="lg:col-span-8 space-y-8">
              
              {/* Thread Loom Wireframe */}
              <div className="glass-panel rounded-2xl border border-[#d0d7de]/12 p-6">
                <span className="text-xs font-mono text-orange-500 block mb-2 font-bold uppercase">THE INTERACTIVE CHRONO-LOOM</span>
                <h2 className="text-lg font-black text-white mb-4">الخيوط الخمسة المركزية للتوارث المعرفي الموازي</h2>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {THREADS.map((th) => (
                    <button
                      key={th.id}
                      onClick={() => setSelectedThreadId(th.id)}
                      className={`px-3 py-2.5 rounded-lg border text-right transition-all cursor-pointer flex-1 min-w-[130px] flex items-center gap-2 ${
                        selectedThreadId === th.id 
                        ? 'bg-[#1b1b1f] border-orange-500 text-orange-00 shadow-[0_0_12px_rgba(245,158,11,0.15)] ring-1 ring-orange-500' // orange highlight
                        : 'border-[#d0d7de]/10 bg-brand-surface/40 hover:bg-brand-surface text-slate-400 hover:text-white'
                      }`}
                      id={`loom-thread-${th.id}`}
                    >
                      <span className="p-1 rounded bg-[#0d0e11]/60 shrink-0">
                        {getThreadIcon(th.icon)}
                      </span>
                      <span className="text-xs font-bold leading-tight">{th.titleAr}</span>
                    </button>
                  ))}
                </div>

                <div className="p-5 bg-[#0d0e11] rounded-xl border border-[#d0d7de]/8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-orange-500/5 to-transparent pointer-events-none" />
                  
                  <div className="flex flex-col md:flex-row items-start justify-between gap-4 border-b border-[#d0d7de]/8 pb-4 mb-4">
                    <div>
                      <h3 className="text-md font-black text-white flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeThread.color }} />
                        <span>مغزل: {activeThread.titleAr}</span>
                      </h3>
                      <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">{activeThread.title} Series</p>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed max-w-md text-right">{activeThread.description}</p>
                  </div>

                  <div className="relative pt-2">
                    <span className="text-[10px] text-slate-500 font-mono block mb-3 font-semibold uppercase">سلسلة التمدد الكرونولوجي وتدفق الأصول:</span>
                    <div className="flex flex-wrap items-center gap-2 py-1">
                      {activeThread.chain.map((node, nIdx) => (
                        <React.Fragment key={nIdx}>
                          <div className="px-3 py-1.5 rounded bg-brand-surface border border-[#d0d7de]/12 text-xs font-bold text-white shadow-sm hover:border-orange-500/50 transition-colors">
                            {node}
                          </div>
                          {nIdx < activeThread.chain.length - 1 && (
                            <span className="text-orange-500/40 select-none font-bold text-xs">←</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Selected Dossier detailed box */}
              <div className="glass-panel rounded-2xl border border-[#d0d7de]/12 p-8 relative">
                <div className="absolute top-0 left-0 p-4">
                  <span className={`text-[10px] font-mono px-3 py-1 rounded border uppercase font-bold ${
                    activeCase.classification === 'critical' ? 'bg-red-950/20 text-red-500 border-red-900/40' : 'bg-amber-950/20 text-text-amber-500 border-amber-900/40'
                  }`}>
                    {activeCase.classification === 'critical' ? 'تصنيف: حرج سيادياً' : 'تصنيف: مرتفع الأهمية'}
                  </span>
                </div>

                <div className="case-meta px-4 py-2 mb-4 rounded flex items-center justify-between text-[11px] text-slate-400">
                  <div>
                    <span className="text-orange-500 font-bold">الملف الجنائي: {activeCase.id.toUpperCase()}</span> | {activeCase.period}
                  </div>
                  <div className="flex items-center gap-1 font-mono text-xs">
                    <MapPin className="w-3.5 h-3.5 text-orange-500" />
                    <span>{activeCase.location}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-black text-white mb-2">{activeCase.titleAr}</h3>
                <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest border-b border-[#d0d7de]/8 pb-3 mb-4">{activeCase.title}</p>
                
                <p className="text-xs text-[#8abfea] font-semibold leading-relaxed mb-4">{activeCase.summary}</p>

                <div className="space-y-3 mb-6">
                  <h4 className="text-xs text-slate-300 font-bold uppercase tracking-wider">تفاصيل وحقائق الاستجواب الجنائي:</h4>
                  <ul className="space-y-2 text-xs text-slate-400 leading-relaxed list-disc list-inside">
                    {activeCase.details.map((detail, dIdx) => (
                      <li key={dIdx} className="mr-2">{detail}</li>
                    ))}
                  </ul>
                </div>

                <div className="evidence-block p-4 rounded-xl border-[#d0d7de]/10 space-y-2">
                  <span className="text-[10px] text-orange-500 font-mono block font-bold">DOCUMENTARY SOURCE EVIDENCE</span>
                  <h5 className="text-xs font-bold text-white">الأدلة الوثائقية والشهادات والاعترافات المسجلة:</h5>
                  <div className="space-y-2">
                    {activeCase.evidence.map((ev, evIdx) => (
                      <p key={evIdx} className="text-xs text-[#c1c7cf] italic leading-relaxed">
                        « {ev} »
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-6 p-4 bg-[#121316] border border-orange-500/20 rounded-xl relative">
                  <h5 className="text-xs font-bold text-orange-400 mb-1 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>التحليل الإبستمولوجي والتشخيص السيادي للباحث:</span>
                  </h5>
                  <p className="text-xs text-slate-300 leading-relaxed">{activeCase.conclusion}</p>
                </div>
              </div>
            </section>

            {/* Right Sidebar: Cases directory & Cryptograms */}
            <section className="lg:col-span-4 space-y-6">
              
              <div className="glass-panel rounded-2xl border border-[#d0d7de]/12 p-6 space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <FileText className="w-4 h-4 text-orange-500" />
                  <span>دليل القضايا الباردة الـ 10</span>
                </h3>

                <div className="relative">
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="ابحث في سجلات الأدلة والحقائق..."
                    className="w-full bg-[#0d0e11] border border-[#d0d7de]/12 text-xs text-white p-2.5 rounded focus:outline-none focus:border-orange-500 pr-8 text-right font-semibold"
                  />
                  <Search className="w-4 h-4 text-slate-500 absolute top-3 right-2.5" />
                </div>

                <div className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-y-auto h-auto lg:h-[350px] pb-3 lg:pb-0 pr-1 scrollbar-thin">
                  {filteredCases.map((cs) => (
                    <button
                      key={cs.id}
                      onClick={() => setSelectedCaseId(cs.id)}
                      className={`w-[240px] lg:w-full shrink-0 text-right p-3 rounded-xl border transition-all cursor-pointer block group ${
                        selectedCaseId === cs.id 
                        ? 'bg-orange-500/10 border-orange-500 text-orange-400 ring-1 ring-orange-500/50' 
                        : 'border-[#d0d7de]/10 bg-brand-surface/40 hover:bg-brand-surface text-slate-300'
                      }`}
                    >
                      <div className="flex justify-between items-baseline gap-1 mb-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">{cs.id}</span>
                        <span className={`w-2 h-2 rounded-full ${cs.classification === 'critical' ? 'bg-red-500' : 'bg-amber-500'}`} />
                      </div>
                      <h4 className="text-xs font-black group-hover:text-orange-400 transition-colors whitespace-normal leading-relaxed">{cs.titleAr}</h4>
                      <div className="flex justify-between text-[9px] text-[#c1c7cf] mt-1 font-mono">
                        <span>{cs.period}</span>
                        <span className="truncate max-w-[120px]">{cs.location}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Cryptogram decoder solver */}
              <div className="glass-panel rounded-2xl border border-[#d0d7de]/12 p-6 space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#8abfea]" />
                  <span>مفكك ونظام استرجاع الشيفرات كابال</span>
                </h3>
                <p className="text-[11px] text-slate-400 leading-normal">
                  المجوس وفرسان الهيكل والصباح شفروا المتون الهرمسية بمكعبات إزاحة. استخدم الأداة لفك الرموز.
                </p>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">الشفرة المدخلة للتفكيك (Substitution):</label>
                    <input 
                      type="text" 
                      value={cipherInput}
                      onChange={e => setCipherInput(e.target.value.toUpperCase())}
                      className="w-full bg-[#0d0e11] border border-[#d0d7de]/12 font-mono text-xs text-yellow-500 p-2 text-right uppercase focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-slate-400">مفتاح الإزاحة (Shift Key):</span>
                      <span className="font-mono text-[#8abfea] font-bold">ROT-{decryptionKey}</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="25" 
                      value={decryptionKey} 
                      onChange={e => setDecryptionKey(parseInt(e.target.value))}
                      className="w-full accent-[#8abfea] bg-[#1b1b1f] h-1"
                    />
                  </div>

                  <div className="p-3 bg-[#0d0e11] border border-[#d0d7de]/10 rounded-lg">
                    <span className="text-[10px] text-[#8abfea] font-mono block mb-1 uppercase">المخرجات بعد الفك (DECRYPTED):</span>
                    <p className="font-mono text-xs text-emerald-400 text-center tracking-wider font-bold">
                      {performROT(cipherInput, 26 - decryptionKey)}
                    </p>
                  </div>
                </div>
              </div>

            </section>

          </div>
        )}

        {/* TAB 2: SUPPRESSED PHYSICS & ARABIC ROOT SYSTEM */}
        {forensicTab === 'physics' && (
          <PhysicsSandbox onBack={() => setForensicTab('cases')} />
        )}

        {/* TAB 3: MODERN APOTHEOSIS (LAVENDER / HABSORA) */}
        {forensicTab === 'modern' && (
          <ApotheosisVisualizer />
        )}

      </div>
    </div>
  );
}
