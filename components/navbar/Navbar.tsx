"use client";

import { useState, useEffect } from "react";
import LoginModal from "@/components/login-modal/LoginModal";
import SignUpModal from "@/components/signup-modal/SignUpModal";

type ModalType = "login" | "signup" | null;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openLogin = () => setActiveModal("login");
  const openSignUp = () => setActiveModal("signup");
  const closeModals = () => setActiveModal(null);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass shadow-lg shadow-black/40 border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                AI Commerce Recovery Agent
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a
                href="#features"
                className="text-sm text-slate-300 hover:text-cyan-300 transition-colors"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-sm text-slate-300 hover:text-cyan-300 transition-colors"
              >
                How It Works
              </a>
              <a
                href="#benefits"
                className="text-sm text-slate-300 hover:text-cyan-300 transition-colors"
              >
                Benefits
              </a>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={openLogin}
                className="hidden sm:inline-flex text-sm text-slate-300 hover:text-white transition-colors px-3 py-2"
              >
                Sign In
              </button>
              <button
                onClick={openSignUp}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-medium hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>
      <LoginModal
        isOpen={activeModal === "login"}
        onClose={closeModals}
        onSwitchToSignUp={openSignUp}
      />
      <SignUpModal
        isOpen={activeModal === "signup"}
        onClose={closeModals}
        onSwitchToLogin={openLogin}
      />
    </>
  );
}
