'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Settings, X } from 'lucide-react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { setSidebarOpen } from '@/features/uiSlice';

const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
];

export default function Sidebar() {
    const pathname = usePathname();
    const dispatch = useAppDispatch();
    const { sidebarOpen } = useAppSelector((state) => state.ui);

    const handleNavItemClick = () => {
        if (window.innerWidth < 768) {
            dispatch(setSidebarOpen(false));
        }
    };

    return (
        <>
            {sidebarOpen && (
                // overlay
                <div
                    className="fixed inset-0 z-40 bg-gray-600/75 transition-opacity md:hidden"
                    onClick={() => dispatch(setSidebarOpen(false))}
                />
            )}

            <div
                className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-white border-r border-gray-200 transform transition-all duration-300 ease-in-out ${sidebarOpen ? 'w-64 translate-x-0' : '-translate-x-full md:translate-x-0 md:w-20'
                    }`}
            >
                <div className="flex h-16 shrink-0 items-center justify-between px-4 border-b border-gray-200">
                    {!sidebarOpen ? (
                        <span className="hidden md:flex text-xl font-bold text-indigo-600 items-center justify-center w-full">
                            E
                        </span>
                    ) : (
                        <span className="text-xl font-bold text-indigo-600 truncate transition-opacity duration-300 opacity-100">
                            EyeGo
                        </span>
                    )}

                    <button
                        onClick={() => dispatch(setSidebarOpen(false))}
                        className="md:hidden text-gray-500 hover:text-gray-700 focus:outline-none"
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
                                        className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${isActive
                                            ? 'bg-indigo-50 text-indigo-700'
                                            : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                                            } ${!sidebarOpen ? 'md:justify-center' : ''}`}
                                        title={item.name}
                                    >
                                        <item.icon
                                            className={`shrink-0 h-6 w-6 transition-colors ${isActive ? 'text-indigo-700' : 'text-gray-400 group-hover:text-gray-500'
                                                } ${sidebarOpen ? 'mr-3' : 'md:mr-0'}`}
                                        />
                                        <span
                                            className={`transition-opacity duration-300 ${!sidebarOpen ? 'w-0 overflow-hidden' : 'opacity-100'
                                                }`}
                                        >
                                            {item.name}
                                        </span>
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
