"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthContext } from "@/components/auth/AuthContext";

export default function DashboardPage() {
	const { user, loading, logout } = useAuthContext();
	const router = useRouter();

	useEffect(() => {
		if (!loading && !user) {
			router.replace('/');
		}
	}, [loading, user, router]);

	if (loading || !user) {
		return <div className="min-h-screen p-8 text-white">Loading…</div>;
	}

	return (
		<div className="min-h-screen bg-gray-900 text-white p-6 sm:p-10">
			<div className="mx-auto max-w-3xl space-y-6">
				<h1 className="text-2xl font-semibold">Welcome, {user.name || user.email}</h1>
				<div className="rounded-2xl border border-gray-700 bg-gray-800 p-6">
					<h2 className="text-lg font-semibold mb-2">Your Profile</h2>
					<div className="text-sm text-gray-300">
						<div><span className="font-medium">Email:</span> {user.email}</div>
						<div><span className="font-medium">Name:</span> {user.name || '—'}</div>
						<div><span className="font-medium">Provider:</span> {user.provider || 'local'}</div>
					</div>
				</div>
				<button onClick={logout} className="rounded-lg bg-blue-600 hover:bg-blue-700 px-4 py-2 text-white transition-colors">Log out</button>
			</div>
		</div>
	);
}


