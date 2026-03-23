import React from 'react';
import { BrainCircuit, Info, AlertTriangle } from 'lucide-react';
import { clsx } from 'clsx';

const ExplanationCard = ({ data }) => {
    const isBullish = data.label.includes('Bullish');
    const isBearish = data.label.includes('Bearish');

    // Structured logic for insights
    const getInsight = () => {
        const coin = data.coin;
        const trend = isBullish ? "gaining significant traction" : isBearish ? "experiencing a downturn" : "maintaining a steady position";
        const reason = (data.mentions_norm || 0) > 0.6 ? `a high volume of platform-wide mentions` : `consistent community sentiment`;
        const impact = isBullish ? "indicating a strong bullish breakout potential" : isBearish ? "suggesting a bearish correction phase" : "signifying consolidation";
        const growth = (data.growth_norm || 0) > 0.5 ? "outpacing historical volume averages" : "aligned with standard activity cycles";

        return `${coin} is ${trend} due to ${reason}. This activity is ${impact}. Furthermore, the current momentum is ${growth}, which reinforces the ${data.label.replace('🚀 ', '').replace('🔻 ', '')} outlook.`;
    };

    const riskLevel = isBearish ? "High" : isBullish ? "Medium" : "Low";
    const confidence = ((data.trend_score || 0) * 100).toFixed(0);

    return (
        <div className="glass p-8 rounded-2xl h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3 text-white">
                    <BrainCircuit size={18} className="text-primary" />
                    <h3 className="text-sm font-bold uppercase tracking-widest">Intelligence Insights</h3>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Confidence
                    </span>
                    <span className="text-[10px] font-black text-white">{confidence}%</span>
                </div>
            </div>

            <div className="flex-1">
                <p className="text-sm leading-relaxed text-slate-300 font-medium">
                    {getInsight()}
                </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <div className="flex items-center gap-2 mb-2">
                        <Info size={14} className="text-slate-500" />
                        <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Risk Profile</span>
                    </div>
                    <p className={clsx(
                        "text-sm font-bold",
                        riskLevel === 'High' ? 'text-danger' : riskLevel === 'Medium' ? 'text-warning' : 'text-success'
                    )}>
                        {riskLevel} Risk
                    </p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle size={14} className="text-slate-500" />
                        <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Action Signal</span>
                    </div>
                    <p className="text-sm font-bold text-white uppercase tracking-tighter">
                        {isBullish ? 'Accumulate' : isBearish ? 'Reduce' : 'Monitor'}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ExplanationCard;
