/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Course } from "./types";

export const initialCourses: Course[] = [
  {
    id: "cs-101",
    title: {
      fr: "Introduction aux Algorithmes avec JavaScript",
      en: "Introduction to Algorithms with JavaScript",
      ar: "مقدمة البرمجة والخوارزميات بلغة جافاسكريبت"
    },
    description: {
      fr: "Maîtrisez les concepts fondamentaux de la programmation, des boucles, des conditions, et écrivez vos premiers algorithmes interactifs.",
      en: "Master clean programming concepts, loops, conditions, and write your first interactive algorithms in our sandbox.",
      ar: "أتقن المفاهيم الأساسية للبرمجة، التكرار، والشروط، واكتب خوارزمياتك التفاعلية الأولى في بيئة التطبيقات."
    },
    subject: "Informatique",
    difficulty: "Débutant",
    xpReward: 150,
    chapters: [
      {
        id: "cs-101-ch1",
        title: {
          fr: "1. Variables et Conditions",
          en: "1. Variables and Conditions",
          ar: "1. المتغيرات والشروط الشرطية"
        },
        content: {
          fr: "Les **variables** permettent de stocker des données en mémoire, tandis que les **conditions** (`if/else`) permettent de prendre des décisions.\n\n### Exemple de code :\n```javascript\nlet score = 85;\nif (score >= 70) {\n  console.log(\"Succès !\");\n} else {\n  console.log(\"Échec\");\n}\n```\nDans cet exercice, écrivez une fonction `verifierAge(age)` qui retourne `\"Adulte\"` si l'âge est supérieur ou égal à 18, sinon `\"Mineur\"`.",
          en: "Variables let you store data in memory, while conditions (`if/else`) let your algorithm make decisions.\n\n### Code Example:\n```javascript\nlet score = 85;\nif (score >= 70) {\n  console.log(\"Success!\");\n} else {\n  console.log(\"Failure\");\n}\n```\nFor this exercise, write a function `verifierAge(age)` that returns `\"Adulte\"` if age is 18 or above, and `\"Mineur\"` otherwise.",
          ar: "تتيح **المتغيرات** تخزين البيانات في الذاكرة، بينما تسمح **الشروط** للجهاز باتخاذ القرارات.\n\n### مثال على الكود:\n```javascript\nlet score = 85;\nif (score >= 70) {\n  console.log(\"ناجح!\");\n} else {\n  console.log(\"راسب\");\n}\n```\nفي هذا التمرين، اكتب دالة `verifierAge(age)` تُرجع القيمة `\"Adulte\"` إذا كان العمر 18 أو أكثر، وإلا تُرجع `\"Mineur\"`."
        },
        codeSandbox: {
          prompt: {
            fr: "Déclarez la fonction verifierAge(age) qui retourne 'Adulte' si l'âge est >= 18, sinon 'Mineur'.",
            en: "Declare function verifierAge(age) to return 'Adulte' if age >= 18, else 'Mineur'.",
            ar: "قم بتعريف الدالة verifierAge(age) لترجع 'Adulte' إذا كان السن >= 18، وإلا ترجع 'Mineur'."
          },
          initialCode: "function verifierAge(age) {\n  // Votre code ici\n  \n}",
          expectedOutput: "Adulte",
          placeholder: "verifierAge(20)",
          testCases: {
            expected: "Adulte",
            testFn: "verifierAge(20)"
          }
        }
      },
      {
        id: "cs-101-ch2",
        title: {
          fr: "2. Les Boucles et Accumulateurs",
          en: "2. Loops and Accumulators",
          ar: "2. الحلقات التكرارية والمجمعات"
        },
        content: {
          fr: "Les **boucles** (`for`, `while`) exécutent une instruction à plusieurs reprises. Elles sont de formidables outils pour parcourir de l'information.\n\n### Exemple de code :\n```javascript\nfor (let i = 0; i < 5; i++) {\n  console.log(i);\n}\n```\nExercice : Écrivez une fonction `somme(n)` qui calcule et retourne la somme de tous les nombres entiers de 1 à `n` compris.",
          en: "Loops (`for`, `while`) run a block of code multiple times. They are perfect tools to traverse data ranges.\n\n### Code example:\n```javascript\nfor (let i = 0; i < 5; i++) {\n  console.log(i);\n}\n```\nExercise: Write a function `somme(n)` that returns the sum of all integers from 1 up to `n` inclusive.",
          ar: "تقوم **الحلقات** بتكرار الأوامر بانتظام. إنها أدوات ممتازة لمعالجة نطاقات الأرقام.\n\n### مثال على الكود:\n```javascript\nfor (let i = 0; i < 5; i++) {\n  console.log(i);\n}\n```\nتمرين: اكتب بالدالة `somme(n)` التي تجمع كل الأعداد الصحيحة من 1 إلى `n` وتقوم بإرجاع الناتج."
        },
        codeSandbox: {
          prompt: {
            fr: "Créez une fonction somme(n) retournant la somme des entiers de 1 à n.",
            en: "Create a function somme(n) returning the sum of integers from 1 to n.",
            ar: "صمم دالة somme(n) لحساب مجموع الأعداد الصحيحة من 1 إلى n."
          },
          initialCode: "function somme(n) {\n  // Écrivez la boucle ici\n  \n}",
          expectedOutput: "15",
          placeholder: "somme(5)",
          testCases: {
            expected: "15",
            testFn: "somme(5)"
          }
        }
      }
    ],
    exam: [
      {
        id: "cs-101-q1",
        text: {
          fr: "Quel mot-clé est utilisé pour déclarer une variable immuable en JavaScript moderne ?",
          en: "Which keyword is used to declare a constant (immutable) variable in modern JavaScript?",
          ar: "أي الكلمات المفتاحية تُستخدم للإعلان عن متغير ثابت لا يتغير في جافا سكريبت؟"
        },
        options: {
          fr: ["var", "let", "const", "define"],
          en: ["var", "let", "const", "define"],
          ar: ["var", "let", "const", "define"]
        },
        correctAnswer: 2,
        explanation: {
          fr: "'const' permet de déclarer des variables dont la référence ne peut pas être réassignée.",
          en: "'const' declares a block-scoped local variable whose reference cannot be reassigned.",
          ar: "الكلمة المفتاحية 'const' تستخدم للإعلان عن متغير ثابت لا يمكن إعادة تعيين قيمته."
        }
      },
      {
        id: "cs-101-q2",
        text: {
          fr: "Que retourne l'expression [1, 2, 3].map(x => x * 2) en JavaScript ?",
          en: "What does the expression [1, 2, 3].map(x => x * 2) return in JavaScript?",
          ar: "ما الناتج المرتجع للتعبير التالي: [1, 2, 3].map(x => x * 2) ؟"
        },
        options: {
          fr: ["[2, 4, 6]", "6", "undefined", "[1, 2, 3]"],
          en: ["[2, 4, 6]", "6", "undefined", "[1, 2, 3]"],
          ar: ["[2, 4, 6]", "6", "undefined", "[1, 2, 3]"]
        },
        correctAnswer: 0,
        explanation: {
          fr: "La méthode map crée un nouveau tableau en appliquant la fonction à chaque élément.",
          en: "The map method creates a new array populated with the results of calling a provided function on every element.",
          ar: "دالة الخارطة map تُنتج مصفوفة جديدة بتطبيق العملية على كل عنصر من عناصر المصفوفة الأصلية."
        }
      }
    ]
  },
  {
    id: "math-202",
    title: {
      fr: "Algèbre Linéaire & Applications Matricielles",
      en: "Linear Algebra & Matrices",
      ar: "الجبر الخطي والمصفوفات"
    },
    description: {
      fr: "Plongez dans l'étude des vecteurs, des matrices de transformation, du calcul de déterminant et de la résolution de systèmes linéaires complexes.",
      en: "Dive into vectors, matrix linear transformations, computing determinants, and solving equations with our guided sandbox exercises.",
      ar: "تعلم الجبر الخطي، التحويلات المصفوفية، حساب المحددات، وحل المعادلات من خلال تجارب ودروس تفاعلية مبسطة."
    },
    subject: "Mathématiques",
    difficulty: "Intermédiaire",
    xpReward: 200,
    chapters: [
      {
        id: "math-202-ch1",
        title: {
          fr: "1. Définition et Multiplication Matricielle",
          en: "1. Matrix Definition and Multiplication",
          ar: "1. تعريف المصفوفات وضربها"
        },
        content: {
          fr: "Une matrice $M$ de dimensions $2 \\times 2$ est un tableau à deux dimensions :\n\n$$\nM = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\n$$\n\nLe produit d'une matrice par un vecteur colonne donne :\n\n$$\n\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} ax + by \\\\ cx + dy \\end{pmatrix}\n$$\n\nExercice : Implémentez un multiplicateur matriciel simple en JavaScript de type $M \\times V$. Calculez la coordonnée $X$ résultant de du produit d'une matrice $M = [[2, 1], [0, 3]]$ par le vecteur $V = [4, 5]$. La formule de $X$ est : $X = M[0][0]*V[0] + M[0][1]*V[1]$.",
          en: "A matrix $M$ of size $2 \\times 2$ is a 2D array:\n\n$$\nM = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\n$$\n\nMultiplying a matrix by a column vector yields:\n\n$$\n\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} ax + by \\\\ cx + dy \\end{pmatrix}\n$$\n\nExercise: Implement a matrix calculator for products of type $M \\times V$. Write a code to output the $X$ point where matrix $M = [[2, 1], [0, 3]]$ and $V = [4, 5]$. The formula is : $M[0][0] * V[0] + M[0][1] * V[1]$.",
          ar: "المصفوفة الثنائية من درجة 2 × 2 تعرف بـ:\n\n$$\nM = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\n$$\n\nضرب مصفوفة في متجه عمودي ينتج:\n\n$$\n\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} ax + by \\\\ cx + dy \\end{pmatrix}\n$$\n\nتمرين: تطبيق حاسوبي لحساب $X$ الناتج عن ضرب مصفوفة $M = [[2, 1], [0, 3]]$ في المتجه $V = [4, 5]$ من خلال المعادلة: $M[0][0]*V[0] + M[0][1]*V[1]$."
        },
        codeSandbox: {
          prompt: {
            fr: "Créez la fonction computeX(m, v) qui retourne m[0][0]*v[0] + m[0][1]*v[1].",
            en: "Create the function computeX(m, v) which returns m[0][0]*v[0] + m[0][1]*v[1].",
            ar: "اكتب دالة computeX(m, v) تقوم بحساب m[0][0]*v[0] + m[0][1]*v[1] وإرجاع القيمة."
          },
          initialCode: "function computeX(m, v) {\n  // m est [[2,1],[0,3]] et v est [4,5]\n  return m[0][0] * v[0] + m[0][1] * v[1];\n}",
          expectedOutput: "13",
          placeholder: "computeX([[2, 1], [0, 3]], [4, 5])",
          testCases: {
            expected: "13",
            testFn: "computeX([[2, 1], [0, 3]], [4, 5])"
          }
        }
      }
    ],
    exam: [
      {
        id: "math-202-q1",
        text: {
          fr: "Quel est le déterminant de la matrice matricielle [[3, 2], [1, 4]] ?",
          en: "What is the determinant of this 2x2 matrix: [[3, 2], [1, 4]]?",
          ar: "ما هو محدد المصفوفة ثنائية الأبعاد التالية: [[3, 2], [1, 4]] ؟"
        },
        options: {
          fr: ["10", "14", "12", "8"],
          en: ["10", "14", "12", "8"],
          ar: ["10", "14", "12", "8"]
        },
        correctAnswer: 0,
        explanation: {
          fr: "Le déterminant est calculé par det = a*d - b*c = (3*4) - (2*1) = 12 - 2 = 10.",
          en: "The determinant formula is (a*d - b*c). So: (3*4) - (2*1) = 12 - 2 = 10.",
          ar: "يُحسب المحدد بالصيغة: (a*d - b*c)، أي (3*4) - (2*1) = 12 - 2 = 10."
        }
      }
    ]
  },
  {
    id: "phys-303",
    title: {
      fr: "Thermodynamique & Transferts Thermiques",
      en: "Thermodynamics & Heat Transfer",
      ar: "الديناميكا الحرارية وهندسة الطاقة"
    },
    description: {
      fr: "Étudiez les lois régissant l'énergie calorifique, la conductivité moléculaire, les cycles de Carnot, et résolvez des calculs physiques indispensables.",
      en: "Examine the dynamic laws of heat, thermal capacity, Carnot cycles, and run formula calculations on our virtual labs.",
      ar: "ادرس قوانين الانتقال الحراري، دورات كارنو، الطاقة الحرارية والقدرة مع حل مسائل وفيزياء تطبيقية بطرق شيقة."
    },
    subject: "Physique-Chimie",
    difficulty: "Avancé",
    xpReward: 250,
    chapters: [
      {
        id: "phys-303-ch1",
        title: {
          fr: "1. Formule des Gaz Parfaits et Travail",
          en: "1. Ideal Gas Law and Work Force",
          ar: "1. قانون الغاز المثالي والطاقة الحرارية"
        },
        content: {
          fr: "L'état d'un gaz parfait est régi par l'équation bien connue :\n\n$$\nPV = nRT\n$$\n\nOù :\n- $P$ est la pression (Pa)\n- $V$ est le volume ($m^3$)\n- $n$ est la quantité de matière (mol)\n- $R \\approx 8.314$ J/(mol·K)\n- $T$ est la température en Kelvin (K)\n\nExercice : Créez une fonction `calculerPression(n, T, V)` qui applique la formule $P = \\frac{nRT}{V}$ et donne la pression exacte arrondie.",
          en: "The behavior of ideal gases is governed by the state equation:\n\n$$\nPV = nRT\n$$\n\nWhere:\n- $P$ is pressure (Pa)\n- $V$ is volume ($m^3$)\n- $n$ is substance amount (mol)\n- $R \\approx 8.314$ J/(mol·K)\n- $T$ is temperature in Kelvin (K)\n\nExercise: Implement a function `calculerPression(n, T, V)` to compute pressure as $P = (n * 8.314 * T) / V$ and return it rounded.",
          ar: "تخضع حالة الغازات المثالية للقانون الفيزيائي الشهير:\n\n$$\nPV = nRT\n$$\n\nحيث:\n- $P$ الضغط الجوي (مقياس باسكال)\n- $V$ الحجم بالكيلو المتر المكعب\n- $n$ كمية المادة بوحدة المول\n- $R \\approx 8.314$\n- $T$ درجة الحرارة بالكالفن\n\nتمرين: صمم دالة `calculerPression(n, T, V)` لتطبيق الصيغة بدقة للتنبؤ بالضغط المتولد $P = (n * 8.314 * T) / V$."
        },
        codeSandbox: {
          prompt: {
            fr: "Créez la fonction calculerPression(n, T, V) retournant la pression théorique P (arrondie à l'entier). Utilisez R = 8.314.",
            en: "Create the function calculerPression(n, T, V) returning pressure P rounded to closest integer. Use R = 8.314.",
            ar: "اكتب الدالة calculerPression(n, T, V) لحساب الضغط الجوي مقرباً لأقرب عدد صحيح، باستخدام R = 8.314."
          },
          initialCode: "function calculerPression(n, T, V) {\n  const R = 8.314;\n  return Math.round((n * R * T) / V);\n}",
          expectedOutput: "24942",
          placeholder: "calculerPression(10, 300, 1)",
          testCases: {
            expected: "24942",
            testFn: "calculerPression(10, 300, 1)"
          }
        }
      }
    ],
    exam: [
      {
        id: "phys-303-q1",
        text: {
          fr: "Quelle est l'unité internationale réglementaire de la température en physique théorique ?",
          en: "What is the official SI unit for thermodynamic temperature in theoretical physics?",
          ar: "ما هي الوحدة الأساسية المعتمدة دولياً لقياس درجة الحرارة الحرارية في الفيزياء؟"
        },
        options: {
          fr: ["Celsius (°C)", "Fahrenheit (°F)", "Kelvin (K)", "Joule (J)"],
          en: ["Celsius (°C)", "Fahrenheit (°F)", "Kelvin (K)", "Joule (J)"],
          ar: ["سيليسيوس (°C)", "فهرنهايت (°F)", "كلفن (K)", "جول (J)"]
        },
        correctAnswer: 2,
        explanation: {
          fr: "Le Kelvin (K) est l'unité de température thermodynamique réglementaire de l'échelle absolue.",
          en: "Kelvin (K) is the SI unit of thermodynamic temperature based on the absolute scale.",
          ar: "الكلفن (K) هو وحدة قياس درجة الحرارة المعتمدة على المقياس المطلق علمياً في الفيزياء."
        }
      }
    ]
  },
  {
    id: "mgt-404",
    title: {
      fr: "Gestion de Projet Agile & Framework Scrum",
      en: "Agile Project Management & Scrum Framework",
      ar: "إدارة المشاريع المرنة ومنهجية سكروم"
    },
    description: {
      fr: "Apprenez à structurer des cycles de développement rapides, animer les rituels Scrum, suivre la vélocité et optimiser le backlog produit.",
      en: "Learn fast development iteration cycles, set core Scrum rituals, track performance velocity metrics, and refine your Product Backlog.",
      ar: "تعلم التخطيط لدورات العمل السريعة، تسيير اللقاءات المحددة، تتبع الإنتاجية، وإدارة مهام المشروع لنجاح الفرق الرائدة."
    },
    subject: "Management",
    difficulty: "Débutant",
    xpReward: 120,
    chapters: [
      {
        id: "mgt-404-ch1",
        title: {
          fr: "1. Les Rituels et Acteurs Scrum",
          en: "1. Scrum Rituals and Roles",
          ar: "1. أدوار وطقوس منهجية سكروم"
        },
        content: {
          fr: "Le framework Scrum repose sur 3 piliers (Transparence, Adaptation, Inspection) et plusieurs cérémonies phares :\n- **Sprint Planning** : Planifier le sprint.\n- **Daily Standup** : Point quotidien de 15 minutes.\n- **Sprint Review** : Démo du produit fini.\n- **Retrospective** : Amélioration continue.\n\nExercice : Implémentez une simple fonction `calculerVelocite(points, jours)` qui calcule le nombre moyen de points d'effort résolus par jour réel de travail. Si les jours valent 0, retourner 0.",
          en: "Scrum operates on 3 core pillars (Transparency, Inspection, Adaptation) and key events:\n- **Sprint Planning**: Plan out the milestone goals.\n- **Daily Standup**: 15 minutes sync daily.\n- **Sprint Review**: Inspect current deliverables.\n- **Retrospective**: Assess and adjust team performance.\n\nExercise: Write a function `calculerVelocite(points, jours)` that returns points completed per actual working day. Return 0 if days is 0.",
          ar: "ترتكز منهجية سكروم على الشفافية والتقييم والتحسين المستمر من خلال اجتماعات محددة:\n- **Sprint Planning**: التخطيط لدورة العمل المقبلة.\n- **Daily Standup**: لقاء يومي سريع للتنسيق.\n- **Sprint Review**: استعراض المنجزات والحلول الفعالة.\n- **Retrospective**: تقييم الأداء لتحقيق التطوير.\n\nتمرين: قم بصياغة دالة `calculerVelocite(points, jours)` لحساب معدل النقاط المنجزة يومياً. إذا كانت الأيام تساوي صفر ترجع صفر."
        },
        codeSandbox: {
          prompt: {
            fr: "Écrivez la fonction calculerVelocite(points, jours) retournant points divisé par jours (retournez 0 si jours est 0).",
            en: "Write function calculerVelocite(points, jours) returning points / jours (return 0 if jours is 0).",
            ar: "اكتب الدالة calculerVelocite(points, jours) لحساب معدل نقاط التقييم اليومية (ترجع صفر عند تعذر القسمة على صفر)."
          },
          initialCode: "function calculerVelocite(points, jours) {\n  if (jours === 0) return 0;\n  return points / jours;\n}",
          expectedOutput: "5",
          placeholder: "calculerVelocite(40, 8)",
          testCases: {
            expected: "5",
            testFn: "calculerVelocite(40, 8)"
          }
        }
      }
    ],
    exam: [
      {
        id: "mgt-404-q1",
        text: {
          fr: "Qui est le principal garant de la vision produit et de l'ordonnancement du backlog dans Scrum ?",
          en: "Who is primarily responsible for maximizing product value and managing the Product Backlog in Scrum?",
          ar: "من المسؤول بصفة أساسية عن تعظيم قيمة المنتج وإدارة مهام المشروع في منهجية سكروم؟"
        },
        options: {
          fr: ["Scrum Master", "Product Owner", "Tech Lead", "Directeur de Projet"],
          en: ["Scrum Master", "Product Owner", "Tech Lead", "Project Director"],
          ar: ["سكروم ماستر Scrum Master", "مالك المنتج Product Owner", "قائد التقنية Tech Lead", "مدير القسم الإداري"]
        },
        correctAnswer: 1,
        explanation: {
          fr: "Le Product Owner possède la vision commerciale et ordonne les éléments du Backlog pour optimiser la valeur.",
          en: "The Product Owner is the sole person responsible for managing the Product Backlog and prioritizing goals.",
          ar: "مالك المنتج Product Owner هو المسؤول المنفرد عن تحديد أولويات مهام المشروع ورسم الرؤية الواضحة للنجاح."
        }
      }
    ]
  },
  {
    id: "cs-php-8",
    title: {
      fr: "PHP Moderne & Programmation Orientée Objet",
      en: "Modern PHP & Object-Oriented Programming (OO)",
      ar: "مساق لغة PHP الحديثة والبرمجة كائنية التوجه"
    },
    description: {
      fr: "Développez des applications Web robustes. Apprenez les classes PHP 8, le typage strict, la structuration MVC et le routage intelligent, façon Grafikart.",
      en: "Develop sturdy web applications. Master PHP 8 classes, strict types, MVC routing architectures and namespace scopes.",
      ar: "اصنع تطبيقات ويب عالية الاستقرار. تعلم أصناف PHP 8، الفضاءات الدلالية، بنية الـ MVC والتوجيه السليم بشكل معاصر."
    },
    subject: "Informatique",
    difficulty: "Intermédiaire",
    xpReward: 180,
    chapters: [
      {
        id: "php-ch1",
        title: {
          fr: "1. Classes, Namespaces et Résolution PHP",
          en: "1. PHP Classes and Namespace Resolutions",
          ar: "1. الأصناف والفضاءات الدلالية في PHP"
        },
        content: {
          fr: "En PHP moderne, les **namespaces** permettent d'organiser vos classes logiquement et d'éviter les collisions de noms de fonctions.\n\n### Exemple :\n```php\nnamespace App\\Controllers;\nclass UserController {\n    public function __construct() {}\n}\n```\nDans ce premier exercice, écrivez une fonction JavaScript `formaterNamespace(chemin)` qui convertit une structure d'URL ou de fichier comme `'App/Http/Controllers'` en un namespace PHP valide utilisant des anti-slashs `'App\\\\Http\\\\Controllers'`. Utilisez les expressions régulières JavaScript.",
          en: "In modern PHP, **namespaces** organize your class files neatly and prevent naming collisions across libraries.\n\n### Code structure:\n```php\nnamespace App\\Controllers;\nclass UserController {\n    public function __construct() {}\n}\n```\nWrite a JavaScript function `formaterNamespace(chemin)` that converts a file path like `'App/Http/Controllers'` to a valid namespace text like `'App\\\\Http\\\\Controllers'` by replacing slashes.",
          ar: "في لغة PHP الحديثة، تمنع الفضاءات الدلالية (**Namespaces**) التعارض بين أسماء الملفات البرمجية لتطبيقات الويب.\n\n### كود توضيحي:\n```php\nnamespace App\\Controllers;\nclass UserController {\n    public function __construct() {}\n}\n```\nاكتب دالة `formaterNamespace(chemin)` تقوم بتحويل مسار ملفات مثل `'App/Http/Controllers'` إلى فضاء دلالي باستخدام الخط المائل العكسي ليكون `'App\\\\Http\\\\Controllers'`."
        },
        codeSandbox: {
          prompt: {
            fr: "Créez la fonction formaterNamespace(chemin) pour remplacer tous les '/' par '\\' pour donner un namespace PHP valide (ex: 'App\\Http').",
            en: "Create the function formaterNamespace(chemin) replacing all '/' with '\\' to output a valid PHP namespace (e.g. 'App\\Http').",
            ar: "صمم الدالة formaterNamespace(chemin) لاستبدال كل '/' بـ '\\' لإنتاج مسار صحيح لأصناف PHP."
          },
          initialCode: "function formaterNamespace(chemin) {\n  // Votre code de conversion ici\n  return chemin.replace(/\\//g, \"\\\\\");\n}",
          expectedOutput: "App\\Http\\Controllers",
          placeholder: "formaterNamespace('App/Http/Controllers')",
          testCases: {
            expected: "App\\Http\\Controllers",
            testFn: "formaterNamespace('App/Http/Controllers')"
          }
        }
      },
      {
        id: "php-ch2",
        title: {
          fr: "2. Injection de Dépendances et Routage",
          en: "2. Dependency Injection & Router MVC",
          ar: "2. حقن التبعيات وبناء موجه ملفات MVC"
        },
        content: {
          fr: "Un routeur MVC analyse l'URL et appelle le contrôleur correspondant.\nPar exemple, pour l'URL `/user/show/42`, le routeur extrait l'identifiant pour récupérer le bon compte.\n\nExercice : Écrivez une fonction `extraireIdPHP(url)` qui prend une URL se terminant par un ID numérique (ex: `/blog/show/150`) et retourne cet ID sous forme de nombre entier.",
          en: "An MVC Router analyzes the incoming raw browser URL to extract route parameters.\nFor instance, `/user/show/42` holds numerical ID that we need to extract to query our database.\n\nExercise: Implement a function `extraireIdPHP(url)` that takes an URL string ending with a number (e.g. `/blog/show/150`) and outputs the index as a primitive number.",
          ar: "يتولى موجه مسارات الـ MVC تحليل عناوين المتصفح. على سبيل المثال، يرمز المسار `/user/show/42` لرقم المعرف الذي يجب استخراجه.\n\nتمرين: صمم دالة `extraireIdPHP(url)` تقبل مساراً ينتهي برقم معرف وتستخرج رقم الترقيم كعدد صحيح."
        },
        codeSandbox: {
          prompt: {
            fr: "Créez la fonction extraireIdPHP(url) renvoyant l'id à l'extrémité de la chaine (ex: '/user/show/42' -> 42).",
            en: "Create function extraireIdPHP(url) returning the dynamic trailing number (e.g., '/user/show/42' -> 42).",
            ar: "اكتب الدالة extraireIdPHP(url) لاستخلاص المعرف من نهاية عنوان المسار بنجاح."
          },
          initialCode: "function extraireIdPHP(url) {\n  // Découpez et convertissez\n  const temp = url.split('/');\n  return parseInt(temp[temp.length - 1], 10);\n}",
          expectedOutput: "84",
          placeholder: "extraireIdPHP('/posts/42/84')",
          testCases: {
            expected: "84",
            testFn: "extraireIdPHP('/posts/42/84')"
          }
        }
      }
    ],
    exam: [
      {
        id: "php-q1",
        text: {
          fr: "Comment s'écrit la création d'un namespace en tête de fichier PHP moderne ?",
          en: "How do you declare a namespace at the very top of a PHP script?",
          ar: "كيف تكتب الفضاء الدلالي الأعلى في ملف لغة PHP بشكل سليم؟"
        },
        options: {
          fr: ["namespace App\\Services;", "package App.Services;", "import App.Services;", "namespace = 'App\\Services';"],
          en: ["namespace App\\Services;", "package App.Services;", "import App.Services;", "namespace = 'App\\Services';"],
          ar: ["namespace App\\Services;", "package App.Services;", "import App.Services;", "namespace = 'App\\Services';"]
        },
        correctAnswer: 0,
        explanation: {
          fr: "Le mot-clé officiel est 'namespace' suivi du nom de l'espace de noms.",
          en: "The standard syntax is 'namespace' followed by its logical directory path namespace structure.",
          ar: "الكلمة المفتاحية المعتمدة هي 'namespace' متبوعة بمسار التقسيم الأكاديمي للخدمة."
        }
      },
      {
        id: "php-q2",
        text: {
          fr: "Quelle méthode magique sert de constructeur de classe en PHP 8 ?",
          en: "Which magic function serves as the class constructor in class declarations?",
          ar: "ما الاسم المعتمد للدالة السحرية للبناء والتشذيب في أصناف PHP؟"
        },
        options: {
          fr: ["__construct()", "constructor()", "new()", "init()"],
          en: ["__construct()", "constructor()", "new()", "init()"],
          ar: ["__construct()", "constructor()", "new()", "init()"]
        },
        correctAnswer: 0,
        explanation: {
          fr: "En PHP, le constructeur officiel s'écrit de manière magique avec '__construct()'.",
          en: "PHP implements the double underscore magic method '__construct' as its object constructor.",
          ar: "تعتمد لغة PHP الاسم السحري '__construct()' لبناء الكائنات والأصناف التفاعلية."
        }
      }
    ]
  },
  {
    id: "cs-react-hooks",
    title: {
      fr: "React & Écosystème TypeScript",
      en: "React & TypeScript Ecosystem",
      ar: "مساق واجهات React وهياكل لغة TypeScript"
    },
    description: {
      fr: "Entraînez-vous aux concepts phares des applications Frontend modernes. Découvrez les Reducers, les Hooks personnalisés et la composition avancée.",
      en: "Train your skills in top Frontend development architectures. Study functional React components, clean Reducers, Custom state patterns and TypeScript.",
      ar: "تدرب على أفضل مفاهيم برمجيات الويب والواجهات. تعلم المجمعات (Reducers)، خطافات الحالة المخصصة وحفظ الحالات."
    },
    subject: "Informatique",
    difficulty: "Intermédiaire",
    xpReward: 160,
    chapters: [
      {
        id: "react-ch1",
        title: {
          fr: "1. Comprendre le hook useReducer",
          en: "1. Mastering the useReducer Hook",
          ar: "1. تمكين واختبار مجمع الحالات useReducer"
        },
        content: {
          fr: "En React, le hook `useReducer` est parfait pour gérer des états complexes. Une fonction **reducer** prend l'état courant et une action, puis retourne le nouvel état mis à jour.\n\n### Exemple :\n```javascript\nfunction counterReducer(state, action) {\n  switch(action.type) {\n    case 'increment': return state + 1;\n    default: return state;\n  }\n}\n```\nExercice : Implémentez un reducer simple pour un compteur. La fonction `compteurReducer(state, action)` doit doubler le compteur si `action.type === 'double'`, et le réinitialiser à 0 si `action.type === 'reset'`.",
          en: "The React `useReducer` pattern is perfect for composite, multibranch states. The **reducer** function handles incoming strict actions and calculates next safe state.\n\n### Standard structure:\n```javascript\nfunction counterReducer(state, action) {\n  switch(action.type) {\n    case 'increment': return state + 1;\n    default: return state;\n  }\n}\n```\nExercise: Write a JavaScript reducer `compteurReducer(state, action)` that doubles state value if `action.type === 'double'`, and returns 0 if `action.type === 'reset'`.",
          ar: "يعتبر مجمع الحالات `useReducer` في بيئة عمل React الخيار الفعال لإدارة التحولات المتداخلة للمتغيرات.\n\n### مثال هيكلي:\n```javascript\nfunction counterReducer(state, action) {\n  switch(action.type) {\n    case 'increment': return state + 1;\n    default: return state;\n  }\n}\n```\nتمرين: صمم دالة `compteurReducer(state, action)` لمضاعفة قيمة العداد الحالية عند إرسال الكود `'double'` والعودة للصفر عند إرسال الكود `'reset'`."
        },
        codeSandbox: {
          prompt: {
            fr: "Déclarez la fonction compteurReducer(state, action) retournant state * 2 si action.type === 'double', sinon 0 s'il vaut 'reset'.",
            en: "Declare function compteurReducer(state, action) returning state * 2 when action.type === 'double', else 0 if action.type === 'reset'.",
            ar: "صغ دالة مجمع الحالات compteurReducer(state, action) لترجع ضعف القيمة للعداد أو تصفيره بشكل آمن."
          },
          initialCode: "function compteurReducer(state, action) {\n  if (action.type === 'double') {\n    return state * 2;\n  }\n  if (action.type === 'reset') {\n    return 0;\n  }\n  return state;\n}",
          expectedOutput: "30",
          placeholder: "compteurReducer(15, {type: 'double'})",
          testCases: {
            expected: "30",
            testFn: "compteurReducer(15, {type: 'double'})"
          }
        }
      }
    ],
    exam: [
      {
        id: "react-q1",
        text: {
          fr: "Pourquoi le reducer de useReducer doit-il être une fonction pure (sans effets secondaires) ?",
          en: "Why must a state reducer function remain pure without secondary side-effects?",
          ar: "لماذا تفرض معايير واجهات React جعل دالة المجمع (reducer) دالة صافية خالية من التأثيرات الجانبية؟"
        },
        options: {
          fr: ["Pour accélérer le style CSS", "Pour garantir des recalculs d'états stables et prédictibles", "Pour supprimer l'utilisation des props", "Pour pouvoir charger des fichiers asynchrones"],
          en: ["To load style sheets faster", "To achieve predictable, immutable and reliable state triggers", "To override React properties", "To allow loading files asynchronously"],
          ar: ["لتسريع تحميل أشكال CSS في الواجهة", "لضمان استقرار وحتمية حساب تحولات الحالات البرمجية للتطبيقات", "لإلغاء خصائص props", "حتى تتمكن من تحميل الملفات غير المتزامنة بالتوازي"]
        },
        correctAnswer: 1,
        explanation: {
          fr: "Les reducers React doivent être des fonctions pures pour que React puisse détecter de manière optimale les changements de références immuables.",
          en: "Reducers must operate as pure functions, keeping state triggers clean, asynchronous and completely deterministic.",
          ar: "تستوجب قواعد معالجة React جعل دوال التجميع صافية، مما يتيح تتبع الفروق وحساب التحديث المستقر بدقة فائقة."
        }
      }
    ]
  },
  {
    id: "lang-en-biz",
    title: {
      fr: "Anglais Professionnel : Réunions & Négociations",
      en: "Business English: Negotiations & Pitches",
      ar: "اللغة الإنجليزية المهنية: المحادثات والمراسلات"
    },
    description: {
      fr: "Maîtrisez les expressions idiomatiques, la diplomatie écrite en e-mail, de même que le pitch d'affaires en contexte anglophone professionnel.",
      en: "Master clean idioms, polite email greetings, meeting facilitation formulations and successful business pitches.",
      ar: "أتقن طقوس المراسلات الإلكترونية الرسمية، الحوارات والتعاون الثنائي والاتصال بلغة إنجليزية راقية وملائمة لرواد الأعمال."
    },
    subject: "Langues",
    difficulty: "Débutant",
    xpReward: 140,
    chapters: [
      {
        id: "lang-en-ch1",
        title: {
          fr: "1. Formules de Salutations et Ouvertures Formalisées",
          en: "1. Corporate Formal Greetings & Introductions",
          ar: "1. عبارات الحضور وتدشين الخطابات الرسمية"
        },
        content: {
          fr: "En anglais d'affaires, la première phrase donne le ton. On évite les expressions familières (`What's up?`) au profit de structures reconnues.\n\n### Exemples :\n- *\"Dear Sir/Madam, I am writing to inquire about...\"*\n- *\"I hope this email finds you well.\"*\n\nExercice : Écrivez une fonction JavaScript `toFormalGreeting(name)` qui prend un prénom comme `'Alice'` et génère la ligne de salutation standard : `'Dear Alice, I hope this email finds you well.'` pour valider votre grammaire et orthographe.",
          en: "In business negotiations, direct politeness sets the atmosphere. Avoid casual wording (`What's up?`) and opt for respected templates.\n\n### Examples:\n- *\"Dear Sir/Madam, I am writing to inquire about...\"*\n- *\"I hope this email finds you well.\"*\n\nExercise: Code a helper function `toFormalGreeting(name)` that returns the proper entry string : `'Dear [name], I hope this email finds you well.'` with accurate spacing.",
          ar: "في المعاملات الأكاديمية وأعمال التنسيق الدولي، يمهد الاحترام المهني المسار السليم. تفادى الصياغات العادية واستخدم ديباجات معتمدة.\n\n### نماذج:\n- *\"Dear Sir/Madam, I am writing to inquire about...\"*\n- *\"I hope this email finds you well.\"*\n\nتمرين: اكتب دالة برمجية `toFormalGreeting(name)` تقبل اسماً وتقوم بإرجاع جملة الترحيب المهنية الموحدة: `'Dear [name], I hope this email finds you well.'`."
        },
        codeSandbox: {
          prompt: {
            fr: "Créez la fonction toFormalGreeting(name) retournant 'Dear [name], I hope this email finds you well.'.",
            en: "Build the function toFormalGreeting(name) returning the complete greeting block with correct punctuation.",
            ar: "اكتب الدالة toFormalGreeting(name) لتعود بجملة الترحيب الرسمية الكاملة المتقنة."
          },
          initialCode: "function toFormalGreeting(name) {\n  // build expected string\n  return \"Dear \" + name + \", I hope this email finds you well.\";\n}",
          expectedOutput: "Dear Sarah, I hope this email finds you well.",
          placeholder: "toFormalGreeting('Sarah')",
          testCases: {
            expected: "Dear Sarah, I hope this email finds you well.",
            testFn: "toFormalGreeting('Sarah')"
          }
        }
      }
    ],
    exam: [
      {
        id: "lang-en-q1",
        text: {
          fr: "Quelle expression d'ouverture d'e-mail professionnel est la plus adéquate ?",
          en: "Which formal email opening is highly recommended in professional communication?",
          ar: "أي العبارات التالية تعد الأكثر ملائمة لبدء رسائل البريد المهنية الرسمية بالإنجليزية؟"
        },
        options: {
          fr: ["Hey there,", "I hope this email finds you well,", "Yo what's news,", "Alright buddy,"],
          en: ["Hey there,", "I hope this email finds you well,", "Yo what's news,", "Alright buddy,"],
          ar: ["Hey there,", "I hope this email finds you well,", "Yo what's news,", "Alright buddy,"]
        },
        correctAnswer: 1,
        explanation: {
          fr: "'I hope this email finds you well' est de rigueur pour instaurer un ton respectueux par écrit.",
          en: "'I hope this email finds you well' establishes polite, thoughtful, and business-ready atmosphere.",
          ar: "هيكل 'I hope this email finds you well' يعبر عن اللباقة ويؤسس لتواصل أكاديمي وعملي مرموق."
        }
      }
    ]
  },
  {
    id: "lang-fr-redac",
    title: {
      fr: "Français Professionnel : Syntaxe & Rédaction de Rapports",
      en: "Professional French: Grammar & Business Syntax",
      ar: "اللغة الفرنسية المهنية: قواعد الصياغة وتحرير التقارير"
    },
    description: {
      fr: "Perfectionnez votre écriture administrative. Maîtrisez l'accord des participes, la clarté syntaxique et la formulation diplomatique des courriels.",
      en: "Sharpen your formal academic and enterprise writing in French. Command past participles, polite closings and descriptive contracts syntax.",
      ar: "حسن ومكن رصيدك المهني في تحرير الملفات والاتصال بالفرنسية. تعلم القواعد الدقيقة والمصطلحات والمنهجية الرسمية للردود."
    },
    subject: "Langues",
    difficulty: "Débutant",
    xpReward: 140,
    chapters: [
      {
        id: "lang-fr-ch1",
        title: {
          fr: "1. Les Clés de la Politesse Épistolaire Française",
          en: "1. Formal Expressions of Dignity & Greetings",
          ar: "1. ركائز عبارات التقدير والاحترام في الفرنسية الرسمية"
        },
        content: {
          fr: "La correspondance formelle en français est régie par des codes stricts pour la formule finale de politesse.\n\n### Structures courantes :\n- *\"Je vous prie de croire, [Civilité], à l'assurance de mes salutations distinguées.\"*\n- *\"Veuillez agréer, [Civilité], l'expression de mes sentiments respectueux.\"*\n\nExercice : Créez une fonction `saluerFR(civilite, nomClasse)` qui génère le message officiel : `'Veuillez agréer, Madame Martin, l'expression de mes salutations distinguées.'` de façon rigoureusement formatée.",
          en: "Business French correspondence honors exact hierarchical and polite salutations, particularly in letter or message endings.\n\n### Formal closings:\n- *\"Je vous prie de croire, [Civilité], à l'assurance de mes salutations distinguées.\"*\n- *\"Veuillez agréer, [Civilité], l'expression de mes sentiments respectueux.\"*\n\nExercise: Program a text parser function `saluerFR(civilite, nom)` that outputs the formal output string : `'Veuillez agréer, Madame Martin, l'expression de mes salutations distinguées.'` precisely.",
          ar: "تتميز المراسلات الرسمية باللغة الفرنسية بتقاليد بروتوكولية دقيقة لحفظ التباين والتعبير الأكاديمي.\n\n### أشهر الخواوات الختامية:\n- *\"Je vous prie de croire, [Civilité], à l'assurance de mes salutations distinguées.\"*\n- *\"Veuillez agréer, [Civilité], l'expression de mes sentiments respectueux.\"*\n\nتمرين: صمم دالة `saluerFR(civilite, nom)` تقوم بصياغة التكريم الرسمي المستمر وهو: `'Veuillez agréer, Madame Martin, l'expression de mes salutations distinguées.'`."
        },
        codeSandbox: {
          prompt: {
            fr: "Créez la fonction saluerFR(civilite, nom) retournant 'Veuillez agréer, Madame Martin, l'expression de mes salutations distinguées.'.",
            en: "Build function saluerFR(civilite, nom) yielding the standard polite French ending with accurate spacing.",
            ar: "اصنع الدالة saluerFR(civilite, nom) لتشكل العبارة الفرنسية الختامية المعتمدة بكياسة تامة."
          },
          initialCode: "function saluerFR(civilite, nom) {\n  // Votre formule de salutation\n  return \"Veuillez agréer, \" + civilite + \" \" + nom + \", l'expression de mes salutations distinguées.\";\n}",
          expectedOutput: "Veuillez agréer, Madame Martin, l'expression de mes salutations distinguées.",
          placeholder: "saluerFR('Madame', 'Martin')",
          testCases: {
            expected: "Veuillez agréer, Madame Martin, l'expression de mes salutations distinguées.",
            testFn: "saluerFR('Madame', 'Martin')"
          }
        }
      }
    ],
    exam: [
      {
        id: "lang-fr-q1",
        text: {
          fr: "Laquelle de ces formules finales est la plus recommandée et diplomate pour clore un e-mail officiel à un client ?",
          en: "Which of those endings is optimal to respectfully sign off an email transaction inside French agencies?",
          ar: "أي العبارات الختامية تعد الأفضل لإرسال بريد رسمي لعميل أو إدارة شريكة بالفرنسية ؟"
        },
        options: {
          fr: ["Bisous chez vous", "Cordialement", "Je reste à votre entière disposition", "À la revoyure"],
          en: ["Bisous chez vous", "Cordialement", "Je reste à votre entière disposition", "À la revoyure"],
          ar: ["Bisous chez vous", "Cordialement", "Je reste à votre entière disposition", "À la revoyure"]
        },
        correctAnswer: 1,
        explanation: {
          fr: "'Cordialement' (ou 'Bien cordialement') est l'une des expressions les plus partagées et professionnelles en français.",
          en: "'Cordialement' stays the modern, quick, standard sign-off across all levels of French corporate environments.",
          ar: "الكلمة 'Cordialement' (مع الاحترام المتبادل) هي التوقيع البريدي المهني الأكثر رواجاً ومصداقية بالصياغة الفرنسية."
        }
      }
    ]
  }
];

