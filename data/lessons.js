// FLN Lesson Library — NIPUN Bharat / PALASH MTB-MLE Aligned
// Language: Santhali (Ol Chiki) with Hindi support

const LESSONS = [
  {
    id: "lesson-001",
    title_hindi: "परिचय — नमस्ते कहना",
    title_santhali: "ᱯᱟᱨᱤᱪᱚᱭ — ᱡᱚᱦᱟᱨ ᱠᱟᱦᱟᱣᱟ",
    title_roman: "Parichoy — Johar Kahava",
    level: "Balvatika",
    topic: "greetings",
    icon: "🙏",
    duration: "20 min",
    objective_hindi: "बच्चे पारंपरिक सांताली अभिवादन 'जोहार' और बुनियादी परिचय सीखेंगे।",
    objective_santhali: "ᱦᱚᱯᱚᱱ ᱡᱚᱦᱟᱨ ᱟᱨ ᱵᱟᱱᱤᱭᱟᱫᱤ ᱯᱟᱨᱤᱪᱚᱭ ᱥᱤᱠᱷᱤᱵᱮ᱾",
    fln_skill: "Oral Language",
    activities: [
      {
        step: 1,
        hindi: "सभी बच्चों को 'जोहार' कहकर अभिवादन करें।",
        santhali: "ᱥᱟᱵ ᱦᱚᱯᱚᱱᱠᱚ 'ᱡᱚᱦᱟᱨ' ᱞᱮᱠᱟᱛᱮ ᱯᱚᱪᱚᱟᱸᱜ ᱢᱮ᱾",
        type: "teacher_action",
        icon: "👋"
      },
      {
        step: 2,
        hindi: "बच्चों को एक-एक करके अपना नाम बोलने को कहें।",
        santhali: "ᱦᱚᱯᱚᱱᱠᱚ ᱢᱤᱫ ᱢᱤᱫ ᱞᱮᱠᱟᱛᱮ ᱮᱢᱟᱜ ᱱᱟᱢ ᱮᱢ ᱢᱮ᱾",
        type: "student_activity",
        icon: "🗣️"
      },
      {
        step: 3,
        hindi: "कक्षा में 'जोहार' गाना गाएं (पारंपरिक धुन में)।",
        santhali: "ᱠᱞᱟᱥ ᱨᱮ 'ᱡᱚᱦᱟᱨ' ᱯᱟᱨᱵ ᱟᱞᱚᱜ ᱞᱮ᱾",
        type: "group_activity",
        icon: "🎵"
      },
      {
        step: 4,
        hindi: "जोड़ों में: एक-दूसरे का नाम पूछें और जवाब दें।",
        santhali: "ᱡᱚᱲ ᱨᱮ: ᱢᱤᱫᱴᱟᱢ ᱠᱟᱛᱮ ᱢᱤᱫᱴᱟᱢ ᱱᱟᱢ ᱫᱟᱲ ᱮᱢ ᱟᱨ ᱡᱩᱣᱟᱵ ᱮᱢ᱾",
        type: "pair_work",
        icon: "👫"
      }
    ],
    vocabulary: [
      { hindi: "नमस्ते", olchiki: "ᱡᱚᱦᱟᱨ", roman: "Johar" },
      { hindi: "नाम", olchiki: "ᱱᱟᱢ", roman: "Nam" },
      { hindi: "मैं", olchiki: "ᱤᱧ", roman: "Ing" },
      { hindi: "आप", olchiki: "ᱟᱢ", roman: "Am" },
    ],
    assessment: "क्या बच्चा स्वतंत्र रूप से 'जोहार' कहकर किसी का परिचय कर सकता है?"
  },
  {
    id: "lesson-002",
    title_hindi: "गिनती — 1 से 10 तक",
    title_santhali: "ᱢᱤᱫ ᱛᱮ ᱜᱮᱞ ᱫᱷᱟᱵᱤ",
    title_roman: "Mid Te Gel Dhabi",
    level: "Grade 1",
    topic: "numbers",
    icon: "🔢",
    duration: "25 min",
    objective_hindi: "बच्चे 1 से 10 तक की संख्याएं सांताली में पहचानेंगे और बोलेंगे।",
    objective_santhali: "ᱦᱚᱯᱚᱱ ᱢᱤᱫ ᱛᱮ ᱜᱮᱞ ᱫᱷᱟᱵᱤ ᱥᱟᱱᱛᱟᱞᱤ ᱨᱮ ᱪᱤᱱᱦᱟᱸ ᱢᱮ ᱟᱨ ᱮᱢ ᱢᱮ᱾",
    fln_skill: "Numeracy",
    activities: [
      {
        step: 1,
        hindi: "उँगलियों से गिनती दिखाएं — एक-एक करके।",
        santhali: "ᱟᱸᱜᱩᱞ ᱫᱟᱲᱟ ᱫᱷᱟᱵᱤ ᱫᱤᱥᱟ ᱢᱮ — ᱢᱤᱫ ᱢᱤᱫ ᱞᱮᱠᱟᱛᱮ᱾",
        type: "teacher_action",
        icon: "✋"
      },
      {
        step: 2,
        hindi: "बोर्ड पर Ol Chiki संख्याएं लिखें (᱑ ᱒ ᱓...)।",
        santhali: "ᱵᱞᱮᱠᱵᱳᱨᱫ ᱨᱮ ᱚᱞ ᱪᱤᱠᱤ ᱫᱷᱟᱵᱤ ᱞᱤᱠᱷᱚ ᱢᱮ᱾",
        type: "teacher_action",
        icon: "✏️"
      },
      {
        step: 3,
        hindi: "साथ मिलकर गिनती का गाना गाएं।",
        santhali: "ᱥᱟᱶ ᱢᱤᱞᱟᱣ ᱫᱷᱟᱵᱤ ᱟᱞᱚᱜ ᱞᱮ᱾",
        type: "group_activity",
        icon: "🎵"
      },
      {
        step: 4,
        hindi: "पत्थर/बीज गिनें — मित, बार, पे...",
        santhali: "ᱵᱳᱝ/ᱵᱤᱡ ᱫᱷᱟᱵᱤ — ᱢᱤᱫ, ᱵᱟᱨ, ᱯᱮ...",
        type: "hands_on",
        icon: "🪨"
      }
    ],
    vocabulary: [
      { hindi: "एक", olchiki: "ᱢᱤᱫ", roman: "Mid" },
      { hindi: "दो", olchiki: "ᱵᱟᱨ", roman: "Bar" },
      { hindi: "तीन", olchiki: "ᱯᱮ", roman: "Pe" },
      { hindi: "चार", olchiki: "ᱯᱩᱱ", roman: "Pun" },
      { hindi: "पाँच", olchiki: "ᱢᱚᱬᱮ", roman: "Mone" },
      { hindi: "छह", olchiki: "ᱛᱩᱨᱩᱭ", roman: "Turuy" },
      { hindi: "सात", olchiki: "ᱮᱭᱟᱮ", roman: "Eyae" },
      { hindi: "आठ", olchiki: "ᱤᱨᱟᱞ", roman: "Iral" },
      { hindi: "नौ", olchiki: "ᱟᱨᱮ", roman: "Are" },
      { hindi: "दस", olchiki: "ᱜᱮᱞ", roman: "Gel" },
    ],
    assessment: "क्या बच्चा 1–10 की संख्याओं को Ol Chiki में पहचान कर सकता है और उनका नाम बोल सकता है?"
  },
  {
    id: "lesson-003",
    title_hindi: "रंग पहचानो",
    title_santhali: "ᱨᱚᱝ ᱪᱤᱱᱦᱟᱸ ᱢᱮ",
    title_roman: "Rong Chinhang Me",
    level: "Balvatika",
    topic: "colors",
    icon: "🎨",
    duration: "20 min",
    objective_hindi: "बच्चे बुनियादी रंगों को सांताली में पहचानेंगे और नाम लेंगे।",
    objective_santhali: "ᱦᱚᱯᱚᱱ ᱵᱟᱱᱤᱭᱟᱫᱤ ᱨᱚᱝ ᱥᱟᱱᱛᱟᱞᱤ ᱨᱮ ᱪᱤᱱᱦᱟᱸ ᱢᱮ ᱟᱨ ᱱᱟᱢ ᱮᱢ᱾",
    fln_skill: "Oral Language & Concept Development",
    activities: [
      {
        step: 1,
        hindi: "रंगीन कार्ड दिखाएं और सांताली नाम बोलें।",
        santhali: "ᱨᱚᱝ ᱠᱟᱨᱫ ᱫᱤᱥᱟ ᱢᱮ ᱟᱨ ᱥᱟᱱᱛᱟᱞᱤ ᱱᱟᱢ ᱮᱢ᱾",
        type: "teacher_action",
        icon: "🃏"
      },
      {
        step: 2,
        hindi: "प्रकृति में रंग खोजें — 'लाल फूल' / आराग बाहा।",
        santhali: "ᱯᱨᱚᱠᱽᱨᱤᱛᱤ ᱨᱮ ᱨᱚᱝ ᱞᱟᱹᱜᱤᱫ — 'ᱟᱨᱟᱜ ᱵᱟᱦᱟ'᱾",
        type: "outdoor",
        icon: "🌿"
      },
      {
        step: 3,
        hindi: "रंग और वस्तु का मिलान खेल।",
        santhali: "ᱨᱚᱝ ᱟᱨ ᱡᱤᱱᱤᱥ ᱢᱤᱞᱟᱣ ᱠᱷᱮᱞ᱾",
        type: "game",
        icon: "🎮"
      },
      {
        step: 4,
        hindi: "रंग बोलकर क्रेयॉन उठाओ।",
        santhali: "ᱨᱚᱝ ᱮᱢ ᱞᱮᱠᱟᱛᱮ ᱠᱽᱨᱮᱭᱚᱱ ᱩᱴᱟᱹᱣ᱾",
        type: "student_activity",
        icon: "✏️"
      }
    ],
    vocabulary: [
      { hindi: "लाल", olchiki: "ᱟᱨᱟᱜ", roman: "Arag" },
      { hindi: "नीला", olchiki: "ᱱᱤᱞ", roman: "Nil" },
      { hindi: "हरा", olchiki: "ᱦᱟᱹᱨᱤᱭᱟᱹ", roman: "Hariya" },
      { hindi: "पीला", olchiki: "ᱯᱤᱞᱟ", roman: "Pila" },
      { hindi: "सफेद", olchiki: "ᱫᱷᱚᱞᱟ", roman: "Dhola" },
      { hindi: "काला", olchiki: "ᱠᱟᱞᱟ", roman: "Kala" },
    ],
    assessment: "क्या बच्चा 6 बुनियादी रंगों को सांताली में बोल सकता है?"
  },
  {
    id: "lesson-004",
    title_hindi: "मेरा शरीर — अंगों को जानो",
    title_santhali: "ᱤᱧᱟᱜ ᱠᱟᱴᱷᱤ — ᱠᱟᱴᱷᱤ ᱪᱤᱱᱦᱟᱸ ᱢᱮ",
    title_roman: "Ingag Kathi — Kathi Chinhang Me",
    level: "Grade 1",
    topic: "body_parts",
    icon: "🧍",
    duration: "25 min",
    objective_hindi: "बच्चे शरीर के मुख्य अंगों को सांताली में पहचानेंगे।",
    objective_santhali: "ᱦᱚᱯᱚᱱ ᱠᱟᱴᱷᱤ ᱮᱨ ᱢᱩᱠᱷᱭᱚ ᱟᱸᱜᱚ ᱥᱟᱱᱛᱟᱞᱤ ᱨᱮ ᱪᱤᱱᱦᱟᱸ᱾",
    fln_skill: "Oral Language & Vocabulary",
    activities: [
      {
        step: 1,
        hindi: "अपने शरीर को छूते हुए अंगों का नाम बोलें।",
        santhali: "ᱮᱢᱟᱜ ᱠᱟᱴᱷᱤ ᱠᱮ ᱪᱩᱣᱟᱛᱮ ᱟᱸᱜᱚ ᱨᱮᱱ ᱱᱟᱢ ᱮᱢ᱾",
        type: "teacher_action",
        icon: "👆"
      },
      {
        step: 2,
        hindi: "'सिर, कंधे, घुटने, पैर' गाने के Santhali संस्करण में गाएं।",
        santhali: "ᱵᱚᱦᱚ, ᱠᱟᱴᱷᱤ, ᱦᱟᱴᱷᱤ ᱟᱞᱚᱜ ᱥᱟᱱᱛᱟᱞᱤ ᱨᱮ ᱞᱮ᱾",
        type: "song",
        icon: "🎵"
      },
      {
        step: 3,
        hindi: "'साइमन कहता है' खेल — सांताली में।",
        santhali: "ᱥᱟᱭᱢᱚᱱ ᱠᱟᱦᱟᱛᱟᱜ ᱠᱷᱮᱞ — ᱥᱟᱱᱛᱟᱞᱤ ᱨᱮ᱾",
        type: "game",
        icon: "🎮"
      },
      {
        step: 4,
        hindi: "शरीर का चित्र बनाकर अंगों के नाम लिखें।",
        santhali: "ᱠᱟᱴᱷᱤ ᱨᱮᱱ ᱪᱤᱛᱨᱚ ᱫᱚᱲᱟᱣ ᱞᱮᱠᱟᱛᱮ ᱟᱸᱜᱚ ᱱᱟᱢ ᱞᱤᱠᱷᱚ᱾",
        type: "art_activity",
        icon: "✏️"
      }
    ],
    vocabulary: [
      { hindi: "सिर", olchiki: "ᱵᱚᱦᱚ", roman: "Boho" },
      { hindi: "आँख", olchiki: "ᱢᱮᱛᱟᱧ", roman: "Metang" },
      { hindi: "कान", olchiki: "ᱞᱩᱛᱩᱨ", roman: "Lutur" },
      { hindi: "नाक", olchiki: "ᱪᱩᱸᱜᱽ", roman: "Chung" },
      { hindi: "हाथ", olchiki: "ᱦᱟᱴᱷᱤ", roman: "Hathi" },
      { hindi: "पैर", olchiki: "ᱠᱩᱲᱤ", roman: "Kuri" },
    ],
    assessment: "क्या बच्चा शरीर के 6 मुख्य अंगों को सांताली में बोल और पहचान सकता है?"
  },
  {
    id: "lesson-005",
    title_hindi: "जानवरों की दुनिया",
    title_santhali: "ᱡᱤᱣᱠᱩᱨ ᱫᱩᱱᱤᱭᱟᱸ",
    title_roman: "Jivkur Duniya",
    level: "Grade 1",
    topic: "animals",
    icon: "🐄",
    duration: "30 min",
    objective_hindi: "बच्चे आम घरेलू और जंगली जानवरों को सांताली में पहचानेंगे।",
    objective_santhali: "ᱦᱚᱯᱚᱱ ᱜᱮᱨ ᱟᱨ ᱵᱤᱨ ᱨᱮᱱ ᱡᱤᱣᱠᱩᱨ ᱥᱟᱱᱛᱟᱞᱤ ᱨᱮ ᱪᱤᱱᱦᱟᱸ᱾",
    fln_skill: "Vocabulary & Categorization",
    activities: [
      {
        step: 1,
        hindi: "जानवरों की आवाज़ें निकालें — 'गाय — गाइ' (मू करती है)।",
        santhali: "ᱡᱤᱣᱠᱩᱨ ᱨᱮᱱ ᱟᱣᱟᱡ — 'ᱜᱟᱭ ᱠᱟᱞ ᱮᱢᱮ'᱾",
        type: "teacher_action",
        icon: "🔊"
      },
      {
        step: 2,
        hindi: "तस्वीरें दिखाकर सांताली नाम बोलें।",
        santhali: "ᱛᱟᱥᱣᱤᱨ ᱫᱤᱥᱟ ᱢᱮ ᱟᱨ ᱥᱟᱱᱛᱟᱞᱤ ᱱᱟᱢ ᱮᱢ᱾",
        type: "teacher_action",
        icon: "🖼️"
      },
      {
        step: 3,
        hindi: "घरेलू vs जंगली जानवर — वर्गीकरण।",
        santhali: "ᱜᱮᱨ ᱵᱷᱤᱛᱨᱤ ᱵᱟᱢ ᱵᱤᱨ ᱨᱮᱱ ᱡᱤᱣᱠᱩᱨ — ᱵᱟᱨᱜᱤᱠᱚᱨᱚᱱ᱾",
        type: "classification",
        icon: "📊"
      },
      {
        step: 4,
        hindi: "जानवर की कहानी — सांताली में सुनाएं।",
        santhali: "ᱡᱤᱣᱠᱩᱨ ᱨᱮᱱ ᱠᱟᱦᱟᱱᱤ — ᱥᱟᱱᱛᱟᱞᱤ ᱨᱮ᱾",
        type: "storytelling",
        icon: "📖"
      }
    ],
    vocabulary: [
      { hindi: "गाय", olchiki: "ᱜᱟᱭ", roman: "Gay" },
      { hindi: "बकरी", olchiki: "ᱢᱮᱱᱫ", roman: "Mend" },
      { hindi: "हाथी", olchiki: "ᱦᱟᱛᱤ", roman: "Hating" },
      { hindi: "मछली", olchiki: "ᱦᱟᱠᱩ", roman: "Haku" },
      { hindi: "पक्षी", olchiki: "ᱪᱤᱲᱤᱭᱟ", roman: "Chiriya" },
      { hindi: "कुत्ता", olchiki: "ᱥᱮᱛᱟ", roman: "Seta" },
    ],
    assessment: "क्या बच्चा 5 जानवरों को सांताली में नाम दे सकता है और उन्हें वर्गीकृत कर सकता है?"
  },
  {
    id: "lesson-006",
    title_hindi: "मेरा परिवार",
    title_santhali: "ᱤᱧᱟᱜ ᱯᱟᱨᱤᱣᱟᱨ",
    title_roman: "Ingag Parivar",
    level: "Grade 2",
    topic: "family",
    icon: "👨‍👩‍👧",
    duration: "30 min",
    objective_hindi: "बच्चे परिवार के सदस्यों को सांताली में पहचानेंगे और उनके बारे में बोलेंगे।",
    objective_santhali: "ᱦᱚᱯᱚᱱ ᱯᱟᱨᱤᱣᱟᱨ ᱨᱮᱱ ᱮᱡᱚᱜ ᱥᱟᱱᱛᱟᱞᱤ ᱨᱮ ᱪᱤᱱᱦᱟᱸ ᱟᱨ ᱮᱢᱟᱜ ᱵᱟᱵᱫ ᱮᱢ᱾",
    fln_skill: "Oral Language & Social Concepts",
    activities: [
      {
        step: 1,
        hindi: "अपने परिवार का चित्र बनाएं।",
        santhali: "ᱮᱢᱟᱜ ᱯᱟᱨᱤᱣᱟᱨ ᱨᱮᱱ ᱪᱤᱛᱨᱚ ᱫᱚᱲᱟᱣ᱾",
        type: "art_activity",
        icon: "✏️"
      },
      {
        step: 2,
        hindi: "अपने परिवार का परिचय दें — 'मेरी माँ का नाम....'।",
        santhali: "ᱮᱢᱟᱜ ᱯᱟᱨᱤᱣᱟᱨ ᱯᱟᱨᱤᱪᱚᱭ — 'ᱤᱧᱟᱜ ᱟᱭᱚ ᱱᱟᱢ....'᱾",
        type: "student_activity",
        icon: "🗣️"
      },
      {
        step: 3,
        hindi: "पारंपरिक सांताली परिवार गाथा (Kahani) सुनाएं।",
        santhali: "ᱯᱟᱨᱛᱚᱢᱯᱟᱨᱤᱠ ᱥᱟᱱᱛᱟᱞᱤ ᱯᱟᱨᱤᱣᱟᱨ ᱠᱟᱦᱟᱱᱤ ᱮᱢ᱾",
        type: "storytelling",
        icon: "📖"
      }
    ],
    vocabulary: [
      { hindi: "माँ", olchiki: "ᱟᱭᱚ", roman: "Ayo" },
      { hindi: "पिताजी", olchiki: "ᱵᱟᱵᱟ", roman: "Baba" },
      { hindi: "भाई", olchiki: "ᱵᱷᱟᱭ", roman: "Bhai" },
      { hindi: "बहन", olchiki: "ᱵᱚᱱᱤ", roman: "Boni" },
      { hindi: "दादा", olchiki: "ᱦᱟᱯᱟᱢ", roman: "Hapam" },
    ],
    assessment: "क्या बच्चा अपने 5 परिवार के सदस्यों को सांताली में पहचान और बोल सकता है?"
  },
];

export { LESSONS };
