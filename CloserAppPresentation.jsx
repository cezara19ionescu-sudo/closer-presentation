import React, { useState, useEffect, useRef } from 'react';
import {
  Zap, Shield, CreditCard, Clock, Sparkles, Check,
  ArrowRight, Star, MapPin, MessageCircle
} from 'lucide-react';

/**
 * CloserAppPresentation
 * Full interactive presentation section for Closer landing page.
 * Sits UNDER the hero (search bar + categories) on the main Explore page.
 *
 * Includes:
 *  - Hero stats (animated counters)
 *  - Live AI chat demo (auto-plays on scroll-into-view)
 *  - Problems solved (feature grid)
 *  - 3-step "how it works" flow
 *  - Auto-scrolling testimonials carousel
 *  - Final CTA
 *
 * Drop-in usage:
 *   import CloserAppPresentation from './CloserAppPresentation';
 *   <CloserAppPresentation onCtaClick={() => navigate('/signup')} />
 */

const CloserAppPresentation = ({ onCtaClick }) => {
  const [chatStep, setChatStep] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const sectionRef = useRef(null);

  const testimonials = [
    {
      name: 'Maria P.',
      location: 'Ploiești · Home repair',
      initials: 'MP',
      color: '#DB2777',
      text: '"Aveam apă în baie la 23:00. Am apăsat Help Now și în 18 minute instalatorul era la ușă. Serios."'
    },
    {
      name: 'Ionuț M.',
      location: 'Northampton · Electrical',
      initials: 'IM',
      color: '#2563EB',
      text: '"First time I found a Romanian electrician in the UK who actually speaks my language. Closer saved my day."'
    },
    {
      name: 'Andreea D.',
      location: 'Ploiești · Beauty',
      initials: 'AD',
      color: '#7C3AED',
      text: '"Sunt manichiuristă, Closer m-a ajutat să fac 40 de clienți în prima lună. Lucrez pe programul meu."'
    },
    {
      name: 'George R.',
      location: 'Luton · Plumbing',
      initials: 'GR',
      color: '#059669',
      text: '"Am ales Closer pentru că nu plătesc per lead ca pe alte platforme. Doar când câștig bani. Corect."'
    }
  ];

  // Chat demo auto-play (restarts every 8s)
  useEffect(() => {
    if (!statsVisible) return;
    const sequence = [
      { delay: 800, step: 1 },
      { delay: 2200, step: 2 },
      { delay: 3800, step: 3 },
      { delay: 8000, step: 0 }
    ];
    const timers = sequence.map(({ delay, step }) =>
      setTimeout(() => setChatStep(step), delay)
    );
    return () => timers.forEach(clearTimeout);
  }, [statsVisible, chatStep === 0]);

  // Testimonial auto-scroll (every 5s)
  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Intersection Observer for stats animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="w-full">
      <style>{`
        @keyframes closer-fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes closer-typing-dot {
          0%, 60%, 100% { opacity: 1; transform: translateY(0); }
          30% { opacity: 0.3; transform: translateY(-3px); }
        }
        @keyframes closer-pulse-ring {
          0%, 100% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.6); }
          50%      { box-shadow: 0 0 0 8px rgba(74, 222, 128, 0); }
        }
        @keyframes closer-pulse-dot {
          0%, 100% { transform: scale(1); opacity: 1; }
          50%      { transform: scale(1.5); opacity: 0.6; }
        }
        @keyframes closer-slide-in-msg {
          from { opacity: 0; transform: translateX(-8px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes closer-counter-pop {
          0%   { transform: scale(0.8); opacity: 0; }
          50%  { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes closer-testimonial-in {
          from { opacity: 0; transform: translateX(20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .closer-typing span {
          animation: closer-typing-dot 1.2s ease-in-out infinite;
        }
        .closer-typing span:nth-child(2) { animation-delay: 0.15s; }
        .closer-typing span:nth-child(3) { animation-delay: 0.3s; }
      `}</style>

      {/* ============= SECTION 1: WHAT IS CLOSER ============= */}
      <section className="bg-white rounded-2xl p-5 mb-3 border border-gray-200">
        <p className="text-[10px] font-medium text-[#2D5F4E] tracking-widest mb-1">
          WHAT IS CLOSER
        </p>
        <h3 className="text-lg font-medium text-gray-900 leading-snug mb-2">
          Găsești meșterul potrivit în 12 minute, nu 3 zile
        </h3>
        <p className="text-xs text-gray-500 leading-relaxed mb-4">
          AI-ul nostru înțelege exact ce ai nevoie, chiar dacă nu știi cum să numești problema.
          Spune-i natural: „chiuveta curge" sau „nu am curent" — restul facem noi.
        </p>

        <div className="grid grid-cols-3 gap-2">
          {[
            { num: '12min', label: 'răspuns mediu', delay: '0s' },
            { num: '4.8★',  label: 'rating mediu',  delay: '0.15s' },
            { num: '100%',  label: 'pros verificați', delay: '0.3s' }
          ].map((s, i) => (
            <div
              key={i}
              className="bg-green-50 rounded-xl p-2.5 text-center border border-green-100"
              style={statsVisible ? { animation: `closer-counter-pop 0.8s ease-out ${s.delay} both` } : { opacity: 0 }}
            >
              <p className="text-lg font-medium text-[#0F6E56] leading-none">{s.num}</p>
              <p className="text-[9px] text-emerald-700 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============= SECTION 2: LIVE AI CHAT DEMO ============= */}
      <section className="bg-white rounded-2xl p-5 mb-3 border border-gray-200">
        <p className="text-[10px] font-medium text-[#2D5F4E] tracking-widest mb-1">
          CUM FUNCȚIONEAZĂ · DEMO LIVE
        </p>
        <h3 className="text-lg font-medium text-gray-900 leading-snug mb-3">
          Descrii. Găsim. Rezolvat.
        </h3>

        <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 min-h-[220px]">
          <p className="text-[9px] text-gray-500 tracking-wider font-medium mb-2">
            AI CHAT · LIVE
          </p>

          {chatStep >= 1 && (
            <div
              className="bg-[#2D5F4E] text-white px-3 py-2 rounded-2xl rounded-br-sm text-xs max-w-[80%] ml-auto"
              style={{ animation: 'closer-slide-in-msg 0.4s ease-out' }}
            >
              Chiuveta de la baie curge rău
            </div>
          )}

          {chatStep >= 1 && chatStep < 2 && (
            <div
              className="bg-white border border-gray-200 px-3 py-2 rounded-2xl rounded-bl-sm mt-2 max-w-[60%]"
              style={{ animation: 'closer-slide-in-msg 0.4s ease-out' }}
            >
              <div className="closer-typing inline-flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 inline-block" />
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 inline-block" />
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 inline-block" />
              </div>
            </div>
          )}

          {chatStep >= 2 && (
            <div
              className="bg-white border border-gray-200 px-3 py-2 rounded-2xl rounded-bl-sm text-xs mt-2 max-w-[85%] text-gray-900"
              style={{ animation: 'closer-slide-in-msg 0.4s ease-out' }}
            >
              Am găsit <b>3 instalatori disponibili acum</b> în Ploiești. Cel mai rapid e la 12 min distanță:
            </div>
          )}

          {chatStep >= 3 && (
            <div
              className="flex items-center gap-2.5 bg-white p-2.5 rounded-xl border border-gray-200 mt-2"
              style={{ animation: 'closer-fade-up 0.5s ease-out both' }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white font-medium text-xs flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #4ADE80, #2D5F4E)',
                  animation: 'closer-pulse-ring 2s ease-in-out infinite'
                }}
              >
                AC
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-900 flex items-center gap-1.5">
                  Alexandru C.
                  <svg className="w-3 h-3 text-blue-600 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2 4 6v6c0 5 3.5 9.5 8 10 4.5-.5 8-5 8-10V6z" />
                    <path d="m9 12 2 2 4-4" stroke="white" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block"
                    style={{ animation: 'closer-pulse-dot 1.5s ease-in-out infinite' }}
                  />
                </p>
                <p className="text-[10px] text-gray-500 mt-0.5 flex items-center gap-1">
                  <span className="text-yellow-500 tracking-wider">★★★★★</span>
                  <span>47 reviews · 12 min</span>
                </p>
              </div>
              <button className="bg-[#2D5F4E] text-white px-2.5 py-1.5 rounded-full text-[10px] font-medium flex items-center gap-1">
                Book
                <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ============= SECTION 3: PROBLEMS SOLVED ============= */}
      <section className="bg-white rounded-2xl p-5 mb-3 border border-gray-200">
        <p className="text-[10px] font-medium text-[#2D5F4E] tracking-widest mb-1">
          PROBLEMELE PE CARE LE REZOLVĂM
        </p>
        <h3 className="text-lg font-medium text-gray-900 leading-snug mb-3">
          Nu mai dai telefoane la 10 firme
        </h3>

        <div className="grid grid-cols-2 gap-2">
          {[
            { icon: Zap, bg: '#FEF3C7', color: '#92400E', title: 'Urgențe 24/7', desc: 'Apă, curent, încuietori — cineva vine acum' },
            { icon: Shield, bg: '#DBEAFE', color: '#1E40AF', title: 'Toți verificați', desc: 'CI, cazier, review-uri reale' },
            { icon: CreditCard, bg: '#FCE7F3', color: '#9D174D', title: 'Preț corect', desc: 'Vezi costul înainte, fără surprize' },
            { icon: Clock, bg: '#E0E7FF', color: '#3730A3', title: 'Răspuns rapid', desc: 'Medie 12 min vs 3 zile la alții' }
          ].map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="bg-gray-50 rounded-xl p-2.5 border border-gray-200">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center mb-1.5"
                  style={{ background: f.bg }}
                >
                  <Icon className="w-4 h-4" style={{ color: f.color }} strokeWidth={2} />
                </div>
                <p className="text-xs font-medium text-gray-900 mb-0.5">{f.title}</p>
                <p className="text-[10px] text-gray-500 leading-snug">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============= SECTION 4: HOW IT WORKS (3 STEPS) ============= */}
      <section className="bg-white rounded-2xl p-5 mb-3 border border-gray-200">
        <p className="text-[10px] font-medium text-[#2D5F4E] tracking-widest mb-1">
          3 PAȘI SIMPLI
        </p>
        <h3 className="text-lg font-medium text-gray-900 leading-snug mb-3">
          De la problemă la rezolvare
        </h3>

        <div className="flex flex-col gap-2">
          {[
            { num: 1, title: 'Descrie ce ai nevoie', desc: 'Scrii natural sau apeși „Help Now" pentru urgențe' },
            { num: 2, title: 'AI-ul găsește pros', desc: 'Vezi 3 oameni verificați, cu preț și ETA clar' },
            { num: 3, title: 'Rezolvă problema', desc: 'Plătești sigur prin app, lași review la final' }
          ].map((s) => (
            <div key={s.num} className="flex gap-2.5 items-start p-2.5 bg-gray-50 rounded-xl border border-gray-200">
              <div className="w-6 h-6 rounded-full bg-[#2D5F4E] text-white flex items-center justify-center text-xs font-medium flex-shrink-0">
                {s.num}
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-gray-900 mb-0.5">{s.title}</p>
                <p className="text-[10px] text-gray-500 leading-snug">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============= SECTION 5: TESTIMONIALS ============= */}
      <section className="bg-white rounded-2xl p-5 mb-3 border border-gray-200 overflow-hidden">
        <p className="text-[10px] font-medium text-[#2D5F4E] tracking-widest mb-1">
          CE SPUN CLIENȚII
        </p>
        <h3 className="text-lg font-medium text-gray-900 leading-snug mb-3">
          Review-uri reale, verificate
        </h3>

        <div className="relative min-h-[110px]">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="absolute inset-0 bg-amber-50 rounded-xl p-3 border border-amber-200 transition-opacity duration-500"
              style={{
                opacity: i === testimonialIdx ? 1 : 0,
                pointerEvents: i === testimonialIdx ? 'auto' : 'none'
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white font-medium text-xs flex-shrink-0"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-amber-900">{t.name}</p>
                  <p className="text-[10px] text-amber-700">{t.location}</p>
                </div>
                <span className="text-yellow-500 text-xs tracking-wider">★★★★★</span>
              </div>
              <p className="text-xs text-amber-900 italic leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-1.5 mt-3">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setTestimonialIdx(i)}
              className="w-1.5 h-1.5 rounded-full transition-all"
              style={{
                background: i === testimonialIdx ? '#2D5F4E' : '#D1D5DB',
                width: i === testimonialIdx ? '16px' : '6px'
              }}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ============= SECTION 6: FINAL CTA ============= */}
      <section
        className="rounded-2xl p-5 text-center text-white"
        style={{ background: 'linear-gradient(135deg, #2D5F4E 0%, #0F6E56 100%)' }}
      >
        <p className="text-base font-medium mb-1">Ești gata să rezolvi rapid?</p>
        <p className="text-xs opacity-85 mb-3">
          Gratuit pentru clienți · pros verificați · fără comisioane ascunse
        </p>
        <button
          onClick={onCtaClick}
          className="bg-white text-[#2D5F4E] px-5 py-2.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 hover:bg-gray-100 transition-colors"
        >
          Începe acum
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
        </button>
      </section>
    </div>
  );
};

export default CloserAppPresentation;
