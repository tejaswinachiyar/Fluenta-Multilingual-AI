// Santhali Phrase Database — Hindi ↔ Santhali (Ol Chiki / Devanagari / English Translation)
// Unicode block: U+1C50–U+1C7F (Ol Chiki script)

const SANTHALI_PHRASES = {
  greetings: {
    label: "अभिवादन | Greetings",
    icon: "🙏",
    phrases: [
      { hindi: "नमस्ते", olchiki: "ᱡᱚᱦᱟᱨ", devanagari: "जोहार", roman: "Hello / Greetings", audio_hint: "jo-haar" },
      { hindi: "सुप्रभात", olchiki: "ᱡᱚᱦᱟᱨ ᱥᱟᱶᱛᱟ", devanagari: "जोहार साओता", roman: "Good morning", audio_hint: "jo-haar sao-ta" },
      { hindi: "धन्यवाद", olchiki: "ᱥᱮᱴᱮᱧ ᱟᱠᱟᱱ", devanagari: "सेटेञ आकान", roman: "Thank you", audio_hint: "se-teng a-kaan" },
      { hindi: "हाँ", olchiki: "ᱦᱟ", devanagari: "हा", roman: "Yes", audio_hint: "haa" },
      { hindi: "नहीं", olchiki: "ᱵᱟ", devanagari: "बा", roman: "No", audio_hint: "baa" },
      { hindi: "कृपया", olchiki: "ᱟᱵᱚ", devanagari: "अबो", roman: "Please", audio_hint: "a-bo" },
      { hindi: "माफ़ करें", olchiki: "ᱢᱟᱯ ᱮᱢ", devanagari: "माप एम", roman: "Sorry", audio_hint: "maph em" },
      { hindi: "अलविदा", olchiki: "ᱡᱚᱦᱟᱨ ᱜᱮ", devanagari: "जोहार गे", roman: "Goodbye", audio_hint: "jo-haar ge" },
      { hindi: "आप कैसे हैं?", olchiki: "ᱟᱢ ᱠᱮᱴᱮ ᱛᱷᱮ?", devanagari: "आम केटे थे?", roman: "How are you?", audio_hint: "aam ke-te the" },
      { hindi: "मैं ठीक हूँ", olchiki: "ᱤᱧ ᱜᱟᱴᱮ ᱛᱷᱟᱜᱟ", devanagari: "इञ गाटे थागा", roman: "I am fine", audio_hint: "ing ga-te tha-ga" },
      { hindi: "आपका नाम क्या है?", olchiki: "ᱟᱢᱟᱜ ᱱᱟᱢ ᱠᱟᱱᱟ?", devanagari: "आमाग नाम काना?", roman: "What is your name?", audio_hint: "a-maag naam kaa-na" },
      { hindi: "मेरा नाम ... है", olchiki: "ᱤᱧᱟᱜ ᱱᱟᱢ ... ᱠᱟᱱᱟ", devanagari: "इञाग नाम ... काना", roman: "My name is ...", audio_hint: "in-gaag naam kaa-na" },
    ]
  },
  classroom: {
    label: "कक्षा निर्देश | Classroom",
    icon: "🏫",
    phrases: [
      { hindi: "बैठो", olchiki: "ᱵᱮᱥ ᱡᱚᱢ", devanagari: "बेस जोम", roman: "Sit down", audio_hint: "bes jom" },
      { hindi: "खड़े हो जाओ", olchiki: "ᱩᱰᱟᱹ", devanagari: "उड़ा", roman: "Stand up", audio_hint: "u-daa" },
      { hindi: "चुप रहो", olchiki: "ᱪᱩᱯ ᱨᱟᱦᱚ", devanagari: "चुप राहो", roman: "Keep quiet", audio_hint: "chup raa-ho" },
      { hindi: "देखो", olchiki: "ᱫᱤᱥᱟ", devanagari: "दिसा", roman: "Look", audio_hint: "di-sa" },
      { hindi: "सुनो", olchiki: "ᱦᱩᱭ", devanagari: "हुइ", roman: "Listen", audio_hint: "hu-i" },
      { hindi: "पढ़ो", olchiki: "ᱯᱚᱲᱦᱟᱣ", devanagari: "पोड़हाव", roman: "Read", audio_hint: "por-haav" },
      { hindi: "लिखो", olchiki: "ᱞᱤᱠᱷᱚ", devanagari: "लिखो", roman: "Write", audio_hint: "li-kho" },
      { hindi: "दोहराओ", olchiki: "ᱛᱮᱨᱮᱧ", devanagari: "तेरेञ", roman: "Repeat", audio_hint: "te-reng" },
      { hindi: "शाबाश!", olchiki: "ᱥᱟᱵᱟᱥ!", devanagari: "साबास!", roman: "Well done!", audio_hint: "sa-baas" },
      { hindi: "किताब खोलो", olchiki: "ᱯᱩᱛᱷᱤ ᱦᱩᱜᱽ", devanagari: "पुथी हुग्", roman: "Open book", audio_hint: "pu-thi hug" },
      { hindi: "किताब बंद करो", olchiki: "ᱯᱩᱛᱷᱤ ᱵᱚᱱᱫ", devanagari: "पुथी बोन्द", roman: "Close book", audio_hint: "pu-thi bond" },
      { hindi: "यहाँ आओ", olchiki: "ᱤᱴᱟᱶ ᱩᱞ", devanagari: "इटाव उल", roman: "Come here", audio_hint: "i-taav ul" },
      { hindi: "वहाँ जाओ", olchiki: "ᱚᱴᱟᱶ ᱦᱚᱞ", devanagari: "ओटाव होल", roman: "Go there", audio_hint: "o-taav hol" },
      { hindi: "प्रश्न पूछो", olchiki: "ᱢᱟᱦᱟᱸᱛᱤ ᱫᱟᱲ", devanagari: "माहाँती दार", roman: "Ask question", audio_hint: "maa-haan-ti daa-r" },
      { hindi: "ध्यान से सुनो", olchiki: "ᱛᱷᱤᱭᱟᱱ ᱨᱮ ᱦᱩᱭ", devanagari: "थियान रे हुइ", roman: "Listen carefully", audio_hint: "thi-yaan re hu-i" },
      { hindi: "बहुत अच्छा!", olchiki: "ᱵᱟᱦᱟ ᱜᱟᱴᱮ!", devanagari: "बाहा गाटे!", roman: "Very good!", audio_hint: "baa-ha gaa-te" },
    ]
  },
  numbers: {
    label: "संख्याएँ | Numbers",
    icon: "🔢",
    phrases: [
      { hindi: "शून्य (0)", olchiki: "0 — ᱥᱤᱯᱳᱱ", devanagari: "सिफोन", roman: "Zero (0)", audio_hint: "si-fon" },
      { hindi: "एक (1)", olchiki: "1 — ᱢᱤᱫ", devanagari: "मिद", roman: "One (1)", audio_hint: "mid" },
      { hindi: "दो (2)", olchiki: "2 — ᱵᱟᱨ", devanagari: "बार", roman: "Two (2)", audio_hint: "baar" },
      { hindi: "तीन (3)", olchiki: "3 — ᱯᱮ", devanagari: "पे", roman: "Three (3)", audio_hint: "pe" },
      { hindi: "चार (4)", olchiki: "4 — ᱯᱩᱱ", devanagari: "पुन", roman: "Four (4)", audio_hint: "pun" },
      { hindi: "पाँच (5)", olchiki: "5 — ᱢᱚᱬᱮ", devanagari: "मोञे", roman: "Five (5)", audio_hint: "mo-ne" },
      { hindi: "छह (6)", olchiki: "6 — ᱛᱩᱨᱩᱭ", devanagari: "तुरुइ", roman: "Six (6)", audio_hint: "tu-ruy" },
      { hindi: "सात (7)", olchiki: "7 — ᱮᱭᱟᱮ", devanagari: "एयाए", roman: "Seven (7)", audio_hint: "e-yae" },
      { hindi: "आठ (8)", olchiki: "8 — ᱤᱨᱟᱞ", devanagari: "इराल", roman: "Eight (8)", audio_hint: "i-raal" },
      { hindi: "नौ (9)", olchiki: "9 — ᱟᱨᱮ", devanagari: "आरे", roman: "Nine (9)", audio_hint: "aa-re" },
      { hindi: "दस (10)", olchiki: "10 — ᱜᱮᱞ", devanagari: "गेल", roman: "Ten (10)", audio_hint: "gel" },
      { hindi: "बीस (20)", olchiki: "20 — ᱤᱥᱤ", devanagari: "इसि", roman: "Twenty (20)", audio_hint: "i-si" },
      { hindi: "पचास (50)", olchiki: "50 — ᱯᱚᱱᱪᱟᱥ", devanagari: "पोंचास", roman: "Fifty (50)", audio_hint: "pon-chaas" },
      { hindi: "सौ (100)", olchiki: "100 — ᱥᱟᱭ", devanagari: "साइ", roman: "Hundred (100)", audio_hint: "sai" },
    ]
  },
  colors: {
    label: "रंग | Colors",
    icon: "🎨",
    phrases: [
      { hindi: "लाल", olchiki: "ᱟᱨᱟᱜ", devanagari: "आराग", roman: "Red", audio_hint: "aa-raag", color: "#e74c3c" },
      { hindi: "नीला", olchiki: "ᱱᱤᱞ", devanagari: "नील", roman: "Blue", audio_hint: "nil", color: "#2980b9" },
      { hindi: "हरा", olchiki: "ᱦᱟᱹᱨᱤᱭᱟᱹ", devanagari: "हाँरियाँ", roman: "Green", audio_hint: "haa-ri-ya", color: "#27ae60" },
      { hindi: "पीला", olchiki: "ᱯᱤᱞᱟ", devanagari: "पिला", roman: "Yellow", audio_hint: "pi-la", color: "#f1c40f" },
      { hindi: "सफेद", olchiki: "ᱫᱷᱚᱞᱟ", devanagari: "धोला", roman: "White", audio_hint: "dho-la", color: "#ecf0f1" },
      { hindi: "काला", olchiki: "ᱠᱟᱞᱟ", devanagari: "काला", roman: "Black", audio_hint: "kaa-la", color: "#2c3e50" },
      { hindi: "नारंगी", olchiki: "ᱮᱥᱮᱡ", devanagari: "एसेज", roman: "Orange", audio_hint: "e-sej", color: "#e67e22" },
      { hindi: "गुलाबी", olchiki: "ᱜᱩᱞᱟᱵᱤ", devanagari: "गुलाबी", roman: "Pink", audio_hint: "gu-la-bi", color: "#e91e63" },
      { hindi: "बैंगनी", olchiki: "ᱵᱟᱭᱜᱚᱱᱤ", devanagari: "बाइगोनी", roman: "Purple", audio_hint: "bai-go-ni", color: "#9b59b6" },
      { hindi: "भूरा", olchiki: "ᱵᱷᱩᱨᱟ", devanagari: "भुरा", roman: "Brown", audio_hint: "bhu-ra", color: "#8d6e63" },
    ]
  },
  body_parts: {
    label: "शरीर के अंग | Body Parts",
    icon: "🧍",
    phrases: [
      { hindi: "सिर", olchiki: "ᱵᱚᱦᱚ", devanagari: "बोहो", roman: "Head", audio_hint: "bo-ho" },
      { hindi: "आँख", olchiki: "ᱢᱮᱛᱟᱧ", devanagari: "मेतञ", roman: "Eye", audio_hint: "me-tang" },
      { hindi: "कान", olchiki: "ᱞᱩᱛᱩᱨ", devanagari: "लुतुर", roman: "Ear", audio_hint: "lu-tur" },
      { hindi: "नाक", olchiki: "ᱪᱩᱸᱜᱽ", devanagari: "चुँग्", roman: "Nose", audio_hint: "chung" },
      { hindi: "मुँह", olchiki: "ᱢᱩᱪᱟᱫ", devanagari: "मुचाद", roman: "Mouth", audio_hint: "mu-chaad" },
      { hindi: "दाँत", olchiki: "ᱫᱟᱸᱛ", devanagari: "दाँत", roman: "Tooth / Teeth", audio_hint: "daant" },
      { hindi: "हाथ", olchiki: "ᱦᱟᱴᱷᱤ", devanagari: "हाथी", roman: "Hand", audio_hint: "haa-thi" },
      { hindi: "पैर", olchiki: "ᱠᱩᱲᱤ", devanagari: "कुड़ी", roman: "Leg / Foot", audio_hint: "ku-ri" },
      { hindi: "पेट", olchiki: "ᱢᱤᱫᱤ", devanagari: "मिदी", roman: "Stomach", audio_hint: "mi-di" },
      { hindi: "पीठ", olchiki: "ᱯᱤᱴᱷ", devanagari: "पीठ", roman: "Back", audio_hint: "peeth" },
      { hindi: "उँगली", olchiki: "ᱟᱸᱜᱩᱞ", devanagari: "आँगुल", roman: "Finger", audio_hint: "aan-gul" },
      { hindi: "बाल", olchiki: "ᱪᱩᱞ", devanagari: "चुल", roman: "Hair", audio_hint: "chul" },
    ]
  },
  animals: {
    label: "जानवर | Animals",
    icon: "🐄",
    phrases: [
      { hindi: "गाय", olchiki: "ᱜᱟᱭ", devanagari: "गाइ", roman: "Cow", audio_hint: "gaay", emoji: "🐄" },
      { hindi: "बकरी", olchiki: "ᱢᱮᱱᱫ", devanagari: "मेन्द", roman: "Goat", audio_hint: "mend", emoji: "🐐" },
      { hindi: "मुर्गी", olchiki: "ᱠᱩᱠᱩᱲᱟ", devanagari: "कुकुड़ा", roman: "Hen", audio_hint: "ku-ku-ra", emoji: "🐔" },
      { hindi: "हाथी", olchiki: "ᱦᱟᱛᱤ", devanagari: "हातिञ", roman: "Elephant", audio_hint: "haa-ting", emoji: "🐘" },
      { hindi: "बाघ", olchiki: "ᱵᱟᱵᱨᱩ", devanagari: "बाबरु", roman: "Tiger", audio_hint: "baab-ru", emoji: "🐯" },
      { hindi: "मछली", olchiki: "ᱦᱟᱠᱩ", devanagari: "हाकु", roman: "Fish", audio_hint: "haa-ku", emoji: "🐟" },
      { hindi: "पक्षी", olchiki: "ᱪᱤᱲᱤᱭᱟ", devanagari: "चिड़ियाँ", roman: "Bird", audio_hint: "chi-ri-ya", emoji: "🐦" },
      { hindi: "कुत्ता", olchiki: "ᱥᱮᱛᱟ", devanagari: "सेता", roman: "Dog", audio_hint: "se-ta", emoji: "🐕" },
      { hindi: "बिल्ली", olchiki: "ᱵᱤᱞᱟᱭ", devanagari: "बिलाइ", roman: "Cat", audio_hint: "bi-laay", emoji: "🐱" },
      { hindi: "साँप", olchiki: "ᱵᱤᱸᱫ", devanagari: "बिँद", roman: "Snake", audio_hint: "bind", emoji: "🐍" },
      { hindi: "हिरण", olchiki: "ᱦᱩᱲᱤᱧ", devanagari: "हुड़िञ", roman: "Deer", audio_hint: "hu-ring", emoji: "🦌" },
      { hindi: "खरगोश", olchiki: "ᱠᱷᱟᱨᱜᱚᱥ", devanagari: "खारगोस", roman: "Rabbit", audio_hint: "khaar-gas", emoji: "🐇" },
    ]
  },
  family: {
    label: "परिवार | Family",
    icon: "👨‍👩‍👧",
    phrases: [
      { hindi: "माँ", olchiki: "ᱟᱭᱚ", devanagari: "आयो", roman: "Mother", audio_hint: "aa-yo" },
      { hindi: "पिताजी", olchiki: "ᱵᱟᱵᱟ", devanagari: "बाबा", roman: "Father", audio_hint: "baa-ba" },
      { hindi: "भाई", olchiki: "ᱵᱷᱟᱭ", devanagari: "भाई", roman: "Brother", audio_hint: "bhaai" },
      { hindi: "बहन", olchiki: "ᱵᱚᱱᱤ", devanagari: "बोनी", roman: "Sister", audio_hint: "bo-ni" },
      { hindi: "दादा/नाना", olchiki: "ᱦᱟᱯᱟᱢ", devanagari: "हापाम", roman: "Grandfather", audio_hint: "haa-pam" },
      { hindi: "दादी/नानी", olchiki: "ᱦᱚᱯᱚᱱ", devanagari: "होपोन", roman: "Grandmother", audio_hint: "ho-pon" },
      { hindi: "बच्चा", olchiki: "ᱦᱚᱯᱚᱱ", devanagari: "होᱯᱚᱱ", roman: "Child", audio_hint: "ho-pon" },
      { hindi: "परिवार", olchiki: "ᱯᱟᱨᱤᱣᱟᱨ", devanagari: "पारिवार", roman: "Family", audio_hint: "paa-ri-vaar" },
    ]
  },
  school_items: {
    label: "स्कूल की चीज़ें | School Items",
    icon: "📚",
    phrases: [
      { hindi: "किताब", olchiki: "ᱯᱩᱛᱷᱤ", devanagari: "पुथी", roman: "Book", audio_hint: "pu-thi", emoji: "📖" },
      { hindi: "कलम", olchiki: "ᱠᱟᱞᱟᱢ", devanagari: "कालाम", roman: "Pen", audio_hint: "kaa-lam", emoji: "🖊️" },
      { hindi: "पेंसिल", olchiki: "ᱯᱮᱱᱥᱤᱞ", devanagari: "पेन्सिल", roman: "Pencil", audio_hint: "pen-sil", emoji: "✏️" },
      { hindi: "थैला / बस्ता", olchiki: "ᱛᱷᱮᱞᱤ", devanagari: "थेली", roman: "Bag", audio_hint: "the-li", emoji: "🎒" },
      { hindi: "स्कूल", olchiki: "ᱤᱥᱠᱩᱞ", devanagari: "इस्कुल", roman: "School", audio_hint: "is-kul", emoji: "🏫" },
      { hindi: "कक्षा", olchiki: "ᱠᱞᱟᱥ", devanagari: "क्लास", roman: "Classroom", audio_hint: "klaas", emoji: "🏛️" },
      { hindi: "शिक्षक", olchiki: "ᱢᱟᱦᱟᱸᱛᱚ", devanagari: "माहाँतो", roman: "Teacher", audio_hint: "maa-haan-to", emoji: "👩‍🏫" },
      { hindi: "छात्र", olchiki: "ᱪᱮᱞᱮ", devanagari: "चेले", roman: "Student / Pupil", audio_hint: "che-le", emoji: "👦" },
      { hindi: "श्यामपट्ट (बोर्ड)", olchiki: "ᱵᱞᱮᱠᱵᱳᱨᱫ", devanagari: "ब्लेकबोर्द", roman: "Blackboard", audio_hint: "blek-bord", emoji: "📋" },
      { hindi: "चाक", olchiki: "ᱪᱳᱠ", devanagari: "चोक", roman: "Chalk", audio_hint: "chok", emoji: "🖍️" },
    ]
  },
  nature: {
    label: "प्रकृति | Nature",
    icon: "🌿",
    phrases: [
      { hindi: "पानी", olchiki: "ᱫᱟᱜ", devanagari: "दाग", roman: "Water", audio_hint: "daag" },
      { hindi: "आग", olchiki: "ᱥᱮᱸᱜᱮᱞ", devanagari: "सेँगेल", roman: "Fire", audio_hint: "sen-gel" },
      { hindi: "पेड़", olchiki: "ᱫᱟᱨᱮ", devanagari: "दारे", roman: "Tree", audio_hint: "doa-re" },
      { hindi: "फूल", olchiki: "ᱵᱟᱦᱟ", devanagari: "बाहा", roman: "Flower", audio_hint: "baa-ha" },
      { hindi: "फल", olchiki: "ᱯᱷᱚᱞ", devanagari: "फोल", roman: "Fruit", audio_hint: "phol" },
      { hindi: "सूरज", olchiki: "ᱥᱤᱧ", devanagari: "सिञ", roman: "Sun", audio_hint: "sing" },
      { hindi: "चाँद", olchiki: "ᱪᱟᱸᱫ", devanagari: "चाँद", roman: "Moon", audio_hint: "chaand" },
      { hindi: "नदी", olchiki: "ᱫᱟ", devanagari: "दा", roman: "River", audio_hint: "daa" },
      { hindi: "जंगल", olchiki: "ᱵᱤᱨ", devanagari: "बिर", roman: "Forest / Jungle", audio_hint: "bir" },
      { hindi: "पत्थर", olchiki: "ᱵᱳᱝ", devanagari: "बोँग", roman: "Stone", audio_hint: "bong" },
    ]
  },
  praise_encouragement: {
    label: "प्रशंसा | Praise",
    icon: "⭐",
    phrases: [
      { hindi: "बहुत अच्छा!", olchiki: "ᱵᱟᱦᱟ ᱜᱟᱴᱮ!", devanagari: "बाहा गाटे!", roman: "Very good!", audio_hint: "baa-ha gaa-te" },
      { hindi: "शाबाश!", olchiki: "ᱥᱟᱵᱟᱥ!", devanagari: "साबास!", roman: "Well done!", audio_hint: "sa-baas" },
      { hindi: "फिर कोशिश करो", olchiki: "ᱯᱷᱤᱨ ᱠᱚᱥᱤᱥ ᱦᱚᱸ", devanagari: "फिर कोसिस हों", roman: "Try again", audio_hint: "phir ko-sis ho" },
      { hindi: "तुमने बहुत मेहनत की", olchiki: "ᱟᱢ ᱵᱟᱦᱟ ᱠᱟᱢᱤ ᱠᱟᱫᱟ", devanagari: "आम बाहा कामी कादा", roman: "You worked very hard", audio_hint: "aam baa-ha kaa-mi kaa-da" },
      { hindi: "बहुत सुंदर!", olchiki: "ᱵᱟᱦᱟ ᱮ!", devanagari: "बाहा ए!", roman: "Very beautiful!", audio_hint: "baa-ha e" },
      { hindi: "आगे बढ़ो!", olchiki: "ᱟᱜᱟ ᱵᱟᱲᱟᱣ!", devanagari: "आगा बाड़ाव!", roman: "Go ahead / Keep moving!", audio_hint: "aa-ga baa-raav" },
    ]
  }
};

// Translation lookup function
function translateHindiToSanthali(hindiText) {
  const normalized = hindiText.trim().toLowerCase();
  for (const category of Object.values(SANTHALI_PHRASES)) {
    for (const phrase of category.phrases) {
      if (phrase.hindi.toLowerCase() === normalized ||
          phrase.hindi.toLowerCase().includes(normalized) ||
          normalized.includes(phrase.hindi.toLowerCase())) {
        return phrase;
      }
    }
  }
  return null;
}

// Get all phrases as flat array
function getAllPhrases() {
  const all = [];
  for (const [catKey, category] of Object.entries(SANTHALI_PHRASES)) {
    for (const phrase of category.phrases) {
      all.push({ ...phrase, category: catKey, categoryLabel: category.label, categoryIcon: category.icon });
    }
  }
  return all;
}

export { SANTHALI_PHRASES, translateHindiToSanthali, getAllPhrases };
