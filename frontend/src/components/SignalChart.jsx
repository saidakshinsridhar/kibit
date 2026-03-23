import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const SignalChart = ({ data }) => {
    // Correctly normalize and map all 5 metrics
    const chartData = [
        { name: 'Sentiment', value: ((data.avg_sentiment || 0) * 100).toFixed(0), color: '#3b82f6' },
        { name: 'Mentions', value: ((data.mentions_norm || 0) * 100).toFixed(0), color: '#10b981' },
        { name: 'Hype', value: ((data.hype_norm || 0) * 100).toFixed(0), color: '#f59e0b' },
        { name: 'Engagement', value: ((data.engagement_norm || 0) * 100).toFixed(0), color: '#ef4444' },
        { name: 'Growth', value: ((data.growth_norm || 0) * 100).toFixed(0), color: '#8b5cf6' },
    ];

    return (
        <div className="glass p-8 rounded-2xl h-[400px]">
            <div className="flex justify-between items-center mb-8">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Multi-Signal Intelligence Breakdown</h3>
            </div>

            <ResponsiveContainer width="100%" height="85%">
                <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#64748b', fontSize: 10 }}
                        domain={[0, 100]}
                    />
                    <Tooltip
                        cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                        contentStyle={{
                            backgroundColor: '#121216',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '16px',
                            fontSize: '11px',
                            padding: '12px'
                        }}
                        itemStyle={{ fontWeight: 'bold' }}
                    />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={50}>
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.9} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SignalChart;
