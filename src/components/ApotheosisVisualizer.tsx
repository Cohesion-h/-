import React, { useState } from 'react';
import { 
  History, Eye, Users, ChevronRight, HelpCircle, 
  Sparkles, Layers, Anchor, AlertTriangle, BookOpen, Key, Link2
} from 'lucide-react';

interface StoryNode {
  id: string;
  era: string;
  eraAr: string;
  year: string;
  title: string;
  titleAr: string;
  keyFigures: string[];
  connectingLogic: string;
  ownPublicationProof: {
    documentName: string;
    documentSource: string;
    details: string;
  };
  occultRank: string;
  influenceRating: number; // 1-100
  connectionsToPrereqs: string[];
}

export const CHRONO_LOOM_STORY_NODES: StoryNode[] = [
  {
    id: 'node-01',
    era: 'The Ancient Genesis',
    eraAr: 'الحضارة القديمة والسامية',
    year: 'القرن 6 ق.م',
    title: 'The Babylonian Esoteric Syncretism',
    titleAr: 'سبي بابل وتوليد شبكة المجوس الموازية',
    keyFigures: ['حزقيال الكاهن', 'كهنة كلدان بابل', 'كورش الكبير الأخميني'],
    connectingLogic: 'الاندماج التام بين فلسفة الحروف البابلية ورياضيات التنجيم الكلدانية لتشويه الحقيقة السامية الصافية وصهرها في قالب كابالي تشفيري.',
    ownPublicationProof: {
      documentName: 'نصوص أدب الهيكالوت وتصوف العرش البابلي العتيق (Merkabah Liturgy)',
      documentSource: 'أرشيفات الكنيس الآشوري وحسابات الخط العبري المربع المتفرع من بابل.',
      details: 'توثيق تطور طقوس السحر الحرفي وعلاقة النجوم بالزوايا الرياضية، واستبدال الخط الكنعاني القديم بالخط الآشوري المربع كأداة تشفير برمجية.'
    },
    occultRank: 'الطبقة الأساسية الأولى لمصفوفة الرموز',
    influenceRating: 95,
    connectionsToPrereqs: ['مبدأ انشطار اللسان بابل']
  },
  {
    id: 'node-02',
    era: 'Classical Antiquity',
    eraAr: 'العصر الروماني والفيثاغورية',
    year: '44 ق.م',
    title: 'The Roman Pontificate Temporal Monopoly',
    titleAr: 'مستشار قيصر فيجولوس والتقويم الاصطناعي',
    keyFigures: ['بوبليوس نيجيديوس فيجولوس', 'يوليوس قيصر', 'أوكتافيان أوغسطس'],
    connectingLogic: 'السيطرة على الزمن وإخضاع الشعوب عن طريق فرض تقويم روماني عسكري قسري يفصل الإيقاعات الفلكية وقوى التردد الكوني الطبيعي.',
    ownPublicationProof: {
      documentName: 'رسائل شيشرون السياسية وشذرات فيجولوس الفيثاغوري (Cicero De Divinatione)',
      documentSource: 'سجلات المجمع البابوي الروماني Pontifex Maximus.',
      details: 'اعتراف شيشرون بأن صديقه فيجولوس استعمل الكهانة النجمية وهندسة الفيثاغورية الجديدة لتوجيه توسع الفيالق الرومانية وحصار تقاويم القبائل.'
    },
    occultRank: 'الكهانة الإتروسكانية الرومانية المتوارثة بالفاتيكان',
    influenceRating: 88,
    connectionsToPrereqs: ['تنظيم بابل المالي']
  },
  {
    id: 'node-03',
    era: 'The Crusader Transition',
    eraAr: 'السياق الإقليمي للصليبيين',
    year: '1139 - 1173 م',
    title: 'Sovereign Bank-Templars & The Assassins',
    titleAr: 'ميثاق سانت-أمانت وولادة المصرف العابر للدول',
    keyFigures: ['القرين أودو دي سانت-أمانت', 'شيخ الجبل سنان راشد الدين', 'الملك الهاشمي عموري الأول'],
    connectingLogic: 'نشوء نموذج التمويل المركزي المشفر وتداول خطابات الائتمان العابرة للحدود بالاستقلالية عن مجمع الملوك، بالتحالف التوافقي غير المعلن مع الحشاشين.',
    ownPublicationProof: {
      documentName: 'براءة التأسيس البابوي المطلق "Omne datum optimum" الصادر عن إينوسنت الثاني',
      documentSource: 'أرشيفات الفاتيكان السرية والمجلس التنفيذي لفرسان المعبد.',
      details: 'المرسوم البابوي الرسمي يمنح فرسان الهيكل حصانة تامة من الضرائب والقوانين المدنية لجميع الدول والممالك، مع حرية نقل الثروات والذهب كبنك دولي موازٍ.'
    },
    occultRank: 'الائتمان المسلح وصندوق الودائع المستقل',
    influenceRating: 100,
    connectionsToPrereqs: ['مجوس بابل', 'التقويم الروماني لفيجولوس']
  },
  {
    id: 'node-04',
    era: 'The Renaissance Sovereign Shift',
    eraAr: 'تسييل عصر النهضة والخطوط الفلورنسية',
    year: '1434 م',
    title: 'The Medici Double-Entry Decoupling',
    titleAr: 'قيد ميديتشي المزدوج وتمويل الهرمسية الصوفية',
    keyFigures: ['جيوفاني دي ميديتشي', 'لوكا باتشولي (الراهب الفيثاغوري)', 'كوزيمو دي ميديتشي'],
    connectingLogic: 'تحصين الثروة الهائلة وصقل ميكانيكا (مسك الدفاتر المزدوج) لإخفاء الأصول والتحكم بحيازة عروق الكنيسة والباباوات.',
    ownPublicationProof: {
      documentName: 'الوثائق المصرفية والأرصدة التجارية لمكتب فلورنسا (Libro de\' Ragionamenti)',
      documentSource: 'دفاتر الحسابات الرسمية لعائلة ميديتشي والمترجم مارسيليو فيسينو.',
      details: 'خطابات ائتمانية (Letters of Cambio) تثبت التداول الوهمي للعملات لتهريب المكاسب عبر الموانئ، بالتزامن مع تمويل إعادة ترجمة نصوص هرمس الهرامسة لجمع السيادة الدينية بالمال.'
    },
    occultRank: 'المركز الفلورنسي وتثبيت النموذج اللامركزي للشركات',
    influenceRating: 92,
    connectionsToPrereqs: ['ائتمان فرسان الهيكل']
  },
  {
    id: 'node-05',
    era: 'The Enlightenment Re-Arrangement',
    eraAr: 'التنوير الباطني وحلقات فرانكفورت',
    year: '1807 م',
    title: 'Rothschild & the Judenloge Rising Dawn Node',
    titleAr: 'لوج الفجر الصاعد وتأصيل السيوز السياسية الصماء',
    keyFigures: ['ماير أمشيل روتشيلد', 'سيغموند غيسنهايمر (المحاسب التنفيذي)', 'الأبناء الخمسة الموزعين'],
    connectingLogic: 'الدمج النهائي لقوة رأس المال المصرفي لروتشيلد مع الاستهداف التنظيمي السري لتمويل فكرة تفكيك وتسييل الإمبراطوريات المحافظة وتحويل الأراضي لديون ورقية.',
    ownPublicationProof: {
      documentName: 'المحاضر الداخلية ومستندات محفل "Loge zur aufgehenden Morgenröthe" بفرانكفورت',
      documentSource: 'مراسلات الشرق الإيطالي والألماني الأعظم ومحاسبات غيسنهايمر التاريخية.',
      details: 'كشف مالي يربط مباشرة غيسنهايمر (الذراع الأيمن لماير روتشيلد) بتأسيس المحفل وتسيير التبرعات الضخمة له لسن القوانين وضمان حصانة عابرة للأصول الاقتصادية.'
    },
    occultRank: 'مجمع الآباء الخمسة لصياغة السندات الورقية',
    influenceRating: 98,
    connectionsToPrereqs: ['قيد ميديتشي الدوار']
  },
  {
    id: 'node-06',
    era: 'The Colonial Dissolution',
    eraAr: 'إسقاط النظم التقليدية والشرق العثماني',
    year: '1909 م',
    title: 'Emmanuel Carasso & Salonica Macedonian Revolt',
    titleAr: 'إيمانويل كاراسو ومحفل مقدونيا لتفكيك الأراضي الطينية',
    keyFigures: ['إيمانويل كاراسو (المحامي والتاجر)', 'طلعت باشا', 'أنور باشا'],
    connectingLogic: 'استغلال حصانة القنصليات والشرق الإيطالي لتأصيل فكرة الثورة لخلع الخليفة عبد الحميد وصهر الدولة العثمانية بالديون لتأمين حيازة الأراضي الفلسطينية لمشروع مصرفي باطني.',
    ownPublicationProof: {
      documentName: 'الأرشيف الإيطالي الماسوني لسنة 1908 ومحاضر جلسات محفل Macedonia Risorta',
      documentSource: 'وثائق وزارة الخارجية الإيطالية بروما وكتابات المؤرخ سليم ملحم.',
      details: 'إثبات استخدام بيت كاراسو في سالونيك كمستودع للأسلحة والاجتماعات للضباط العثمانيين الهاربين، وتوثيق تمثيله لوفد الخلع لتبليغ السلطان عبد الحميد في قصره.'
    },
    occultRank: 'نادي النفوذ العابر في سالونيك والشرق الإيطالي',
    influenceRating: 96,
    connectionsToPrereqs: ['تسييل روتشيلد المالي بفرانكفورت']
  },
  {
    id: 'node-07',
    era: 'The Anglo-American Hegemony',
    eraAr: 'مجمع الهيمنة الأنجلو-أمريكية المعاصرة',
    year: '1902 - 1921 م',
    title: 'Rhodes Trust, Milner Group & The CFR/Chatham House',
    titleAr: 'اتحاد ميلنر - رودس وصياغة الرقابة الإدارية للمستعمرات',
    keyFigures: ['سيسيل رودس (الملياردير الذهب)', 'لورد ألفريد ميلنر', 'دايفيد روكفلر (لاحقاً)'],
    connectingLogic: 'تعبئة عقول المتخرجين من أكسفورد ونخب وال ستريت في شبكات خارجية لصياغة السياسة الخارجية العالمية وإقناع الإنسانية بنظام "الفيدرالية العالمية" لحماية الأصول العميقة.',
    ownPublicationProof: {
      documentName: 'الوصية الأخيرة الموثقة لسيسيل رودس (The Last Will and Testament of Cecil Rhodes - 1902)',
      documentSource: 'أرشيفات مؤسسة رودس ترست بجامعة أكسفورد والمنشورات التأسيسية للمعهد الملكي للشؤون الدولية.',
      details: 'تضمنت الوصية طلباً صريحاً لتأسيس "جمعية خيرية باطنية" على غرار الفلسلفة اليسوعية لنشر الهيمنة البريطانية وحيازة كل الموارد الطبيعية للأرض لصالح الإحاطة.'
    },
    occultRank: 'اللجنة المستديرة للمجموعات الفيدرالية التكنوقراطية',
    influenceRating: 94,
    connectionsToPrereqs: ['لوج الفجر الصاعد لروتشيلد']
  },
  {
    id: 'node-08',
    era: 'The Financial Leviathan',
    eraAr: 'المنظومة المصرفية المركزية الصامتة',
    year: '1910 - 1913 م',
    title: 'The Jekyll Island Reserve & Sovereign Monopoly',
    titleAr: 'ميثاق جزيرة جيكل وتأجير الآلة الاقتصادية لشعوب الأرض',
    keyFigures: ['السيناتور نيلسون ألدريتش', 'بول واربورغ (كهف كوهن-لوب)', 'هنري دافيسون (جي بي مورغان)'],
    connectingLogic: 'نقل صلاحية طباعة وحيازة سيولة الدولة وقرار النقد من السيادة الحكومية إلى كونسورتيوم بنوك خاصة مستقل يغلفه رداء عمومي، لصناعة الديون وامتلاك المجهود البشري.',
    ownPublicationProof: {
      documentName: 'مذكرات فرانك فاندرليب وشهادات بول واربورغ المنشورة في كتبهم الخاصة الكاشفة للاجتماع السري (1935)',
      documentSource: 'أوراق السيناتور ألدريتش في مكتبة الكونغرس والتقارير المالية لمصرف روتشيلد.',
      details: 'اعتراف فاندرليب الصريح في مجلة Saturday Evening Post: "كتبنا القانون الفيدرالي في جزيرة جيكل متنكرين متسللين لكي لا يكشف الشارع الأمريكي أن القانون صاغته البنوك التجارية الاحتكارية ذاتها."'
    },
    occultRank: 'مجلس السيولة الفائقة والكتلة الرأسمالية العميقة',
    influenceRating: 100,
    connectionsToPrereqs: ['مجموعة ميلنر - رودس', 'انتقال شفرة الائتمان الصامت']
  }
];

