import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import outputData from '../data/output.json';
import SignalChart from '../components/SignalChart';
import ExplanationCard from '../components/ExplanationCard';
import UnifiedScore from '../components/UnifiedScore';
import { ChevronLeft, Info, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { clsx } from 'clsx';

const DeepDive = () => {
    const { coinId } = useParams();
    const navigate = useNavigate();
    const [coin, setCoin] = useState(null);

    useEffect(() => {
        const found = outputData.find(c => c.coin === coinId);
        if (found) setCoin(found);
        else navigate('/');
    }, [coinId, navigate]);

    if (!coin) return null;

    const isBullish = coin.label.includes('Bullish');
    const isBearish = coin.label.includes('Bearish');

    return (
        <div className="py-8 animate-in slide-in-from-bottom-4 duration-700">
            <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest mb-8">
                <ChevronLeft size={16} /> Back to Dashboard
            </Link>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center text-4xl font-black text-primary border border-primary/20">
                        {coin.coin[0]}
                    </div>
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-5xl font-black text-white tracking-tighter">{coin.coin}</h1>
                            <span className={clsx(
                                "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border",
                                isBullish ? "bg-success/10 text-success border-success/20" :
                                    isBearish ? "bg-danger/10 text-danger border-danger/20" :
                                        "bg-warning/10 text-warning border-warning/20"
                            )}>
                                {coin.label.replace('🚀 ', '').replace('🔻 ', '').replace('⚖️ ', '')}
                            </span>
                        </div>
                        <p className="text-slate-500 text-sm font-medium mt-2">Intelligence Profile • Real-time Stream</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 md:gap-8">
                    <div className="text-right md:text-left">
                        <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Avg Sentiment</p>
                        <div className="flex items-center gap-2 justify-end md:justify-start">
                            <span className={clsx("text-2xl font-black", coin.avg_sentiment > 0 ? "text-success" : "text-danger")}>
                                {coin.avg_sentiment > 0 ? '+' : ''}{coin.avg_sentiment.toFixed(2)}
                            </span>
                            {coin.avg_sentiment > 0.3 ? <ArrowUpRight className="text-success" size={24} /> : <ArrowDownRight className="text-danger" size={24} />}
                        </div>
                    </div>
                    <div className="text-right md:text-left">
                        <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Global Mentions</p>
                        <p className="text-2xl font-black text-white">{(coin.mentions || 0).toLocaleString()}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-8">
                    <SignalChart data={coin} />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="glass p-8 rounded-2xl">
                            <div className="flex items-center gap-2 mb-6">
                                <Info size={16} className="text-primary" />
                                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Performance Snapshot</h3>
                            </div>
                            <div className="space-y-6">
                                <Metric label="Network Engagement" value={(coin.engagement || 0).toLocaleString()} sub="Interactions" />
                                <Metric label="Momentum Growth" value={`${((coin.growth_norm || 0) * 100).toFixed(0)}%`} sub="Relative Signal" />
                            </div>
                        </div>
                        <ExplanationCard data={coin} />
                    </div>
                </div>

                <div className="lg:col-span-4">
                    <div className="glass p-8 rounded-2xl sticky top-24">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-10 text-center">Unified Decision Engine</h3>
                        <UnifiedScore score={coin.trend_score * 100} />

                        <div className="mt-12 space-y-4">
                            <p className="text-[10px] uppercase tracking-widest font-black text-slate-500 border-b border-white/5 pb-2">Technical Summary</p>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                {coin.coin} intelligence scoring is currently high-fidelity. Market strength is derived from relative signal normalization and verified sentiment density.
                            </p>
                            <button className="w-full py-4 bg-white/5 hover:bg-white/10 text-white text-[10px] font-black uppercase tracking-widest border border-white/10 rounded-xl transition-all">
                                Export Technical Analysis
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Metric = ({ label, value, sub }) => (
    <div className="flex justify-between items-end border-b border-white/5 pb-4">
        <div>
            <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-1">{label}</p>
            <p className="text-xs text-slate-400 font-medium">{sub}</p>
        </div>
        <p className="text-xl font-black text-white">{value}</p>
    </div>
);

export default DeepDive;
