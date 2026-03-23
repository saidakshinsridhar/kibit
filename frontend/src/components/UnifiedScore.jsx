import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const UnifiedScore = ({ score }) => {
    const data = [
        { name: 'score', value: score },
        { name: 'remaining', value: 100 - score },
    ];

    const COLORS = ['#3b82f6', '#1e1e24'];

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-48 h-48">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            innerRadius={70}
                            outerRadius={85}
                            paddingAngle={0}
                            dataKey="value"
                            startAngle={90}
                            endAngle={450}
                        >
                            <Cell key="cell-0" fill={COLORS[0]} stroke="none" />
                            <Cell key="cell-1" fill={COLORS[1]} stroke="none" />
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-black text-white">{score.toFixed(0)}</span>
                    <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Strength</span>
                </div>
            </div>

            <div className="mt-4 text-center">
                <p className="text-sm font-medium text-slate-300">Unified Intel Score</p>
                <p className="text-xs text-slate-500 mt-1">
                    Multi-signal weighted confidence index
                </p>
            </div>
        </div>
    );
};

export default UnifiedScore;
