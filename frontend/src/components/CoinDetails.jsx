import React from 'react';

const CoinDetails = ({ coin }) => {
    if (!coin) return null;

    return (
        <div className="glass p-6 rounded-2xl flex flex-col justify-between">
            <div>
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-xl font-bold text-primary">
                        {coin.coin[0]}
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold">{coin.coin}</h2>
                        <p className="text-sm text-slate-500">Meme Coin Intelligence</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Trend Strength</span>
                            <span className="text-2xl font-black text-white">{((coin.trend_score || 0) * 100).toFixed(0)}%</span>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                            <div
                                className="bg-gradient-to-r from-primary to-neon-blue h-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(34,187,255,0.4)]"
                                style={{ width: `${(coin.trend_score || 0) * 100}%` }}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 p-4 rounded-xl">
                            <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Sentiment</p>
                            <p className="text-lg font-bold text-neon-green">
                                {coin.avg_sentiment > 0 && '+'}{(coin.avg_sentiment || 0).toFixed(2)}
                            </p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl">
                            <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Engagements</p>
                            <p className="text-lg font-bold text-white">
                                {(coin.engagement || 0).toLocaleString()}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8">
                <button className="w-full py-3 px-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary/20">
                    Open Advanced Chart
                </button>
            </div>
        </div>
    );
};

export default CoinDetails;
