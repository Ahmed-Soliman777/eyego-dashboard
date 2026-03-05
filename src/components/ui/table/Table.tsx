import React from 'react';

export function Table({ children }: { children: React.ReactNode }) {
    return (
        <div className="w-full relative shadow-sm rounded-xl border border-gray-100 bg-white overflow-hidden">
            <div className="overflow-x-auto w-full">
                <table className="w-full text-sm text-left text-gray-500 whitespace-nowrap">
                    {children}
                </table>
            </div>
        </div>
    );
}
