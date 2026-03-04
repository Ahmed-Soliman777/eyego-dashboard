import { AuthResponse } from "@/utils/types";

export const loginApi = async (email: string, password: string): Promise<AuthResponse> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (email === 'admin@admin.com' && password === 'admin') {
                resolve({
                    user: {
                        id: '1',
                        name: 'Admin User',
                        email: 'admin@admin.com',
                        role: 'admin',
                    },
                    token: 'mock-jwt-token-123456789',
                });
            } else {
                reject(new Error('Invalid email or password'));
            }
        }, 1000);
    });
};
