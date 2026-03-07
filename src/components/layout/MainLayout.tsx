'use client';
import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { useAppSelector } from '@/hooks/useAppSelector';

export default function MainLayout({ children }: { children: React.ReactNode }) {
    const { sidebarOpen } = useAppSelector((state) => state.ui);

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50 text-gray-900">
            {/* Sidebar component */}
            <Sidebar />

            {/* Main content area */}
            <div
                className={`flex flex-col flex-1 w-full transition-all duration-300 ${sidebarOpen ? 'md:ml-64' : 'md:ml-20'
                    }`}
            >
                <Navbar />

                {/* Page content */}
                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
