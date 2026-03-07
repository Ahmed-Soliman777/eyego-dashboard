'use client';

import { useState } from 'react';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { useAppSelector } from '../../hooks/useAppSelector';
import { loginUser } from '../../features/authSlice';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const dispatch = useAppDispatch();
    const router = useRouter();

    // Get loading and error status from Redux
    const { loading, error } = useAppSelector((state) => state.auth);

    // Form state for email and password
    const [email, setEmail] = useState('admin@admin.com');
    const [password, setPassword] = useState('admin');

    // Handle form submission
    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        // Dispatch login action
        const resultAction = await dispatch(loginUser({ email, password }));

        // If login is successful, go to dashboard
        if (loginUser.fulfilled.match(resultAction)) {
            router.push('/');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
                    Sign in to EyeGo
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Enter your details below to login
                </p>
                <div className="mt-4 p-3 bg-indigo-50 rounded-lg text-center border border-indigo-100">
                    <p className="text-xs text-indigo-700">
                        Demo Account: <span className="font-bold">admin@admin.com</span> / <span className="font-bold">admin</span>
                    </p>
                </div>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-6 shadow rounded-lg border border-gray-100">
                    <form className="space-y-6" onSubmit={handleLogin}>
                        {/* Email Field */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                            />
                        </div>

                        {/* Password Field */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                            />
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm text-center">
                                {error}
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full flex justify-center py-2 px-4 rounded-md text-sm font-medium text-white ${loading ? 'bg-indigo-300' : 'bg-indigo-600 hover:bg-indigo-700'
                                }`}
                        >
                            {loading ? 'Logging you in...' : 'Sign in'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
