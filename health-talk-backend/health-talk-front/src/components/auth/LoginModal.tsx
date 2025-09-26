"use client";

import { useState } from "react";
import Image from "next/image";
import { useAuthContext } from "./AuthContext";
import { GoogleLogin } from "@react-oauth/google";

type Props = {
	open: boolean;
	onClose: () => void;
	onSuccess: (payload: { token: string; user: { id: string; email: string; name?: string } }) => void;
};

export default function LoginModal({ open, onClose, onSuccess }: Props) {
	const [error, setError] = useState<string | null>(null);
	const { refresh } = useAuthContext();

	if (!open) return null;

	const backendBase = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

	const onGoogleSuccess = async (cred: string) => {
		setError(null);
		try {
			const res = await fetch(`${backendBase}/api/auth/google`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				credentials: 'include',
				body: JSON.stringify({ credential: cred })
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.error || 'Google login failed');
			if (data.token) localStorage.setItem('token', data.token);
			onSuccess(data);
			await refresh();
			onClose();
		} catch (err: any) {
			console.error('Google login error:', err);
			setError(err.message || 'Google login failed');
		}
	};

	return (
		<div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/80 p-4 min-h-screen">
			<div role="dialog" aria-modal="true" className="w-full max-w-lg rounded-2xl bg-gray-800 text-white shadow-2xl border border-gray-700 relative mx-auto">
				<button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 text-white/60 hover:text-white">✕</button>
				<div className="px-8 py-10 text-center space-y-6">
					<div className="flex justify-center">
						<Image src="/next.svg" alt="Logo" width={64} height={64} className="opacity-90" />
					</div>
					<h2 className="text-3xl font-bold tracking-tight">bolt</h2>
					<p className="text-blue-200 max-w-md mx-auto">
						To use Bolt you must log into an existing account using Google.
					</p>
					<div className="flex flex-col items-center">
						{!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ? (
							<div className="text-sm text-red-400" role="alert">Missing NEXT_PUBLIC_GOOGLE_CLIENT_ID</div>
						) : null}
						<GoogleLogin
							onSuccess={(cred) => {
								if ('credential' in cred && cred.credential) onGoogleSuccess(cred.credential);
							}}
							onError={() => setError('Google login failed')}
							useOneTap={false}
							text="signin_with"
							theme="filled_black"
							shape="pill"
							width={380}
						/>
						{error ? <div className="mt-3 text-sm text-red-400" role="alert">{error}</div> : null}
					</div>
					<p className="text-xs text-white/50 max-w-md mx-auto">
						By signing in, you accept the Terms of Service and acknowledge our Privacy Policy.
					</p>
				</div>
			</div>
		</div>
	);
}


