import React from 'react';
import { Moon, AlertTriangle } from 'lucide-react';

const SleepHazard = ({ sleepLevel }) => {
    const isCritical = sleepLevel < 10;

    // Calculate color and animation based on sleep level
    let sleepColor = 'bg-blue-500';
    let textColor = 'text-blue-400';
    if (sleepLevel <= 50) {
        sleepColor = 'bg-yellow-500';
        textColor = 'text-yellow-400';
    }
    if (sleepLevel <= 20) {
        sleepColor = 'bg-red-500';
        textColor = 'text-red-400';
    }

    return (
        <div className="glass-panel p-6 rounded-3xl space-y-6 md:h-full flex flex-col items-center justify-center w-full max-w-sm mx-auto relative overflow-hidden">

            {/* Critical warning background effect */}
            {isCritical && (
                <div className="absolute inset-0 bg-red-900/20 animate-pulse pointer-events-none"></div>
            )}

            <div className="flex flex-col items-center space-y-2 z-10 w-full">
                <Moon className={`${textColor} w-10 h-10 mb-2 ${isCritical ? 'animate-bounce' : ''}`} />
                <h2 className="text-xl font-bold font-display tracking-wide uppercase">Sleep Deprivation</h2>

                <div className="text-5xl font-black font-display tracking-tighter w-full text-center">
                    <span className={textColor}>{sleepLevel}</span>
                    <span className="text-2xl text-gray-500">/100</span>
                </div>
            </div>

            <div className="w-full relative z-10">
                <div className="h-4 w-full bg-gray-800 rounded-full overflow-hidden border border-gray-700">
                    <div
                        className={`h-full ${sleepColor} transition-all duration-300 ease-out`}
                        style={{ width: `${Math.max(0, sleepLevel)}%` }}
                    />
                </div>
            </div>

            {isCritical && (
                <div className="flex flex-col items-center space-y-2 text-red-500 mt-4 animate-pulse">
                    <AlertTriangle className="w-8 h-8" />
                    <p className="text-sm font-bold text-center italic">"I can see the numbers moving..."</p>
                </div>
            )}

            {/* Visual representation of the student getting tired */}
            <div className={`mt-8 transition-opacity duration-1000 ${sleepLevel < 50 ? 'opacity-100' : 'opacity-30'} grayscale`}>
                {/* Could add a simple CSS art or just a stylized text */}
                <div className="text-center font-mono text-xs text-gray-500">
                    {sleepLevel > 80 ? '( •_•)' : sleepLevel > 50 ? '( -_-)' : sleepLevel > 20 ? '( x_x)' : '( ☠_☠ )'}
                </div>
            </div>

        </div>
    );
};

export default SleepHazard;
