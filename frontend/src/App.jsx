import React, { useState, useEffect, useRef } from 'react';
import {
  Trophy, Zap, Moon, Cpu, Coffee, AlertTriangle, Music, Clock
} from 'lucide-react';

export default function App() {
  // --- STATE ---
  const [credits, setCredits] = useState(0); // Represents clicks/work done
  const [power, setPower] = useState(1);
  const [sleep, setSleep] = useState(100);
  const [autoRate, setAutoRate] = useState(0);
  const [gpa, setGpa] = useState(4.0);
  const [isCrashing, setIsCrashing] = useState(false);
  const [frenzy, setFrenzy] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [shake, setShake] = useState(false);
  const [upgrades, setUpgrades] = useState({ coffee: 0, paidLeave: 0, incentive: 0 });
  const [imageIndex, setImageIndex] = useState(1);

  // --- NEW V2 STATE ---
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameState, setGameState] = useState('playing'); // 'playing', 'won', 'lost'
  const WIN_TARGET = 150;

  const audioRef = useRef(null);
  const failAudioRef = useRef(null);
  const thrillerAudioRef = useRef(null);

  // Local audio files
  const AUDIO_SRC = "/Audio/Suit_and_Tie_Clown.mp3";
  const FAIL_AUDIO_SRC = "/Audio/fail-sound-effect.mp3";
  const THRILLER_AUDIO_SRC = "/Audio/thriller-end-laugh_UmpZxje.mp3";

  // Dynamically generated corporate office images that change based on click index.
  // Using the original picsum.photos seed method to guarantee 150 unique generation cycles.
  const getCorporateImage = (index) => `https://picsum.photos/seed/corporateDesk${index}/600/600`;

  // --- LOGIC: TIMER & GAME OVER ---
  useEffect(() => {
    if (gameState === 'playing' && credits >= WIN_TARGET) {
      setGameState('won');
    }
  }, [credits, gameState]);

  useEffect(() => {
    if (gameState === 'playing' && timeLeft <= 0) {
      setGameState('lost');
    }
  }, [timeLeft, gameState]);

  useEffect(() => {
    if (gameState === 'lost' && failAudioRef.current) {
      failAudioRef.current.play().catch(console.warn);
    }
    if (gameState === 'won' && thrillerAudioRef.current) {
      thrillerAudioRef.current.play().catch(console.warn);
    }
  }, [gameState]);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState]);

  // --- LOGIC: AUTO-PROGRESSION ---
  useEffect(() => {
    if (gameState !== 'playing') return;

    const autoTimer = setInterval(() => {
      if (autoRate > 0 && !isCrashing) setCredits(prev => prev + autoRate);
      setSleep(prev => Math.max(0, prev - 0.2));
      setFrenzy(prev => Math.max(0, prev - 3));
    }, 1000);
    return () => clearInterval(autoTimer);
  }, [autoRate, isCrashing, gameState]);

  // --- LOGIC: MUSIC ---
  useEffect(() => {
    const handleAudio = async () => {
      const audio = audioRef.current;
      if (!audio) return;

      // Start music automatically when they start playing, looping it.
      if (gameState === 'playing' && credits > 0 && !isMusicPlaying) {
        setIsMusicPlaying(true);
        try {
          audio.loop = true;
          await audio.play();
        } catch (err) {
          console.warn("Audio play failed:", err);
        }
      } else if (gameState !== 'playing') {
        audio.pause();
      }
    };
    handleAudio();
  }, [credits, gameState, isMusicPlaying]);

  // --- LOGIC: SEMESTER CRASH ---
  useEffect(() => {
    if (sleep <= 0 && !isCrashing && gameState === 'playing') {
      setIsCrashing(true);

      setTimeout(() => {
        setCredits(prev => Math.floor(prev * 0.5));
        setGpa(prev => Math.max(0.0, prev - 0.5));
        setSleep(100);
        setIsCrashing(false);
      }, 3000);
    }
  }, [sleep, isCrashing, gameState]);

  // --- ACTIONS ---
  const handleMainClick = () => {
    if (isCrashing || gameState !== 'playing') return;
    setCredits(prev => prev + power);
    setSleep(prev => Math.max(0, prev - 0.4));
    setFrenzy(prev => Math.min(100, prev + 12));
    setImageIndex(prev => prev + 1); // Change image on every click
    setShake(true);
    setTimeout(() => setShake(false), 50);
  };

  const buyUpgrade = (type, cost, powerInc, autoInc, gpaDec) => {
    if (credits >= cost && gameState === 'playing') {
      setCredits(prev => prev - cost);
      setPower(prev => prev + powerInc);
      setAutoRate(prev => prev + autoInc);
      setGpa(prev => Math.max(0, prev - gpaDec));
      setUpgrades(prev => ({ ...prev, [type]: prev[type] + 1 }));
    }
  };

  return (
    <div className={`min-h-screen bg-black text-white font-sans overflow-hidden flex flex-col transition-all duration-300 ${frenzy > 80 ? 'brightness-125 saturate-150' : ''}`}>

      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        preload="auto"
      />
      <audio
        ref={failAudioRef}
        src={FAIL_AUDIO_SRC}
        preload="auto"
      />
      <audio
        ref={thrillerAudioRef}
        src={THRILLER_AUDIO_SRC}
        preload="auto"
      />

      {/* NO HEADER - MOVED TO VITALS */}

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 max-w-7xl mx-auto w-full overflow-y-auto">

        {/* SIDEBAR: SHOP */}
        <div className="lg:col-span-3 space-y-3">
          <h2 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2">Office Perks</h2>

          <UpgradeButton
            title="Have a coffee"
            desc="+5 Click Power | -0.1 GPA"
            cost={100 + upgrades.coffee * 75}
            credits={credits}
            icon={<Coffee size={20} />}
            color="text-green-400"
            onClick={() => buyUpgrade('coffee', 100 + upgrades.coffee * 75, 5, 0, 0.1)}
          />

          <UpgradeButton
            title="1 Day paid Leave"
            desc="+15 Tasks/sec Auto"
            cost={500 + upgrades.paidLeave * 200}
            credits={credits}
            icon={<Cpu size={20} />}
            color="text-purple-400"
            onClick={() => buyUpgrade('paidLeave', 500 + upgrades.paidLeave * 200, 0, 15, 0)}
          />

          <UpgradeButton
            title="Incentive"
            desc="+30% Sleep Recovery"
            cost={75}
            credits={credits}
            icon={<Zap size={20} />}
            color="text-orange-400"
            onClick={() => {
              if (credits >= 75 && gameState === 'playing') {
                setCredits(c => c - 75);
                setSleep(s => Math.min(100, s + 30));
              }
            }}
          />
        </div>

        {/* CENTER: INTERACTION */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center py-8">
          <div className="relative group">
            <div className={`absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full transition-all duration-500 ${frenzy > 80 ? 'opacity-100 scale-150 bg-red-500/40' : 'opacity-0'}`} />

            <button
              onClick={handleMainClick}
              disabled={gameState !== 'playing'}
              className={`relative z-10 transition-all active:scale-95 touch-none select-none ${shake ? 'translate-y-1 rotate-1' : ''}`}
            >
              <div className={`rounded-xl border-4 overflow-hidden shadow-2xl transition-all duration-100 bg-white p-2 ${frenzy > 80 ? 'border-red-600' : 'border-gray-500'}`}>
                {/* Image changes based on index representing "pages of a task" */}
                <img
                  src={getCorporateImage(imageIndex)}
                  alt="Office Task Document"
                  className={`w-64 h-80 object-cover rounded shadow-inner ${isCrashing ? 'blur-sm grayscale' : ''}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col items-center justify-end p-4 pointer-events-none">
                  <p className="text-white font-black uppercase tracking-tighter text-2xl mb-1">
                    {frenzy > 80 ? "OVERTIME!!" : "WORK"}
                  </p>
                  <p className="text-xs text-gray-300 font-bold bg-black/50 px-2 py-1 rounded">Page {imageIndex}</p>
                </div>
              </div>
            </button>

            <div className="mt-8 w-64 bg-white/5 h-2 rounded-full overflow-hidden border border-white/10">
              <div
                className={`h-full transition-all duration-200 ${frenzy > 80 ? 'bg-red-500 animate-pulse' : 'bg-blue-500'}`}
                style={{ width: `${frenzy}%` }}
              />
            </div>
            <p className="text-[10px] text-center mt-2 font-black text-gray-500 uppercase">Focus Meter</p>
          </div>
        </div>

        {/* RIGHT: VITALS */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-[#111] p-6 rounded-3xl border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Tasks Completed</span>
              <Trophy size={16} className="text-yellow-500" />
            </div>
            <div className="text-5xl font-black mb-2 font-mono text-yellow-500">
              {Math.floor(credits)}<span className="text-2xl text-gray-500">/{WIN_TARGET}</span>
            </div>
            <div className="w-full bg-white/5 h-4 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 bg-yellow-500`}
                style={{ width: `${Math.min(100, (credits / WIN_TARGET) * 100)}%` }}
              />
            </div>
            <div className="mt-4 flex justify-between items-center border-t border-white/10 pt-4">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">GPA Status</span>
              <span className={`text-sm font-black ${gpa > 2 ? 'text-green-400' : 'text-red-600 animate-pulse'}`}>
                {gpa.toFixed(2)}
              </span>
            </div>
          </div>
          <div className="bg-[#111] p-6 rounded-3xl border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Work Done</span>
              <Moon size={16} className={sleep < 20 ? 'text-red-500 animate-bounce' : 'text-blue-400'} />
            </div>
            <div className="text-5xl font-black mb-2 font-mono">
              {Math.round(sleep)}%
            </div>
            <div className="w-full bg-white/5 h-4 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${sleep < 20 ? 'bg-red-600' : 'bg-blue-500'}`}
                style={{ width: `${sleep}%` }}
              />
            </div>
            <p className="text-[10px] mt-4 text-gray-500 leading-tight font-bold">
              {sleep < 20 ? "CRITICAL: COLLAPSE IMMINENT." : "OPTIMAL WORKING CONDITIONS."}
            </p>
          </div>

          <div className="bg-[#111] p-6 rounded-3xl border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Time Remaining</span>
              <Clock size={16} className={timeLeft <= 10 ? 'text-red-500 animate-pulse' : 'text-yellow-500'} />
            </div>
            <div className={`text-5xl font-black mb-2 font-mono ${timeLeft <= 10 ? 'text-red-500' : 'text-white'}`}>
              00:{timeLeft.toString().padStart(2, '0')}
            </div>
            <div className="w-full bg-white/5 h-4 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-1000 ease-linear ${timeLeft <= 10 ? 'bg-red-500' : 'bg-yellow-500'}`}
                style={{ width: `${(timeLeft / 30) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </main>

      {/* OVERLAYS */}

      {/* BURNOUT (CRASH) */}
      {isCrashing && gameState === 'playing' && (
        <div className="fixed inset-0 z-[100] bg-red-950/95 backdrop-blur-xl flex items-center justify-center p-6 text-center">
          <div className="max-w-md">
            <AlertTriangle size={80} className="text-red-600 mx-auto mb-6 animate-bounce" />
            <h2 className="text-5xl font-black italic uppercase mb-4">Burnout Detected</h2>
            <p className="text-red-200 mb-8 font-bold">You fell asleep on your keyboard.</p>
            <div className="text-xs font-black text-red-500 animate-pulse tracking-widest">LOSING PROGRESS...</div>
          </div>
        </div>
      )}

      {/* GAME OVER: WIN */}
      {gameState === 'won' && (
        <div className="fixed inset-0 z-[200] bg-red-950 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
          <img
            src="/Gemini_Generated_Image_a2jglqa2jglqa2jg.png"
            alt="Victory Graphic"
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          <div className="relative z-10 max-w-2xl space-y-6 flex flex-col items-center">
            <Trophy size={100} className="text-yellow-400 mx-auto animate-pulse drop-shadow-[0_0_30px_rgba(250,204,21,0.8)]" />

            <div className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] bg-black/60 p-6 rounded-2xl backdrop-blur-md leading-tight border-2 border-red-900 shadow-2xl space-y-2">
              <h2 className="text-6xl font-black uppercase text-red-500 block">Forget INCENTIVE !!</h2>
              <p className="text-3xl font-bold text-red-400">You were 10 minutes late last week 😡</p>
            </div>

            <button
              onClick={() => window.location.reload()}
              className="mt-8 px-8 py-4 bg-red-800 hover:bg-red-700 text-white font-black rounded-xl uppercase tracking-widest transition-transform hover:scale-105 active:scale-95 border-b-4 border-red-950 shadow-2xl"
            >
              Play Again
            </button>
          </div>
        </div>
      )}

      {/* GAME OVER: LOSE */}
      {gameState === 'lost' && (
        <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6 text-center">
          <div className="max-w-md space-y-6 border-4 border-red-900 p-12 rounded-3xl">
            <h2 className="text-6xl font-black uppercase text-red-600 glitch-effect">FIRED!!!</h2>
            <p className="text-2xl text-gray-400 font-bold">Improve your skills</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-8 px-8 py-4 bg-red-800 hover:bg-red-700 text-white font-black rounded-xl uppercase tracking-widest transition-transform hover:scale-105 active:scale-95 border-b-4 border-red-950"
            >
              Retry Shift
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

function UpgradeButton({ title, desc, cost, credits, icon, color, onClick }) {
  const canAfford = credits >= cost;
  return (
    <button
      onClick={onClick}
      disabled={!canAfford}
      className={`w-full p-4 rounded-2xl border transition-all text-left relative overflow-hidden group ${canAfford ? 'bg-[#1a1a1a] border-white/10 hover:border-white/30' : 'bg-black opacity-30 grayscale cursor-not-allowed'
        }`}
    >
      <div className="flex items-start gap-3 relative z-10">
        <div className={`p-2 rounded-lg bg-black/50 ${color}`}>{icon}</div>
        <div className="flex-1">
          <h3 className={`font-black uppercase text-[10px] tracking-widest ${color}`}>{title}</h3>
          <p className="text-[10px] text-gray-500 font-bold leading-tight mt-1">{desc}</p>
          <div className="flex justify-between items-end mt-2">
            <p className="text-sm font-black text-white">{cost} Tasks</p>
            {canAfford && <div className="text-[8px] font-black text-green-500 animate-pulse">AVAILABLE</div>}
          </div>
        </div>
      </div>
      <div className="absolute right-0 bottom-0 opacity-5 group-hover:opacity-10 transition-opacity translate-x-2 translate-y-2 pointer-events-none">
        {icon}
      </div>
    </button>
  );
}
