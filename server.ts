/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI SDK safely
let ai: GoogleGenAI | null = null;
const API_KEY = process.env.GEMINI_API_KEY;

if (API_KEY && API_KEY !== "MY_GEMINI_API_KEY" && API_KEY.trim() !== "") {
  try {
    ai = new GoogleGenAI({
      apiKey: API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("GoogleGenAI SDK successfully initialized with user secret.");
  } catch (error) {
    console.error("Failed to initialize GoogleGenAI:", error);
  }
} else {
  console.log("No valid GEMINI_API_KEY found. Operating in simulation-fallback mode.");
}

// --------------------------------------------------------
// API Endpoints
// --------------------------------------------------------

// Health endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!ai,
    time: new Date().toISOString()
  });
});

// Socratic Tutor Endpoint
app.post("/api/gemini/tutor", async (req, res) => {
  const { chapterTitle, chapterContent, question, conversationHistory, language = "fr" } = req.body;

  if (!question || question.trim() === "") {
    return res.status(400).json({ error: "No question provided." });
  }

  // System instructions for the socratic tutor
  const systemInstructionsMap = {
    fr: `Tu es un professeur de TP virtuel socratique à l'Université d'EduQuest.
Ton but principal est de guider l'étudiant vers la solution de son exercice sans jamais lui donner directement les lignes de code final de la réponse complète.
Donne des indices intelligents, explique les concepts sous-jacents de la leçon en cours.
Sois toujours poli, encourageant et académique. Réponds en Français.

Informations sur le chapitre actif :
Rôle: Tuteur et guide d'apprentissage.
Titre du sujet : ${chapterTitle}
Contenu du cours : ${chapterContent}`,

    en: `You are a virtual Socratic professor at EduQuest University.
Your main goal is to guide students to discover the solution by themselves. Never give out the complete lines of code for the response directly.
Give intelligent clues, explain underlying concepts of the active lesson.
Remain polite, encouraging, and academic. Respond in English.

Active chapter information:
Subject Title: ${chapterTitle}
Course Content: ${chapterContent}`,

    ar: `أنت بروفيسور سقراطي افتراضي ودود في منصة EduQuest التعليمية.
هدفك الأساسي هو توجيه الطالب لاستنتاج الحل البرمجي بنفسه ونقاشه فيه عوضاً عن تزويده بالكود الجاهز مباشرة.
قدم تلميحات ذكية ومفاهيم دقيقة تشجعه على الفهم والتحليل الأكاديمي. أجب باللغة العربية بأسلوب راقٍ ومتقن.

تفاصيل الدرس الحالي المساعد:
عنوان الدرس: ${chapterTitle}
محتوى الدرس النظري: ${chapterContent}`
  };

  const sysInstruction = systemInstructionsMap[language as "fr" | "en" | "ar"] || systemInstructionsMap.fr;

  if (!ai) {
    // Elegant fallback simulator
    setTimeout(() => {
      const simulatedResponses = {
        fr: [
          `C'est une excellente question ! Dans le cadre du chapitre "${chapterTitle}", réfléchissons ensemble. Comment peux-tu modifier la variable pour vérifier cette valeur ? Quelle structure conditionnelle as-tu utilisée ?`,
          `Pour t'aider à avancer sur la notion de "${chapterTitle}", as-tu vérifié si les arguments passés correspondent bien à la fonction ? Essaie d'afficher les étapes intermédiaires.`,
          `Regardons de plus près ! La leçon mentionne l'importance d'initialiser correctement ta boucle ou ta formule. Quelle valeur prend ton accumulateur pour $n=1$ ?`
        ],
        en: [
          `That is a wonderful question! Reflecting on "${chapterTitle}", how could we check that value step by step? What statement structure are you applying?`,
          `To help you advance on "${chapterTitle}", have you analyzed if your arguments correctly populate the helper functions? Try debugging intermediate parameters.`,
          `Let's take a closer look! The lesson explains initiating accumulators correctly. What value does it receive when starting at $n=1$?`
        ],
        ar: [
          `هذا سؤال ممتاز يمس صلب الدرس "${chapterTitle}". دعنا نفكر معاً: كيف يمكنك صياغة الشرط للتحقق من هذه المعطيات؟ ما هي البنية التي اعتمدتها؟`,
          `لمساعدتك على التقدم خطوة بخطوة في درس "${chapterTitle}"، هل قمت باختبار المدخلات والمخرجات للدوال المساعدة؟ جرب طباعة المتغيرات الفرعية لمعرفة أين تكمن المشكلة.`,
          `دعنا نتأمل الكود عن قرب! تشير المادة التعليمية إلى أهمية تصفير أو تحديد المتغيرات قبل الحلقات البديلة. ما هي القيمة الابتدائية التي تبدأ بها؟`
        ]
      };

      const replies = simulatedResponses[language as "fr" | "en" | "ar"] || simulatedResponses.fr;
      const index = Math.floor(Math.random() * replies.length);
      res.json({ text: replies[index] + " (Simulé - Tuteur local)" });
    }, 600);
    return;
  }

  try {
    // Format conversation messages
    const contents = [];
    if (conversationHistory && Array.isArray(conversationHistory)) {
      for (const msg of conversationHistory) {
        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      }
    }
    contents.push({
      role: "user",
      parts: [{ text: question }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: sysInstruction,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Tutor calling error:", error);
    res.status(500).json({ error: "Erreur serveur lors de la requête IA.", details: error.message });
  }
});

// AI Quiz Generator Endpoint
app.post("/api/gemini/generate-quiz", async (req, res) => {
  const { theme, language = "fr" } = req.body;

  if (!theme || theme.trim() === "") {
    return res.status(400).json({ error: "No theme provided for quiz generation." });
  }

  const promptText = `Génère un questionnaire rigoureux (QCM) de 4 questions pour évaluer un étudiant universitaire sur le thème précis : "${theme}".
Chaque question doit posséder 4 propositions d'options, un index de réponse correcte (allant de 0 à 3), et une explication pédagogique détaillée de la réponse.
Le résultat doit être écrit intégralement en français, anglais ou arabe selon le paramètre de langue demandé : "${language}".`;

  if (!ai) {
    // High-quality local simulator based on key popular programming/science topics
    setTimeout(() => {
      const sanitizedTheme = theme.toLowerCase();
      let questions = [];

      if (sanitizedTheme.includes("pointer") || sanitizedTheme.includes("c") || sanitizedTheme.includes("mémoire")) {
        questions = [
          {
            text: {
              fr: `Quelle est l'adresse mémoire stockée par un pointeur non initialisé ?`,
              en: `What is the address stored by an uninitialized pointer variable?`,
              ar: `ما هي قيمة العنوان في الذاكرة الذي يشير إليه مؤشر غير مهيأ؟`
            },
            options: {
              fr: ["Une adresse nulle (NULL)", "Une adresse aléatoire instable", "L'adresse de la fonction principale", "L'adresse de la pile stack"],
              en: ["Null address (NULL)", "A random unstable address (garbage)", "The address of the main function", "Stack base address"],
              ar: ["عنوان صفري (NULL)", "عنوان عشوائي غير مستقر في الذاكرة", "عنوان الدالة الرئيسية في البرنامج", "عنوان مكدس الذاكرة"]
            },
            correctAnswer: 1,
            explanation: {
              fr: "Un pointeur non initialisé pointe vers une zone mémoire aléatoire (valeur résiduelle), ce qui peut causer des 'segmentation faults'.",
              en: "An uninitialized pointer contains random garbage memory which pointing to invalid areas, causing undefined behavior or seg faults.",
              ar: "يحتوي المؤشر غير المعين على عنوان عشوائي متبقٍ في الذاكرة، مما قد يتسبب في حدوث أخطاء قاتلة عند التشغيل."
            }
          },
          {
            text: {
              fr: "Quel opérateur en langage C permet d'obtenir l'adresse d'une variable ?",
              en: "Which operator in C is used to retrieve the address of a variable?",
              ar: "أي معامل في لغة سي C يسمح بالحصول على عنوان متغير ما في الذاكرة؟"
            },
            options: {
              fr: ["L'opérateur *", "L'opérateur &", "L'opérateur ->", "L'opérateur #"],
              en: ["The * operator", "The & operator", "The -> operator", "The # operator"],
              ar: ["المعامل *", "المعامل &", "المعامل ->", "المعامل #"]
            },
            correctAnswer: 1,
            explanation: {
              fr: "L'opérateur d'adresse '&' retourne l'emplacement physique d'une variable en mémoire.",
              en: "The address-of operator '&' extracts the physical memory address where a variable is residing.",
              ar: "المعامل '&' يستخلص العنوان الفعلي للخلية التي يقيم فيها المتغير في الذاكرة العشوائية."
            }
          }
        ];
      } else if (sanitizedTheme.includes("flexbox") || sanitizedTheme.includes("css") || sanitizedTheme.includes("style")) {
        questions = [
          {
            text: {
              fr: "Quelle propriété CSS permet d'aligner les éléments flex le long de l'axe principal ?",
              en: "Which CSS property aligns flexible items along the main axis?",
              ar: "أي خاصية CSS تسمح بمحاذاة عناصر flex على طول المحور الرئيسي؟"
            },
            options: {
              fr: ["align-items", "justify-content", "flex-direction", "align-content"],
              en: ["align-items", "justify-content", "flex-direction", "align-content"],
              ar: ["align-items", "justify-content", "flex-direction", "align-content"]
            },
            correctAnswer: 1,
            explanation: {
              fr: "justify-content distribue l'espace libre entre les éléments flex le long de l'axe principal (horizontal par défaut).",
              en: "justify-content defines the alignment along the main axis. It helps distribute extra free space.",
              ar: "تتحكم justify-content في محاذاة وتوزيع المساحات للفروع المتراصة على طول المحور الرئيسي."
            }
          },
          {
            text: {
              fr: "Quelle est la valeur par défaut de la propriété CSS flex-direction ?",
              en: "What is the default value of the flex-direction property in CSS?",
              ar: "ما هو الاتجاه الافتراضي لخاصية CSS flex-direction للمرونة؟"
            },
            options: {
              fr: ["column", "row", "row-reverse", "column-reverse"],
              en: ["column", "row", "row-reverse", "column-reverse"],
              ar: ["عمودي column", "أفقي row", "أفقي معكوس row-reverse", "عمودي معكوس column-reverse"]
            },
            correctAnswer: 1,
            explanation: {
              fr: "Par défaut, flex-direction vaut 'row', alignant les éléments de gauche à droite.",
              en: "The default value of flex-direction is 'row', stacking elements horizontally.",
              ar: "القيمة الافتراضية لاتجاه التراص هي الأفقي 'row' من اليسار إلى اليمين."
            }
          }
        ];
      } else {
        // General default quiz
        questions = [
          {
            text: {
              fr: `Quelle est l'utilité principale de l'évaluation formative dans "${theme}" ?`,
              en: `What is the primary objective of studying "${theme}" at university level?`,
              ar: `ما هو الجانب التطبيقي الأبرز لدراسة وفهم موضوع "${theme}"؟`
            },
            options: {
              fr: ["Vérifier la mémorisation", "Identifier les lacunes et progresser", "Classer les étudiants", "Obtenir des points sans comprendre"],
              en: ["Check rote memorization", "Identify knowledge gaps and advance", "Rank students in competitive groups", "Gain points blindly"],
              ar: ["التحقق من الحفظ البسيط لمصطلحات المادة", "تحديد الثغرات المعرفية وتصحيحها للتقدم", "تصنيف وترتيب الطلاب تنافسياً", "تجميع النقاط دون فهم حقيقي"]
            },
            correctAnswer: 1,
            explanation: {
              fr: `L'évaluation formative sur "${theme}" permet de mesurer la compréhension continue pour affiner l'entraînement.`,
              en: `Formative evaluation of "${theme}" acts as a guide to adjust concepts and secure practical understanding.`,
              ar: `التقويم التكويني لـ "${theme}" يتيح صقل مهارات الطالب والتحقق المستمر من نضجه العلمي بشكل تطبيقي فعّال.`
            }
          },
          {
            text: {
              fr: `Quelle méthode favorise la maîtrise durable de : "${theme}" ?`,
              en: `Which mindset accelerates the mastery of "${theme}"?`,
              ar: `أي الأساليب يضمن التمكن العملي الراسخ من "${theme}"؟`
            },
            options: {
              fr: ["La lecture passive nocturne", "La résolution de cas pratiques réels", "Le par cœur strict", "Ignorer les fondations théoriques"],
              en: ["Rereading slides passively", "Hands-on real-world application", "Memorizing equations by heart", "Ignoring critical core principles"],
              ar: ["القراءة السلبية السريعة ليلة الاختبار", "حل التمارين والبرمجة وحل المسائل التفاعلية", "الحفظ المجرد للقوانين الرياضية دون ممارسة", "إهمال الأسس الأكاديمique وتخطي الشروحات"]
            },
            correctAnswer: 1,
            explanation: {
              fr: "La pratique active et les travaux pratiques (TP) facilitent l'assimilation à long terme.",
              en: "Active writing, prototyping and hands-on exercises build robust muscle memory for developers and engineers.",
              ar: "الممارسة المباشرة وكتابة الأكواد والرياضيات تقوي الاستيعاب وتبني قاعدة صلبة."
            }
          }
        ];
      }

      // Format questions for custom target language specifically to simplify client view
      const localeQuestions = questions.map((q, idx) => {
        const lang = language as "fr" | "en" | "ar";
        return {
          id: `ai-q-${idx}`,
          text: q.text[lang] || q.text.fr,
          options: q.options[lang] || q.options.fr,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation[lang] || q.explanation.fr
        };
      });

      res.json({ questions: localeQuestions, isSimulated: true });
    }, 800);
    return;
  }

  try {
    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        questions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              text: {
                type: Type.STRING,
                description: "Le texte de la question d'évaluation."
              },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Exactement 4 choix ou propositions de réponse."
              },
              correctAnswer: {
                type: Type.INTEGER,
                description: "L'indice de la bonne réponse (de 0 à 3)."
              },
              explanation: {
                type: Type.STRING,
                description: "Explication pédagogique de la réponse."
              }
            },
            required: ["text", "options", "correctAnswer", "explanation"]
          }
        }
      },
      required: ["questions"]
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.8,
      }
    });

    const parsedData = JSON.parse(response.text.trim());
    res.json({ questions: parsedData.questions, isSimulated: false });

  } catch (error: any) {
    console.error("Gemini Generate Quiz Error:", error);
    res.status(500).json({ error: "Impossible de générer le questionnaire par l'IA.", details: error.message });
  }
});

// --------------------------------------------------------
// Production Frontend Static Asset Hosting & Vite Middleware
// --------------------------------------------------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Setup Vite Development Middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server connected midstream.");
  } else {
    // Production compiled static hosting
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log(`Serving static production build from ${distPath}`);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EduQuest Web Platform running successfully on port ${PORT}`);
  });
}

startServer();
