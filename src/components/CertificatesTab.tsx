/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { 
  Award, 
  Printer, 
  AwardIcon, 
  CheckCircle2, 
  User, 
  Compass, 
  ShieldCheck, 
  Sparkles,
  Palette,
  Eye
} from "lucide-react";
import { UserState, Language, Certificate } from "../types";
import { translations } from "../translations";

interface CertificatesTabProps {
  userState: UserState;
  onUpdateUserState: React.Dispatch<React.SetStateAction<UserState>>;
  currentLang: Language;
}

export default function CertificatesTab({
  userState,
  onUpdateUserState,
  currentLang
}: CertificatesTabProps) {
  const t = translations[currentLang];

  // Dynamic customization states
  const [recipientName, setRecipientName] = useState(
    userState.certificates[0]?.recipientName || "Etudiant EduQuest"
  );
  
  const [activeTheme, setActiveTheme] = useState<"gold" | "academic" | "modern">("gold");
  const [selectedCertIndex, setSelectedCertIndex] = useState<number>(0);

  const activeCert: Certificate | undefined = userState.certificates[selectedCertIndex];

  const handlePrint = () => {
    // Standard window print trigger tailored by customized print CSS
    window.print();
  };

  const selectCert = (index: number) => {
    setSelectedCertIndex(index);
    if (userState.certificates[index]) {
      setRecipientName(userState.certificates[index].recipientName);
      setActiveTheme(userState.certificates[index].theme);
    }
  };

  const handleNameChange = (newName: string) => {
    setRecipientName(newName);
    if (activeCert) {
      // Instantly update the saved state array so changes persist inside localStorage
      onUpdateUserState(prev => {
        const nextCertsList = prev.certificates.map((c, idx) => {
          if (idx === selectedCertIndex) {
            return {
              ...c,
              recipientName: newName,
              theme: activeTheme
            };
          }
          return c;
        });
        return {
          ...prev,
          certificates: nextCertsList
        };
      });
    }
  };

  const handleThemeChange = (themeName: "gold" | "academic" | "modern") => {
    setActiveTheme(themeName);
    if (activeCert) {
      onUpdateUserState(prev => {
        const nextCertsList = prev.certificates.map((c, idx) => {
          if (idx === selectedCertIndex) {
            return {
              ...c,
              recipientName: recipientName,
              theme: themeName
            };
          }
          return c;
        });
        return {
          ...prev,
          certificates: nextCertsList
        };
      });
    }
  };

  // Visual classes picker depending on the active interchangeable theme
  const getThemeClassStyles = () => {
    switch (activeTheme) {
      case "gold":
        return {
          bg: "bg-amber-50/70 dark:bg-amber-950/20",
          border: "border-8 border-double border-amber-400 bg-repeat",
          borderDecoration: "border-amber-450",
          textTitle: "text-amber-800 dark:text-amber-300 font-serif",
          textName: "text-amber-950 dark:text-amber-100 font-serif border-b border-amber-300",
          seal: "bg-amber-500 text-amber-950 border-4 border-amber-300",
          frameDecor: "before:content-[''] before:absolute before:inset-2 before:border-2 before:border-amber-300/40"
        };
      case "academic":
        return {
          bg: "bg-slate-50 dark:bg-slate-900",
          border: "border-[12px] border-slate-900 dark:border-slate-800",
          borderDecoration: "border-slate-800",
          textTitle: "text-blue-900 dark:text-blue-300 font-sans tracking-wide",
          textName: "text-gray-950 dark:text-white font-mono border-b border-gray-400",
          seal: "bg-blue-800 text-white border-4 border-blue-400",
          frameDecor: ""
        };
      case "modern":
        return {
          bg: "bg-slate-950 text-white",
          border: "border-4 border-cyan-500 shadow-[0_0_25px_rgba(6,182,212,0.15)]",
          borderDecoration: "border-cyan-500",
          textTitle: "text-cyan-400 font-mono uppercase tracking-widest",
          textName: "text-white font-sans font-extrabold border-b-2 border-dashed border-cyan-400",
          seal: "bg-gradient-to-tr from-cyan-500 to-blue-500 text-white border-2 border-cyan-300",
          frameDecor: ""
        };
    }
  };

  const themeMeta = getThemeClassStyles();

  if (userState.certificates.length === 0) {
    return (
      <div className="py-16 text-center space-y-4 max-w-sm mx-auto font-sans animate-in fade-in duration-300">
        <div className="p-4 bg-gray-50 dark:bg-[#020617] rounded-full border border-gray-100 dark:border-slate-800 max-w-max mx-auto">
          <Award className="w-10 h-10 text-gray-400" />
        </div>
        <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 leading-relaxed">
          {t.noCertificatesTitle}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 font-sans animate-in fade-in duration-300">
      
      {/* Visual columns structure */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Settings and Certificate Lists Left Column */}
        <div className="lg:col-span-4 space-y-6 print:hidden">
          
          {/* Certificate listing select block */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-150 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-gray-400 flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              <span>{t.certificates} ({userState.certificates.length})</span>
            </h3>

            <div className="space-y-2.5">
              {userState.certificates.map((cert, idx) => (
                <button
                  key={cert.id}
                  onClick={() => selectCert(idx)}
                  className={`w-full text-left p-4 rounded-2xl border text-xs font-medium transition-all flex items-center justify-between cursor-pointer ${
                    selectedCertIndex === idx
                      ? "border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-300 font-bold"
                      : "border-gray-150 dark:border-slate-805 bg-white dark:bg-[#020617]/40 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-850"
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="font-bold truncate max-w-[200px]">{cert.courseTitle}</p>
                    <p className="text-[10px] text-gray-450 font-mono">{cert.date}</p>
                  </div>
                  <Award className={`w-5 h-5 ${selectedCertIndex === idx ? 'text-blue-500' : 'text-gray-400'}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Customizer settings card */}
          {activeCert && (
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-150 dark:border-slate-800 shadow-sm space-y-5">
              
              {/* Name customization input */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-blue-500" />
                  <span>{t.recipientNameLabel}</span>
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="Saisissez votre nom..."
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-[#020617] border border-gray-150 dark:border-slate-805 rounded-xl text-xs text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Theme toggle buttons */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5 text-blue-500" />
                  <span>{t.chooseThemeLabel}</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleThemeChange("gold")}
                    className={`px-2.5 py-1.5 rounded-xl border font-semibold text-[10px] uppercase cursor-pointer text-center ${
                      activeTheme === "gold"
                        ? "border-amber-400 bg-amber-50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-450 font-bold"
                        : "border-gray-150 dark:border-slate-805 text-gray-500 hover:bg-gray-50 dark:text-slate-400 dark:hover:bg-slate-850"
                    }`}
                  >
                    {t.certThemePrestige}
                  </button>
                  <button
                    onClick={() => handleThemeChange("academic")}
                    className={`px-2.5 py-1.5 rounded-xl border font-semibold text-[10px] uppercase cursor-pointer text-center ${
                      activeTheme === "academic"
                        ? "border-slate-900 bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold"
                        : "border-gray-150 dark:border-slate-805 text-gray-500 hover:bg-gray-50 dark:text-slate-400 dark:hover:bg-slate-850"
                    }`}
                  >
                    {t.certThemeClassic}
                  </button>
                  <button
                    onClick={() => handleThemeChange("modern")}
                    className={`px-2.5 py-1.5 rounded-xl border font-semibold text-[10px] uppercase cursor-pointer text-center ${
                      activeTheme === "modern"
                        ? "border-cyan-400 bg-slate-900 text-cyan-400 font-bold"
                        : "border-gray-150 dark:border-slate-805 text-gray-500 hover:bg-gray-50 dark:text-slate-400 dark:hover:bg-slate-850"
                    }`}
                  >
                    {t.certThemeModern}
                  </button>
                </div>
              </div>

              {/* Print CTA */}
              <button
                onClick={handlePrint}
                className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-500/10 transition-transform active:scale-95"
              >
                <Printer className="w-4 h-4" />
                <span>{t.printCertificateBtn}</span>
              </button>

            </div>
          )}

        </div>

        {/* Dynamic Display Certificate Preview Canvas Right Column */}
        {activeCert && (
          <div className="lg:col-span-8 flex justify-center w-full">
            
            {/* Outermost wrapper supporting printer target scaling */}
            <div 
              id="printable-degree"
              className={`relative overflow-hidden w-full max-w-[700px] aspect-[1.414/1] rounded-3xl p-8 shadow-xl flex flex-col justify-between select-none p-1.5 border-box ${themeMeta.bg} ${themeMeta.border} ${themeMeta.frameDecor}`}
            >
              
              {/* Visual Corner motifs ornaments inside Prestige theme */}
              {activeTheme === "gold" && (
                <>
                  <div className="absolute top-4 left-4 border-t-2 border-l-2 border-amber-400/80 w-8 h-8 pointer-events-none" />
                  <div className="absolute top-4 right-4 border-t-2 border-r-2 border-amber-400/80 w-8 h-8 pointer-events-none" />
                  <div className="absolute bottom-4 left-4 border-b-2 border-l-2 border-amber-400/80 w-8 h-8 pointer-events-none" />
                  <div className="absolute bottom-4 right-4 border-b-2 border-r-2 border-amber-400/80 w-8 h-8 pointer-events-none" />
                </>
              )}

              {/* Upper Section */}
              <div className="text-center space-y-4 pt-4">
                <div className="flex justify-center flex-col items-center gap-1.5">
                  <div className={`p-2.5 rounded-full ${activeTheme === "modern" ? "bg-cyan-950/40 text-cyan-400" : "bg-blue-50 dark:bg-blue-900/30 text-blue-600"} max-w-max border border-transparent`}>
                    <AwardIcon className="w-8 h-8 animate-pulse" />
                  </div>
                  <h4 className="text-[10px] tracking-[0.2em] font-mono uppercase text-gray-400">
                    EduQuest Institute of Learning
                  </h4>
                </div>

                <h1 className={`text-xl sm:text-2xl font-bold uppercase ${themeMeta.textTitle} tracking-wide border-box`}>
                  {t.degreeOfValidation}
                </h1>
              </div>

              {/* Center Recipient Section */}
              <div className="text-center space-y-3">
                <p className="text-xs italic text-gray-500 dark:text-gray-400 uppercase font-bold tracking-wider">
                  {t.byEduQuest}
                </p>
                <div className="py-2 inline-block">
                  <p className={`text-xl sm:text-2xl font-bold px-8 pb-1.5 capitalize ${themeMeta.textName}`}>
                    {recipientName || "Etudiant EduQuest"}
                  </p>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
                  Pour avoir démontré sa maîtrise académique et validé l'examen final avec succès suite au parcours d'étude :<br />
                  <span className="font-bold text-gray-800 dark:text-gray-200">"{activeCert.courseTitle}"</span>.
                </p>
              </div>

              {/* Signatures and Seals Footer */}
              <div className="border-t border-gray-200/40 dark:border-gray-700/40 pt-4 flex items-center justify-between px-6">
                
                {/* Date stamp */}
                <div className="space-y-1 text-left font-mono">
                  <p className="text-[9px] uppercase text-gray-400 font-bold">Date de validation</p>
                  <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">{activeCert.date}</p>
                </div>

                {/* Simulated Seal Emblem */}
                <div className={`w-14 h-14 rounded-full flex items-center justify-center md:scale-110 shadow-md ${themeMeta.seal}`}>
                  <ShieldCheck className="w-7 h-7" />
                </div>

                {/* Simulated signature stamp */}
                <div className="space-y-1 text-right font-mono">
                  <p className="text-[9px] uppercase text-gray-400 font-bold">Direction Académique</p>
                  <p className="text-xs font-serif font-semibold italic text-blue-600 dark:text-blue-400 tracking-wider">EduQuest Board</p>
                </div>

              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}
