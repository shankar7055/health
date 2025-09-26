"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import dynamic from "next/dynamic";
const LoginModal = dynamic(() => import("@/components/auth/LoginModal"), { ssr: false });
import { ChevronDown, MessageCircle, Linkedin, Twitter, Globe } from "lucide-react";

export default function Navigation() {
  const [loginOpen, setLoginOpen] = useState(false);
  const handleSuccess = (data: any) => {
    if (typeof window !== 'undefined') window.location.href = '/dashboard';
  };
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full backdrop-blur-md">
      <div className="bg-gray-900/90 border-b border-gray-800">
        <div className="mx-auto max-w-[1200px] h-16 px-6 md:px-8 flex items-center gap-6">
          {/* Left: Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f1523f23-293c-418a-9ae9-9513733b0e8e-bolt-new/assets/svgs/favicon-1.svg"
              alt="HealthAI"
              width={28}
              height={28}
              priority
            />
            <span className="font-semibold text-white/90 tracking-tight">Health<span className="text-blue-400">AI</span></span>
          </Link>

          {/* Center: Nav */}
          <nav className="hidden md:flex items-center justify-center gap-6 mx-auto text-sm text-gray-300">
            <Link href="#" className="hover:text-white transition-colors">Community</Link>
            <Link href="#" className="hover:text-white transition-colors">Enterprise</Link>
            <button className="inline-flex items-center gap-1 hover:text-white transition-colors">
              <span>Resources</span>
              <ChevronDown className="h-4 w-4" />
            </button>
            <Link href="#" className="hover:text-white transition-colors">Careers</Link>
            <Link href="#" className="hover:text-white transition-colors">Pricing</Link>
          </nav>

          {/* Right: Social + CTAs */}
          <div className="ml-auto flex items-center gap-2">
            <Link href="#" className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-md border border-gray-700 text-gray-400 hover:text-white hover:bg-gray-800/60 transition-colors">
              <MessageCircle className="h-4 w-4" />
              <span className="sr-only">Discord</span>
            </Link>
            <Link href="#" className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-md border border-gray-700 text-gray-400 hover:text-white hover:bg-gray-800/60 transition-colors">
              <Linkedin className="h-4 w-4" />
              <span className="sr-only">LinkedIn</span>
            </Link>
            <Link href="#" className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-md border border-gray-700 text-gray-400 hover:text-white hover:bg-gray-800/60 transition-colors">
              <Twitter className="h-4 w-4" />
              <span className="sr-only">X / Twitter</span>
            </Link>
            <Link href="#" className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-md border border-gray-700 text-gray-400 hover:text-white hover:bg-gray-800/60 transition-colors">
              <Globe className="h-4 w-4" />
              <span className="sr-only">Reddit</span>
            </Link>

            <Button onClick={() => setLoginOpen(true)} variant="ghost" className="text-gray-300 hover:text-white hover:bg-gray-800/60">Sign in</Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 h-9 rounded-md transition-transform hover:-translate-y-0.5">
              Get started
            </Button>
          </div>
        </div>
      </div>
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} onSuccess={handleSuccess} />
    </header>
  );
}