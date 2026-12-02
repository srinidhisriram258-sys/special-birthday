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
    badge: "A SPECIAL SURPRISE FOR YOU ✧",
    headline: "A Little Magic For",
    subheadline: "Someone Truly Unforgettable",
    description: "Some people illuminate ordinary days into extraordinary moments. Today, the entire universe gathers to celebrate you.",
    enterButtonText: "ENTER YOUR SURPRISE ✦",
    footerText: "CRAFTED WITH ENDLESS LOVE & ADMIRATION",
  },

  countdown: {
    badge: "COUNTING DOWN THE SECONDS",
    title: "The Magic Of Your Special Day",
    subtitle: "Every second brings us closer to your birthday celebration.",
    note: "Stay here until midnight — magical surprises await you 💖",
    celebrationHeadline: "It's Finally Your Special Day! 🎉",
    celebrationSubtitle: "The wait is over! Today belongs completely to you. Let's begin the celebration!",
  },

  welcome: {
    greeting: "Happy Birthday,",
    highlightWord: "Dhanushri! ❤️",
    messageLines: [
      "Today is not just another calendar day,",
      "It is the day my most favourite person was born.",
      "Thank you for filling everyday life with smiles, laughter,",
      "and unforgettable moments that I cherish forever."
    ],
    closingLine: "May this day be as radiant and lovely as you are, Hassini. 💖",
    continueButtonText: "DISCOVER YOUR MEMORIES 🦋",
  },

  memoryGarden: {
    title: "Memory Garden",
    badge: "CATCH THE BUTTERFLIES 🦋",
    instructionText: "Glowing butterflies are fluttering in your sky, Angry Bird 🐦. Catch them to unlock your secret memories!",
    unlockedButtonText: "I LOVE YOU 💖",
    messages: [
      {
        id: 1,
        text: "Some memories become special, simply because they are made with someone truly special.",
        emoji: "💖",
      },
      {
        id: 2,
        text: "Every little moment spent talking and laughing with you became my favorite chapter.",
        emoji: "🦋",
      },
      {
        id: 3,
        text: "Life feels so much warmer and brighter whenever your smile crosses my mind.",
        emoji: "✨",
      },
      {
        id: 4,
        text: "Among all the people in the world, having you in my life is my sweetest blessing.",
        emoji: "🌸",
      },
      {
        id: 5,
        text: "If I could relive any moment again, I would choose every second spent with you.",
        emoji: "💫",
      },
    ],
  },

  interactiveSurprise: {
    question: "Will you stay by my side forever? 💍 💖",
    yesButtonText: "Yes, Forever! 💖",
    noButtonText: "No 😏",
    evasiveResponses: [
      "Hehe, Nope! 😜",
      "Think again! 😉",
      "Are you sure? 🥺",
      "Nice try catching me! 🏃‍♀️",
      "You can't escape! 💖",
      "Only YES is an option! 🥰",
    ],
    successTitle: "Yay! Congratulations! 🎉",
    successSubtitle: "You just made my entire world brighter. You win my heart forever! 💖",
    successSticker: "./assets/sticker_bears.jpg",
    proceedToQuizButtonText: "TAKE OUR LOVE QUIZ 💌",
  },

  quiz: {
    title: "Love & Friendship Quiz 💖",
    subtitle: "Let's see how well our hearts and memories connect!",
    correctHeading: "Correct da! 💖",
    wrongHeading: "Aiyoo! Thappu da! 😂",
    perfectScoreTitle: "Angry Bird, nee dhaan indha quiz-oda Queen! 👑❤️",
    perfectScoreMessage: "8/8! Every single answer is pure perfection, just like you!",
    imperfectScoreTitle: "Almost there, Angry Bird! 💖",
    imperfectScoreMessage: "Cute try! Want to try again for a full 8/8 royal crown?",
    retryButtonText: "Try Again 🔄",
    questions: [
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
    finishButtonText: "OPEN YOUR PHOTO MEMORIES 📸",
  },

  gallery: {
    title: "Moments Captured In Time",
    subtitle: "Every picture holds a little piece of happiness.",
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
    title: "A Surprise For You",
    subtitle: "Some gifts are wrapped in paper, but the deepest ones come straight from the heart.",
    clickToOpenPrompt: "TAP THE 3D GIFT BOX TO UNWRAP 🎁",
    modalTitle: "You Are The Real Gift! ✦",
    modalMessage: "Having you in my life is the sweetest gift the universe could ever bestow. May your life always overflow with happiness, peace, and dreams fulfilled!",
    stickerUrl: "./assets/sticker_jar.jpg",
    continueButtonText: "READ YOUR SPECIAL LETTER 💌",
  },

  letter: {
    jarTitle: "A Secret Letter For You...",
    jarPrompt: "Tap the magical memory jar to open your letter 💖",
    salutation: "Dear Dhanushri,",
    paragraphs: [
      "Today is your special day, but somehow I feel like I am the lucky one because I got to know someone as truly extraordinary, kind-hearted, and radiant as you.",
      "Every conversation we have shared, every burst of laughter we couldn't hold back, and every quiet moment of comfort has enriched my world in ways words can barely describe.",
      "You have an effortless way of bringing warmth wherever you go. Your kindness inspires me, your perspective lifts me, and your presence is a blessing I will always cherish.",
      "On this birthday, I wish you endless happiness, courageous adventures, radiant health, and the fulfillment of every wish your heart holds dear.",
      "No matter where the roads of life lead, remember that you are deeply loved, admired, and celebrated today and on all the days ahead."
    ],
    closing: "Happy Birthday, Hassini, with all my love and heart.",
    signature: "Forever & Always ♡",
    skipButtonText: "SKIP ANIMATION",
    replayButtonText: "LOVE LOOP 💖",
  },

  celebration: {
    title: "Happy Birthday,",
    recipientHighlight: "Dhanushri 👑",
    message: "May the year ahead be filled with sparkling memories, joyful tears, blooming dreams, and boundless love.",
    signature: "Crafted with endless affection, just for you.",
    replayText: "EXPERIENCE THE MAGIC AGAIN ✦",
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
