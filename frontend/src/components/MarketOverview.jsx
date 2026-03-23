import React from 'react';
import { clsx } from 'clsx';
import { Link } from 'react-router-dom';

const MarketOverview = ({ coins }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {coins.map((coin, index) => {
                const isTop = index === 0;
                const isBottom = index === coins.length - 1;
                const isBullish = coin.label.includes('Bullish');
                const isBearish = coin.label.includes('Bearish');

                return (
                    <Link
                        to={`/coin/${coin.coin}`}
                        key={coin.coin}
                        className={clsx(
                            "glass p-6 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-[1.02] border border-white/5",
                            isTop && "border-primary/20 bg-primary/5 shadow-lg shadow-primary/5"
                        )}
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-2xl font-black text-white">{coin.coin}</h3>
                                <div className="flex items-center gap-1.5 mt-1">
                                    <span className={clsx(
                                        "text-[10px] font-bold uppercase tracking-widest",
                                        isBullish ? "text-success" : isBearish ? "text-danger" : "text-warning"
                                    )}>
                                        {isBullish ? '↑' : isBearish ? '↓' : '→'}
                                    </span>
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                                        {coin.label.replace('🚀 ', '').replace('🔻 ', '').replace('⚖️ ', '')}
                                    </span>
                                </div>
                            </div>
                            {isTop && (
                                <span className="text-[9px] font-black text-primary px-2 py-1 bg-primary/10 rounded border border-primary/20 uppercase tracking-widest">
                                    Leader
                                </span>
                            )}
                        </div>

                        <div className="flex items-end justify-between">
                            <div>
                                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">Signal Index</p>
                                <p className="text-3xl font-black text-white">{(coin.trend_score * 100).toFixed(0)}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">Sentiment</p>
                                <p className={clsx(
                                    "text-sm font-bold",
                                    coin.avg_sentiment > 0.3 ? "text-success" : coin.avg_sentiment < 0 ? "text-danger" : "text-slate-300"
                                )}>
                                    {coin.avg_sentiment > 0 ? '+' : ''}{coin.avg_sentiment.toFixed(2)}
                                </p>
                            </div>
                        </div>
                    </Link>
                );
            })}
        </div>
    );
};

export default MarketOverview;
