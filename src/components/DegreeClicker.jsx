import React, { useState } from 'react';

const DegreeClicker = ({ onClick }) => {
    const [isAnimating, setIsAnimating] = useState(false);

    const handleClick = (e) => {
        // 1. Play sound (Vine Thud / Pop)
        // Assuming the user has a pop sound, or we can use the provided MP3
        const audio = new Audio('/Audio/Suit_and_Tie_Clown.mp3');
        audio.volume = 0.2; // Keep it low
        // Only play a tiny snippet or let it play if it's a short sound effect
        // We'll trust the user's provided audio for now, but a simple pop is better for clickers
        audio.play().catch(e => console.log("Audio play failed:", e));

        // 2. Trigger animation
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 100);

        // 3. Call parent handler (changes credits and sleep)
        onClick();
    };

    return (
        <div className="flex flex-col items-center justify-center space-y-8 mt-12 md:mt-24">
            {/* Glow effect behind the degree */}
            <div className="relative">
                <div className="absolute inset-0 bg-yellow-400 blur-[80px] opacity-20 rounded-full animate-pulse-red pointer-events-none"></div>

                <button
                    onClick={handleClick}
                    className={`
            relative z-10 transition-transform duration-75 cursor-pointer
            hover:scale-105 active:scale-95 focus:outline-none
            ${isAnimating ? 'scale-[1.15]' : 'scale-100 animate-float'}
          `}
                    style={{ WebkitTapHighlightColor: 'transparent' }}
                >
                    {/* Degree Image placeholder (User provided) */}
                    <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-3xl shadow-[0_0_50px_rgba(255,215,0,0.5)] border-4 border-yellow-200 flex items-center justify-center overflow-hidden group">
                        <img
                            src="/degree.png"
                            alt="BBA Degree"
                            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.parentElement.innerHTML = '<span class="text-4xl font-black text-yellow-900 group-hover:scale-110 transition-transform font-display">THE DEGREE</span>';
                            }}
                        />
                    </div>
                </button>
            </div>

            <div className="text-center space-y-2">
                <p className="text-sm text-gray-400 uppercase tracking-[0.2em] font-bold">Grind the</p>
                <h2 className="text-3xl md:text-4xl font-black text-gradient-gold font-display tracking-tight">BBA DEGREE</h2>
            </div>
        </div>
    );
};

export default DegreeClicker;