export default function ApotheosisVisualizer() {
  const [selectedNodeId, setSelectedNodeId] = useState('node-03');
  const [activeEraFilter, setActiveEraFilter] = useState<string>('all');

  const activeNode = CHRONO_LOOM_STORY_NODES.find(n => n.id === selectedNodeId) || CHRONO_LOOM_STORY_NODES[0];

  const eras = [
    { id: 'all', title: 'جميع العصور وتتبع الروابط' },
    { id: 'ancient', title: 'الأصول القديمة' },
    { id: 'medieval', title: 'المصارف الوسيطة' },
    { id: 'modern', title: 'الهيمنة المالية والأنجلو-أمريكية' }
  ];

  const filterNodeByEra = (node: StoryNode) => {
    if (activeEraFilter === 'all') return true;
    if (activeEraFilter === 'ancient') {
      return node.id === 'node-01' || node.id === 'node-02';
    }
    if (activeEraFilter === 'medieval') {
      return node.id === 'node-03' || node.id === 'node-04' || node.id === 'node-05';
    }
    if (activeEraFilter === 'modern') {
      return node.id === 'node-06' || node.id === 'node-07' || node.id === 'node-08';
    }
    return true;
  };

  const filteredNodes = CHRONO_LOOM_STORY_NODES.filter(filterNodeByEra);

  return (
    <div className="space-y-6">
      
      {/* Narrative Intro Brief */}
      <div className="p-5 bg-orange-950/20 border border-orange-500/30 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-[120px] pointer-events-none" />
        <div className="flex gap-3 relative z-10">
          <History className="w-8 h-8 text-orange-400 animate-pulse shrink-0 mt-1" />
          <div>
            <h4 className="text-md font-black text-white">المغزل الكرونولوجي الكبير: تتبع خيوط التاريخ الباطني العتيد</h4>
            <p className="text-xs text-slate-400 leading-normal">
              خريطة تفاعلية لربط النقاط وعزل محاولات التزييف عبر الزمن. نكشف مفاصل السيطرة وقرارات المجالس الباطنية مدعومة **بأدلة وشهادات رسمية مستخرجة من واقع منشوراتهم ومواقعهم المعتمدة** (هم الشهود على صنيعهم).
            </p>
          </div>
        </div>

        {/* Total stats rating HUD */}
        <div className="flex items-center gap-2 text-xs font-mono shrink-0 relative z-10 bg-[#121316]/80 p-2.5 rounded-lg border border-orange-500/25">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="font-bold text-white uppercase tracking-wider">سجل الروابط المثبتة: 8 منصات حيوية كبرى</span>
        </div>
      </div>

      {/* Era filter button strip */}
      <div className="flex overflow-x-auto scrollbar-none whitespace-nowrap gap-1.5 p-1 bg-[#0b0c0e] rounded-xl border border-[#d0d7de]/8 text-xs font-bold">
        {eras.map(era => (
          <button
            key={era.id}
            onClick={() => {
              setActiveEraFilter(era.id);
              // Auto select first matched node
              if (era.id === 'ancient') setSelectedNodeId('node-01');
              else if (era.id === 'medieval') setSelectedNodeId('node-03');
              else if (era.id === 'modern') setSelectedNodeId('node-06');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all shrink-0 cursor-pointer ${
              activeEraFilter === era.id 
                ? 'bg-orange-500 text-[#121316] font-bold shadow-md' 
                : 'text-slate-400 hover:text-white hover:bg-brand-surface/40'
            }`}
          >
            {era.title}
          </button>
        ))}
      </div>

      {/* Grid Layout representing storytelling board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Interactive Timeline and Nodes list */}
        <section className="lg:col-span-4 space-y-4">
          <div className="glass-panel rounded-2xl border border-[#d0d7de]/12 p-5 space-y-3">
            <span className="text-[9px] text-slate-500 font-mono block font-bold uppercase">CHRONOLOGICAL STAGES</span>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">اللفائف والمحطات النشطة:</h3>
            
            <div className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-y-auto max-h-none lg:max-h-[460px] pb-3 lg:pb-0 pr-1 scrollbar-thin">
              {filteredNodes.map(node => {
                const isActive = node.id === selectedNodeId;
                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`w-[260px] lg:w-full shrink-0 text-right p-3.5 rounded-xl border transition-all cursor-pointer block relative group ${
                      isActive 
                        ? 'bg-orange-500/10 border-orange-500 text-orange-400 font-bold shadow-[0_0_15px_rgba(245,158,11,0.1)] ring-1 ring-orange-500/50' 
                        : 'border-[#d0d7de]/10 bg-brand-surface/40 hover:bg-brand-surface text-slate-300'
                    }`}
                    id={`story-node-btn-${node.id}`}
                  >
                    <div className="flex justify-between items-baseline mb-1.5 font-mono text-[9px] text-slate-500">
                      <span>{node.year}</span>
                      <span className="uppercase text-orange-500/75 tracking-tight">{node.id.toUpperCase()}</span>
                    </div>
                    <h4 className="text-xs font-black group-hover:text-orange-400 transition-colors whitespace-normal leading-relaxed">{node.titleAr}</h4>
                    <p className="text-[9.5px] text-slate-400 mt-1 truncate font-mono">{node.title}</p>
                    
                    {/* Visual connection line highlight for active state */}
                    {isActive && (
                      <span className="absolute top-1/2 left-2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right Side: Deep Storytelling Node details & Proof from "Their own Publications" */}
        <section className="lg:col-span-8 space-y-6">
          
          {/* Active Node Card detail */}
          <div className="glass-panel rounded-2xl border border-[#d0d7de]/12 p-8 relative overflow-hidden space-y-6">
            <div className="absolute top-0 left-0 w-32 h-32 bg-orange-500/5 rounded-br-[120px] pointer-events-none" />
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[#d0d7de]/10 pb-4">
              <div>
                <span className="text-[10px] text-orange-500 font-mono block font-bold uppercase">{activeNode.eraAr} | {activeNode.year}</span>
                <h3 className="text-xl font-black text-white mt-1">{activeNode.titleAr}</h3>
                <p className="text-xs text-slate-400 font-mono uppercase tracking-widest mt-0.5">{activeNode.title}</p>
              </div>

              {/* Influence scale */}
              <div className="bg-[#0e0f12] px-4 py-2 rounded-xl border border-[#d0d7de]/10 text-center shrink-0">
                <span className="text-[9px] text-slate-500 font-mono block">مؤشر السيطرة والتأثير</span>
                <span className="text-lg font-black text-[#8abfea] font-mono">{activeNode.influenceRating}%</span>
              </div>
            </div>

            {/* Key historical characters */}
            <div className="space-y-2">
              <span className="text-[10px] text-slate-500 font-mono block font-bold uppercase">الرؤوس والمحركات الفاعلة (Key Players):</span>
              <div className="flex flex-wrap gap-2">
                {activeNode.keyFigures.map((figure, fIdx) => (
                  <span key={fIdx} className="px-3 py-1 bg-brand-surface border border-orange-500/20 text-orange-400 rounded-lg text-xs font-bold hover:border-orange-500/50 transition-colors">
                     {figure}
                  </span>
                ))}
              </div>
            </div>

            {/* Connecting Logic */}
            <div className="space-y-2 bg-[#0e0f12]/60 p-4 rounded-xl border border-[#d0d7de]/8 text-xs text-slate-300 leading-relaxed">
              <span className="text-[10px] text-orange-500 font-mono block font-bold uppercase mb-1">الربط والاندماج السردي (How the Dots Connect):</span>
              <p>{activeNode.connectingLogic}</p>
            </div>

            {/* IMPORTANT: Proof from "Their own public releases / book / archives" (Their witness against themselves) */}
            <div className="p-5 bg-orange-950/20 border border-orange-500/40 rounded-xl space-y-3 relative">
              <div className="flex items-center gap-2 pb-2 border-b border-orange-500/25">
                <BookOpen className="w-5 h-5 text-orange-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-orange-300 font-mono font-bold block uppercase leading-none">THEIR OWN WITNESS (الأدلة والشهادات من واقع إصداراتهم الخاصة)</span>
                  <h4 className="text-xs font-bold text-white mt-1">« {activeNode.ownPublicationProof.documentName} »</h4>
                </div>
              </div>

              <div className="space-y-2 text-xs leading-relaxed text-slate-300">
                <div className="flex justify-between items-baseline text-[10px] text-orange-400/80 font-mono font-semibold">
                  <span>المصدر المفتوح: {activeNode.ownPublicationProof.documentSource}</span>
                </div>
                <p className="text-slate-300/90 italic">
                  {activeNode.ownPublicationProof.details}
                </p>
              </div>
            </div>

            {/* Metadata node attributes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-[#0d0e11] rounded-lg border border-[#d0d7de]/5">
                <span className="text-[9px] text-slate-500 font-mono block mb-1">الدرجة والتصنيف الباطني (Occult Rank):</span>
                <p className="text-white font-bold leading-normal">{activeNode.occultRank}</p>
              </div>

              <div className="p-3 bg-[#0d0e11] rounded-lg border border-[#d0d7de]/5">
                <span className="text-[9px] text-slate-500 font-mono block mb-1">الروابط الكرونولوجية الارتجاعية:</span>
                <div className="flex flex-wrap gap-1.5 mt-1 font-mono text-[9px] text-emerald-400">
                  {activeNode.connectionsToPrereqs.map((pre, pIdx) => (
                    <span key={pIdx} className="flex items-center gap-1">
                      <Link2 className="w-3 h-3" />
                      <span>{pre}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Quick narrative synthesis */}
          <div className="p-5 bg-[#0e0f12] rounded-xl border border-[#d0d7de]/10 relative">
            <h5 className="text-xs font-bold text-slate-300 mb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-orange-500 shrink-0" />
              <span>الخلاصة الإبستمولوجية لغرفة التحقيق:</span>
            </h5>
            <p className="text-xs text-slate-400 leading-relaxed">
              تثبت الوثائق الرسمية والتشارتز أن أدوات السيطرة انتقلت من أطر كهنوتية فلكية (بابل وروما) إلى أسلحة مصرفية عابرة للحدود (فرسان الهيكل والنهضة) لتذوب بالكامل اليوم في هيكل المنظومة المصرفية المركزية الصامتة ومكاتب الاستشارات الأنجلو-أمريكية. تسیيل الوعي يتم بطرق مبرهنة من واقع كتبهم الرسمية.
            </p>
          </div>

        </section>

      </div>
    </div>
  );
}
