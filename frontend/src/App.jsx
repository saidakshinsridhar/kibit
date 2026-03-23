import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Overview from './pages/Overview';
import DeepDive from './pages/DeepDive';
import Insights from './pages/Insights';
import LiveFeed from './pages/LiveFeed';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-[#070709] text-slate-200 font-sans">
                <Navbar />
                <main className="max-w-7xl mx-auto px-4 pb-20">
                    <Routes>
                        <Route path="/" element={<Overview />} />
                        <Route path="/coin/:coinId" element={<DeepDive />} />
                        <Route path="/insights" element={<Insights />} />
                        <Route path="/feed" element={<LiveFeed />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
