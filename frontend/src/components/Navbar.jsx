import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BarChart3, Newspaper, Zap } from 'lucide-react';
import { clsx } from 'clsx';

const Navbar = () => {
    return (
        <nav className="border-b border-white/5 bg-background/50 backdrop-blur-xl sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <div className="flex flex-col">
                        <span className="text-xl font-black tracking-tighter text-white">KIBIT</span>
                        <span className="text-[8px] uppercase tracking-[0.2em] text-slate-500 font-bold -mt-1">
                            Know It Before It Trends
                        </span>
                    </div>

                    <div className="hidden md:flex items-center gap-1">
                        <NavButton to="/" icon={<LayoutDashboard size={18} />} label="Dashboard" />
                        <NavButton to="/insights" icon={<BarChart3 size={18} />} label="Insights" />
                        <NavButton to="/feed" icon={<Newspaper size={18} />} label="Live Feed" />
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10">
                        <Zap size={14} className="text-neon-blue" />
                        <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">
                            Engine Active
                        </span>
                    </div>
                </div>
            </div>
        </nav>
    );
};

const NavButton = ({ to, icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) => clsx(
            "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
            isActive
                ? "bg-white/10 text-white shadow-lg shadow-black/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
        )}
    >
        {icon}
        {label}
    </NavLink>
);

export default Navbar;