export const motivationalQuotes = {
  fr: [
    "La seule façon d'apprendre un nouveau langage de programmation est d'écrire des programmes avec. — Dennis Ritchie",
    "L'apprentissage n'use jamais l'esprit. — Léonard de Vinci",
    "Le succès n'est pas final, l'échec n'est pas fatal : c'est le courage de continuer qui compte. — Winston Churchill",
    "La persévérance est l'ingrédient secret de tous les accomplissements académiques."
  ],
  en: [
    "The only way to learn a new programming language is by writing programs in it. — Dennis Ritchie",
    "Learning never exhausts the mind. — Leonardo da Vinci",
    "Success is not final, failure is not fatal: it is the courage to continue that counts. — Winston Churchill",
    "Consistency is the secret ingredient of all educational breakthroughs."
  ],
  ar: [
    "السبيل الوحيد لتعلم لغة برمجة جديدة هو كتابة الأكواد بها وتطبيقها. — دينيس ريتشي",
    "التعلم والبحث لا يرهقان العقل أبداً. — ليوناردو دافنشي",
    "النجاح ليس نهائياً، والفشل ليس قاتلاً: إنما الشجاعة على المواصلة هي ما يهم. — وينستون تشرشل",
    "الاستمرارية والمثابرة هما حجر الأساس لكل تفوق علمي وأكاديمي مدروس."
  ]
};
