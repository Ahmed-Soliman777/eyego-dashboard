'use client';
import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { useAppSelector } from '@/hooks/useAppSelector';

export default function MainLayout({ children }: { children: React.ReactNode }) {
    const { sidebarOpen } = useAppSelector((state) => state.ui);

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50 text-gray-900 font-sans">
            <Sidebar />

            <div
                className={`flex flex-col flex-1 w-full transition-all duration-300 ease-in-out ${sidebarOpen ? 'md:ml-64' : 'md:ml-20'}`}
            >
                <Navbar />

                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                    <div className="animate-in fade-in duration-500">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
