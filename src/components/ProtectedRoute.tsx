'use client';
import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAppSelector } from '../hooks/useAppSelector';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, loading } = useAppSelector((state) => state.auth);
    const router = useRouter();
    const pathname = usePathname();
    useEffect(() => {

        if (!isAuthenticated && !loading && pathname !== '/login') {
            router.push('/login');
        } else if (isAuthenticated && pathname === '/login') {
            router.push('/');
        }
    }, [isAuthenticated, loading, pathname, router]);

    if (!isAuthenticated && pathname !== '/login') {
        return null;
    }

    return <>{children}</>;
}
