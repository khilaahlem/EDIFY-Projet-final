/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { 
  LayoutGrid, 
  BookOpen, 
  Sparkles, 
  Award, 
  LineChart, 
  Settings, 
  BookMarked,
  Layers,
  Sparkle
} from "lucide-react";
import { Course, UserState, Language, Theme } from "./types";
import { initialCourses } from "./data";
import { translations } from "./translations";

// Component modules import
import Navbar from "./components/Navbar";
import StudentDashboard from "./components/StudentDashboard";
import CoursesList from "./components/CoursesList";
import CourseViewer from "./components/CourseViewer";
import AIPractice from "./components/AIPractice";
import CertificatesTab from "./components/CertificatesTab";
import ProfessorDashboard from "./components/ProfessorDashboard";

const USER_STATE_KEY = "eduquest_user_state_v1";
const CUSTOM_COURSES_KEY = "eduquest_custom_courses_v1";
const THEME_KEY = "eduquest_active_theme_v1";
const LANG_KEY = "eduquest_active_lang_v1";

export default function App() {
  // Lang preference
  const [currentLang, setCurrentLang] = useState<Language>(() => {
    const saved = localStorage.getItem(LANG_KEY);
    return (saved === "fr" || saved === "en" || saved === "ar") ? saved : "fr";
  });

  // Theme preference
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem(THEME_KEY);
    return (saved === "light" || saved === "dark") ? saved : "light";
  });

  // User State
  const [userState, setUserState] = useState<UserState>(() => {
    const saved = localStorage.getItem(USER_STATE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse user state:", e);
      }
    }
    return {
      xp: 155, // Fun initial XP points to motivate immediately
      streak: 4, // Initial study streak days
      lastActiveDate: new Date().toISOString(),
      completedCourseIds: [],
      courseProgress: {},
      examScores: {},
      certificates: [],
      role: "student"
    };
  });

  // Courses list
  const [courses, setCourses] = useState<Course[]>(() => {
    const savedCustom = localStorage.getItem(CUSTOM_COURSES_KEY);
    let parsedCustom: Course[] = [];
    if (savedCustom) {
      try {
        parsedCustom = JSON.parse(savedCustom);
      } catch (e) {
        console.error("Failed parsing custom courses.", e);
      }
    }
    return [...initialCourses, ...parsedCustom];
  });

  // Navigation tab states
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  
  // Real socratic API availability state
  const [apiConnected, setApiConnected] = useState(false);

  // Fetch API Health on startup once
  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const res = await fetch("/api/health");
        const data = await res.json();
        if (data.status === "ok") {
          setApiConnected(true);
        }
      } catch (e) {
        console.warn("Express backend health check idle or offline. Operating fallback mode.");
      }
    };
    fetchHealth();
  }, []);

  // Sync user state to localStorage
  useEffect(() => {
    localStorage.setItem(USER_STATE_KEY, JSON.stringify(userState));
  }, [userState]);

  // Sync list of courses to localStorage if custom course created
  useEffect(() => {
    const customOnly = courses.filter(c => c.isCustom);
    localStorage.setItem(CUSTOM_COURSES_KEY, JSON.stringify(customOnly));
  }, [courses]);

  // Sync theme changes to layout classes and localStorage
  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Sync lang selection to localStorage
  useEffect(() => {
    localStorage.setItem(LANG_KEY, currentLang);
  }, [currentLang]);

  // Toggle visual theme
  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  // Add new course created by the professor
  const handleAddNewCourse = (newCourse: Course) => {
    setCourses(prev => [...prev, newCourse]);
  };

  const currentCourse = courses.find(c => c.id === selectedCourseId);
  const t = translations[currentLang];

  // Sidebar elements matching chosen role and locale
  const getSidebarTabs = () => {
    const defaultTabs = [
      { id: "dashboard", label: t.dashboard, icon: LayoutGrid },
      { id: "catalog", label: t.catalog, icon: BookOpen },
      { id: "practice", label: t.aiPractice, icon: Sparkles },
      { id: "certificates", label: t.certificates, icon: Award }
    ];

    if (userState.role === "professor") {
      defaultTabs.push({ id: "professor", label: t.adminConsole, icon: LineChart });
    }
    return defaultTabs;
  };

  const tabs = getSidebarTabs();

  // Handle Tab changes
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setSelectedCourseId(null); // Reset active course reader on tab switch
  };

  return (
    <div 
      className={`min-h-screen flex flex-col bg-gray-50/50 dark:bg-gray-950 text-gray-800 dark:text-gray-100 transition-colors duration-200`}
      dir={currentLang === "ar" ? "rtl" : "ltr"}
    >
      
      {/* Dynamic Header Navbar Top level */}
      <Navbar 
        userState={userState}
        setUserState={setUserState}
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
        theme={theme}
        toggleTheme={toggleTheme}
        apiConnected={apiConnected}
      />

      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Nav rail (hidden when printing certificates) */}
        <aside className="w-full md:w-64 shrink-0 space-y-3 print:hidden">
          <div className="flex flex-col gap-1.5 bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-4 rounded-3xl shadow-sm">
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-semibold cursor-pointer transition-all ${
                    currentLang === "ar" ? "text-right" : "text-left"
                  } ${
                    isActive 
                      ? "bg-gradient-to-r from-teal-600 to-emerald-500 text-white shadow-md shadow-emerald-500/20 font-bold" 
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-100/60 dark:hover:bg-slate-800"
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Quick decorative mini badge */}
          <div className="hidden md:flex flex-col gap-1.5 p-5 bg-gradient-to-tr from-emerald-50 to-teal-50 dark:from-teal-950/20 dark:to-emerald-950/30 border border-emerald-100 dark:border-emerald-900/30 rounded-3xl shadow-sm text-center">
            <h4 className="text-[10px] uppercase font-mono tracking-wider text-emerald-800 dark:text-emerald-400 font-extrabold flex items-center justify-center gap-1">
              <Sparkle className="w-3 h-3 text-emerald-500 animate-pulse" />
              EDIFY Level
            </h4>
            <p className="text-sm font-bold text-gray-900 dark:text-slate-100">
              {userState.xp < 300 ? "Novice Scribe" : userState.xp < 600 ? "Advanced Scholar" : "Grand Adept"}
            </p>
            <div className="h-1.5 w-full bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden mt-1 max-w-[124px] mx-auto">
              <div 
                className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full"
                style={{ width: `${Math.min(100, (userState.xp / 900) * 100)}%` }}
              />
            </div>
          </div>
        </aside>

        {/* Primary Sandbox canvas viewport */}
        <main className="flex-1 min-w-0">
          {selectedCourseId && currentCourse ? (
            /* Inside Course evaluation slide viewer */
            <CourseViewer
              course={currentCourse}
              userState={userState}
              onUpdateUserState={setUserState}
              currentLang={currentLang}
              onBack={() => setSelectedCourseId(null)}
              setActiveTab={setActiveTab}
            />
          ) : (
            /* Regular tab layout display */
            <>
              {activeTab === "dashboard" && (
                <StudentDashboard
                  courses={courses}
                  userState={userState}
                  currentLang={currentLang}
                  setActiveTab={setActiveTab}
                  setSelectedCourseId={setSelectedCourseId}
                />
              )}

              {activeTab === "catalog" && (
                <CoursesList
                  courses={courses}
                  userState={userState}
                  currentLang={currentLang}
                  onSelectCourse={(courseId) => setSelectedCourseId(courseId)}
                />
              )}

              {activeTab === "practice" && (
                <AIPractice
                  userState={userState}
                  onUpdateUserState={setUserState}
                  currentLang={currentLang}
                />
              )}

              {activeTab === "certificates" && (
                <CertificatesTab
                  userState={userState}
                  onUpdateUserState={setUserState}
                  currentLang={currentLang}
                />
              )}

              {activeTab === "professor" && userState.role === "professor" && (
                <ProfessorDashboard
                  onAddCourse={handleAddNewCourse}
                  currentLang={currentLang}
                />
              )}
            </>
          )}
        </main>

      </div>

      {/* Floating global copyright banner */}
      <footer className="py-4 border-t border-gray-150 dark:border-gray-900 text-center font-mono text-[9px] text-gray-500 dark:text-gray-400 print:hidden shrink-0">
        &copy; {new Date().getFullYear()} EDIFY Learning Platform. Powered by Node.js, Express & Gemini AI.
      </footer>

    </div>
  );
}
