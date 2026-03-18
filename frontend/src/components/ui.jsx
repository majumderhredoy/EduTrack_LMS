import React from 'react';

export const Spinner = ({ size = 'md', className = '' }) => {
    const sizes = { sm: 'h-4 w-4', md: 'h-8 w-8', lg: 'h-12 w-12' };
    return (
        <div className={`animate-spin rounded-full border-2 border-slate-700 border-t-emerald-500 ${sizes[size]} ${className}`} />
    );
};

export const LoadingScreen = ({ message = 'Loading...' }) => (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center gap-4">
        <Spinner size="lg" />
        <p className="text-slate-400 font-medium">{message}</p>
    </div>
);

export const EmptyState = ({ icon: Icon, title, description, action }) => (
    <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center mb-6 border border-slate-700">
            {Icon && <Icon className="h-10 w-10 text-slate-500" />}
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        {description && <p className="text-slate-400 mb-8 max-w-md">{description}</p>}
        {action}
    </div>
);

export const StatCard = ({ label, value, icon: Icon, color = 'emerald', change }) => {
    const colors = {
        emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
        rose: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    };
    return (
        <div className="card p-6">
            <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${colors[color]}`}>
                    <Icon className="h-6 w-6" />
                </div>
                {change !== undefined && (
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${change >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                        {change >= 0 ? '+' : ''}{change}%
                    </span>
                )}
            </div>
            <div className="text-3xl font-black text-white mb-1">{value}</div>
            <div className="text-sm text-slate-400 font-medium">{label}</div>
        </div>
    );
};

export const ProgressBar = ({ percent, color = 'emerald', showLabel = true }) => (
    <div>
        {showLabel && (
            <div className="flex justify-between text-xs font-semibold mb-2">
                <span className="text-slate-400">Progress</span>
                <span className={`text-${color}-400`}>{percent}%</span>
            </div>
        )}
        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
                className={`h-full bg-gradient-to-r rounded-full progress-bar-fill ${
                    color === 'emerald' ? 'from-emerald-500 to-emerald-400' :
                    color === 'blue' ? 'from-blue-500 to-blue-400' :
                    color === 'amber' ? 'from-amber-500 to-amber-400' :
                    color === 'purple' ? 'from-purple-500 to-purple-400' :
                    'from-emerald-500 to-emerald-400'
                }`}
                style={{ width: `${percent}%` }}
            />
        </div>
    </div>
);
