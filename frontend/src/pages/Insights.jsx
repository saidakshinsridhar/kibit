import React from 'react';
import outputData from '../data/output.json';
import { BarChart2, TrendingUp, Users, Heart, ArrowUp } from 'lucide-react';
import { clsx } from 'clsx';

const Insights = () => {
    const data = [...outputData];

    const byGrowth = [...data].sort((a, b) => (b.growth_norm || 0) - (a.growth_norm || 0));
    const byMentions = [...data].sort((a, b) => (b.mentions_norm || 0) - (a.mentions_norm || 0));
    const bySentiment = [...data].sort((a, b) => b.avg_sentiment - a.avg_sentiment);

    return (
        <div className="py-8 animate-in fade-in duration-700">
            <header className="mb-12">
                <h1 className="text-4xl font-black text-white tracking-tight mb-2">Market Insights</h1>
                <p className="text-slate-500 font-medium italic">Cross-asset deep analysis and comparative intelligence.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <InsightCard
                    title="Top Momentum"
                    icon={<TrendingUp className="text-primary" />}
                    coins={byGrowth}
                    metricKey="growth_norm"
                    formatter={(v) => `${(v * 100).toFixed(0)}%`}
                />
                <InsightCard
                    title="Global Reach"
                    icon={<Users className="text-success" />}
                    coins={byMentions}
                    metricKey="mentions"
                    formatter={(v) => v.toLocaleString()}
                />
                <InsightCard
                    title="Community Sentiment"
                    icon={<Heart className="text-danger" />}
                    coins={bySentiment}
                    metricKey="avg_sentiment"
                    formatter={(v) => (v || 0).toFixed(2)}
                />
            </div>
        </div>
    );
};

const InsightCard = ({ title, icon, coins, metricKey, formatter }) => (
    <div className="glass rounded-2xl p-8 flex flex-col border border-white/5">
        <div className="flex items-center gap-3 mb-8">
            <div className="bg-white/5 p-2 rounded-lg">{icon}</div>
            <h3 className="text-sm font-black uppercase tracking-widest text-white">{title}</h3>
        </div>

        <div className="space-y-6 flex-1">
            {coins.map((coin, i) => (
                <div key={coin.coin} className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                        <span className="text-[10px] font-black text-slate-700 group-hover:text-primary transition-colors">0{i + 1}</span>
                        <p className="text-sm font-bold text-white tracking-tight">{coin.coin}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs font-black text-slate-300">{(coin[metricKey] || 0).toLocaleString()}</p>
                        <div className="flex items-center gap-1 justify-end mt-0.5">
                            <ArrowUp size={8} className="text-success" />
                            <span className="text-[8px] font-bold text-success uppercase tracking-tighter">Rising</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>

        <div className="mt-10 pt-6 border-t border-white/5">
            <p className="text-[10px] text-slate-600 font-medium italic leading-relaxed">
                Rankings derived from real-time normalized platform indices.
            </p>
        </div>
    </div>
);

export default Insights;
