import React, { useState } from 'react';
import { TrendingUp, Bot, Lock } from 'lucide-react';

const UpgradesPanel = ({ credits, buyMopaninGaining, buyChatGptPremium, hasChatGptPremium }) => {
    const [showGainsMessage, setShowGainsMessage] = useState(false);
    const [btnColorHint, setBtnColorHint] = useState('');

    const handleMopaninClick = () => {
        if (buyMopaninGaining()) {
            setShowGainsMessage(true);
            // "Set Color Effect to random 1 to 200" from Scratch
            const randomHue = Math.floor(Math.random() * 360);
            setBtnColorHint(`hsl(${randomHue}, 80%, 60%)`);

            setTimeout(() => {
                setShowGainsMessage(false);
                setBtnColorHint('');
            }, 1000);
        }
    };

    return (
        <div className="glass-panel p-6 rounded-3xl space-y-6 md:h-full flex flex-col w-full max-w-sm mx-auto">
            <div className="flex items-center space-x-3 border-b border-white/10 pb-4">
                <TrendingUp className="text-green-400 w-6 h-6" />
                <h2 className="text-xl font-bold font-display tracking-wide">Upgrades</h2>
            </div>

            <div className="flex-1 space-y-4">

                {/* Upgrade 1: Mopanin Gaining */}
                <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-200"></div>
                    <button
                        onClick={handleMopaninClick}
                        disabled={credits < 100}
                        className={`
              relative w-full text-left p-4 rounded-2xl border transition-all duration-200
              flex flex-col items-start gap-2
              ${credits >= 100
                                ? 'bg-[#1a1a1a] border-green-500/30 hover:border-green-400 cursor-pointer shadow-[0_0_15px_rgba(34,197,94,0.1)]'
                                : 'bg-[#1a1a1a]/50 border-gray-800 cursor-not-allowed opacity-70'}
            `}
                        style={btnColorHint ? { borderColor: btnColorHint, boxShadow: `0 0 20px ${btnColorHint}` } : {}}
                    >
                        <div className="flex justify-between w-full items-start">
                            <div>
                                <h3 className="font-bold text-lg text-white font-display">Mopanin Gaining</h3>
                                <p className="text-xs text-gray-400 mt-1">+5 Click Power</p>
                            </div>
                            <span className={`text-sm font-bold px-2 py-1 rounded-md ${credits >= 100 ? 'bg-green-500/20 text-green-300' : 'bg-gray-800 text-gray-500'}`}>
                                100 CR
                            </span>
                        </div>
                    </button>

                    {/* Gains Secured Overlay */}
                    {showGainsMessage && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/80 rounded-2xl z-20 animate-pulse">
                            <span className="font-black text-xl text-green-400 tracking-widest uppercase font-display" style={{ color: btnColorHint || '#4ade80' }}>
                                GAINS SECURED
                            </span>
                        </div>
                    )}
                </div>


                {/* Upgrade 2: ChatGPT Premium */}
                <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-200"></div>
                    <button
                        onClick={buyChatGptPremium}
                        disabled={credits < 500 || hasChatGptPremium}
                        className={`
              relative w-full text-left p-4 rounded-2xl border transition-all duration-200
              flex flex-col items-start gap-2
              ${hasChatGptPremium
                                ? 'bg-purple-900/40 border-purple-500/50 cursor-default'
                                : credits >= 500
                                    ? 'bg-[#1a1a1a] border-purple-500/30 hover:border-purple-400 cursor-pointer shadow-[0_0_15px_rgba(168,85,247,0.1)]'
                                    : 'bg-[#1a1a1a]/50 border-gray-800 cursor-not-allowed opacity-70'}
            `}
                    >
                        <div className="flex justify-between w-full items-start">
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${hasChatGptPremium ? 'bg-purple-500/20 text-purple-300' : 'bg-gray-800 text-gray-400'}`}>
                                    <Bot className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-white font-display">ChatGPT Premium</h3>
                                    <p className="text-xs text-gray-400 mt-1">Auto: +10 CR / sec</p>
                                </div>
                            </div>
                            <span className={`text-sm font-bold px-2 py-1 rounded-md 
                ${hasChatGptPremium
                                    ? 'bg-purple-500/20 text-purple-300'
                                    : credits >= 500 ? 'bg-purple-500/20 text-purple-300' : 'bg-gray-800 text-gray-500'}`}>
                                {hasChatGptPremium ? 'BOUGHT' : '500 CR'}
                            </span>
                        </div>

                        {hasChatGptPremium && (
                            <div className="w-full mt-3 h-1 bg-purple-900 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 w-full animate-pulse"></div>
                            </div>
                        )}
                    </button>
                </div>

            </div>
        </div>
    );
};

export default UpgradesPanel;
