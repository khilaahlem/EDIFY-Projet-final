/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { X, Mail, Lock, User, Check, AlertCircle, Sparkles, GraduationCap, Briefcase } from "lucide-react";
import { UserState, Language } from "../types";
import { translations } from "../translations";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
  onAuthSuccess: (user: UserState) => void;
  initialTab?: "login" | "signup";
}

export default function AuthModal({
  isOpen,
  onClose,
  currentLang,
  onAuthSuccess,
  initialTab = "login"
}: AuthModalProps) {
  const t = translations[currentLang];
  const [activeTab, setActiveTab] = useState<"login" | "signup">(initialTab);
  
  // Inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [role, setRole] = useState<"student" | "professor">("student");

  // Notifications
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  // Retrieve stored accounts
  const getStoredUsers = (): any[] => {
    const data = localStorage.getItem("eduquest_all_users_v1");
    if (data) {
      try {
        return JSON.parse(data);
      } catch (e) {
        return [];
      }
    }
    return [];
  };

  // Save changes to accounts db
  const saveStoredUsers = (users: any[]) => {
    localStorage.setItem("eduquest_all_users_v1", JSON.stringify(users));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Basic Validations
    if (!email || !password || (activeTab === "signup" && !username)) {
      setError(currentLang === "fr" ? "Veuillez remplir tous les champs." : currentLang === "ar" ? "يرجى ملء جميع الحقول." : "Please fill in all fields.");
      return;
    }

    if (password.length < 4) {
      setError(currentLang === "fr" ? "Le mot de passe doit contenir au moins 4 caractères." : currentLang === "ar" ? "يجب أن تتكون كلمة المرور من 4 أحرف على الأقل." : "Password must be at least 4 characters.");
      return;
    }

    const users = getStoredUsers();

    if (activeTab === "signup") {
      // Sign-up flow
      const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        setError(currentLang === "fr" ? "Cet o-mail est déjà utilisé." : currentLang === "ar" ? "هذا البريد الإلكتروني مسجل بالفعل." : "This email is already in use.");
        return;
      }

      // Create new user profile
      const newUserProfile: UserState & { email: string; password?: string; username: string } = {
        username: username,
        email: email,
        password: password,
        role: role,
        xp: role === "student" ? 155 : 0, // Fresh student XP
        streak: role === "student" ? 1 : 0,
        lastActiveDate: new Date().toISOString(),
        completedCourseIds: [],
        courseProgress: {},
        examScores: {},
        certificates: []
      };

      users.push(newUserProfile);
      saveStoredUsers(users);

      setSuccess(t.signupSuccess);
      
      setTimeout(() => {
        onAuthSuccess(newUserProfile);
        onClose();
      }, 1000);

    } else {
      // Login flow
      const userFound = users.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (!userFound) {
        setError(t.invalidCredentials);
        return;
      }

      setSuccess(t.loginSuccess);

      setTimeout(() => {
        onAuthSuccess(userFound);
        onClose();
      }, 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
      />

      {/* Card container */}
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 animate-in zoom-in-95 duration-200 text-left">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Banner */}
        <div className="flex items-center gap-2 mb-6 justify-center">
          <div className="p-2 bg-gradient-to-br from-teal-400 via-emerald-500 to-cyan-500 rounded-xl text-white shadow-md shadow-emerald-500/20">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="font-display text-xl font-bold text-gray-900 dark:text-white">
            {t.brandName}
          </span>
        </div>

        {/* Tab switchers */}
        <div className="flex bg-gray-100 dark:bg-[#020617] p-1 rounded-2xl mb-6">
          <button
            onClick={() => { setActiveTab("login"); setError(null); }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
              activeTab === "login"
                ? "bg-white dark:bg-slate-800 text-gray-900 dark:text-white shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            {t.login}
          </button>
          <button
            onClick={() => { setActiveTab("signup"); setError(null); }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
              activeTab === "signup"
                ? "bg-white dark:bg-slate-800 text-gray-900 dark:text-white shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            {t.signup}
          </button>
        </div>

        {/* Feedback Messages */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 text-xs font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-xs font-medium flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        {/* Auth form */}
        <form onSubmit={handleSubmit} className="space-y-4 font-sans">
          
          {/* Pseudonyme for Sign up only */}
          {activeTab === "signup" && (
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                {t.usernameLabel}
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  required
                  placeholder="ex: JeanDupont"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-[#020617] border border-gray-150 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
            </div>
          )}

          {/* Email input */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
              {t.emailLabel}
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
              <input
                type="email"
                required
                placeholder="ex: user@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-[#020617] border border-gray-150 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-teal-500"
              />
            </div>
          </div>

          {/* Password input */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
              {t.passwordLabel}
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
              <input
                type="password"
                required
                placeholder="••••••••"
                 value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-[#020617] border border-gray-150 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-teal-500"
              />
            </div>
          </div>

          {/* Dual Role Selector for Register */}
          {activeTab === "signup" && (
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider block">
                {t.roleLabel}
              </label>
              
              <div className="grid grid-cols-2 gap-3">
                 {/* Student Box */}
                <button
                  type="button"
                  onClick={() => setRole("student")}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 text-center transition-all ${
                    role === "student"
                      ? "border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/25 text-emerald-600 dark:text-emerald-400 font-bold"
                      : "border-gray-150 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-850 text-gray-600 dark:text-gray-300"
                  }`}
                >
                  <GraduationCap className="w-5 h-5 text-emerald-500" />
                  <span className="text-[10px] uppercase font-bold">Étudiant</span>
                </button>

                {/* Professor Box */}
                <button
                  type="button"
                  onClick={() => setRole("professor")}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 text-center transition-all ${
                    role === "professor"
                      ? "border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/25 text-emerald-600 dark:text-emerald-400 font-bold"
                      : "border-gray-150 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-850 text-gray-600 dark:text-gray-300"
                  }`}
                >
                  <Briefcase className="w-5 h-5 text-emerald-500" />
                  <span className="text-[10px] uppercase font-bold">Professeur</span>
                </button>
              </div>
            </div>
          )}

          {/* Submit Action */}
          <button
            type="submit"
            className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 hover:opacity-95 text-white font-bold text-xs shadow-md shadow-emerald-500/15 cursor-pointer flex items-center justify-center gap-2 transition-transform active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            <span>{activeTab === "login" ? t.signinBtn : t.signup}</span>
          </button>

          {/* Helper Foot Switcher */}
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => {
                setActiveTab(activeTab === "login" ? "signup" : "login");
                setError(null);
              }}
              className="text-[11px] font-semibold text-teal-600 dark:text-emerald-400 hover:underline transition-all cursor-pointer"
            >
              {activeTab === "login" ? t.dontHaveAccount : t.alreadyHaveAccount}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
