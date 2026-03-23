import React from 'react';
import MarketOverview from '../components/MarketOverview';
import outputData from '../data/output.json';
import { ShieldCheck, Zap, Activity } from 'lucide-react';
import UnifiedScore from '../components/UnifiedScore';

const Overview = () => {
    const sortedCoins = [...outputData].sort((a, b) => b.trend_score - a.trend_score);
    const topCoin = sortedCoins[0];
    const weakCoin = sortedCoins[sortedCoins.length - 1];

    return (
        <div className="py-8 animate-in fade-in duration-700">
            {/* Market Leader Banner */}
            <div className="glass p-4 rounded-2xl mb-12 flex items-center justify-between border-primary/10">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-2 rounded-lg">
                        <Zap size={20} className="text-primary" />
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold mb-0.5">Global Market Leader</p>
                        <h2 className="text-xl font-black text-white tracking-tight">{topCoin.coin} Selection</h2>
                    </div>
                </div>
                <div className="flex items-center gap-6">
                    <div className="text-right">
                        <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Market Sentiment</p>
                        <p className="text-sm font-bold text-success">↑ Highly Bullish</p>
                    </div>
                    <div className="h-8 w-px bg-white/5" />
                    <div className="text-right">
                        <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Active Signals</p>
                        <p className="text-sm font-bold text-white">42 Active</p>
                    </div>
                </div>
            </div>

            <section className="mb-12">
                <div className="flex items-center gap-2 mb-8">
                    <Activity size={18} className="text-slate-500" />
                    <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Relative Market Heatmap</h2>
                </div>
                <MarketOverview coins={sortedCoins} />
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass p-8 rounded-2xl">
                    <div className="flex items-center gap-3 mb-8">
                        <ShieldCheck size={20} className="text-success" />
                        <h2 className="text-sm font-bold uppercase tracking-widest text-white">Unified Pulse Index</h2>
                    </div>
                    <div className="flex items-center justify-around">
                        <UnifiedScore score={topCoin.trend_score * 100} />
                        <div className="max-w-[240px]">
                            <h3 className="text-lg font-bold text-white mb-3">Market Strength Peak</h3>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                Our proprietary Unified Intelligence Score indicates that {topCoin.coin} is currently leading market momentum with high confidence levels. Signal density is optimal for short-term monitoring.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="glass p-8 rounded-2xl border-danger/5">
                    <div className="flex items-center gap-3 mb-8">
                        <ShieldCheck size={20} className="text-warning" />
                        <h2 className="text-sm font-bold uppercase tracking-widest text-white">Lowest Signal Density</h2>
                    </div>
                    <div className="flex items-center justify-around grayscale-[0.5] opacity-80">
                        <UnifiedScore score={weakCoin.trend_score * 100} />
                        <div className="max-w-[240px]">
                            <h3 className="text-lg font-bold text-slate-300 mb-3">Weak Signal Alert</h3>
                            <p className="text-sm text-slate-500 leading-relaxed">
                                {weakCoin.coin} is exhibiting low relative momentum compared to current market leaders. Decision makers should exercise caution as baseline engagement metrics are trending downward.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Overview;
