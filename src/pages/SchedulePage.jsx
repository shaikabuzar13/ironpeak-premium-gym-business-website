import React, { useState } from 'react';
import Header from '../sections/Header';
import Footer from '../sections/Footer';
import Container from '../components/Container';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { FiClock, FiCalendar, FiUser, FiInfo } from 'react-icons/fi';

const weeklyScheduleData = {
  Monday: [
    { time: '06:00 AM - 07:00 AM', name: 'Strength Training (Squat)', trainer: 'Arjun Reddy', capacity: '12 Slots Left' },
    { time: '08:00 AM - 09:00 AM', name: 'HIIT Bootcamp', trainer: 'Vikram Singh', capacity: '8 Slots Left' },
    { time: '05:30 PM - 06:30 PM', name: 'Muscle Hypertrophy (Chest)', trainer: 'Arjun Reddy', capacity: '5 Slots Left' },
    { time: '07:00 PM - 08:00 PM', name: 'Yoga & Flow', trainer: 'Yash Rathore', capacity: '15 Slots Left' },
  ],
  Tuesday: [
    { time: '06:00 AM - 07:00 AM', name: 'HIIT Bootcamp', trainer: 'Vikram Singh', capacity: '10 Slots Left' },
    { time: '08:00 AM - 09:00 AM', name: 'Yoga & Mobility Flow', trainer: 'Yash Rathore', capacity: '14 Slots Left' },
    { time: '05:30 PM - 06:30 PM', name: 'Women\'s Fitness Special', trainer: 'Priya Sharma', capacity: '6 Slots Left' },
    { time: '07:00 PM - 08:00 PM', name: 'Strength Training (Deadlift)', trainer: 'Arjun Reddy', capacity: '4 Slots Left' },
  ],
  Wednesday: [
    { time: '06:00 AM - 07:00 AM', name: 'Strength Training (Squat)', trainer: 'Arjun Reddy', capacity: '11 Slots Left' },
    { time: '08:00 AM - 09:00 AM', name: 'Cardio Engine', trainer: 'Priya Sharma', capacity: '9 Slots Left' },
    { time: '05:30 PM - 06:30 PM', name: 'Muscle Hypertrophy (Back)', trainer: 'Arjun Reddy', capacity: '7 Slots Left' },
    { time: '07:00 PM - 08:00 PM', name: 'Yoga & Flow', trainer: 'Yash Rathore', capacity: '12 Slots Left' },
  ],
  Thursday: [
    { time: '06:00 AM - 07:00 AM', name: 'HIIT Bootcamp', trainer: 'Vikram Singh', capacity: '8 Slots Left' },
    { time: '08:00 AM - 09:00 AM', name: 'Yoga & Mobility Flow', trainer: 'Yash Rathore', capacity: '15 Slots Left' },
    { time: '05:30 PM - 06:30 PM', name: 'Women\'s Fitness Special', trainer: 'Priya Sharma', capacity: '5 Slots Left' },
    { time: '07:00 PM - 08:00 PM', name: 'Athletic Agility Performance', trainer: 'Vikram Singh', capacity: '8 Slots Left' },
  ],
  Friday: [
    { time: '06:00 AM - 07:00 AM', name: 'Strength Training (Squat)', trainer: 'Arjun Reddy', capacity: '12 Slots Left' },
    { time: '08:00 AM - 09:00 AM', name: 'Cardio Engine', trainer: 'Priya Sharma', capacity: '10 Slots Left' },
    { time: '05:30 PM - 06:30 PM', name: 'Muscle Hypertrophy (Shoulder)', trainer: 'Arjun Reddy', capacity: '6 Slots Left' },
    { time: '07:00 PM - 08:00 PM', name: 'Yoga & Flow', trainer: 'Yash Rathore', capacity: '14 Slots Left' },
  ],
  Saturday: [
    { time: '07:00 AM - 08:00 AM', name: 'Full Body HIIT Blast', trainer: 'Vikram Singh', capacity: '9 Slots Left' },
    { time: '09:00 AM - 10:00 AM', name: 'Extreme Core & Glute Flow', trainer: 'Priya Sharma', capacity: '8 Slots Left' },
    { time: '04:00 PM - 05:00 PM', name: 'Weekend Strength Club', trainer: 'Arjun Reddy', capacity: '3 Slots Left' },
  ],
  Sunday: [
    { time: '08:00 AM - 09:30 AM', name: 'Active Recovery Yoga & Med', trainer: 'Yash Rathore', capacity: '20 Slots Left' },
    { time: '10:00 AM - 11:30 AM', name: 'Open Gym Spar Sessions', trainer: 'All Coaches', capacity: 'Unlimited' },
  ],
};

