import React, { useState, useEffect } from 'react';
import MarketOverview from '../components/MarketOverview';
import CoinDetails from '../components/CoinDetails';
import SignalChart from '../components/SignalChart';
import ExplanationCard from '../components/ExplanationCard';
import outputData from '../data/output.json';
import { Activity, RefreshCw } from 'lucide-react';

const Dashboard = () => {
    const [coins, setCoins] = useState([]);
    const [selectedCoin, setSelectedCoin] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate data loading
        setTimeout(() => {
            setCoins(outputData);
            setSelectedCoin(outputData[0]);
            setLoading(false);
        }, 800);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background text-white font-mono">
                <div className="flex flex-col items-center gap-4">
                    <Activity className="text-neon-blue animate-pulse" size={48} />
                    <p className="text-neon-blue text-sm uppercase tracking-[0.3em]">Booting Intelligence Engine...</p>
                </div>
            </div>
        );
    }

    const topCoin = coins[0];

    return (
        <div className="min-h-screen bg-background text-slate-100 p-4 md:p-8 max-w-7xl mx-auto overflow-hidden">
            {/* Header Banner */}
            <header className="flex flex-col items-center mb-12 relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-primary/20 blur-[100px] rounded-full -z-10" />
                <h1 className="text-xs font-black uppercase tracking-[0.4em] text-slate-500 mb-4 bg-white/5 px-4 py-2 rounded-full border border-white/5">
                    Real-time Sentiment Analysis
                </h1>
                <div className="text-center group">
                    <p className="text-6xl font-black mb-2 tracking-tighter transition-all group-hover:tracking-normal duration-500">
                        🔥 Top Trending: <span className="text-neon-blue text-neon-glow">{topCoin.coin}</span>
                    </p>
                    <div className="flex items-center justify-center gap-2 text-neon-green text-sm font-bold">
                        <RefreshCw size={14} className="animate-spin" />
                        LIVE FEED UPDATED JUST NOW
                    </div>
                </div>
            </header>

            {/* Hero Section: Market Ranking */}
            <MarketOverview
                coins={coins}
                selectedCoin={selectedCoin}
                onSelect={setSelectedCoin}
            />

            {/* Main Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left: Coin Detailed Stats */}
                <div className="lg:col-span-3 flex shrink-0">
                    <CoinDetails coin={selectedCoin} />
                </div>

                {/* Center: Trend Analytics */}
                <div className="lg:col-span-6">
                    <SignalChart data={selectedCoin} />
                </div>

                {/* Right: AI Explanation */}
                <div className="lg:col-span-3">
                    <ExplanationCard data={selectedCoin} />
                </div>
            </div>

            <footer className="mt-12 text-center text-[10px] text-slate-600 uppercase tracking-widest border-t border-white/5 pt-8">
                &copy; 2026 Meme Coin Trend Intelligence Base • Experimental Model v2.4
            </footer>
        </div>
    );
};

export default Dashboard;
