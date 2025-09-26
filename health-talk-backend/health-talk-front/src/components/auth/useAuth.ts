"use client";

import { useEffect, useState } from "react";

export function useAuth() {
	const [token, setToken] = useState<string | null>(null);
	useEffect(() => {
		setToken(typeof window !== 'undefined' ? localStorage.getItem('token') : null);
	}, []);
	return { token } as const;
}