export const SchedulePage = () => {
  const [activeDay, setActiveDay] = useState('Monday');

  const handleNavigatePage = (path, e) => {
    e.preventDefault();
    window.history.pushState(null, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <div className="relative w-full overflow-x-hidden min-h-screen bg-obsidian flex flex-col justify-between pt-20">
      <Header />

      {/* Hero Section */}
      <section className="relative py-12 md:py-20 bg-obsidian overflow-hidden select-none border-b border-white/[0.03]">
        <div className="absolute top-[20%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-brand-red/10 blur-[130px] z-0 pointer-events-none" />
        <Container className="relative z-10 text-left flex flex-col gap-6">
          <SectionHeading
            subtitle="CLASS TIMINGS"
            title="WEEKLY TRAINING"
            titleAccent="SCHEDULE"
          />
          <p className="text-white/60 text-xs sm:text-sm md:text-base max-w-[500px] leading-relaxed font-semibold">
            Plan your workouts. Book your sessions. View professional morning/evening timetables and class slots below.
          </p>
        </Container>
      </section>

      {/* Weekly Schedule Planner */}
      <section className="relative py-10 md:py-14 bg-obsidian select-none">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: 7 Days Navigation (lg:col-span-3) */}
            <div className="lg:col-span-3 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 pb-3 lg:pb-0 scrollbar-none snap-x text-left shrink-0">
              {Object.keys(weeklyScheduleData).map((day) => (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`px-5 py-4 rounded-sm font-display text-[0.72rem] font-black uppercase tracking-widest text-left transition-all duration-300 min-w-[130px] shrink-0 cursor-pointer border ${
                    activeDay === day 
                      ? 'bg-brand-red border-brand-red text-white shadow-red-glow' 
                      : 'bg-[#060606] border-white/5 text-white/50 hover:text-white hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{day}</span>
                    <FiCalendar size={12} className={activeDay === day ? 'opacity-100' : 'opacity-30'} />
                  </div>
                </button>
              ))}
            </div>

            {/* Right Column: Timetable Grid cards (lg:col-span-9) */}
            <div className="lg:col-span-9 flex flex-col gap-4 text-left">
              
              {/* Day timetable slots */}
              {weeklyScheduleData[activeDay].map((slot, sidx) => (
                <GlassCard 
                  key={sidx}
                  hoverEffect={true}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 border border-white/[0.03] gap-4"
                >
                  {/* Left segment: Time & Name */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-9 h-9 rounded-full bg-brand-red/10 border border-brand-red/20 text-brand-red shrink-0">
                      <FiClock size={15} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[0.6rem] font-bold text-white/40 tracking-wider uppercase leading-none">{slot.time}</span>
                      <h4 className="font-display text-[0.88rem] sm:text-[0.95rem] font-black uppercase text-white mt-1.5 leading-none">
                        {slot.name}
                      </h4>
                    </div>
                  </div>

                  {/* Middle segment: Trainer */}
                  <div className="flex items-center gap-2">
                    <FiUser size={14} className="text-brand-red shrink-0" />
                    <span className="text-xs text-white/60 font-semibold leading-normal">
                      Coach: <strong className="text-white">{slot.trainer}</strong>
                    </span>
                  </div>

                  {/* Right segment: Slot capacity & CTA */}
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t border-white/[0.04] sm:border-0 pt-3 sm:pt-0">
                    <span className="text-[0.625rem] font-bold text-brand-red bg-brand-red/5 border border-brand-red/10 py-1 px-3 rounded-sm uppercase tracking-wider leading-none">
                      {slot.capacity}
                    </span>
                    <a 
                      href="/join"
                      onClick={(e) => handleNavigatePage(`/join?timing=${encodeURIComponent(slot.time)}&program=${encodeURIComponent(slot.name)}`, e)}
                      className="py-2 px-4 bg-transparent border border-white/10 hover:border-brand-red hover:bg-brand-red/5 text-[0.65rem] font-black tracking-widest text-white uppercase transition-all rounded-sm leading-none block"
                    >
                      BOOK CLASS
                    </a>
                  </div>
                </GlassCard>
              ))}

              {/* Holiday Notice banner */}
              <div className="flex gap-3 p-4 rounded-sm bg-brand-red/5 border border-brand-red/10 mt-2 text-left">
                <FiInfo size={16} className="text-brand-red mt-0.5 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[0.625rem] font-black uppercase tracking-widest text-brand-red leading-none">HOLIDAY POLICY NOTICE</span>
                  <p className="text-[0.68rem] text-white/50 leading-relaxed font-semibold mt-1.5">
                    IRONPEAK is open 365 days a year. Morning schedules remain unaltered on all public holidays. Evening slots close early at 08:00 PM on national holidays.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
};

export default SchedulePage;
