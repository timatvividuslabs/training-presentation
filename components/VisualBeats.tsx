
import React from 'react';
import { VisualType, SlideData } from '../types';
import { THEME } from '../constants';
import { CheckCircle2, AlertCircle, ArrowRight, User, MapPin, Calendar, Briefcase, Zap } from 'lucide-react';

interface VisualProps {
  slide: SlideData;
}

const SlideHeader: React.FC<{ title: string }> = ({ title }) => (
  <div className="absolute top-0 left-0 right-0 flex flex-col items-center pt-10 pointer-events-none px-20">
    <div className="w-32 h-1.5 bg-highlight2 mb-6" style={{ backgroundColor: THEME.highlight2 }}></div>
    <h2 className="text-6xl font-black tracking-tight text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] text-center leading-tight">
      {title}
    </h2>
  </div>
);

export const VisualBeats: React.FC<VisualProps> = ({ slide }) => {
  const { title, subtitle, visualType, visualData } = slide;

  // Title and Thank You are special "Hero" layouts
  if (visualType === VisualType.TITLE) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center px-10">
        <div className="w-40 h-2 bg-highlight1 mb-16 animate-pulse" style={{ backgroundColor: THEME.highlight1 }}></div>
        <h1 
          className="text-9xl font-black mb-6 tracking-tighter leading-[0.9] max-w-6xl drop-shadow-2xl"
          style={{ color: THEME.highlight2 }}
        >
          {title}
        </h1>
        <p className="text-4xl font-light text-highlight3 opacity-90 tracking-widest uppercase mt-4" style={{ color: THEME.highlight3 }}>
          {subtitle}
        </p>
      </div>
    );
  }

  if (visualType === VisualType.THANK_YOU) {
    return (
      <div className="flex flex-col items-center text-center">
        <div className="relative">
          <div className="absolute inset-0 bg-highlight3 rounded-full blur-[120px] opacity-30"></div>
          <h1 className="text-[14rem] font-black leading-none mb-8 tracking-tighter relative z-10 uppercase">Thanks.</h1>
        </div>
        <p className="text-4xl font-light opacity-60 max-w-3xl">
          Post-session reflection form and recording will be shared via email.
        </p>
        <div className="mt-20 flex gap-6">
          <div className="w-16 h-1.5 bg-highlight1" style={{ backgroundColor: THEME.highlight1 }}></div>
          <div className="w-16 h-1.5 bg-highlight2" style={{ backgroundColor: THEME.highlight2 }}></div>
          <div className="w-16 h-1.5 bg-highlight3" style={{ backgroundColor: THEME.highlight3 }}></div>
        </div>
      </div>
    );
  }

  // Common wrapper for content slides to include the header
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center pt-48">
      <SlideHeader title={title} />
      
      <div className="w-full flex items-center justify-center">
        {(() => {
          switch (visualType) {
            case VisualType.BOXES:
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
                  {visualData.map((box: any, i: number) => (
                    <div 
                      key={i} 
                      className="p-10 rounded-[2.5rem] border-2 border-white/10 flex flex-col items-center justify-center text-center transition-all hover:scale-105 backdrop-blur-sm"
                      style={{ backgroundColor: `${box.color}10` }}
                    >
                      <div className="mb-6 text-5xl" style={{ color: box.color }}>
                        {box.status === 'solved' ? <CheckCircle2 size={64} /> : <AlertCircle size={64} />}
                      </div>
                      <p className="text-2xl font-bold leading-tight">{box.label}</p>
                      <span className="mt-6 px-6 py-2 rounded-full text-sm font-black uppercase tracking-[0.2em] border-2" style={{ borderColor: box.color, color: box.color }}>
                        {box.status}
                      </span>
                    </div>
                  ))}
                </div>
              );

            case VisualType.MOCK_UI:
              return (
                <div className="bg-white/5 rounded-[3rem] p-12 border border-white/10 w-full max-w-5xl backdrop-blur-xl shadow-2xl">
                  <div className="flex items-center gap-4 mb-10 border-b border-white/10 pb-8">
                    <div className="w-5 h-5 rounded-full bg-red-500 shadow-lg shadow-red-500/20"></div>
                    <div className="w-5 h-5 rounded-full bg-yellow-500 shadow-lg shadow-yellow-500/20"></div>
                    <div className="w-5 h-5 rounded-full bg-green-500 shadow-lg shadow-green-500/20"></div>
                    <div className="ml-6 text-base font-mono opacity-40 tracking-[0.3em] uppercase">SYSTEM.NEWORG // DATA_KERNEL</div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {visualData.fields.map((field: any, i: number) => (
                      <div key={i} className="flex flex-col gap-3">
                        <label className="text-sm font-black uppercase tracking-[0.25em] text-highlight3" style={{ color: THEME.highlight3 }}>{field.label}</label>
                        <div className="bg-black/30 p-6 rounded-2xl border border-white/5 font-mono text-xl text-white/90">
                          {field.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );

            case VisualType.FLOW:
              return (
                <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl relative px-10">
                  <div className="absolute top-1/2 left-0 right-0 h-1.5 bg-white/5 -translate-y-1/2 hidden md:block z-0"></div>
                  {visualData.steps.map((step: any, i: number) => (
                    <div key={i} className="relative z-10 flex flex-col items-center gap-6 group transition-all">
                      <div 
                        className={`w-28 h-28 rounded-full flex items-center justify-center border-8 border-[#1e3a8a] shadow-2xl group-hover:scale-110 transition-all duration-500`}
                        style={{ backgroundColor: step.color }}
                      >
                        {i === 0 ? <User size={48} /> : i === 1 ? <Briefcase size={48} /> : <AlertCircle size={48} />}
                      </div>
                      <p className="text-xl font-black text-center w-40 leading-none uppercase tracking-tight">{step.label}</p>
                      {i < visualData.steps.length - 1 && <ArrowRight className="md:hidden opacity-30 my-4" size={32} />}
                    </div>
                  ))}
                </div>
              );

            case VisualType.EQUATION:
              return (
                <div className="flex flex-col items-center text-center max-w-6xl">
                  <div className="text-7xl md:text-9xl font-black mb-16 leading-[0.85] text-white tracking-tighter uppercase">
                    {visualData.equation.split('=').map((part: string, idx: number) => (
                      <React.Fragment key={idx}>
                        {idx === 1 ? <span className="block mt-6 text-highlight1 drop-shadow-lg" style={{ color: THEME.highlight1 }}>= {part}</span> : part}
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="p-10 bg-highlight3/10 rounded-[2rem] border-l-[12px] border-highlight3 backdrop-blur-md" style={{ borderLeftColor: THEME.highlight3, backgroundColor: `${THEME.highlight3}10` }}>
                    <p className="text-4xl font-bold italic tracking-tight">{visualData.impact}</p>
                  </div>
                </div>
              );

            case VisualType.LIST:
              return (
                <div className="w-full max-w-5xl space-y-8">
                  {visualData.map((item: any, i: number) => (
                    <div 
                      key={i} 
                      className="flex items-center gap-10 bg-white/5 p-8 rounded-[2.5rem] border border-white/5 hover:border-white/20 transition-all hover:bg-white/10 group"
                    >
                      {item.priority ? (
                        <div className="w-24 h-24 rounded-3xl flex flex-col items-center justify-center text-[12px] font-black uppercase tracking-widest shadow-xl group-hover:scale-110 transition-transform" style={{ backgroundColor: item.color }}>
                          <span className="opacity-60">STND</span>
                          <span className="text-3xl leading-none mt-1">{i+1}</span>
                        </div>
                      ) : (
                        <div className="text-6xl filter drop-shadow-lg group-hover:scale-110 transition-transform">{item.icon}</div>
                      )}
                      <p className="text-3xl font-bold tracking-tight">{item.text}</p>
                    </div>
                  ))}
                </div>
              );

            case VisualType.TIERS:
              return (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full max-w-7xl">
                  {visualData.map((tier: any, i: number) => (
                    <div 
                      key={i} 
                      className="flex flex-col p-12 rounded-[3rem] border-2 border-white/10 transition-all hover:scale-105 shadow-2xl"
                      style={{ background: `linear-gradient(135deg, ${tier.color}15 0%, #1e3a8a 100%)`, borderColor: `${tier.color}30` }}
                    >
                      <div className="text-6xl mb-8 flex items-center gap-4">
                        <span className="filter drop-shadow-lg">{i === 0 ? '🥉' : i === 1 ? '🥈' : '🥇'}</span>
                        <span className="text-4xl font-black uppercase tracking-tighter">{tier.tier}</span>
                      </div>
                      <p className="text-3xl leading-snug font-light flex-grow tracking-tight">{tier.task}</p>
                    </div>
                  ))}
                </div>
              );

            case VisualType.INTERACTIVE:
              return (
                <div className="flex flex-col items-center text-center max-w-6xl w-full px-10">
                  <h2 className="text-5xl font-black mb-10 tracking-tight leading-tight max-w-4xl text-white">
                    {visualData.question}
                  </h2>
                  <div className="w-full grid grid-cols-1 gap-5 max-w-4xl">
                    {visualData.reminders.map((reminder: string, i: number) => (
                      <div 
                        key={i} 
                        className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-center gap-6 hover:bg-white/10 transition-all"
                      >
                         <div 
                          className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl flex-shrink-0" 
                          style={{ 
                            backgroundColor: i === 0 ? THEME.highlight1 : i === 1 ? THEME.highlight2 : THEME.highlight3,
                            color: '#fff' 
                          }}
                         >
                           {i + 1}
                         </div>
                         <p className="text-xl font-bold tracking-tight text-left leading-tight text-white/90">
                           {reminder.split('. ')[1]}
                         </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-12 flex items-center gap-4 text-highlight2 animate-pulse" style={{ color: THEME.highlight2 }}>
                    <Zap size={24} />
                    <span className="text-lg font-black uppercase tracking-widest">Discussion Opportunity</span>
                  </div>
                </div>
              );

            case VisualType.COMPARISON:
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full max-w-7xl">
                  <div className="flex flex-col">
                    <h3 className="text-3xl font-black mb-8 text-highlight1 flex items-center gap-3 uppercase tracking-widest" style={{ color: THEME.highlight1 }}>
                      <AlertCircle size={32} /> BEFORE
                    </h3>
                    <div className="space-y-6 bg-white/5 p-12 rounded-[2.5rem] border border-white/10 opacity-50 grayscale hover:grayscale-0 transition-all backdrop-blur-sm">
                      {visualData.before.map((val: string, i: number) => (
                        <div key={i} className="font-mono text-2xl line-through decoration-red-500/40 opacity-70">{val}</div>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-3xl font-black mb-8 text-green-400 flex items-center gap-3 uppercase tracking-widest">
                      <CheckCircle2 size={32} /> AFTER
                    </h3>
                    <div className="space-y-6 bg-white/10 p-12 rounded-[2.5rem] border-4 border-green-500/20 shadow-[0_0_50px_rgba(34,197,94,0.15)] backdrop-blur-md">
                      {visualData.after.map((val: string, i: number) => (
                        <div key={i} className="font-mono text-2xl font-bold text-white tracking-tight">{val}</div>
                      ))}
                    </div>
                  </div>
                  <div className="md:col-span-2 text-center pt-10">
                    <span className="text-5xl font-black uppercase tracking-[0.3em] text-highlight2 drop-shadow-xl" style={{ color: THEME.highlight2 }}>{visualData.impact}</span>
                  </div>
                </div>
              );

            case VisualType.WORKSHOP:
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-6xl">
                  {visualData.parts.map((part: any, i: number) => (
                    <div key={i} className="p-14 rounded-[3rem] bg-highlight3/10 border border-highlight3/20 relative overflow-hidden group hover:bg-highlight3/20 transition-all duration-500" style={{ borderColor: `${THEME.highlight3}30`, backgroundColor: `${THEME.highlight3}10` }}>
                      <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:rotate-12 transition-transform duration-700">
                        <Calendar size={180} />
                      </div>
                      <span className="text-highlight2 font-mono text-2xl font-black mb-6 block tracking-widest" style={{ color: THEME.highlight2 }}>{part.duration}</span>
                      <h3 className="text-5xl font-black mb-6 leading-tight uppercase tracking-tighter">{part.label}</h3>
                      <p className="text-2xl font-light opacity-70 leading-relaxed tracking-tight">{part.desc}</p>
                    </div>
                  ))}
                </div>
              );

            default:
              return <div className="text-3xl opacity-20 font-black italic">BEAT_NOT_RENDERED</div>;
          }
        })()}
      </div>
    </div>
  );
};
