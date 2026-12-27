/**
 * FOREVER – PREMIUM CINEMATIC BIRTHDAY SURPRISE CONFIGURATION
 * 
 * Edit this file to customize all personal details, dates, memories, photos,
 * quiz questions, personal letter, and music for the birthday celebration.
 * All changes take effect automatically across the entire website!
 */

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndices: number[]; // Supports single or multiple valid answers (e.g. Q4: A or B)
  reactionCorrect: string;
  reactionWrong: string;
  stickerCorrect?: string;
  stickerWrong?: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  date?: string;
  location?: string;
}

export interface BirthdayConfig {
  // 1. Recipient Details
  personName: string;
  nicknames: string[];
  birthdayDate: string; // ISO 8601 string or YYYY-MM-DDTHH:mm:ss

  // 2. Screen 1: Cinematic Intro
  intro: {
    badge: string;
    headline: string;
    subheadline: string;
    description: string;
    enterButtonText: string;
    footerText: string;
  };

  // 3. Screen 2: Countdown
  countdown: {
    badge: string;
    title: string;
    subtitle: string;
    note: string;
    celebrationHeadline: string;
    celebrationSubtitle: string;
  };

  // 4. Screen 3: Birthday Welcome
  welcome: {
    greeting: string;
    highlightWord: string;
    messageLines: string[];
    closingLine: string;
    continueButtonText: string;
  };

  // 5. Screen 4: Special Messages / Memory Garden
  memoryGarden: {
    title: string;
    badge: string;
    instructionText: string;
    unlockedButtonText: string;
    messages: {
      id: number;
      text: string;
      emoji: string;
    }[];
  };

  // 6. Screen 5: Interactive Surprise Question & Love Quiz
  interactiveSurprise: {
    question: string;
    yesButtonText: string;
    noButtonText: string;
    evasiveResponses: string[];
    successTitle: string;
    successSubtitle: string;
    successSticker: string;
    proceedToQuizButtonText: string;
  };

  quiz: {
    title: string;
    subtitle: string;
    correctHeading: string;
    wrongHeading: string;
    perfectScoreTitle: string;
    perfectScoreMessage: string;
    imperfectScoreTitle: string;
    imperfectScoreMessage: string;
    retryButtonText: string;
    questions: QuizQuestion[];
    finishButtonText: string;
  };

  // 7. Screen 6: Photo Memories
  gallery: {
    title: string;
    subtitle: string;
    photos: GalleryPhoto[];
  };

  // 8. Screen 7: 3D Gift Box & Surprise Jar
  giftBox: {
    title: string;
    subtitle: string;
    clickToOpenPrompt: string;
    modalTitle: string;
    modalMessage: string;
    stickerUrl: string;
    continueButtonText: string;
  };

  // 9. Screen 8: Special Birthday Letter & Final Celebration
  letter: {
    jarTitle: string;
    jarPrompt: string;
    salutation: string;
    paragraphs: string[];
    closing: string;
    signature: string;
    skipButtonText: string;
    replayButtonText: string;
  };

  celebration: {
    title: string;
    recipientHighlight: string;
    message: string;
    signature: string;
    replayText: string;
  };

  // 10. Dhanushri Memories Gallery (9 original photographs)
  memoriesGallery: {
    heading: string;
    subtitle: string;
    photos: {
      id: string;
      src: string;
      alt: string;
      caption: string;
    }[];
  };

  // 11. Background Music & Theme Settings
  music: {
    defaultAudioPath: string;
    trackTitle: string;
    artistName: string;
  };

  theme: {
    accentColor: string;
    burgundyGlow: string;
    neonPink: string;
    gold: string;
  };
}

/**
 * Computes the next upcoming birthday date (repeating annually).
 * If today is the birthday itself, returns today's midnight so the celebration state triggers.
 */
