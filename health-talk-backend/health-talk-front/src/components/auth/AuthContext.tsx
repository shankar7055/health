"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type User = { id: string; email: string; name?: string; provider?: string } | null;

type AuthContextType = {
	user: User;
	loading: boolean;
	refresh: () => Promise<void>;
	logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
	const [user, setUser] = useState<User>(null);
	const [loading, setLoading] = useState(true);

	const backendBase = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

	const refresh = async () => {
		try {
			const res = await fetch(`${backendBase}/api/auth/me`, { credentials: 'include' });
			if (res.ok) {
				const data = await res.json();
				setUser(data.user);
			} else {
				setUser(null);
			}
		} catch {
			setUser(null);
		}
	};

	const logout = async () => {
		try {
			await fetch(`${backendBase}/api/auth/logout`, { method: 'POST', credentials: 'include' });
		} finally {
			if (typeof window !== 'undefined') localStorage.removeItem('token');
			setUser(null);
		}
	};

	useEffect(() => {
		refresh().finally(() => setLoading(false));
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<AuthContext.Provider value={{ user, loading, refresh, logout }}>
			{children}
		</AuthContext.Provider>
	);
}

export function useAuthContext() {
	const ctx = useContext(AuthContext);
	if (!ctx) throw new Error('useAuthContext must be used within AuthProvider');
	return ctx;
}


