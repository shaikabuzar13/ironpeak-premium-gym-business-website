import React, { useState, useEffect } from 'react';
import { FiClock, FiMapPin, FiShield, FiCheckCircle, FiUnlock, FiCreditCard, FiLoader } from 'react-icons/fi';
import Container from '../components/Container';
import GlassCard from '../components/GlassCard';

export const Calculators = () => {
  // BMI Calculator States (Triggered values)
  const [bmiWeight, setBmiWeight] = useState(74);
  const [bmiHeight, setBmiHeight] = useState(180);
  const [bmiValue, setBmiValue] = useState(22.8);
  const [bmiStatus, setBmiStatus] = useState('Normal');

  // BMI Temporary States (Uncalculated slider states)
  const [tempBmiWeight, setTempBmiWeight] = useState(74);
  const [tempBmiHeight, setTempBmiHeight] = useState(180);
  const [isBmiCalculating, setIsBmiCalculating] = useState(false);

  // Calorie Calculator States (Triggered values)
  const [calAge, setCalAge] = useState(24);
  const [calWeight, setCalWeight] = useState(75);
  const [calHeight, setCalHeight] = useState(180);
  const [calActivity, setCalActivity] = useState(1.55);
  const [calGender, setCalGender] = useState('male');
  const [calValue, setCalValue] = useState(2600);

  // Calorie Temporary States (Uncalculated inputs states)
  const [tempCalAge, setTempCalAge] = useState(24);
  const [tempCalWeight, setTempCalWeight] = useState(75);
  const [tempCalHeight, setTempCalHeight] = useState(180);
  const [tempCalActivity, setTempCalActivity] = useState(1.55);
  const [tempCalGender, setTempCalGender] = useState('male');
  const [isCalCalculating, setIsCalCalculating] = useState(false);

  // Recalculate BMI ONLY when core bmiWeight/bmiHeight state changes
  useEffect(() => {
    if (bmiWeight > 0 && bmiHeight > 0) {
      const heightInMeters = bmiHeight / 100;
      const bmi = (bmiWeight / (heightInMeters * heightInMeters)).toFixed(1);
      const bmiNum = parseFloat(bmi);
      setBmiValue(bmiNum);

      if (bmiNum < 18.5) {
        setBmiStatus('Underweight');
      } else if (bmiNum >= 18.5 && bmiNum < 24.9) {
        setBmiStatus('Normal');
      } else if (bmiNum >= 25 && bmiNum < 29.9) {
        setBmiStatus('Overweight');
      } else {
        setBmiStatus('Obese');
      }
    }
  }, [bmiWeight, bmiHeight]);

  // Recalculate Calories ONLY when core states change
  useEffect(() => {
    if (calWeight > 0 && calHeight > 0 && calAge > 0) {
      let bmr = 0;
      if (calGender === 'male') {
        bmr = 88.362 + (13.397 * calWeight) + (4.799 * calHeight) - (5.677 * calAge);
      } else {
        bmr = 447.593 + (9.247 * calWeight) + (3.098 * calHeight) - (4.330 * calAge);
      }
      const tdee = Math.round(bmr * calActivity);
      setCalValue(tdee);
    }
  }, [calAge, calWeight, calHeight, calActivity, calGender]);

  // Trigger BMI calculation
  const triggerBmiCalculation = (e) => {
    e.preventDefault();
    setIsBmiCalculating(true);
    // Simulate luxury biometric scanning animation delay
    setTimeout(() => {
      setBmiWeight(tempBmiWeight);
      setBmiHeight(tempBmiHeight);
      setIsBmiCalculating(false);
    }, 600);
  };

  // Trigger Calorie calculation
  const triggerCaloringCalculation = (e) => {
    e.preventDefault();
    setIsCalCalculating(true);
    setTimeout(() => {
      setCalAge(tempCalAge);
      setCalWeight(tempCalWeight);
      setCalHeight(tempCalHeight);
      setCalActivity(tempCalActivity);
      setCalGender(tempCalGender);
      setIsCalCalculating(false);
    }, 600);
  };

  // Calculate Gauge Percentages & Rotations
  // BMI scale of interest: 15 to 35 (range = 20)
  const bmiPercentage = Math.max(0, Math.min(100, ((bmiValue - 15) / 20) * 100));
  const bmiRotation = bmiPercentage * 1.8; // Map 0-100% to 0-180deg

  // Calories scale of interest: 1000 to 4500 (range = 3500)
  const calPercentage = Math.max(0, Math.min(100, ((calValue - 1000) / 3500) * 100));
  const calRotation = calPercentage * 1.8; // Map 0-100% to 0-180deg

  return (
    <section id="calculators" className="relative z-20 py-8 md:py-10 bg-[#030303] border-b border-white/[0.03] select-none">
      
      {/* Background red atmospheric light */}
      <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[50vw] h-[50vw] rounded-full bg-brand-red opacity-[0.015] blur-[160px] pointer-events-none" />

      <Container>
        
        {/* Core 4-Column Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          
          {/* CARD 1: BMI CALCULATOR */}
          <GlassCard className="flex flex-col justify-between p-5 h-full border border-white/[0.03]" hoverEffect={true}>
            {/* Top header labels */}
            <div className="flex flex-col gap-0.5 text-left">
              <h3 className="font-display text-[0.8rem] sm:text-[0.85rem] font-black uppercase tracking-widest text-white leading-none">
                BMI Calculator
              </h3>
              <span className="text-[0.55rem] font-extrabold uppercase tracking-wider text-white/40 leading-none mt-1">
                Know Your Body Better
              </span>
            </div>

            {/* Custom SVG Dynamic Gauge Dial */}
            <div className="relative w-full h-[115px] flex items-center justify-center mt-3">
              <svg viewBox="0 0 200 120" className="w-[170px] h-[100px] overflow-visible">
                <defs>
                  <linearGradient id="bmi-gauge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" /> {/* blue - underweight */}
                    <stop offset="35%" stopColor="#22c55e" /> {/* green - normal */}
                    <stop offset="70%" stopColor="#eab308" /> {/* yellow - overweight */}
                    <stop offset="100%" stopColor="#c80a12" /> {/* red - obese */}
                  </linearGradient>
                </defs>
                {/* Background track */}
                <path 
                  d="M25 105 A 75 75 0 0 1 175 105" 
                  fill="none" 
                  stroke="rgba(255, 255, 255, 0.03)" 
                  strokeWidth="8" 
                  strokeLinecap="round"
                />
                {/* Colored track */}
                <path 
                  d="M25 105 A 75 75 0 0 1 175 105" 
                  fill="none" 
                  stroke="url(#bmi-gauge-grad)" 
                  strokeWidth="8" 
                  strokeLinecap="round"
                  strokeDasharray="235"
                  strokeDashoffset={235 - (235 * Math.min(bmiPercentage, 100)) / 100}
                  className="transition-all duration-500 ease-out"
                />
                
                {/* Tick markers */}
                <text x="20" y="120" fill="rgba(255,255,255,0.2)" className="font-display font-bold text-[0.45rem]" textAnchor="middle">15</text>
                <text x="55" y="55" fill="rgba(255,255,255,0.2)" className="font-display font-bold text-[0.45rem]" textAnchor="middle">20</text>
                <text x="100" y="24" fill="rgba(255,255,255,0.2)" className="font-display font-bold text-[0.45rem]" textAnchor="middle">25</text>
                <text x="145" y="55" fill="rgba(255,255,255,0.2)" className="font-display font-bold text-[0.45rem]" textAnchor="middle">30</text>
                <text x="180" y="120" fill="rgba(255,255,255,0.2)" className="font-display font-bold text-[0.45rem]" textAnchor="middle">35</text>

                {/* Needle pointer */}
                <g transform={`rotate(${bmiRotation} 100 105)`} className="transition-transform duration-500 ease-out">
                  <line x1="100" y1="105" x2="32" y2="105" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="100" cy="105" r="4.5" fill="#ffffff" />
                </g>
              </svg>

              {/* Gauge Center Text overlay */}
              <div className="absolute bottom-2 flex flex-col items-center justify-center text-center">
                <span className="font-display text-xl font-black text-white leading-none tracking-tight">
                  {bmiValue}
                </span>
                <span className={`text-[0.5rem] font-black uppercase tracking-wider mt-0.5 ${
                  bmiStatus === 'Normal' ? 'text-[#22c55e]' : bmiStatus === 'Underweight' ? 'text-blue-400' : 'text-brand-red'
                }`}>
                  {bmiStatus}
                </span>
              </div>
            </div>

            {/* Adjustment Sliders (Update temporary states only) */}
            <div className="flex flex-col gap-2.5 mt-2 flex-grow justify-center">
              <div className="flex flex-col gap-1 text-left">
                <div className="flex justify-between text-[0.55rem] font-extrabold text-white/40 uppercase">
                  <span>Weight</span>
                  <span className="text-white font-bold">{tempBmiWeight} kg</span>
                </div>
                <input 
                  type="range" min="40" max="150" value={tempBmiWeight}
                  onChange={(e) => setTempBmiWeight(Number(e.target.value))}
                  className="w-full accent-brand-red h-0.5 bg-white/10 rounded-lg cursor-pointer"
                />
              </div>

              <div className="flex flex-col gap-1 text-left">
                <div className="flex justify-between text-[0.55rem] font-extrabold text-white/40 uppercase">
                  <span>Height</span>
                  <span className="text-white font-bold">{tempBmiHeight} cm</span>
                </div>
                <input 
                  type="range" min="130" max="220" value={tempBmiHeight}
                  onChange={(e) => setTempBmiHeight(Number(e.target.value))}
                  className="w-full accent-brand-red h-0.5 bg-white/10 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            {/* Bottom CTA Action Button - ONLY performs calculation when clicked */}
            <button 
              onClick={triggerBmiCalculation}
              disabled={isBmiCalculating}
              className="w-full text-center mt-4 py-3 bg-brand-red hover:bg-brand-red-bright text-[0.65rem] font-black tracking-[0.2em] text-white uppercase transition-all duration-300 rounded-sm hover:shadow-[0_0_12px_rgba(200,10,18,0.2)] flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isBmiCalculating ? (
                <>
                  <FiLoader className="animate-spin" size={11} />
                  <span>SCANNING...</span>
                </>
              ) : (
                <>
                  <span>CALCULATE NOW</span>
                  <span>&rarr;</span>
                </>
              )}
            </button>
          </GlassCard>

          {/* CARD 2: CALORIE CALCULATOR */}
          <GlassCard className="flex flex-col justify-between p-5 h-full border border-white/[0.03]" hoverEffect={true}>
            {/* Top header labels */}
            <div className="flex flex-col gap-0.5 text-left">
              <h3 className="font-display text-[0.8rem] sm:text-[0.85rem] font-black uppercase tracking-widest text-white leading-none">
                Calorie Calculator
              </h3>
              <span className="text-[0.55rem] font-extrabold uppercase tracking-wider text-white/40 leading-none mt-1">
                Daily Calorie Needs
              </span>
            </div>

            {/* Custom SVG Dynamic Gauge Dial */}
            <div className="relative w-full h-[115px] flex items-center justify-center mt-3">
              <svg viewBox="0 0 200 120" className="w-[170px] h-[100px] overflow-visible">
                <defs>
                  <linearGradient id="cal-gauge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#eab308" />
                    <stop offset="60%" stopColor="#c80a12" />
                    <stop offset="100%" stopColor="#7a060b" />
                  </linearGradient>
                </defs>
                {/* Background track */}
                <path 
                  d="M25 105 A 75 75 0 0 1 175 105" 
                  fill="none" 
                  stroke="rgba(255, 255, 255, 0.03)" 
                  strokeWidth="8" 
                  strokeLinecap="round"
                />
                {/* Colored track */}
                <path 
                  d="M25 105 A 75 75 0 0 1 175 105" 
                  fill="none" 
                  stroke="url(#cal-gauge-grad)" 
                  strokeWidth="8" 
                  strokeLinecap="round"
                  strokeDasharray="235"
                  strokeDashoffset={235 - (235 * Math.min(calPercentage, 100)) / 100}
                  className="transition-all duration-500 ease-out"
                />
                
                {/* Tick markers */}
                <text x="20" y="120" fill="rgba(255,255,255,0.2)" className="font-display font-bold text-[0.45rem]" textAnchor="middle">1k</text>
                <text x="55" y="55" fill="rgba(255,255,255,0.2)" className="font-display font-bold text-[0.45rem]" textAnchor="middle">2k</text>
                <text x="100" y="24" fill="rgba(255,255,255,0.2)" className="font-display font-bold text-[0.45rem]" textAnchor="middle">3k</text>
                <text x="145" y="55" fill="rgba(255,255,255,0.2)" className="font-display font-bold text-[0.45rem]" textAnchor="middle">4k</text>
                <text x="180" y="120" fill="rgba(255,255,255,0.2)" className="font-display font-bold text-[0.45rem]" textAnchor="middle">5k</text>

                {/* Needle pointer */}
                <g transform={`rotate(${calRotation} 100 105)`} className="transition-transform duration-500 ease-out">
                  <line x1="100" y1="105" x2="32" y2="105" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="100" cy="105" r="4.5" fill="#ffffff" />
                </g>
              </svg>

              {/* Center value overlay */}
              <div className="absolute bottom-2 flex flex-col items-center justify-center text-center">
                <span className="font-display text-xl font-black text-white leading-none tracking-tight">
                  {calValue}
                </span>
                <span className="text-[0.5rem] font-black uppercase tracking-wider mt-0.5 text-brand-red animate-pulse">
                  Kcal
                </span>
              </div>
            </div>

            {/* Numeric controls (Update temporary states only) */}
            <div className="flex flex-col gap-2 mt-2 flex-grow justify-center text-left">
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-0.5">
                  <label className="text-[0.5rem] font-extrabold text-white/40 uppercase">Age</label>
                  <input 
                    type="number" value={tempCalAge} onChange={(e) => setTempCalAge(Math.max(1, Number(e.target.value)))}
                    className="w-full bg-[#0d0d0f] border border-white/5 rounded-sm py-1 px-1.5 text-[0.68rem] text-white focus:border-brand-red/40 focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <label className="text-[0.5rem] font-extrabold text-white/40 uppercase">Gender</label>
                  <select 
                    value={tempCalGender} onChange={(e) => setTempCalGender(e.target.value)}
                    className="w-full bg-[#0d0d0f] border border-white/5 rounded-sm py-1 px-1.5 text-[0.68rem] text-white focus:border-brand-red/40 focus:outline-none cursor-pointer"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-0.5">
                  <label className="text-[0.5rem] font-extrabold text-white/40 uppercase">Weight (KG)</label>
                  <input 
                    type="number" value={tempCalWeight} onChange={(e) => setTempCalWeight(Math.max(1, Number(e.target.value)))}
                    className="w-full bg-[#0d0d0f] border border-white/5 rounded-sm py-1 px-1.5 text-[0.68rem] text-white focus:border-brand-red/40 focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <label className="text-[0.5rem] font-extrabold text-white/40 uppercase">Height (CM)</label>
                  <input 
                    type="number" value={tempCalHeight} onChange={(e) => setTempCalHeight(Math.max(1, Number(e.target.value)))}
                    className="w-full bg-[#0d0d0f] border border-white/5 rounded-sm py-1 px-1.5 text-[0.68rem] text-white focus:border-brand-red/40 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-0.5">
                <label className="text-[0.5rem] font-extrabold text-white/40 uppercase">Activity Level</label>
                <select 
                  value={tempCalActivity} onChange={(e) => setTempCalActivity(Number(e.target.value))}
                  className="w-full bg-[#0d0d0f] border border-white/5 rounded-sm py-1 px-1.5 text-[0.68rem] text-white focus:border-brand-red/40 focus:outline-none cursor-pointer"
                >
                  <option value="1.2">Sedentary (No Exercise)</option>
                  <option value="1.375">Light (1-3 days/wk)</option>
                  <option value="1.55">Moderate (3-5 days/wk)</option>
                  <option value="1.725">Active (6-7 days/wk)</option>
                </select>
              </div>
            </div>

            {/* Bottom CTA Action Button - ONLY performs calculation when clicked */}
            <button 
              onClick={triggerCaloringCalculation}
              disabled={isCalCalculating}
              className="w-full text-center mt-4 py-3 bg-brand-red hover:bg-brand-red-bright text-[0.65rem] font-black tracking-[0.2em] text-white uppercase transition-all duration-300 rounded-sm hover:shadow-[0_0_12px_rgba(200,10,18,0.2)] flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isCalCalculating ? (
                <>
                  <FiLoader className="animate-spin" size={11} />
                  <span>CALCULATING...</span>
                </>
              ) : (
                <>
                  <span>CALCULATE NOW</span>
                  <span>&rarr;</span>
                </>
              )}
            </button>
          </GlassCard>

          {/* CARD 3: GYM TIMINGS */}
          <GlassCard className="flex flex-col justify-between p-5 h-full border border-white/[0.03]" hoverEffect={true}>
            {/* Top header labels */}
            <div className="flex flex-col gap-0.5 text-left">
              <h3 className="font-display text-[0.8rem] sm:text-[0.85rem] font-black uppercase tracking-widest text-white leading-none">
                Gym Timings
              </h3>
              <span className="text-[0.55rem] font-extrabold uppercase tracking-wider text-white/40 leading-none mt-1">
                We're Open For You
              </span>
            </div>

            {/* Timings visual clocks block - Vertically centered */}
            <div className="flex flex-col gap-3 my-auto flex-grow justify-center">
              
              {/* Monday-Sunday main banner */}
              <div className="flex items-center gap-3 p-2.5 rounded-sm bg-brand-red/5 border border-brand-red/10">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-red text-white flex-shrink-0">
                  <FiClock size={13} className="animate-pulse" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[0.5rem] font-extrabold text-white/40 tracking-wider uppercase leading-none">MON - SUN</span>
                  <span className="font-display text-[0.78rem] sm:text-[0.82rem] font-black text-white uppercase mt-1 leading-none">05:00 AM - 11:00 PM</span>
                </div>
              </div>

              {/* Table schedule info */}
              <div className="flex flex-col gap-3 py-3 border-t border-b border-white/[0.04]">
                <div className="flex justify-between items-center text-[0.68rem] font-semibold leading-none">
                  <span className="text-white/40">Weekdays</span>
                  <span className="text-white font-bold">5:00 AM - 11:00 PM</span>
                </div>
                <div className="flex justify-between items-center text-[0.68rem] font-semibold leading-none">
                  <span className="text-white/40">Weekends</span>
                  <span className="text-white font-bold">6:00 AM - 10:00 PM</span>
                </div>
              </div>

            </div>

            {/* Bottom Action Button - REDIRECTS to schedule route */}
            <button 
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState(null, '', '/schedule');
                window.dispatchEvent(new PopStateEvent('popstate'));
              }}
              className="w-full text-center mt-4 py-3 bg-brand-red hover:bg-brand-red-bright text-[0.65rem] font-black tracking-[0.2em] text-white uppercase transition-all duration-300 rounded-sm hover:shadow-[0_0_12px_rgba(200,10,18,0.2)] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>VIEW FULL SCHEDULE</span>
              <span>&rarr;</span>
            </button>
          </GlassCard>

          {/* CARD 4: OUR LOCATION */}
          <GlassCard className="flex flex-col justify-between p-5 h-full border border-white/[0.03]" hoverEffect={true}>
            {/* Top header labels */}
            <div className="flex flex-col gap-0.5 text-left">
              <h3 className="font-display text-[0.8rem] sm:text-[0.85rem] font-black uppercase tracking-widest text-white leading-none">
                Our Location
              </h3>
              <span className="text-[0.55rem] font-extrabold uppercase tracking-wider text-white/40 leading-none mt-1">
                IRONPEAK Fitness
              </span>
            </div>

            {/* Address and Interactive map preview - Vertically centered */}
            <div className="flex flex-col gap-3 my-auto flex-grow justify-center text-left">
              <p className="text-[0.65rem] sm:text-xs text-white/50 leading-relaxed font-semibold">
                8-4-152/2, Park Road,<br />
                Kurnool, Andhra Pradesh - 518002
              </p>
              
              {/* Static targeted mockup map view with red pin - Slightly reduced height */}
              <div className="relative h-[90px] w-full overflow-hidden rounded-sm border border-white/5 bg-obsidian group/map">
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=400&auto=format&fit=crop"
                  alt="Kurnool Map Preview"
                  className="w-full h-full object-cover opacity-25 filter grayscale contrast-125 transition-transform duration-1000 group-hover/map:scale-105 pointer-events-none"
                />
                {/* Red pulsing locator pin */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-5 h-5 bg-brand-red rounded-full animate-ping absolute opacity-60" />
                  <div className="w-2.5 h-2.5 bg-brand-red rounded-full border border-white z-10 shadow-[0_0_8px_#c80a12]" />
                </div>
              </div>
            </div>

            {/* Bottom Directions Button */}
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noreferrer"
              className="w-full text-center mt-4 py-3 bg-brand-red hover:bg-brand-red-bright text-[0.65rem] font-black tracking-[0.2em] text-white uppercase transition-all duration-300 rounded-sm hover:shadow-[0_0_12px_rgba(200,10,18,0.2)] flex items-center justify-center gap-1.5"
            >
              <span>GET DIRECTIONS</span>
              <span>&rarr;</span>
            </a>
          </GlassCard>

        </div>

        {/* BOTTOM SECTION: Horizontal Safety Badges Strip */}
        <div className="w-full border-t border-white/[0.04] bg-[#050505] py-6 px-4 mt-8 rounded-sm border border-white/[0.02]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 items-center justify-center text-left">
            
            {/* Badge 1 */}
            <div className="flex items-center justify-start sm:justify-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full border border-brand-red/20 text-brand-red bg-brand-red/5">
                <FiUnlock size={13} />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-[0.72rem] sm:text-[0.75rem] font-black tracking-wider text-white leading-none">NO JOINING FEE</span>
                <span className="text-[0.55rem] sm:text-[0.6rem] text-white/40 font-bold tracking-wide uppercase mt-1 leading-none">Limited Time Offer</span>
              </div>
            </div>

            {/* Badge 2 */}
            <div className="flex items-center justify-start sm:justify-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full border border-brand-red/20 text-brand-red bg-brand-red/5">
                <FiShield size={13} />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-[0.72rem] sm:text-[0.75rem] font-black tracking-wider text-white leading-none">FREE TRIAL</span>
                <span className="text-[0.55rem] sm:text-[0.6rem] text-white/40 font-bold tracking-wide uppercase mt-1 leading-none">3 Day Pass</span>
              </div>
            </div>

            {/* Badge 3 */}
            <div className="flex items-center justify-start sm:justify-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full border border-brand-red/20 text-brand-red bg-brand-red/5">
                <FiCheckCircle size={13} />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-[0.72rem] sm:text-[0.75rem] font-black tracking-wider text-white leading-none">EASY CANCELLATION</span>
                <span className="text-[0.55rem] sm:text-[0.6rem] text-white/40 font-bold tracking-wide uppercase mt-1 leading-none">No Questions Asked</span>
              </div>
            </div>

            {/* Badge 4 */}
            <div className="flex items-center justify-start sm:justify-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full border border-brand-red/20 text-brand-red bg-brand-red/5">
                <FiCreditCard size={13} />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-[0.72rem] sm:text-[0.75rem] font-black tracking-wider text-white leading-none">SECURE PAYMENTS</span>
                <span className="text-[0.55rem] sm:text-[0.6rem] text-white/40 font-bold tracking-wide uppercase mt-1 leading-none">100% Safe & Secure</span>
              </div>
            </div>

          </div>
        </div>

      </Container>
    </section>
  );
};

export default Calculators;
