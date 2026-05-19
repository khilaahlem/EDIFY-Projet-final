/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  GraduationCap, 
  Flame, 
  Award, 
  Globe, 
  Sun, 
  Moon, 
  User, 
  CheckCircle2, 
  LogOut,
  LogIn,
  UserPlus
} from "lucide-react";
import { Language, Theme, UserState } from "../types";
import { translations } from "../translations";
import AuthModal from "./AuthModal";

interface NavbarProps {
  userState: UserState;
  setUserState: React.Dispatch<React.SetStateAction<UserState>>;
  currentLang: Language;
  setCurrentLang: (l: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  apiConnected: boolean;
}

export default function Navbar({
  userState,
  setUserState,
  currentLang,
  setCurrentLang,
  theme,
  toggleTheme,
  apiConnected
}: NavbarProps) {
  const t = translations[currentLang];
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<"login" | "signup">("login");

  const toggleRole = () => {
    setUserState(prev => ({
      ...prev,
      role: prev.role === "student" ? "professor" : "student"
    }));
  };

  const handleAuthSuccess = (newProfile: UserState) => {
    setUserState({
      ...newProfile,
      isLoggedIn: true
    });
  };

  const handleLogout = () => {
    setUserState({
      xp: 155,
      streak: 4,
      lastActiveDate: new Date().toISOString(),
      completedCourseIds: [],
      courseProgress: {},
      examScores: {},
      certificates: [],
      role: "student",
      isLoggedIn: false,
      username: undefined,
      email: undefined
    });
  };

  const openAuth = (tab: "login" | "signup") => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-gray-150 dark:border-slate-800 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Brand Logo and Title */}
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 bg-gradient-to-br from-teal-400 via-emerald-500 to-cyan-500 text-white rounded-xl shadow-md shadow-emerald-500/20 shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="flex flex-col leading-none">
              <div className="flex items-center gap-1.5">
                <span className="font-sans text-2xl font-black tracking-tight text-gray-950 dark:text-white">
                  {t.brandName}
                </span>
                <span className="text-[8px] uppercase font-mono tracking-wider bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 px-1.5 py-0.5 rounded font-bold">
                  v1.0
                </span>
              </div>
              <span className="text-[9px] font-semibold text-emerald-600 dark:text-teal-400 tracking-tight mt-1 opacity-95">
                Educate, Develop, Inspire, Form Yourself
              </span>
            </div>
          </div>

          {/* Dynamic Activity/Status Metrics & Controls */}
          <div className="flex items-center gap-3 sm:gap-4 font-sans">
            
            {/* Socratic API Health State status indicator */}
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 dark:bg-slate-900 text-xs font-mono text-gray-600 dark:text-slate-300">
              {apiConnected ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{t.apiStateOnline}</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  <span>{t.apiStateOffline}</span>
                </>
              )}
            </div>

            {/* XP Badge Counter - Pure high-contrast style */}
            <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-400 px-3 py-1.5 rounded-xl border border-amber-100 dark:border-amber-900/30 text-xs sm:text-sm font-semibold shadow-sm transition-transform duration-100 active:scale-95">
              <Award className="w-4 h-4 text-amber-500" />
              <span>{userState.xp} <span className="text-[10px] text-amber-600/70 dark:text-amber-400/70 uppercase">XP</span></span>
            </div>

            {/* study streak days indicator */}
            <div className="flex items-center gap-1 bg-rose-50 dark:bg-rose-950/20 text-rose-800 dark:text-rose-400 px-3 py-1.5 rounded-xl border border-rose-100 dark:border-rose-900/30 text-xs sm:text-sm font-semibold shadow-sm">
              <Flame className="w-4 h-4 text-rose-500 animate-bounce" />
              <span>{userState.streak} <span className="text-[10px] text-rose-600/70 dark:text-rose-400/70 uppercase">{t.streakDays.split(" ")[0]}</span></span>
            </div>

            {/* Role switcher toggle pill */}
            <button 
              onClick={toggleRole}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium cursor-pointer transition-all border-gray-250 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-900 text-gray-700 dark:text-gray-200"
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {userState.role === "student" ? t.studentRole : t.professorRole}
              </span>
              <span className="px-1 py-0.5 rounded-md bg-blue-500 text-white text-[9px] font-bold uppercase shrink-0">
                {userState.role === "student" ? "STUD" : "PROF"}
              </span>
            </button>

            {/* Multi-language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                className="p-2 rounded-xl text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-905 transition-colors cursor-pointer"
                title={t.langSelect}
              >
                <Globe className="w-5 h-5" />
              </button>
              {showLangDropdown && (
                <div className="absolute right-0 mt-2 w-32 rounded-xl bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-1">
                  {(["fr", "en", "ar"] as Language[]).map(lang => (
                    <button
                      key={lang}
                      onClick={() => {
                        setCurrentLang(lang);
                        setShowLangDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-xs font-sans font-medium transition-colors hover:bg-gray-50 dark:hover:bg-[#020617] flex justify-between items-center cursor-pointer ${
                        currentLang === lang 
                          ? "text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/20 font-semibold" 
                          : "text-gray-700 dark:text-gray-200"
                      }`}
                    >
                      <span>{lang === "fr" ? "Français" : lang === "en" ? "English" : "العربية"}</span>
                      {currentLang === lang && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Switcher Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
              title={t.themeToggle}
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            {/* Auth section (Grafikart styled top right) */}
            <div className="h-6 w-px bg-gray-200 dark:bg-slate-800" />
            
            {userState.isLoggedIn ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex flex-col text-right">
                  <span className="text-xs font-bold text-gray-900 dark:text-white">
                    {userState.username}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider text-blue-500 font-extrabold text-left">
                    {userState.role === "student" ? t.studentRole : t.professorRole}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-colors cursor-pointer"
                  title={t.logout}
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1 sm:gap-2 text-xs font-sans font-semibold">
                <button
                  onClick={() => openAuth("signup")}
                  className="px-2.5 sm:px-3.5 py-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer flex items-center gap-1"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.signup}</span>
                </button>
                <span className="text-gray-300 dark:text-slate-700">•</span>
                <button
                  onClick={() => openAuth("login")}
                  className="px-2.5 sm:px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white shadow-sm shadow-blue-500/10 transition-transform active:scale-95 cursor-pointer flex items-center gap-1"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{t.login}</span>
                </button>
              </div>
            )}

          </div>
        </div>
      </header>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        currentLang={currentLang}
        onAuthSuccess={handleAuthSuccess}
        initialTab={authModalTab}
      />
    </>
  );
}