function getNextBirthdayDate(month: number, day: number): string {
  const now = new Date();
  const currentYear = now.getFullYear();
  if (now.getMonth() + 1 === month && now.getDate() === day) {
    return `${currentYear}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}T00:00:00`;
  }
  const targetThisYear = new Date(currentYear, month - 1, day, 0, 0, 0);
  const year = now.getTime() > targetThisYear.getTime() ? currentYear + 1 : currentYear;
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}T00:00:00`;
}

export const birthdayConfig: BirthdayConfig = {
  // ==========================================
  // PERSONALIZED DETAILS (Editable below)
  // ==========================================

  personName: "Dhanushri",
  nicknames: ["Hassini", "Angry Bird 🐦"],
  
  // Next upcoming December 28 (repeats annually, no birth year invented)
  birthdayDate: getNextBirthdayDate(12, 28),

  intro: {
    badge: "EN CHELLAM HASSINI-KAGA ✧",
    headline: "August 4, 2024-la Start Aana Magic,",
    subheadline: "En Chella Hassini ❤️",
    description: "Tuition-la first meet aana naal-la irundhu innikki varaikkum, en life-laye romba azhagana chapter nee dhaan di. Innikki indha ulagame unna Rani maadhiri celebrate panna ready-ah irukku!",
    enterButtonText: "UNAKKAGA ORU SURPRISE DI ✦",
    footerText: "UN ANGRY BIRD 🐦 KITTENDHU MUDIVE ILLAADHA ANBODA",
  },

  countdown: {
    badge: "OVVORU SECOND-UM UNAKKAGA",
    title: "Un Special Day-oda Magic",
    subtitle: "Un sirippum sandhoshamum eppovum ippadiye irukkanum di, Hassini.",
    note: "Un dreams ellame nijamaaga, unakku ellame nalladhu nadakka vendikkiren 💖",
    celebrationHeadline: "Finally Un Special Day Vandhuruchu, Hassini! 🎉",
    celebrationSubtitle: "Wait pannadhu podhum en chellam! Innikki naal muzhukka unakkaga mattum dhaan — Rani maadhiri celebrate pannalama!",
  },

  welcome: {
    greeting: "Happy Birthday,",
    highlightWord: "En Chellam Hassini! ❤️",
    messageLines: [
      "August 4, 2024-la namma story start aachu di,",
      "Tuition-la first meet-um, angeye sonna en love-um marakka mudiyadhu.",
      "Happy moments-layum kashtamaana situations-layum en koodave irundha",
      "en manasukku romba special-ana oruthi nee mattum dhaan di."
    ],
    closingLine: "Un sirippu dhaan en ulagame bright aagura magic, en chellam. 💖",
    continueButtonText: "NAMMA NINAIVUGAL THOTTAM PAARU 🦋",
  },

  memoryGarden: {
    title: "Namma Ninaivugal Thottam",
    badge: "BUTTERFLIES-AH PUDI 🦋",
    instructionText: "Vaanathula parakkura butterflies-ah tap pannu, Angry Bird 🐦 — unakkana secret memories ellam open aagum!",
    unlockedButtonText: "UNNA ROMBA PUDIKKUM 💖",
    messages: [
      {
        id: 1,
        text: "Sila ninaivugal romba special aagum, yenna adhu en manasukku romba pidicha un kooda serndhu uruvaanadhu.",
        emoji: "💖",
      },
      {
        id: 2,
        text: "Un kooda pesi siricha ovvoru chinna nimishamum en life-oda romba azhagana chapter di.",
        emoji: "🦋",
      },
      {
        id: 3,
        text: "Un sirippa nenachaale podhum, en ulagame innum warm-ah, bright-ah maaridum.",
        emoji: "✨",
      },
      {
        id: 4,
        text: "Indha ulagathula evvalo per irundhaalum, en life-la nee kidaichadhu dhaan enakku periya varam.",
        emoji: "🌸",
      },
      {
        id: 5,
        text: "En life-la thirumba vaazha oru chance kidaicha, un kooda irundha ovvoru second-ayum thirumba ketpen di.",
        emoji: "💫",
      },
    ],
  },

  interactiveSurprise: {
    question: "Eppovum en koodave iruppiya di? 💍 💖",
    yesButtonText: "Aama, Forever! 💖",
    noButtonText: "Illa 😏",
    evasiveResponses: [
      "Hehe, mudiyadhu! 😜",
      "Thirumba yosi di! 😉",
      "Nijamaava? 🥺",
      "Enna pudikka mudiyadhu! 🏃‍♀️",
      "Thappikka mudiyadhu di! 💖",
      "YES mattum dhaan option! 🥰",
    ],
    successTitle: "Yay! Super di Chellam! 🎉",
    successSubtitle: "En ulagatthaye ippo romba bright aakkitta di. En manasa nee eppovume jeichutta! 💖",
    successSticker: "./assets/sticker_bears.jpg",
    proceedToQuizButtonText: "NAMMA LOVE QUIZ VILAYAADALAMA 💌",
  },

  quiz: {
    title: "Namma Love & Friendship Quiz 💖",
    subtitle: "Namma manasum ninaivugalum evvalo match aagudhu-nu paarkkalama!",
    correctHeading: "Correct da! 💖",
    wrongHeading: "Aiyoo! Thappu da! 😂",
    perfectScoreTitle: "Angry Bird, nee dhaan indha quiz-oda Queen! 👑❤️",
    perfectScoreMessage: "9/9! Ella answer-um semma perfect, unna maadhiriye di!",
    imperfectScoreTitle: "Almost correct-ah vandhutta, Angry Bird! 💖",
    imperfectScoreMessage: "Cute-ah try panna di! Full 9/9 crown vaanga thirumba try pannuriya?",
    retryButtonText: "Thirumba Try Pannu 🔄",
    questions: [
      {
        id: 0,
        question: "Namma love story start aana andha special date enna di, Hassini? 🥹❤️",
        options: [
          "July 4, 2024",
          "August 4, 2024",
          "September 4, 2024",
          "December 28, 2024"
        ],
        correctIndices: [1],
        reactionCorrect: "August 4, 2024 — Namma story start aana marakka mudiyadha naal ❤️✨",
        reactionWrong: "Aiyoo! August 4, 2024 dhaan namma special day, Hassini! 🥹❤️",
        stickerCorrect: "./assets/sticker_bears.jpg",
        stickerWrong: "./assets/sticker_crying.jpg",
      },
      {
        id: 1,
        question: "Naan unna enna nickname-la koopduven?",
        options: [
          "Ammu",
          "Angry Bird 🐦",
          "Chellam",
          "Thangam"
        ],
        correctIndices: [1],
        reactionCorrect: "Always my favorite Angry Bird 🐦💖",
        reactionWrong: "Hmph! Nee dhaan en Angry Bird 🐦😂",
        stickerCorrect: "./assets/sticker_happy.jpg",
        stickerWrong: "./assets/sticker_crying.jpg",
      },
      {
        id: 2,
        question: "Unakku kovam vandha naan enna pannuven?",
        options: [
          "Unna samadhanapaduthuven",
          "Unna kalaippen",
          "Naanum kovapaduven",
          "Silent-ah iruppen"
        ],
        correctIndices: [2],
        reactionCorrect: "Haha yes! Double kovam mode activated 😂💖",
        reactionWrong: "Illaye! Naanum kovapaduven-nu marandhuttiya? 😜",
        stickerCorrect: "./assets/sticker_kisses.jpg",
        stickerWrong: "./assets/sticker_crying.jpg",
      },
      {
        id: 3,
        question: "Naan unakku enna?",
        options: [
          "Oru friend",
          "Best friend",
          "Oru special person",
          "Enakku ellame!"
        ],
        correctIndices: [3],
        reactionCorrect: "Enakku ellame! Always & forever 💖✨",
        reactionWrong: "Enakku ellame dhaan correct answer! 🥺💖",
        stickerCorrect: "./assets/sticker_happy.jpg",
        stickerWrong: "./assets/sticker_crying.jpg",
      },
      {
        id: 4,
        question: "Namma rendu perula yaar romba adam pidippanga?",
        options: [
          "Naan",
          "Nee",
          "Rendu perum",
          "Yaarum illa"
        ],
        correctIndices: [0, 1],
        reactionCorrect: "Haha accepted! Cute adam forever 😂💖",
        reactionWrong: "Yaarum illa-laam illa, Naan illa Nee dhaan! 😜",
        stickerCorrect: "./assets/sticker_bears.jpg",
        stickerWrong: "./assets/sticker_crying.jpg",
      },
      {
        id: 5,
        question: "Namma rendu perum serndhu irukkumbodhu unakku epdi irukkum?",
        options: [
          "Sandhoshama",
          "Comfortable-ah",
          "Special-ah",
          "Idhellame!"
        ],
        correctIndices: [3],
        reactionCorrect: "Idhellame! Pure magic when we're together ✨💖",
        reactionWrong: "Idhellame serndhu dhaan special feeling! 🥰",
        stickerCorrect: "./assets/sticker_happy.jpg",
        stickerWrong: "./assets/sticker_crying.jpg",
      },
      {
        id: 6,
        question: "Naan unakku surprise kudutha un reaction enna?",
        options: [
          "Semma happy aagiduven",
          "Shock aagiduven",
          "Sirichitte iruppen",
          "Enna surprise-nu kepen 😂"
        ],
        correctIndices: [0],
        reactionCorrect: "Semma happy face! That smile is my favorite 💖✨",
        reactionWrong: "Semma happy aagiduven dhaan un real reaction! 😊💖",
        stickerCorrect: "./assets/sticker_kisses.jpg",
        stickerWrong: "./assets/sticker_crying.jpg",
      },
      {
        id: 7,
        question: "Un birthday-ku naan enna wish pannanum?",
        options: [
          "Eppovum happy-ah irukkanum",
          "Un dreams ellam fulfil aaganum",
          "Nalla health and happiness kidaikkanum",
          "Idhellame unakku kidaikkanum ❤️"
        ],
        correctIndices: [3],
        reactionCorrect: "Idhellame unakku kidaikkanum ❤️ Happy Birthday!",
        reactionWrong: "Unakku ellame kidaikkanum ❤️ That's my wish!",
        stickerCorrect: "./assets/sticker_bears.jpg",
        stickerWrong: "./assets/sticker_crying.jpg",
      },
      {
        id: 8,
        question: "Namma bond-la unakku romba pudichadhu enna?",
        options: [
          "Namma conversations",
          "Namma cute fights",
          "Namma care and understanding",
          "Idhellame!"
        ],
        correctIndices: [3],
        reactionCorrect: "Idhellame! Our bond is truly one of a kind 💖👑",
        reactionWrong: "Idhellame dhaan namma bond-oda magic! 💖",
        stickerCorrect: "./assets/sticker_kisses.jpg",
        stickerWrong: "./assets/sticker_crying.jpg",
      },
    ],
    finishButtonText: "NAMMA NINAIVUGAL-AH PAARU 📸",
  },

  gallery: {
    title: "Unnodaya Ninaivugal ❤️",
    subtitle: "Ovvora photo-layum oru chinna sandhosham irukku di.",
    photos: [
      {
        id: "mem-1",
        url: "./assets/memories/1000121451.jpg",
        caption: "Memory 01",
        date: "01 / 09",
        location: "Our Memories",
      },
      {
        id: "mem-2",
        url: "./assets/memories/1000121446.jpg",
        caption: "Memory 02",
        date: "02 / 09",
        location: "Our Memories",
      },
      {
        id: "mem-3",
        url: "./assets/memories/1000121447.jpg",
        caption: "Little Dhanushri 🥹❤️",
        date: "03 / 09",
        location: "Our Memories",
      },
      {
        id: "mem-4",
        url: "./assets/memories/cleaned/1000121449.jpg",
        caption: "Memory 04",
        date: "04 / 09",
        location: "Our Memories",
      },
      {
        id: "mem-5",
        url: "./assets/memories/cleaned/1000121861.jpg",
        caption: "Memory 05",
        date: "05 / 09",
        location: "Our Memories",
      },
      {
        id: "mem-6",
        url: "./assets/memories/1000121445.jpg",
        caption: "Memory 06",
        date: "06 / 09",
        location: "Our Memories",
      },
      {
        id: "mem-7",
        url: "./assets/memories/cleaned/1000121450.jpg",
        caption: "Memory 07",
        date: "07 / 09",
        location: "Our Memories",
      },
      {
        id: "mem-8",
        url: "./assets/memories/cleaned/1000121860.jpg",
        caption: "Memory 08",
        date: "08 / 09",
        location: "Our Memories",
      },
      {
        id: "mem-9",
        url: "./assets/memories/cleaned/1000121862.jpg",
        caption: "Memory 09",
        date: "09 / 09",
        location: "Our Memories",
      },
    ],
  },

  giftBox: {
    title: "Unakkaga Oru Surprise",
    subtitle: "Sila gifts paper-la wrap pannirukkum, aana unmaiyana gift manasula irundhu varum di.",
    clickToOpenPrompt: "UNAKKAGA IRUKKURA GIFT-AH OPEN PANNU DI! 🎁",
    modalTitle: "En life-la kidaicha azhagana gift nee dhaan! ✦",
    modalMessage: "En life-la nee kidaichadhu dhaan indha ulagame ennakku kudutha periya gift. Un vaazhkai eppovum sandhosham, nimmathi, niraivaana kanavugaloda irukkanum di!",
    stickerUrl: "./assets/sticker_jar.jpg",
    continueButtonText: "UNAKKANA SPECIAL LETTER PADIKKALAMA 💌",
  },

  letter: {
    jarTitle: "Unakkaga Oru Secret Letter...",
    jarPrompt: "Indha magic jar-ah tap panni un letter-ah open pannu di 💖",
    salutation: "My Dear Hassini ❤️,",
    paragraphs: [
      "Namma love journey August 4, 2024-la start aachu. Andha time-la unna romba pudikkum. Rendu perum neraya pesuvom. Namma first meet tuition-la dhaan nadandhuchu. Unkitta love sonnadhu kooda tuition-la dhaan.",
      "Evlo kastamaana situation-ah irundhaalum unna paatha odaney enakku happy-ah aagidum. En life-la ella situation-layum nee en kooda irundhirukka. Namma rendu perum neraya sanda pottirukkom. Aana evlo sanda vandhaalum naan dhaan thirumba vandhu unkitta pesuven. Nee evlo sanda pottalum vandhu pesa maatta. Aana adhellam thaandi unna enakku romba pudikkum. Namma rendu perum orutharoda feelings-ah innoruthar purinjukittu, sandai vandhaalum pesi solve panni, happy-ah indha journey-ah continue pannanum.",
      "Unakkaga evlo naal venumnaalum wait panna naan ready di, Hassini. Un mela irukkura en love-ku avasaram illa; un manasula enakku irukkura idam dhaan enakku mukkiyam. Unna pressure pannaama, un happiness-ah respect panni, un kooda indha journey-ah beautiful-ah continue pannanum. Yen da namma love pannom, yen indha relationship-la irukkom nu nee oru naal kooda yosichu kashtapada vida maatten di. En love-ah vaarthaigala mattum illaama, en care-la, en actions-la, en patience-la unakku puriya vaippen. Unna love pannadhu thappu nu nee eppovum feel panna koodadhu.",
      "Nee enna sonnalum un manasula irukkura aasaiya purinjukka try pannuven di. Unakku pudichadha, unakku thevaiyanaadha, un happiness-ku mukkiyama irukkuradha naan kandippa respect pannuven. Ennala un family-ku endha kashtamum vara koodaadhu. Evlo situations vandhaalum adhai thairiyama face panni namma love-ah kaapathikkanum. Love-la kashtapattu oruthar kidaikkuradhu dhaan oru azhagana feeling. Andha maadhiri nee enakku kidaicha oru God's Gift.",
      "Unna naan en ponnu maadhiri paasama paathukanum di. Unakku kashtam varumbodhu un kooda irukkanum, nee santhoshama irukkumbodhu un kooda serndhu sirikkanum. Unakku oru safe-ah, happy-ah irukkura feeling kudukkanum. Yaarukku unna pudikkalanaalum parava illa. Enakku unna eppovume pudikkum. Unna mattum dhaan love pannitu iruppen. Unakku appuram innoru love en life-la kandippa illa. Nee evlo hurt pannalum unna vittu poga enakku manasu varaadhu. Un koodave irukkanum-ngradhu dhaan en aasai.",
      "Un appa unna evlo azhaga paathukkararo, adha vida oru naal unna rani maadhiri paathukanum di, Hassini. Nee en My Princess di. Unakku pudichadhu ellamey unna santhoshama paaka mudinja varaikkum vaangi tharanum nu aasai. ❤️ Unna queen maadhiri treat pannanum, un dreams-ku support pannanum, un smile-ah protect pannanum. En life-la nee irukkuradhukkaaga naan romba happy. Unakku enna pudichirundha en koodave iru. Yaarukkagavum unna vittu kudukka maatten — Forever."
    ],
    closing: "Once again, Happy Birthday my Hassini! ❤️",
    signature: "Forever yours,\nUn Angry Bird 🐦❤️",
    skipButtonText: "SKIP PANNU",
    replayButtonText: "LOVE LOOP 💖",
  },

  celebration: {
    title: "Happy Birthday,",
    recipientHighlight: "En Chellam Dhanushri 👑",
    message: "Varra varusham muzhukka azhagana ninaivugal, aanandha kanneer, niraiverum kanavugal, mudive illaadha anbu unakku kidaikkanum di.",
    signature: "Unakkaga mattum romba anboda senjadhu.",
    replayText: "INDHA MAGIC-AH THIRUMBA PAARU ✦",
  },

  memoriesGallery: {
    heading: "Our Little Memories ❤️",
    subtitle: "Every picture holds a little piece of happiness.",
    photos: [
      {
        id: "mem-1",
        src: "./assets/memories/1000121451.jpg",
        alt: "Dhanushri smiling in her royal navy and fuchsia saree",
        caption: "Memory 01",
      },
      {
        id: "mem-2",
        src: "./assets/memories/1000121446.jpg",
        alt: "Dhanushri portrait outdoors",
        caption: "Memory 02",
      },
      {
        id: "mem-3",
        src: "./assets/memories/1000121447.jpg",
        alt: "Childhood photograph of Dhanushri in a pink dress",
        caption: "Little Dhanushri 🥹❤️",
      },
      {
        id: "mem-4",
        src: "./assets/memories/1000121449.jpg",
        alt: "Dhanushri memory photograph 04",
        caption: "Memory 04",
      },
      {
        id: "mem-5",
        src: "./assets/memories/1000121861.jpg",
        alt: "Dhanushri memory photograph 05",
        caption: "Memory 05",
      },
      {
        id: "mem-6",
        src: "./assets/memories/1000121445.jpg",
        alt: "Dhanushri in a pastel blue traditional outfit",
        caption: "Memory 06",
      },
      {
        id: "mem-7",
        src: "./assets/memories/1000121450.jpg",
        alt: "Dhanushri memory photograph 07",
        caption: "Memory 07",
      },
      {
        id: "mem-8",
        src: "./assets/memories/1000121860.jpg",
        alt: "Dhanushri memory photograph 08",
        caption: "Memory 08",
      },
      {
        id: "mem-9",
        src: "./assets/memories/1000121862.jpg",
        alt: "Dhanushri memory photograph 09",
        caption: "Memory 09",
      },
    ],
  },

  music: {
    defaultAudioPath: "./assets/neeyum-naanum.mp3",
    trackTitle: "Neeyum Naanum ❤️",
    artistName: "Naanum Rowdy Dhaan",
  },

  theme: {
    accentColor: "#E83E91",
    burgundyGlow: "#51233F",
    neonPink: "#F5A6C8",
    gold: "#D8B18C",
  },
};
