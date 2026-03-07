'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Settings, X } from 'lucide-react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { setSidebarOpen } from '@/features/uiSlice';

// Links for the sidebar
const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
];

export default function Sidebar() {
    const pathname = usePathname();
    const dispatch = useAppDispatch();
    const { sidebarOpen } = useAppSelector((state) => state.ui);

    // Close the sidebar when a link is clicked (only on mobile)
    const handleNavItemClick = () => {
        if (window.innerWidth < 768) {
            dispatch(setSidebarOpen(false));
        }
    };

    return (
        <>
            {/* Dark background overlay for mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 md:hidden"
                    onClick={() => dispatch(setSidebarOpen(false))}
                />
            )}

            {/* Sidebar container */}
            <div
                className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-white border-r border-gray-200 transition-all duration-300 ${
                    sidebarOpen ? 'w-64' : 'w-20 -translate-x-full md:translate-x-0'
                }`}
            >
                <div className="flex h-16 items-center justify-between px-4 border-b border-gray-200">
                    <span className="text-xl font-bold text-indigo-600">
                        {sidebarOpen ? 'EyeGo' : 'E'}
                    </span>

                    {/* Close button for mobile */}
                    <button
                        onClick={() => dispatch(setSidebarOpen(false))}
                        className="md:hidden text-gray-500 hover:text-gray-700"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto py-4">
                    <ul className="space-y-1 px-3">
                        {navigation.map((item) => {
                            const isActive = pathname === item.href;
                            
                            return (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        onClick={handleNavItemClick}
                                        className={`flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                                            isActive
                                                ? 'bg-indigo-50 text-indigo-700'
                                                : 'text-gray-700 hover:bg-gray-100 font-normal'
                                        }`}
                                    >
                                        <item.icon
                                            className={`h-6 w-6 ${
                                                isActive ? 'text-indigo-700' : 'text-gray-400'
                                            } ${sidebarOpen ? 'mr-3' : 'mx-auto'}`}
                                        />
                                        {sidebarOpen && <span>{item.name}</span>}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </div>
        </>
    );
}
