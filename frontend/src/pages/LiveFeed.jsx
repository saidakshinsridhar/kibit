import React from 'react';
import { MessageSquare, Heart, Share2, Tag } from 'lucide-react';

const LiveFeed = () => {
    const feeds = [
        { id: 1, coin: 'DOGE', user: 'crypto_whale', text: 'DOGE is showing strong resistance at current levels. Accumulation phase?', sentiment: 'Bullish', time: '2m ago' },
        { id: 2, coin: 'SHIB', user: 'shib_army_king', text: 'Shibarium updates look promising for long term holders.', sentiment: 'Bullish', time: '5m ago' },
        { id: 3, coin: 'PEPE', user: 'meme_hunter', text: 'PEPE volume is dropping. Might be time to rotate out.', sentiment: 'Bearish', time: '12m ago' },
        { id: 4, coin: 'DOGE', user: 'elon_tracker', text: 'New mention of DOGE in recent tech blog post.', sentiment: 'Neutral', time: '15m ago' },
        { id: 5, coin: 'SHIB', user: 'trend_spotter', text: 'Massive buy wall for SHIB identified on major exchanges.', sentiment: 'Bullish', time: '22m ago' },
    ];

    return (
        <div className="py-8 animate-in slide-in-from-right-4 duration-700">
            <header className="mb-12">
                <h1 className="text-4xl font-black text-white tracking-tight mb-2">Intelligence Feed</h1>
                <p className="text-slate-500 font-medium">Real-time social stream processed by KIBIT NLP engine.</p>
            </header>

            <div className="max-w-3xl mx-auto space-y-4">
                {feeds.map((post) => (
                    <div key={post.id} className="glass p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-all group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-bold text-slate-400">
                                    {post.user[0].toUpperCase()}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-white tracking-tight">@{post.user}</p>
                                    <p className="text-[10px] text-slate-600 font-bold uppercase">{post.time}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-white/5 rounded-md border border-white/10">
                                    <Tag size={10} className="text-slate-500" />
                                    <span className="text-[10px] font-bold text-primary tracking-widest">{post.coin}</span>
                                </div>
                                <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${post.sentiment === 'Bullish' ? 'bg-success/10 text-success' :
                                        post.sentiment === 'Bearish' ? 'bg-danger/10 text-danger' :
                                            'bg-slate-800 text-slate-400'
                                    }`}>
                                    {post.sentiment}
                                </span>
                            </div>
                        </div>

                        <p className="text-sm text-slate-300 leading-relaxed mb-6">
                            {post.text}
                        </p>

                        <div className="flex items-center gap-6 text-slate-600">
                            <button className="flex items-center gap-2 hover:text-white transition-colors">
                                <MessageSquare size={14} /> <span className="text-[10px] font-bold">12</span>
                            </button>
                            <button className="flex items-center gap-2 hover:text-danger transition-colors">
                                <Heart size={14} /> <span className="text-[10px] font-bold">45</span>
                            </button>
                            <button className="flex items-center gap-2 hover:text-primary transition-colors">
                                <Share2 size={14} /> <span className="text-[10px] font-bold">8</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-12 text-center">
                <p className="text-[10px] text-slate-700 font-bold uppercase tracking-[0.3em] h-4">
                    Streaming Encrypted Source Data
                </p>
            </div>
        </div>
    );
};

export default LiveFeed;
