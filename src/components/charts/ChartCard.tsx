import React from 'react';
import { ChartCardProps } from '@/utils/types';

const ChartCard: React.FC<ChartCardProps> = ({ title, icon: Icon, children, description }) => {
    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-5 flex flex-col h-full">
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    {Icon && <Icon className="w-5 h-5 text-slate-500 dark:text-slate-400" />}
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
                </div>
            </div>
            {description && (
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">{description}</p>
            )}
            <div className="flex-1 min-h-[300px] w-full mt-4">
                {children}
            </div>
        </div>
    );
};

export default ChartCard;
