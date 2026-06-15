import React, { useState, useEffect } from 'react';
import { BookOpen, HelpCircle, Terminal, AlertTriangle, Key, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';

interface UnifiedLandingProps {
  onSelectWing: () => void;
}

export default function UnifiedLanding({ onSelectWing }: UnifiedLandingProps) {
  const [bootProgress, setBootProgress] = useState(0);
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'Tariqh Registry - Deep Historical Files Initializer...',
    'Integrity verification: SECURE.',
    'Epistemic Decryption Core: ACTIVE.',
    'System standby. Awaiting authorization...'
  ]);
  const [isBooted, setIsBooted] = useState(false);
  const [kuwaitTime, setKuwaitTime] = useState('');

  // Kuwait local time calculation (UTC+3)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const kwOffset = 3;
      const kwTime = new Date(utc + 3600000 * kwOffset);
      
      const timeStr = kwTime.toLocaleTimeString('ar-KW', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      const dateStr = kwTime.toLocaleDateString('ar-KW', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
      });
      setKuwaitTime(`${dateStr} | ${timeStr}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Simulate historical decryption sequence
  useEffect(() => {
    const logs = [
      'جاري استرجاع سلسلة التوارث المعرفي الموازي...',
      'تفكيك شيفرات السبي البابلي ونشأة كابالا الحروف (586 ق.م)...',
      'تحميل وثائق الكهانة وتحريف السيادة الزمنية ليوليوس قيصر (44 ق.م)...',
      'فك تشفير مراسلات قلاع فرسان الهيكل وأول ائتمان مصرفي موازٍ (1173 م)...',
      'مزامنة سجلات انتقالات القيد المفرد والمزدوج لمصرف ميديتشي بفلورنسا...',
      'سحب سجلات محفل Judenloge "الفجر الصاعد" وعقود روتشيلد (1807 م)...',
      'تدقيق وثائق إسقاط الخلافة الإسلامية وتجنيد سالونيك للجيش الثالث...',
      'قراءة براءات اختراع الأثير المضمومة لنيكولا تسلا والفيزياء العددية الطولية...',
      'تم فك الحظر عن 10 قضايا سردية كبرى وأدلة اللسان العربي الموحد.',
      'صرح التاريخ الباطني جاهز للتدبر والتتبع الجنائي.'
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < logs.length) {
        setBootLogs(prev => [...prev, logs[currentStep]]);
        setBootProgress(Math.floor(((currentStep + 1) / logs.length) * 100));
        currentStep++;
      } else {
        clearInterval(interval);
        setTimeout(() => setIsBooted(true), 600);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    const cmd = terminalInput.trim().toLowerCase();
    let response = '';

    if (cmd === 'help' || cmd === 'مساعدة') {
      response = 'الأوامر المتاحة: [book] [status] [clear] [cases]';
    } else if (cmd === 'book' || cmd === 'كتاب' || cmd === 'open') {
      response = 'جاري توجيه الوعي لكتاب التاريخ الباطني المفتوح...';
      setTimeout(() => onSelectWing(), 800);
    } else if (cmd === 'cases' || cmd === 'قضايا') {
      response = 'لوائح التحقيق الجنائي جاهزة للعرض...';
      setTimeout(() => onSelectWing(), 800);
    } else if (cmd === 'status' || cmd === 'حالة') {
      response = 'الربط الكرونولوجي سليم. فجوة المراقبة المفتوحة: معزولة تماماً.';
    } else if (cmd === 'clear' || cmd === 'مسح') {
      setTerminalLogs([]);
      setTerminalInput('');
      return;
    } else {
      response = `الرمز غير معرّف: "${terminalInput}".. اكتب مساعدة للمساندة.`;
    }

    setTerminalLogs(prev => [...prev, `> ${terminalInput}`, response]);
    setTerminalInput('');
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col justify-between p-6 bg-brand-bg text-[#e3e2e6] selection:bg-[#8abfea] selection:text-brand-bg font-sans" dir="rtl">
      
      {/* Background elegant ambient graphics */}
      <div className="absolute inset-x-0 top-0 h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#8abfea]/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute -left-48 top-1/4 w-96 h-96 rounded-full bg-orange-500/5 blur-[150px] pointer-events-none" />
      <div className="absolute -right-48 bottom-1/4 w-96 h-96 rounded-full bg-[#8abfea]/5 blur-[150px] pointer-events-none" />

      {/* Top Header Section */}
      <header className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between border-b border-[#d0d7de]/15 pb-4 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-[#121316] border border-orange-400/30 shadow-[0_0_15px_rgba(245,158,11,0.25)]">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-white tracking-tight">كتاب التاريخ الباطني</h1>
              <span className="text-[9px] bg-orange-500/10 text-orange-400 border border-orange-500/30 font-mono px-2 py-0.5 rounded uppercase font-bold">EPISTEMIC DECRYPTOR</span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono tracking-wider font-semibold uppercase">Chronological Investigation Framework</p>
          </div>
        </div>

        {/* Local time and security indicators */}
        <div className="flex flex-wrap items-center gap-6 text-[11px] text-[#c1c7cf] font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
            <span className="text-white font-bold">بوابة التحقيق الجنائي التاريخي</span>
          </div>
          <div className="hidden lg:block border-r border-[#d0d7de]/15 h-4" />
          <div className="flex items-center gap-2">
            <span className="text-slate-400">{kuwaitTime}</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 w-full max-w-7xl mx-auto flex-1 flex flex-col justify-center my-6">
        
        {!isBooted ? (
          /* Immersion Decryption Progress Sequence */
          <div className="w-full max-w-2xl mx-auto glass-panel rounded-2xl border border-orange-500/20 overflow-hidden p-8 animate-fade-in relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-[120px] pointer-events-none" />
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-orange-400 animate-pulse" />
                <h2 className="text-sm font-bold text-white tracking-wider">جاري تجميع مفاصل التاريخ وتوريد الحقائق...</h2>
              </div>
              <span className="text-xs font-mono text-orange-400 font-bold">{bootProgress}%</span>
            </div>

            {/* Glowing Custom Progress Bar */}
            <div className="w-full bg-[#0d0e11] h-[3px] rounded-full overflow-hidden mb-6 border border-orange-500/10">
              <div 
                className="bg-gradient-to-l from-orange-500 to-amber-500 h-full duration-300 transition-all shadow-[0_0_10px_#f59e0b]" 
                style={{ width: `${bootProgress}%` }}
              />
            </div>

            {/* Interactive console loader logs */}
            <div className="bg-[#0b0c0e] p-4 rounded-xl font-mono text-[10.5px] text-orange-400/90 space-y-2 h-64 overflow-y-auto border border-orange-500/10 scrollbar-thin">
              {bootLogs.map((log, index) => (
                <div key={index} className="flex items-start gap-1 p-0.5 rounded hover:bg-orange-950/10">
                  <span className="text-slate-600 select-none ml-1">[{index + 1}]</span>
                  <span className="text-orange-500/60 select-none mr-1">&gt;</span>
                  <p className="flex-1 leading-relaxed text-right">{log}</p>
                </div>
              ))}
              <div className="animate-pulse w-2 h-3 bg-orange-400 inline-block" />
            </div>
          </div>
        ) : (
          /* Mystical Hologram Interactive Portal Select Page */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto p-2">
            
            {/* Philosophical Narrative Intro and Mission */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6 text-right">
              <div className="space-y-4">
                <span className="inline-block py-1 px-3 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20 text-xs font-bold tracking-widest leading-none">
                  التحقيق التاريخي الباطني الوجودي
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
                  كتاب التاريخ الباطني <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-l from-orange-400 to-amber-500">
                    ورباط الحقيقة الأصيل
                  </span>
                </h2>
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                  هذا المحتوى ليس مجرد بديلاً للتاريخ الرسمي أو روايات استعراضية، بل هو زاوية استقرائية وثائقية متكاملة لفك وربط النقاط. نضع بين يديك حقائق مثبتة **من واقع منشوراتهم وكتبهم الرسمية الخاصة ذاتها**، لتصنع شهادتهم ضد محاولات السيطرة على الوعي البشري وتداول الأصول طيلة قرون.
                </p>
              </div>

              {/* Quranic Quote block */}
              <div className="p-4 bg-orange-950/10 border-r-4 border-orange-500 rounded-lg">
                <p className="text-xs text-orange-100 italic leading-relaxed">
                  « إن في ذلك لعبرة لأولي الأبصار.. المعارف مطموسة لكن الأدلة ساطعة لمن تأمل عود الحكاية من أولها وتتبع التوارث الباطني من بابل إلى سيادة الرموز الحوسبية. »
                </p>
              </div>
            </div>

            {/* Big Launch Interactive Panel representing Book and Forensic Chronicles */}
            <div className="lg:col-span-7 flex items-center justify-center">
              
              <button 
                onClick={onSelectWing}
                id="launch-main-book-btn"
                className="group relative w-full max-w-xl glass-panel rounded-2xl border-2 border-orange-500/20 hover:border-orange-500/60 hover:shadow-[0_0_40px_rgba(245,158,11,0.2)] transition-all duration-500 cursor-pointer p-6 sm:p-8 text-right flex flex-col justify-between min-h-[380px] lg:h-96 h-auto overflow-hidden animate-fade-in"
              >
                {/* Background high-contrast radial overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-[#121316] transition-all duration-500 shadow-md">
                    <BookOpen className="w-7 h-7" />
                  </div>
                  <span className="text-[10px] font-mono text-orange-400/70 font-bold border border-orange-500/20 rounded-full px-3 py-1 uppercase tracking-wider">
                    EPISTEMIC SCROLLS ARCHIVE
                  </span>
                </div>

                <div className="space-y-3.5 mt-8">
                  <h3 className="text-2xl font-black text-white group-hover:text-orange-400 transition-colors">ولوج صرح التاريخ الباطني والتحريات الكرونولوجية</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    افتح اللفائف واستجوب القضايا الباردة الـ 10 المعززة بالأدلة والوثائق المستخرجة من إصداراتهم الخاصة. تصفح مختبر تفكيك الجذور العربية وموجات الأثير المقموعة، واستجوب الخريطة الملحمية الكاملة لشخصيات الائتمان ومجالس السيطرة عبر الزمن.
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold text-orange-400 group-hover:gap-4 transition-all duration-300 mt-6 pt-4 border-t border-[#d0d7de]/10">
                  <span>تصفح اللفائف والتحريات الجنائية</span>
                  <ArrowRight className="w-4 h-4 text-orange-500 shrink-0 rotate-180" />
                </div>
              </button>

            </div>

          </div>
        )}

      </main>

      {/* Live Terminal HUD Console Block */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto border-t border-[#d0d7de]/15 pt-4 mt-6">
        {isBooted && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            
            <div className="lg:col-span-8 flex flex-col md:flex-row items-stretch md:items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#0b0c0e] border border-orange-500/15 select-none shrink-0">
                <Terminal className="w-3.5 h-3.5 text-orange-500" />
                <span className="text-[10px] font-mono text-slate-300 uppercase tracking-wider">EPISTEMIC_TERM:</span>
              </div>
              <div className="flex-1 bg-[#0b0c0e] px-4 py-2 border border-[#d0d7de]/5 rounded-lg overflow-x-auto whitespace-nowrap scrollbar-none flex items-center gap-4 text-xs font-mono text-slate-400">
                {terminalLogs.slice(-2).map((log, idx) => (
                  <span key={idx} className={idx === 1 ? 'text-orange-400 font-semibold' : 'text-slate-600'}>
                    {log}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick interactive search command executor */}
            <form onSubmit={handleCommandSubmit} className="lg:col-span-4 flex items-center bg-[#0b0c0e] rounded-lg border border-orange-500/15 overflow-hidden focus-within:border-orange-500 transition-colors">
              <span className="pl-1 pr-3 text-orange-500 font-mono text-xs select-none">tariqh$&gt;</span>
              <input 
                type="text"
                value={terminalInput}
                onChange={e => setTerminalInput(e.target.value)}
                placeholder="اكتب رمز أمر... (مثل: open یا help)"
                className="flex-1 bg-transparent border-none text-xs font-mono text-white placeholder-slate-600 focus:outline-none p-2.5 text-right font-medium"
                id="terminal-input"
              />
              <button 
                type="submit" 
                className="bg-orange-950/20 hover:bg-orange-500 hover:text-[#121316] text-[#c1c7cf] border-r border-[#d0d7de]/10 text-xs px-4 py-2.5 cursor-pointer font-bold transition-all shrink-0"
              >
                إدخال
              </button>
            </form>
          </div>
        )}

        <div className="text-center text-[10px] text-slate-500 mt-6 font-mono pb-2">
          Tariqh: Chrono-Loom Investigative Framework &copy; 2026. Fully Documented Epistemic Sovereignty.
        </div>
      </footer>
    </div>
  );
}
