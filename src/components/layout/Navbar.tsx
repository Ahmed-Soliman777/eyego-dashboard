'use client';
import { Menu, LogOut } from 'lucide-react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { toggleSidebar } from '@/features/uiSlice';
import { logout } from '@/features/authSlice';

export default function Navbar() {
    const dispatch = useAppDispatch();
    const { user } = useAppSelector((state) => state.auth);

    // Logout from the application
    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between bg-white px-4 shadow-sm border-b border-gray-200">
            {/* Open Sidebar Button */}
            <div className="flex items-center">
                <button
                    type="button"
                    className="text-gray-500 hover:text-gray-700"
                    onClick={() => dispatch(toggleSidebar())}
                >
                    <Menu className="h-6 w-6" />
                </button>
            </div>

            <div className="flex items-center gap-4">
                {/* User Info */}
                <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-gray-700">
                            {user?.name}
                        </p>
                        <p className="text-xs text-gray-400">
                            {user?.role}
                        </p>
                    </div>
                    {/* User Avatar (using first letter) */}
                    <div className="h-9 w-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm">
                        {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                </div>

                <div className="h-6 w-px bg-gray-200" />

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-sm font-medium text-red-500 hover:text-red-700"
                >
                    <LogOut className="h-5 w-5" />
                    <span className="hidden sm:inline">Logout</span>
                </button>
            </div>
        </header>
    );
}
