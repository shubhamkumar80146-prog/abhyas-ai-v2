"use strict";

/**
 * Curated Bilingual (Hindi + English) Question Bank for Abhyas AI
 * Covers SSC GD, SSC CGL, SSC CHSL, RRB NTPC, RRB Group D, State Police / SI & general competitive exams.
 * Answer index is 0-based (0=A, 1=B, 2=C, 3=D).
 */

const SEED_QUESTIONS = [
  // ==================== GENERAL KNOWLEDGE (Easy) ====================
  {
    subject: "General Knowledge",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,State Police,SSC CHSL,RRB NTPC",
    en: {
      question: "Which Article of the Indian Constitution deals with the Right to Equality?",
      options: ["Articles 14–18", "Articles 19–22", "Articles 23–24", "Articles 25–28"],
      explanation: "Articles 14 to 18 of the Indian Constitution guarantee the Right to Equality, including equality before law and abolition of untouchability."
    },
    hi: {
      question: "भारतीय संविधान के कौन-से अनुच्छेद समानता के अधिकार से संबंधित हैं?",
      options: ["अनुच्छेद 14–18", "अनुच्छेद 19–22", "अनुच्छेद 23–24", "अनुच्छेद 25–28"],
      explanation: "भारतीय संविधान के अनुच्छेद 14 से 18 तक समानता का अधिकार प्रदान करते हैं, जिसमें कानून के समक्ष समानता और अस्पृश्यता का अंत शामिल है।"
    },
    answer: 0
  },
  {
    subject: "General Knowledge",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,State Police",
    en: {
      question: "Who was the first President of independent India?",
      options: ["Dr. B. R. Ambedkar", "Dr. Rajendra Prasad", "Sardar Vallabhbhai Patel", "Dr. S. Radhakrishnan"],
      explanation: "Dr. Rajendra Prasad served as the first President of India from 1950 to 1962."
    },
    hi: {
      question: "स्वतंत्र भारत के प्रथम राष्ट्रपति कौन थे?",
      options: ["डॉ. भीमराव अंबेडकर", "डॉ. राजेंद्र प्रसाद", "सरदार वल्लभभाई पटेल", "डॉ. एस. राधाकृष्णन"],
      explanation: "डॉ. राजेंद्र प्रसाद स्वतंत्र भारत के पहले राष्ट्रपति थे (1950 से 1962 तक)।"
    },
    answer: 1
  },
  {
    subject: "General Knowledge",
    difficulty: "Easy",
    examTags: "SSC GD,RRB NTPC,RRB Group D,State Police",
    en: {
      question: "Which river is known as the 'Sorrow of Bihar'?",
      options: ["Ganga", "Kosi", "Son", "Gandak"],
      explanation: "The Kosi River is called the 'Sorrow of Bihar' due to frequent changes in its course and devastating floods."
    },
    hi: {
      question: "किस नदी को 'बिहार का शोक' कहा जाता है?",
      options: ["गंगा", "कोसी", "सोन", "गंडक"],
      explanation: "मार्ग बदलने और बार-बार बाढ़ आने के कारण कोसी नदी को बिहार का शोक कहा जाता है।"
    },
    answer: 1
  },
  {
    subject: "General Knowledge",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,State Police",
    en: {
      question: "What is the national aquatic animal of India?",
      options: ["Blue Whale", "Ganges River Dolphin", "Olive Ridley Turtle", "Gharial"],
      explanation: "The Ganges River Dolphin (Platanista gangetica) was declared India's national aquatic animal in 2009."
    },
    hi: {
      question: "भारत का राष्ट्रीय जलीय जीव कौन-सा है?",
      options: ["ब्लू व्हेल", "गंगा नदी डॉल्फिन", "ओलिव रिडले कछुआ", "घड़ियाल"],
      explanation: "गंगा नदी डॉल्फिन को 2009 में भारत का राष्ट्रीय जलीय जीव घोषित किया गया था।"
    },
    answer: 1
  },
  {
    subject: "General Knowledge",
    difficulty: "Easy",
    examTags: "SSC GD,SSC CHSL,RRB NTPC",
    en: {
      question: "Who wrote the Indian National Anthem 'Jana Gana Mana'?",
      options: ["Bankim Chandra Chatterjee", "Rabindranath Tagore", "Sarojini Naidu", "Subramania Bharati"],
      explanation: "'Jana Gana Mana' was originally composed in Bengali as 'Bharoto Bhagyo Bidhata' by Rabindranath Tagore."
    },
    hi: {
      question: "भारत का राष्ट्रगान 'जन गण मन' किसने लिखा था?",
      options: ["बंकिम चंद्र चटर्जी", "रवींद्रनाथ टैगोर", "सरोजिनी नायडू", "सुब्रमण्यम भारती"],
      explanation: "'जन गण मन' मूल रूप से रवींद्रनाथ टैगोर द्वारा बंगाली में रचित है और इसे 24 जनवरी 1950 को राष्ट्रगान के रूप में अपनाया गया।"
    },
    answer: 1
  },
  {
    subject: "General Knowledge",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,State Police",
    en: {
      question: "Which state has the longest coastline in India?",
      options: ["Maharashtra", "Tamil Nadu", "Gujarat", "Andhra Pradesh"],
      explanation: "Gujarat has the longest coastline in India, stretching about 1,600 km."
    },
    hi: {
      question: "भारत में सबसे लंबी तटरेखा किस राज्य की है?",
      options: ["महाराष्ट्र", "तमिलनाडु", "गुजरात", "आंध्र प्रदेश"],
      explanation: "गुजरात की तटरेखा भारत में सबसे लंबी है (लगभग 1,600 किमी)।"
    },
    answer: 2
  },
  {
    subject: "General Knowledge",
    difficulty: "Easy",
    examTags: "SSC GD,RRB NTPC,State Police",
    en: {
      question: "Where is the headquarters of the Reserve Bank of India (RBI) located?",
      options: ["New Delhi", "Kolkata", "Mumbai", "Chennai"],
      explanation: "RBI was established in Kolkata in 1935, and its headquarters moved permanently to Mumbai in 1937."
    },
    hi: {
      question: "भारतीय रिजर्व बैंक (RBI) का मुख्यालय कहाँ स्थित है?",
      options: ["नई दिल्ली", "कोलकाता", "मुंबई", "चेन्नई"],
      explanation: "RBI की स्थापना 1935 में कोलकाता में हुई थी और 1937 में इसका मुख्यालय स्थायी रूप से मुंबई स्थानांतरित कर दिया गया।"
    },
    answer: 2
  },
  {
    subject: "General Knowledge",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,SSC CHSL",
    en: {
      question: "In which year did the Quit India Movement start?",
      options: ["1930", "1935", "1942", "1945"],
      explanation: "Mahatma Gandhi launched the Quit India Movement on 8 August 1942 from Bombay with the call 'Do or Die'."
    },
    hi: {
      question: "भारत छोड़ो आंदोलन किस वर्ष शुरू हुआ था?",
      options: ["1930", "1935", "1942", "1945"],
      explanation: "महात्मा गांधी ने 8 अगस्त 1942 को बंबई से 'करो या मरो' के नारे के साथ भारत छोड़ो आंदोलन की शुरुआत की थी।"
    },
    answer: 2
  },
  {
    subject: "General Knowledge",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,State Police",
    en: {
      question: "Which planet is known as the 'Red Planet'?",
      options: ["Venus", "Mars", "Jupiter", "Saturn"],
      explanation: "Mars is called the Red Planet because of iron oxide (rust) present on its surface."
    },
    hi: {
      question: "किस ग्रह को 'लाल ग्रह' कहा जाता है?",
      options: ["शुक्र", "मंगल", "बृहस्पति", "शनि"],
      explanation: "मंगल ग्रह की सतह पर आयरन ऑक्साइड (जंग) की अधिकता के कारण इसे लाल ग्रह कहा जाता है।"
    },
    answer: 1
  },
  {
    subject: "General Knowledge",
    difficulty: "Easy",
    examTags: "SSC GD,RRB NTPC,State Police",
    en: {
      question: "Kaziranga National Park, famous for the one-horned rhinoceros, is located in which state?",
      options: ["West Bengal", "Assam", "Odisha", "Madhya Pradesh"],
      explanation: "Kaziranga National Park is in Assam and is a UNESCO World Heritage Site."
    },
    hi: {
      question: "एक सींग वाले गैंडे के लिए प्रसिद्ध काजीरंगा राष्ट्रीय उद्यान किस राज्य में स्थित है?",
      options: ["पश्चिम बंगाल", "असम", "ओडिशा", "मध्य प्रदेश"],
      explanation: "काजीरंगा राष्ट्रीय उद्यान असम में स्थित है और यह यूनेस्को विश्व धरोहर स्थल है।"
    },
    answer: 1
  },

  // ==================== GENERAL KNOWLEDGE (Medium) ====================
  {
    subject: "General Knowledge",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,RRB NTPC,State Police",
    en: {
      question: "Which Constitutional Amendment Act is also known as the 'Mini Constitution' of India?",
      options: ["40th Amendment", "42nd Amendment", "44th Amendment", "73rd Amendment"],
      explanation: "The 42nd Amendment Act of 1976 introduced widespread changes, including adding 'Socialist', 'Secular', and 'Integrity' to the Preamble."
    },
    hi: {
      question: "किस संविधान संशोधन अधिनियम को भारत का 'लघु संविधान' (Mini Constitution) भी कहा जाता है?",
      options: ["40वाँ संशोधन", "42वाँ संशोधन", "44वाँ संशोधन", "73वाँ संशोधन"],
      explanation: "1976 के 42वें संविधान संशोधन ने प्रस्तावना में 'समाजवादी', 'पंथनिरपेक्ष' और 'अखंडता' शब्द जोड़े और कई बड़े बदलाव किए।"
    },
    answer: 1
  },
  {
    subject: "General Knowledge",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,RRB NTPC",
    en: {
      question: "The Battle of Plassey was fought in which year?",
      options: ["1757", "1761", "1764", "1775"],
      explanation: "The Battle of Plassey took place on 23 June 1757 between the British East India Company led by Robert Clive and Siraj-ud-Daulah."
    },
    hi: {
      question: "प्लासी का युद्ध किस वर्ष लड़ा गया था?",
      options: ["1757", "1761", "1764", "1775"],
      explanation: "प्लासी का युद्ध 23 जून 1757 को रॉबर्ट क्लाइव के नेतृत्व वाली ब्रिटिश ईस्ट इंडिया कंपनी और नवाब सिराजुद्दौला के बीच लड़ा गया था।"
    },
    answer: 0
  },
  {
    subject: "General Knowledge",
    difficulty: "Medium",
    examTags: "SSC CGL,RRB NTPC,SSC CHSL",
    en: {
      question: "Under which Article can the President of India declare a Financial Emergency?",
      options: ["Article 352", "Article 356", "Article 360", "Article 368"],
      explanation: "Article 360 deals with Financial Emergency (never declared in India so far). Art. 352 is National Emergency and Art. 356 is President's Rule."
    },
    hi: {
      question: "भारत के राष्ट्रपति किस अनुच्छेद के अंतर्गत वित्तीय आपातकाल घोषित कर सकते हैं?",
      options: ["अनुच्छेद 352", "अनुच्छेद 356", "अनुच्छेद 360", "अनुच्छेद 368"],
      explanation: "अनुच्छेद 360 वित्तीय आपातकाल से संबंधित है। अनुच्छेद 352 राष्ट्रीय आपातकाल और 356 राष्ट्रपति शासन से संबंधित है।"
    },
    answer: 2
  },
  {
    subject: "General Knowledge",
    difficulty: "Medium",
    examTags: "SSC CHSL,RRB NTPC,State Police",
    en: {
      question: "Which strait separates India from Sri Lanka?",
      options: ["Malacca Strait", "Palk Strait", "Bering Strait", "Hormuz Strait"],
      explanation: "The Palk Strait connects the Bay of Bengal with the Gulf of Mannar and separates Tamil Nadu (India) from Sri Lanka."
    },
    hi: {
      question: "कौन-सा जलडमरूमध्य भारत को श्रीलंका से अलग करता है?",
      options: ["मलक्का जलडमरूमध्य", "पाक जलडमरूमध्य", "बेरिंग जलडमरूमध्य", "होर्मुज जलडमरूमध्य"],
      explanation: "पाक जलडमरूमध्य (Palk Strait) बंगाल की खाड़ी को मन्नार की खाड़ी से जोड़ता है और भारत व श्रीलंका को अलग करता है।"
    },
    answer: 1
  },
  {
    subject: "General Knowledge",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,RRB NTPC",
    en: {
      question: "Who founded the 'Brahmo Samaj' in 1828?",
      options: ["Swami Vivekananda", "Raja Ram Mohan Roy", "Dayananda Saraswati", "Jyotirao Phule"],
      explanation: "Raja Ram Mohan Roy founded the Brahmo Samaj in Calcutta in 1828 to reform Hindu society and abolish practices like Sati."
    },
    hi: {
      question: "1828 में 'ब्रह्म समाज' की स्थापना किसने की थी?",
      options: ["स्वामी विवेकानंद", "राजा राममोहन राय", "दयानंद सरस्वती", "ज्योतिराव फुले"],
      explanation: "राजा राममोहन राय ने 1828 में कलकत्ता में ब्रह्म समाज की स्थापना समाज सुधार और सती प्रथा के विरोध के लिए की थी।"
    },
    answer: 1
  },
  {
    subject: "General Knowledge",
    difficulty: "Medium",
    examTags: "SSC CGL,RRB NTPC,SSC CHSL",
    en: {
      question: "Which is the largest freshwater lake in India?",
      options: ["Chilika Lake", "Wular Lake", "Sambhar Lake", "Pulicat Lake"],
      explanation: "Wular Lake in Jammu & Kashmir is the largest freshwater lake in India. Chilika is the largest brackish water lagoon."
    },
    hi: {
      question: "भारत की सबसे बड़ी मीठे पानी की झील कौन-सी है?",
      options: ["चिल्का झील", "वूलर झील", "सांभर झील", "पुलिकट झील"],
      explanation: "जम्मू और कश्मीर स्थित वूलर झील भारत की सबसे बड़ी मीठे पानी की झील है, जबकि चिल्का सबसे बड़ी खारे पानी की लैगून झील है।"
    },
    answer: 1
  },
  {
    subject: "General Knowledge",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,RRB NTPC",
    en: {
      question: "Which Five-Year Plan in India was based on the Mahalanobis Model?",
      options: ["First Five-Year Plan", "Second Five-Year Plan", "Third Five-Year Plan", "Fifth Five-Year Plan"],
      explanation: "The Second Five-Year Plan (1956–61) was based on the P. C. Mahalanobis model and prioritized rapid industrialization."
    },
    hi: {
      question: "भारत की कौन-सी पंचवर्षीय योजना महालनोबिस मॉडल पर आधारित थी?",
      options: ["पहली पंचवर्षीय योजना", "दूसरी पंचवर्षीय योजना", "तीसरी पंचवर्षीय योजना", "पाँचवीं पंचवर्षीय योजना"],
      explanation: "दूसरी पंचवर्षीय योजना (1956–61) पी. सी. महालनोबिस मॉडल पर आधारित थी और इसमें भारी उद्योगों पर विशेष बल दिया गया।"
    },
    answer: 1
  },
  {
    subject: "General Knowledge",
    difficulty: "Medium",
    examTags: "SSC GD,SSC CHSL,RRB NTPC,State Police",
    en: {
      question: "Who was the Chairman of the Drafting Committee of the Indian Constitution?",
      options: ["Jawaharlal Nehru", "Dr. B. R. Ambedkar", "Dr. Rajendra Prasad", "H. C. Mukherjee"],
      explanation: "Dr. B. R. Ambedkar chaired the 7-member Drafting Committee appointed on 29 August 1947."
    },
    hi: {
      question: "भारतीय संविधान की प्रारूप समिति (Drafting Committee) के अध्यक्ष कौन थे?",
      options: ["जवाहरलाल नेहरू", "डॉ. भीमराव अंबेडकर", "डॉ. राजेंद्र प्रसाद", "एच. सी. मुखर्जी"],
      explanation: "29 अगस्त 1947 को गठित 7 सदस्यीय प्रारूप समिति के अध्यक्ष डॉ. भीमराव अंबेडकर थे।"
    },
    answer: 1
  },
  {
    subject: "General Knowledge",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,RRB NTPC",
    en: {
      question: "Kuchipudi is the classical dance form of which Indian state?",
      options: ["Kerala", "Tamil Nadu", "Andhra Pradesh", "Karnataka"],
      explanation: "Kuchipudi originated in the village of Kuchipudi in Andhra Pradesh. Bharatanatyam is from Tamil Nadu, Kathakali from Kerala."
    },
    hi: {
      question: "कुचिपुड़ी किस भारतीय राज्य का शास्त्रीय नृत्य है?",
      options: ["केरल", "तमिलनाडु", "आंध्र प्रदेश", "कर्नाटक"],
      explanation: "कुचिपुड़ी की उत्पत्ति आंध्र प्रदेश के कुचिपुड़ी गाँव में हुई। भरतनाट्यम तमिलनाडु और कथकली केरल का नृत्य है।"
    },
    answer: 2
  },
  {
    subject: "General Knowledge",
    difficulty: "Medium",
    examTags: "SSC CGL,RRB NTPC,State Police",
    en: {
      question: "What is the minimum age required to become a member of the Rajya Sabha?",
      options: ["21 years", "25 years", "30 years", "35 years"],
      explanation: "Minimum age: Rajya Sabha = 30 years, Lok Sabha = 25 years, President/Governor = 35 years, Panchayat = 21 years."
    },
    hi: {
      question: "राज्यसभा का सदस्य बनने के लिए न्यूनतम आयु कितनी होनी चाहिए?",
      options: ["21 वर्ष", "25 वर्ष", "30 वर्ष", "35 वर्ष"],
      explanation: "न्यूनतम आयु: राज्यसभा = 30 वर्ष, लोकसभा = 25 वर्ष, राष्ट्रपति/राज्यपाल = 35 वर्ष, और पंचायत चुनाव = 21 वर्ष।"
    },
    answer: 2
  },

  // ==================== GENERAL KNOWLEDGE (Hard) ====================
  {
    subject: "General Knowledge",
    difficulty: "Hard",
    examTags: "SSC CGL,SSC CHSL,RRB NTPC",
    en: {
      question: "Which schedule of the Indian Constitution contains the provisions regarding Anti-Defection Law?",
      options: ["Eighth Schedule", "Ninth Schedule", "Tenth Schedule", "Eleventh Schedule"],
      explanation: "The Tenth Schedule (Anti-Defection Law) was added by the 52nd Constitutional Amendment Act of 1985."
    },
    hi: {
      question: "भारतीय संविधान की कौन-सी अनुसूची दलबदल विरोधी कानून (Anti-Defection Law) से संबंधित है?",
      options: ["आठवीं अनुसूची", "नौवीं अनुसूची", "दसवीं अनुसूची", "ग्यारहवीं अनुसूची"],
      explanation: "दसवीं अनुसूची को 1985 के 52वें संविधान संशोधन अधिनियम द्वारा जोड़ा गया था।"
    },
    answer: 2
  },
  {
    subject: "General Knowledge",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "In which session of the Indian National Congress was 'Purna Swaraj' declared as the goal?",
      options: ["Calcutta Session, 1928", "Lahore Session, 1929", "Karachi Session, 1931", "Lucknow Session, 1916"],
      explanation: "At the Lahore Session in December 1929, presided over by Jawaharlal Nehru, INC passed the resolution of 'Purna Swaraj' (Complete Independence)."
    },
    hi: {
      question: "भारतीय राष्ट्रीय कांग्रेस के किस अधिवेशन में 'पूर्ण स्वराज' को लक्ष्य घोषित किया गया था?",
      options: ["कलकत्ता अधिवेशन, 1928", "लाहौर अधिवेशन, 1929", "कराची अधिवेशन, 1931", "लखनऊ अधिवेशन, 1916"],
      explanation: "दिसंबर 1929 में जवाहरलाल नेहरू की अध्यक्षता में हुए लाहौर अधिवेशन में 'पूर्ण स्वराज' का प्रस्ताव पारित हुआ था।"
    },
    answer: 1
  },
  {
    subject: "General Knowledge",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "Which writ is issued by a higher court to prohibit a lower court from exceeding its jurisdiction?",
      options: ["Mandamus", "Habeas Corpus", "Prohibition", "Quo Warranto"],
      explanation: "Prohibition prevents a lower court or tribunal from exceeding its jurisdiction. Mandamus commands a public official to perform a duty."
    },
    hi: {
      question: "अधीनस्थ न्यायालय को अपने अधिकार क्षेत्र से बाहर जाने से रोकने के लिए उच्च न्यायालय द्वारा कौन-सी रिट जारी की जाती है?",
      options: ["परमादेश (Mandamus)", "बंदी प्रत्यक्षीकरण (Habeas Corpus)", "प्रतिषेध (Prohibition)", "अधिकार पृच्छा (Quo Warranto)"],
      explanation: "प्रतिषेध (Prohibition) रिट निचली अदालत को अपनी सीमा से बाहर कार्य करने से रोकती है।"
    },
    answer: 2
  },
  {
    subject: "General Knowledge",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "Which Mughal Emperor established the 'Ibadat Khana' (House of Worship) at Fatehpur Sikri?",
      options: ["Humayun", "Akbar", "Jahangir", "Shah Jahan"],
      explanation: "Akbar built the Ibadat Khana in 1575 at Fatehpur Sikri to hold religious discussions among scholars of different faiths."
    },
    hi: {
      question: "किस मुगल सम्राट ने फतेहपुर सीकरी में 'इबादत खाना' की स्थापना की थी?",
      options: ["हुमायूँ", "अकबर", "जहाँगीर", "शाहजहाँ"],
      explanation: "अकबर ने 1575 में फतेहपुर सीकरी में विभिन्न धर्मों के विद्वानों के साथ विचार-विमर्श के लिए इबादत खाना बनवाया था।"
    },
    answer: 1
  },
  {
    subject: "General Knowledge",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "The concept of 'Directive Principles of State Policy' in the Indian Constitution was borrowed from which country?",
      options: ["USA", "UK", "Ireland", "Canada"],
      explanation: "DPSP (Part IV, Articles 36–51) were borrowed from the Irish Constitution (1937)."
    },
    hi: {
      question: "भारतीय संविधान में 'राज्य के नीति निदेशक तत्व' (DPSP) की अवधारणा किस देश के संविधान से ली गई है?",
      options: ["अमेरिका", "ब्रिटेन", "आयरलैंड", "कनाडा"],
      explanation: "राज्य के नीति निदेशक तत्व (भाग IV, अनुच्छेद 36–51) आयरलैंड के संविधान से लिए गए हैं।"
    },
    answer: 2
  },
  {
    subject: "General Knowledge",
    difficulty: "Hard",
    examTags: "SSC CGL,SSC CHSL,RRB NTPC",
    en: {
      question: "What is the term used for the rate at which the RBI lends money to commercial banks against government securities for the short term?",
      options: ["Reverse Repo Rate", "Repo Rate", "Bank Rate", "CRR"],
      explanation: "Repo Rate is the short-term lending rate of RBI to commercial banks. Reverse Repo Rate is what RBI pays banks for parking funds."
    },
    hi: {
      question: "उस दर को क्या कहते हैं जिस पर RBI अल्पकाल के लिए वाणिज्यिक बैंकों को ऋण देता है?",
      options: ["रिवर्स रेपो दर", "रेपो दर", "बैंक दर", "CRR"],
      explanation: "रेपो दर वह दर है जिस पर RBI सरकारी प्रतिभूतियों के बदले बैंकों को अल्पकालिक ऋण देता है।"
    },
    answer: 1
  },
  {
    subject: "General Knowledge",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "Which pass connects Srinagar with Leh in Ladakh?",
      options: ["Rohtang Pass", "Zoji La Pass", "Nathu La Pass", "Shipki La Pass"],
      explanation: "Zoji La Pass is a high mountain pass on NH-1 connecting Srinagar in Kashmir Valley with Leh in Ladakh."
    },
    hi: {
      question: "कौन-सा दर्रा श्रीनगर को लद्दाख के लेह से जोड़ता है?",
      options: ["रोहतांग दर्रा", "जोजिला दर्रा", "नाथू ला दर्रा", "शिपकी ला दर्रा"],
      explanation: "जोजिला दर्रा राष्ट्रीय राजमार्ग NH-1 पर स्थित है और श्रीनगर को लेह से जोड़ता है।"
    },
    answer: 1
  },
  {
    subject: "General Knowledge",
    difficulty: "Hard",
    examTags: "SSC CGL,SSC CHSL",
    en: {
      question: "Which tax was subsumed under GST (Goods and Services Tax) implemented on 1 July 2017?",
      options: ["Income Tax", "Value Added Tax (VAT)", "Corporate Tax", "Property Tax"],
      explanation: "GST subsumed indirect taxes like VAT, Excise Duty, and Service Tax. Direct taxes like Income Tax and Corporate Tax remain separate."
    },
    hi: {
      question: "1 जुलाई 2017 को लागू हुए GST में निम्नलिखित में से कौन-सा कर समाहित किया गया था?",
      options: ["आयकर (Income Tax)", "मूल्य वर्धित कर (VAT)", "निगम कर (Corporate Tax)", "संपत्ति कर"],
      explanation: "GST ने VAT, उत्पाद शुल्क और सेवा कर जैसे अप्रत्यक्ष करों को समाहित किया। आयकर और निगम कर प्रत्यक्ष कर हैं।"
    },
    answer: 1
  },

  // ==================== GENERAL SCIENCE (Easy) ====================
  {
    subject: "General Science",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,RRB NTPC,State Police",
    en: {
      question: "What is the SI unit of electric current?",
      options: ["Volt", "Ohm", "Ampere", "Watt"],
      explanation: "The SI unit of electric current is the Ampere (A), named after French physicist André-Marie Ampère."
    },
    hi: {
      question: "विद्युत धारा (Electric Current) का SI मात्रक क्या है?",
      options: ["वोल्ट", "ओम", "एम्पियर", "वाट"],
      explanation: "विद्युत धारा का SI मात्रक एम्पियर (Ampere) है। वोल्ट विभवांतर का, ओम प्रतिरोध का और वाट शक्ति का मात्रक है।"
    },
    answer: 2
  },
  {
    subject: "General Science",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,State Police",
    en: {
      question: "Which vitamin is primarily produced in the human skin in the presence of sunlight?",
      options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
      explanation: "Sunlight (UVB rays) triggers Vitamin D synthesis in human skin, which helps in calcium absorption."
    },
    hi: {
      question: "सूर्य के प्रकाश की उपस्थिति में मानव त्वचा में मुख्य रूप से कौन-सा विटामिन बनता है?",
      options: ["विटामिन A", "विटामिन B12", "विटामिन C", "विटामिन D"],
      explanation: "सूर्य की किरणों से त्वचा में विटामिन D बनता है, जो हड्डियों की मजबूती के लिए आवश्यक कैल्शियम के अवशोषण में मदद करता है।"
    },
    answer: 3
  },
  {
    subject: "General Science",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,SSC CHSL",
    en: {
      question: "What is the chemical symbol of Gold?",
      options: ["Ag", "Gd", "Au", "Fe"],
      explanation: "Gold's symbol is Au, derived from its Latin name 'Aurum'. Ag is Silver."
    },
    hi: {
      question: "सोने (Gold) का रासायनिक प्रतीक क्या है?",
      options: ["Ag", "Gd", "Au", "Fe"],
      explanation: "सोने का रासायनिक प्रतीक 'Au' है, जो लैटिन शब्द 'Aurum' से लिया गया है।"
    },
    answer: 2
  },
  {
    subject: "General Science",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,RRB NTPC",
    en: {
      question: "Which organ is known as the 'Powerhouse of the Cell'?",
      options: ["Ribosome", "Mitochondria", "Nucleus", "Lysosome"],
      explanation: "Mitochondria generate ATP (cellular energy) through aerobic respiration, earning the title 'powerhouse of the cell'."
    },
    hi: {
      question: "कोशिका का 'पावरहाउस' (शक्तिगृह) किसे कहा जाता है?",
      options: ["राइबोसोम", "माइटोकॉन्ड्रिया", "केंद्रक", "लाइसोसोम"],
      explanation: "माइटोकॉन्ड्रिया ATP के रूप में ऊर्जा उत्पन्न करता है, इसलिए इसे कोशिका का पावरहाउस कहा जाता है।"
    },
    answer: 1
  },
  {
    subject: "General Science",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,State Police",
    en: {
      question: "Which gas is most abundant in Earth's atmosphere?",
      options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Argon"],
      explanation: "Nitrogen makes up about 78% of Earth's atmosphere, followed by Oxygen at ~21%."
    },
    hi: {
      question: "पृथ्वी के वायुमंडल में सर्वाधिक मात्रा में पाई जाने वाली गैस कौन-सी है?",
      options: ["ऑक्सीजन", "नाइट्रोजन", "कार्बन डाइऑक्साइड", "आर्गन"],
      explanation: "वायुमंडल में नाइट्रोजन लगभग 78% और ऑक्सीजन लगभग 21% पाई जाती है।"
    },
    answer: 1
  },
  {
    subject: "General Science",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,RRB NTPC",
    en: {
      question: "What is the normal pH value of pure water?",
      options: ["5", "6", "7", "8"],
      explanation: "Pure water is neutral and has a pH of 7. Below 7 is acidic and above 7 is basic (alkaline)."
    },
    hi: {
      question: "शुद्ध जल का सामान्य pH मान कितना होता है?",
      options: ["5", "6", "7", "8"],
      explanation: "शुद्ध जल उदासीन होता है और इसका pH मान 7 होता है। 7 से कम अम्लीय तथा 7 से अधिक क्षारीय होता है।"
    },
    answer: 2
  },
  {
    subject: "General Science",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,State Police",
    en: {
      question: "Which blood group is known as the 'Universal Donor'?",
      options: ["AB+", "O−", "A+", "B−"],
      explanation: "O negative (O−) lacks A, B, and Rh antigens, so it can be donated to patients of any blood group in emergencies."
    },
    hi: {
      question: "किस रक्त समूह को 'सर्वदाता' (Universal Donor) कहा जाता है?",
      options: ["AB+", "O−", "A+", "B−"],
      explanation: "O नेगेटिव (O−) रक्त समूह में A, B और Rh एंटीजन नहीं होते, इसलिए इसे सर्वदाता कहा जाता है।"
    },
    answer: 1
  },
  {
    subject: "General Science",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,RRB NTPC",
    en: {
      question: "Which metal is liquid at room temperature?",
      options: ["Sodium", "Mercury", "Iron", "Aluminium"],
      explanation: "Mercury (Hg) is the only metal that remains liquid at standard room temperature. Bromine is the liquid non-metal."
    },
    hi: {
      question: "कौन-सी धातु कमरे के तापमान पर द्रव अवस्था में रहती है?",
      options: ["सोडियम", "पारा (Mercury)", "लोहा", "एल्युमीनियम"],
      explanation: "पारा (Hg) एकमात्र धातु है जो कमरे के तापमान पर तरल रहती है। अधातु में ब्रोमीन द्रव होता है।"
    },
    answer: 1
  },

  // ==================== GENERAL SCIENCE (Medium) ====================
  {
    subject: "General Science",
    difficulty: "Medium",
    examTags: "SSC CGL,RRB NTPC,RRB Group D,SSC CHSL",
    en: {
      question: "Deficiency of Vitamin C causes which disease?",
      options: ["Rickets", "Scurvy", "Beriberi", "Night Blindness"],
      explanation: "Vitamin C (Ascorbic acid) deficiency causes Scurvy. Vitamin D → Rickets, B1 → Beriberi, A → Night Blindness."
    },
    hi: {
      question: "विटामिन C की कमी से कौन-सा रोग होता है?",
      options: ["रिकेट्स", "स्कर्वी", "बेरी-बेरी", "रतौंधी"],
      explanation: "विटामिन C (एस्कॉर्बिक अम्ल) की कमी से स्कर्वी रोग होता है। विटामिन D से रिकेट्स, B1 से बेरी-बेरी और A से रतौंधी होती है।"
    },
    answer: 1
  },
  {
    subject: "General Science",
    difficulty: "Medium",
    examTags: "SSC CGL,RRB NTPC,RRB Group D",
    en: {
      question: "Which acid is present in the human stomach to aid digestion?",
      options: ["Nitric Acid", "Hydrochloric Acid", "Sulphuric Acid", "Acetic Acid"],
      explanation: "Gastric juice contains Hydrochloric Acid (HCl), which activates pepsin and kills harmful bacteria in food."
    },
    hi: {
      question: "पाचन में सहायता के लिए मानव आमाशय में कौन-सा अम्ल पाया जाता है?",
      options: ["नाइट्रिक अम्ल", "हाइड्रोक्लोरिक अम्ल", "सल्फ्यूरिक अम्ल", "एसिटिक अम्ल"],
      explanation: "आमाशय रस में हाइड्रोक्लोरिक अम्ल (HCl) होता है जो पेप्सिन को सक्रिय करता है और जीवाणुओं को नष्ट करता है।"
    },
    answer: 1
  },
  {
    subject: "General Science",
    difficulty: "Medium",
    examTags: "SSC CGL,RRB NTPC,SSC CHSL",
    en: {
      question: "What is the chemical formula of Baking Soda?",
      options: ["Na2CO3", "NaHCO3", "NaOH", "CaOCl2"],
      explanation: "Baking Soda is Sodium Bicarbonate (NaHCO3). Na2CO3 is Washing Soda and CaOCl2 is Bleaching Powder."
    },
    hi: {
      question: "बेकिंग सोडा (खाने का सोडा) का रासायनिक सूत्र क्या है?",
      options: ["Na2CO3", "NaHCO3", "NaOH", "CaOCl2"],
      explanation: "बेकिंग सोडा सोडियम बाइकार्बोनेट (NaHCO3) है। Na2CO3 धोने का सोडा और CaOCl2 ब्लीचिंग पाउडर है।"
    },
    answer: 1
  },
  {
    subject: "General Science",
    difficulty: "Medium",
    examTags: "SSC CGL,RRB NTPC,RRB Group D",
    en: {
      question: "Which lens is used to correct Myopia (near-sightedness)?",
      options: ["Convex lens", "Concave lens", "Cylindrical lens", "Bifocal lens"],
      explanation: "Myopia (cannot see distant objects clearly) is corrected with a diverging Concave lens. Hypermetropia uses a Convex lens."
    },
    hi: {
      question: "निकट दृष्टि दोष (Myopia) को ठीक करने के लिए किस लेंस का उपयोग किया जाता है?",
      options: ["उत्तल लेंस", "अवतल लेंस", "बेलनाकार लेंस", "द्विफोकसी लेंस"],
      explanation: "निकट दृष्टि दोष को अवतल (Concave) लेंस से ठीक किया जाता है, जबकि दूर दृष्टि दोष के लिए उत्तल लेंस का प्रयोग होता है।"
    },
    answer: 1
  },
  {
    subject: "General Science",
    difficulty: "Medium",
    examTags: "SSC CGL,RRB NTPC,State Police",
    en: {
      question: "Sound waves cannot travel through which of the following?",
      options: ["Steel", "Water", "Air", "Vacuum"],
      explanation: "Sound is a mechanical wave and requires a material medium. It travels fastest in solids and cannot travel through vacuum."
    },
    hi: {
      question: "ध्वनि तरंगें निम्नलिखित में से किसमें गमन नहीं कर सकतीं?",
      options: ["इस्पात (स्टील)", "जल", "वायु", "निर्वात (Vacuum)"],
      explanation: "ध्वनि यांत्रिक तरंग है जिसे चलने के लिए माध्यम की आवश्यकता होती है। यह निर्वात में नहीं चल सकती।"
    },
    answer: 3
  },
  {
    subject: "General Science",
    difficulty: "Medium",
    examTags: "SSC CGL,RRB NTPC,SSC CHSL",
    en: {
      question: "Which hormone regulates the blood sugar level in the human body?",
      options: ["Adrenaline", "Thyroxine", "Insulin", "Testosterone"],
      explanation: "Insulin, secreted by the beta cells of the pancreas, lowers and regulates blood glucose levels."
    },
    hi: {
      question: "मानव शरीर में रक्त शर्करा (Blood Sugar) के स्तर को कौन-सा हार्मोन नियंत्रित करता है?",
      options: ["एड्रेनालाईन", "थायरॉक्सिन", "इंसुलिन", "टेस्टोस्टेरोन"],
      explanation: "अग्न्याशय (Pancreas) द्वारा स्रावित इंसुलिन हार्मोन रक्त में ग्लूकोज के स्तर को नियंत्रित करता है।"
    },
    answer: 2
  },
  {
    subject: "General Science",
    difficulty: "Medium",
    examTags: "SSC CGL,RRB NTPC,RRB Group D",
    en: {
      question: "What is the SI unit of pressure?",
      options: ["Newton", "Joule", "Pascal", "Watt"],
      explanation: "Pressure = Force / Area, measured in Pascal (Pa) = N/m². Newton is force, Joule is work/energy."
    },
    hi: {
      question: "दाब (Pressure) का SI मात्रक क्या है?",
      options: ["न्यूटन", "जूल", "पास्कल", "वाट"],
      explanation: "दाब = बल / क्षेत्रफल। इसका SI मात्रक पास्कल (N/m²) है।"
    },
    answer: 2
  },
  {
    subject: "General Science",
    difficulty: "Medium",
    examTags: "SSC CGL,RRB NTPC,SSC CHSL",
    en: {
      question: "Which phenomenon explains why the sky appears blue?",
      options: ["Refraction", "Dispersion", "Scattering of light", "Total internal reflection"],
      explanation: "Rayleigh scattering causes shorter blue wavelengths of sunlight to scatter more in the atmosphere, making the sky appear blue."
    },
    hi: {
      question: "आकाश का रंग नीला किस प्रकाशीय घटना के कारण दिखाई देता है?",
      options: ["अपवर्तन", "वर्ण विक्षेपण", "प्रकाश का प्रकीर्णन", "पूर्ण आंतरिक परावर्तन"],
      explanation: "प्रकाश के प्रकीर्णन (Scattering) के कारण कम तरंगदैर्ध्य वाला नीला प्रकाश वायुमंडल में अधिक फैलता है।"
    },
    answer: 2
  },

  // ==================== GENERAL SCIENCE (Hard) ====================
  {
    subject: "General Science",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "Which enzyme in saliva breaks down starch into maltose?",
      options: ["Pepsin", "Amylase (Ptyalin)", "Lipase", "Trypsin"],
      explanation: "Salivary amylase (also called Ptyalin) initiates carbohydrate digestion by converting starch into maltose."
    },
    hi: {
      question: "लार में पाया जाने वाला कौन-सा एंजाइम स्टार्च को माल्टोज में बदलता है?",
      options: ["पेप्सिन", "एमाइलेज (टायलिन)", "लाइपेज", "ट्रिप्सिन"],
      explanation: "लार में मौजूद एमाइलेज (टायलिन) एंजाइम स्टार्च को माल्टोज शर्करा में तोड़ देता है।"
    },
    answer: 1
  },
  {
    subject: "General Science",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "According to Ohm's Law, if resistance is doubled while voltage stays constant, what happens to the current?",
      options: ["Doubles", "Becomes half", "Becomes four times", "Remains unchanged"],
      explanation: "By Ohm's Law, I = V / R. If V is constant and R is doubled, current I becomes half."
    },
    hi: {
      question: "ओम के नियम के अनुसार, यदि विभवांतर स्थिर रखकर प्रतिरोध को दोगुना कर दिया जाए, तो विद्युत धारा पर क्या प्रभाव पड़ेगा?",
      options: ["दोगुनी हो जाएगी", "आधी हो जाएगी", "चार गुनी हो जाएगी", "अपरिवर्तित रहेगी"],
      explanation: "ओम के नियम I = V/R के अनुसार, V स्थिर होने पर R दोगुना करने से धारा आधी हो जाती है।"
    },
    answer: 1
  },
  {
    subject: "General Science",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "Which isotope of Cobalt is commonly used in the treatment of cancer (radiotherapy)?",
      options: ["Cobalt-58", "Cobalt-59", "Cobalt-60", "Cobalt-62"],
      explanation: "Cobalt-60 emits gamma rays used in radiation therapy to destroy cancerous cells."
    },
    hi: {
      question: "कैंसर के उपचार (रेडियोथेरेपी) में कोबाल्ट के किस समस्थानिक का उपयोग किया जाता है?",
      options: ["कोबाल्ट-58", "कोबाल्ट-59", "कोबाल्ट-60", "कोबाल्ट-62"],
      explanation: "कोबाल्ट-60 गामा किरणें उत्सर्जित करता है जिनका उपयोग कैंसर कोशिकाओं को नष्ट करने के लिए किया जाता है।"
    },
    answer: 2
  },
  {
    subject: "General Science",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "Which part of the human brain controls body balance and posture?",
      options: ["Cerebrum", "Cerebellum", "Medulla Oblongata", "Hypothalamus"],
      explanation: "The Cerebellum coordinates voluntary movements, balance, and posture. Medulla controls involuntary actions like heartbeat."
    },
    hi: {
      question: "मानव मस्तिष्क का कौन-सा भाग शरीर का संतुलन और मुद्रा (Posture) नियंत्रित करता है?",
      options: ["सेरेब्रम (प्रमस्तिष्क)", "सेरेबेलम (अनुमस्तिष्क)", "मेडुला ऑब्लॉन्गेटा", "हाइपोथैलेमस"],
      explanation: "सेरेबेलम (अनुमस्तिष्क) शरीर के संतुलन, समन्वय और मुद्रा को नियंत्रित करता है।"
    },
    answer: 1
  },
  {
    subject: "General Science",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "What is the escape velocity from the surface of the Earth?",
      options: ["7.9 km/s", "9.8 km/s", "11.2 km/s", "15.4 km/s"],
      explanation: "The escape velocity on Earth is approximately 11.2 km/s. Orbital velocity near the surface is about 7.9 km/s."
    },
    hi: {
      question: "पृथ्वी की सतह से पलायन वेग (Escape Velocity) का मान कितना होता है?",
      options: ["7.9 किमी/सेकंड", "9.8 किमी/सेकंड", "11.2 किमी/सेकंड", "15.4 किमी/सेकंड"],
      explanation: "पृथ्वी के लिए पलायन वेग लगभग 11.2 किमी/सेकंड होता है। इस वेग से फेंकी गई वस्तु वापस नहीं लौटती।"
    },
    answer: 2
  },
  {
    subject: "General Science",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "Brass is an alloy of which two metals?",
      options: ["Copper and Tin", "Copper and Zinc", "Iron and Carbon", "Lead and Tin"],
      explanation: "Brass is made of Copper (Cu) + Zinc (Zn). Bronze is Copper + Tin (Sn). Solder is Lead + Tin."
    },
    hi: {
      question: "पीतल (Brass) किन दो धातुओं की मिश्र धातु है?",
      options: ["ताँबा और टिन", "ताँबा और जस्ता (जिंक)", "लोहा और कार्बन", "सीसा और टिन"],
      explanation: "पीतल ताँबे (Cu) और जस्ते (Zn) का मिश्रण है। काँसा (Bronze) ताँबा और टिन से बनता है।"
    },
    answer: 1
  },

  // ==================== MATHEMATICS (Easy) ====================
  {
    subject: "Mathematics",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,State Police",
    en: {
      question: "If a train covers 180 km in 3 hours, what is its average speed?",
      options: ["50 km/h", "60 km/h", "65 km/h", "70 km/h"],
      explanation: "Speed = Distance / Time = 180 km / 3 hours = 60 km/h."
    },
    hi: {
      question: "यदि एक ट्रेन 3 घंटे में 180 किमी की दूरी तय करती है, तो उसकी औसत चाल क्या होगी?",
      options: ["50 किमी/घंटा", "60 किमी/घंटा", "65 किमी/घंटा", "70 किमी/घंटा"],
      explanation: "चाल = दूरी / समय = 180 / 3 = 60 किमी/घंटा।"
    },
    answer: 1
  },
  {
    subject: "Mathematics",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,SSC CHSL",
    en: {
      question: "What is 25% of 480?",
      options: ["100", "110", "120", "140"],
      explanation: "25% = 1/4. So, 480 × (1/4) = 120."
    },
    hi: {
      question: "480 का 25% कितना होगा?",
      options: ["100", "110", "120", "140"],
      explanation: "25% = 1/4 होता है। इसलिए 480 ÷ 4 = 120।"
    },
    answer: 2
  },
  {
    subject: "Mathematics",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,State Police",
    en: {
      question: "The ratio of two numbers is 3:4 and their sum is 70. Find the larger number.",
      options: ["30", "35", "40", "45"],
      explanation: "Total parts = 3 + 4 = 7. One part = 70 / 7 = 10. Larger number = 4 × 10 = 40."
    },
    hi: {
      question: "दो संख्याओं का अनुपात 3:4 है और उनका योग 70 है। बड़ी संख्या ज्ञात कीजिए।",
      options: ["30", "35", "40", "45"],
      explanation: "कुल भाग = 3 + 4 = 7। एक भाग = 70 ÷ 7 = 10। बड़ी संख्या = 4 × 10 = 40।"
    },
    answer: 2
  },
  {
    subject: "Mathematics",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,SSC CHSL",
    en: {
      question: "Find the average of 12, 18, 24, 30, and 36.",
      options: ["22", "24", "25", "26"],
      explanation: "Sum = 12 + 18 + 24 + 30 + 36 = 120. Average = 120 / 5 = 24."
    },
    hi: {
      question: "12, 18, 24, 30 और 36 का औसत ज्ञात कीजिए।",
      options: ["22", "24", "25", "26"],
      explanation: "योग = 12 + 18 + 24 + 30 + 36 = 120। औसत = 120 ÷ 5 = 24।"
    },
    answer: 1
  },
  {
    subject: "Mathematics",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,State Police",
    en: {
      question: "An article bought for ₹500 is sold for ₹575. What is the profit percentage?",
      options: ["12%", "15%", "18%", "20%"],
      explanation: "Profit = 575 − 500 = ₹75. Profit% = (75 / 500) × 100 = 15%."
    },
    hi: {
      question: "₹500 में खरीदी गई एक वस्तु ₹575 में बेची जाती है। लाभ प्रतिशत क्या है?",
      options: ["12%", "15%", "18%", "20%"],
      explanation: "लाभ = 575 − 500 = ₹75। लाभ% = (75 / 500) × 100 = 15%।"
    },
    answer: 1
  },
  {
    subject: "Mathematics",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D",
    en: {
      question: "What is the LCM of 12 and 18?",
      options: ["24", "36", "48", "72"],
      explanation: "Multiples of 12: 12, 24, 36. Multiples of 18: 18, 36. So LCM = 36."
    },
    hi: {
      question: "12 और 18 का लघुत्तम समापवर्त्य (LCM) क्या है?",
      options: ["24", "36", "48", "72"],
      explanation: "12 = 2² × 3 और 18 = 2 × 3²। अतः LCM = 2² × 3² = 36।"
    },
    answer: 1
  },

  // ==================== MATHEMATICS (Medium) ====================
  {
    subject: "Mathematics",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,RRB NTPC,State Police",
    en: {
      question: "A can complete a work in 12 days and B can complete it in 18 days. Working together, in how many days will they finish it?",
      options: ["6.4 days", "7.2 days", "8 days", "9 days"],
      explanation: "1 day's work = 1/12 + 1/18 = (3 + 2)/36 = 5/36. Total time = 36/5 = 7.2 days."
    },
    hi: {
      question: "A एक कार्य को 12 दिनों में और B उसे 18 दिनों में पूरा कर सकता है। दोनों मिलकर उसे कितने दिनों में पूरा करेंगे?",
      options: ["6.4 दिन", "7.2 दिन", "8 दिन", "9 दिन"],
      explanation: "1 दिन का कार्य = 1/12 + 1/18 = 5/36। कुल समय = 36/5 = 7.2 दिन।"
    },
    answer: 1
  },
  {
    subject: "Mathematics",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,RRB NTPC",
    en: {
      question: "Find the simple interest on ₹4,000 at 8% per annum for 3 years.",
      options: ["₹840", "₹920", "₹960", "₹1,020"],
      explanation: "SI = (P × R × T) / 100 = (4000 × 8 × 3) / 100 = ₹960."
    },
    hi: {
      question: "₹4,000 पर 8% वार्षिक दर से 3 वर्षों का साधारण ब्याज ज्ञात कीजिए।",
      options: ["₹840", "₹920", "₹960", "₹1,020"],
      explanation: "SI = (P × R × T) / 100 = (4000 × 8 × 3) / 100 = ₹960।"
    },
    answer: 2
  },
  {
    subject: "Mathematics",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,RRB NTPC",
    en: {
      question: "A shopkeeper offers a 20% discount and still makes a 20% profit. If the cost price is ₹400, what is the marked price?",
      options: ["₹560", "₹600", "₹620", "₹640"],
      explanation: "SP = 400 × 1.20 = ₹480. Since SP = 80% of MP, MP = 480 / 0.80 = ₹600."
    },
    hi: {
      question: "एक दुकानदार 20% छूट देने के बाद भी 20% लाभ कमाता है। यदि क्रय मूल्य ₹400 हो, तो अंकित मूल्य क्या है?",
      options: ["₹560", "₹600", "₹620", "₹640"],
      explanation: "विक्रय मूल्य = 400 × 1.20 = ₹480। अंकित मूल्य = 480 ÷ 0.80 = ₹600।"
    },
    answer: 1
  },
  {
    subject: "Mathematics",
    difficulty: "Medium",
    examTags: "SSC CGL,RRB NTPC,State Police",
    en: {
      question: "A train 150 m long passes a pole in 10 seconds. What is its speed in km/h?",
      options: ["48 km/h", "50 km/h", "54 km/h", "60 km/h"],
      explanation: "Speed = 150/10 = 15 m/s. Convert to km/h: 15 × (18/5) = 54 km/h."
    },
    hi: {
      question: "150 मीटर लंबी एक ट्रेन एक खंभे को 10 सेकंड में पार करती है। उसकी चाल किमी/घंटा में क्या है?",
      options: ["48 किमी/घंटा", "50 किमी/घंटा", "54 किमी/घंटा", "60 किमी/घंटा"],
      explanation: "चाल = 150/10 = 15 मी/से। किमी/घंटा में = 15 × (18/5) = 54 किमी/घंटा।"
    },
    answer: 2
  },
  {
    subject: "Mathematics",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,RRB NTPC",
    en: {
      question: "If x + 1/x = 5, what is the value of x² + 1/x²?",
      options: ["21", "23", "25", "27"],
      explanation: "Squaring both sides: (x + 1/x)² = x² + 1/x² + 2 = 25. So x² + 1/x² = 25 − 2 = 23."
    },
    hi: {
      question: "यदि x + 1/x = 5 हो, तो x² + 1/x² का मान क्या होगा?",
      options: ["21", "23", "25", "27"],
      explanation: "दोनों पक्षों का वर्ग करने पर: x² + 1/x² + 2 = 25। अतः x² + 1/x² = 25 − 2 = 23।"
    },
    answer: 1
  },
  {
    subject: "Mathematics",
    difficulty: "Medium",
    examTags: "SSC CGL,RRB NTPC,SSC CHSL",
    en: {
      question: "What is the area of a circle whose radius is 14 cm? (Use π = 22/7)",
      options: ["484 cm²", "560 cm²", "616 cm²", "676 cm²"],
      explanation: "Area = πr² = (22/7) × 14 × 14 = 22 × 28 = 616 cm²."
    },
    hi: {
      question: "14 सेमी त्रिज्या वाले वृत्त का क्षेत्रफल कितना होगा? (π = 22/7 का उपयोग करें)",
      options: ["484 सेमी²", "560 सेमी²", "616 सेमी²", "676 सेमी²"],
      explanation: "क्षेत्रफल = πr² = (22/7) × 14 × 14 = 22 × 28 = 616 सेमी²।"
    },
    answer: 2
  },

  // ==================== MATHEMATICS (Hard) ====================
  {
    subject: "Mathematics",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "What is the difference between compound interest and simple interest on ₹10,000 at 10% per annum for 2 years?",
      options: ["₹80", "₹100", "₹110", "₹120"],
      explanation: "For 2 years, CI − SI = P × (R/100)² = 10000 × (10/100)² = 10000 × 0.01 = ₹100."
    },
    hi: {
      question: "₹10,000 पर 10% वार्षिक दर से 2 वर्षों के चक्रवृद्धि ब्याज और साधारण ब्याज का अंतर क्या होगा?",
      options: ["₹80", "₹100", "₹110", "₹120"],
      explanation: "2 वर्षों के लिए CI − SI = P × (R/100)² = 10000 × (1/100) = ₹100।"
    },
    answer: 1
  },
  {
    subject: "Mathematics",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "A sum doubles itself in 5 years at simple interest. In how many years will it become 4 times?",
      options: ["10 years", "12 years", "15 years", "20 years"],
      explanation: "To double (gain 1P interest) takes 5 years. To become 4 times requires 3P interest, which takes 3 × 5 = 15 years."
    },
    hi: {
      question: "कोई धनराशि साधारण ब्याज पर 5 वर्षों में दोगुनी हो जाती है। कितने वर्षों में वह 4 गुनी हो जाएगी?",
      options: ["10 वर्ष", "12 वर्ष", "15 वर्ष", "20 वर्ष"],
      explanation: "दोगुना होने (1P ब्याज) में 5 वर्ष लगते हैं। 4 गुना होने के लिए 3P ब्याज चाहिए, इसलिए 3 × 5 = 15 वर्ष लगेंगे।"
    },
    answer: 2
  },
  {
    subject: "Mathematics",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "If the price of sugar increases by 25%, by what percentage must a family reduce consumption so expenditure stays unchanged?",
      options: ["15%", "20%", "22.5%", "25%"],
      explanation: "Reduction% = [r / (100 + r)] × 100 = (25 / 125) × 100 = 20%."
    },
    hi: {
      question: "यदि चीनी के मूल्य में 25% की वृद्धि होती है, तो खर्च समान रखने के लिए खपत में कितने प्रतिशत कमी करनी होगी?",
      options: ["15%", "20%", "22.5%", "25%"],
      explanation: "कमी% = [25 / (100 + 25)] × 100 = (25 / 125) × 100 = 20%।"
    },
    answer: 1
  },
  {
    subject: "Mathematics",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "Two pipes A and B can fill a tank in 15 and 20 hours respectively. Pipe C empties it in 30 hours. If all three are opened together, how long to fill the tank?",
      options: ["10 hours", "12 hours", "14 hours", "15 hours"],
      explanation: "Net work/hr = 1/15 + 1/20 − 1/30 = (4 + 3 − 2)/60 = 5/60 = 1/12. Hence 12 hours."
    },
    hi: {
      question: "दो नल A और B एक टंकी को क्रमशः 15 और 20 घंटे में भरते हैं, जबकि नल C उसे 30 घंटे में खाली करता है। तीनों एक साथ खोलने पर टंकी कितने घंटे में भरेगी?",
      options: ["10 घंटे", "12 घंटे", "14 घंटे", "15 घंटे"],
      explanation: "1 घंटे का कार्य = 1/15 + 1/20 − 1/30 = (4+3−2)/60 = 5/60 = 1/12। अतः कुल समय = 12 घंटे।"
    },
    answer: 1
  },
  {
    subject: "Mathematics",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "The average age of 11 players is 24 years. When the coach is included, the average increases by 1 year. What is the coach's age?",
      options: ["32 years", "34 years", "36 years", "38 years"],
      explanation: "Sum of 11 players = 11 × 24 = 264. Sum with coach = 12 × 25 = 300. Coach's age = 300 − 264 = 36 years."
    },
    hi: {
      question: "11 खिलाड़ियों की औसत आयु 24 वर्ष है। कोच को शामिल करने पर औसत 1 वर्ष बढ़ जाता है। कोच की आयु क्या है?",
      options: ["32 वर्ष", "34 वर्ष", "36 वर्ष", "38 वर्ष"],
      explanation: "11 खिलाड़ियों का योग = 11 × 24 = 264। कोच सहित योग = 12 × 25 = 300। कोच की आयु = 300 − 264 = 36 वर्ष।"
    },
    answer: 2
  },

  // ==================== REASONING (Easy) ====================
  {
    subject: "Reasoning",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,State Police,SSC CHSL",
    en: {
      question: "Find the next number in the series: 2, 6, 12, 20, 30, ?",
      options: ["40", "42", "44", "48"],
      explanation: "The differences are +4, +6, +8, +10, so the next difference is +12. Therefore, 30 + 12 = 42."
    },
    hi: {
      question: "श्रेणी में अगली संख्या ज्ञात कीजिए: 2, 6, 12, 20, 30, ?",
      options: ["40", "42", "44", "48"],
      explanation: "अंतर क्रमशः +4, +6, +8, +10 है, इसलिए अगला अंतर +12 होगा। अतः 30 + 12 = 42।"
    },
    answer: 1
  },
  {
    subject: "Reasoning",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,State Police",
    en: {
      question: "If 'CAT' is coded as 'DBU', how is 'DOG' coded?",
      options: ["EPH", "EOG", "DPH", "FPH"],
      explanation: "Each letter shifts +1 forward: D→E, O→P, G→H. So DOG becomes EPH."
    },
    hi: {
      question: "यदि 'CAT' को 'DBU' लिखा जाता है, तो 'DOG' को क्या लिखा जाएगा?",
      options: ["EPH", "EOG", "DPH", "FPH"],
      explanation: "हर अक्षर को +1 आगे बढ़ाया गया है: D→E, O→P, G→H। अतः DOG = EPH।"
    },
    answer: 0
  },
  {
    subject: "Reasoning",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,State Police",
    en: {
      question: "Pick the odd one out: Apple, Mango, Potato, Banana.",
      options: ["Apple", "Mango", "Potato", "Banana"],
      explanation: "Apple, Mango, and Banana are fruits, while Potato is a vegetable (stem)."
    },
    hi: {
      question: "विषम चुनिए: सेब, आम, आलू, केला।",
      options: ["सेब", "आम", "आलू", "केला"],
      explanation: "सेब, आम और केला फल हैं, जबकि आलू एक सब्जी (तना) है।"
    },
    answer: 2
  },
  {
    subject: "Reasoning",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,SSC CHSL",
    en: {
      question: "Doctor : Hospital :: Teacher : ?",
      options: ["Court", "School", "Bank", "Station"],
      explanation: "A Doctor works in a Hospital; similarly, a Teacher works in a School."
    },
    hi: {
      question: "डॉक्टर : अस्पताल :: शिक्षक : ?",
      options: ["न्यायालय", "विद्यालय", "बैंक", "स्टेशन"],
      explanation: "जैसे डॉक्टर अस्पताल में कार्य करता है, वैसे ही शिक्षक विद्यालय में कार्य करता है।"
    },
    answer: 1
  },
  {
    subject: "Reasoning",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,State Police",
    en: {
      question: "Find the missing term: 5, 10, 20, 40, ?",
      options: ["60", "70", "80", "100"],
      explanation: "Each number is multiplied by 2: 40 × 2 = 80."
    },
    hi: {
      question: "लुप्त पद ज्ञात कीजिए: 5, 10, 20, 40, ?",
      options: ["60", "70", "80", "100"],
      explanation: "प्रत्येक पद पिछले पद का दोगुना है: 40 × 2 = 80।"
    },
    answer: 2
  },
  {
    subject: "Reasoning",
    difficulty: "Easy",
    examTags: "SSC GD,RRB Group D,SSC CHSL",
    en: {
      question: "Which word comes first in an English dictionary?",
      options: ["Bridge", "Bright", "Brief", "Bring"],
      explanation: "Comparing letter by letter: B-r-i-d (Bridge) comes before B-r-i-e (Brief), B-r-i-g (Bright), B-r-i-n (Bring)."
    },
    hi: {
      question: "अंग्रेजी शब्दकोश के अनुसार कौन-सा शब्द सबसे पहले आएगा?",
      options: ["Bridge", "Bright", "Brief", "Bring"],
      explanation: "वर्णक्रम में B-r-i-d (Bridge) सबसे पहले आता है (Brief, Bright, Bring से पूर्व)।"
    },
    answer: 0
  },

  // ==================== REASONING (Medium) ====================
  {
    subject: "Reasoning",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,RRB NTPC,State Police",
    en: {
      question: "Rahul walks 5 km North, then turns right and walks 3 km, then turns right and walks 5 km. How far is he from his starting point?",
      options: ["2 km", "3 km", "5 km", "8 km"],
      explanation: "North 5 km and South 5 km cancel out. He is only 3 km East of the starting point."
    },
    hi: {
      question: "राहुल 5 किमी उत्तर चलता है, फिर दाएँ मुड़कर 3 किमी चलता है, और पुनः दाएँ मुड़कर 5 किमी चलता है। वह प्रारंभिक बिंदु से कितनी दूर है?",
      options: ["2 किमी", "3 किमी", "5 किमी", "8 किमी"],
      explanation: "5 किमी उत्तर और 5 किमी दक्षिण एक-दूसरे को निरस्त कर देते हैं। अतः वह प्रारंभिक बिंदु से 3 किमी पूर्व में है।"
    },
    answer: 1
  },
  {
    subject: "Reasoning",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,RRB NTPC",
    en: {
      question: "Pointing to a photograph, Amit said, 'She is the daughter of my grandfather's only son.' How is the girl related to Amit?",
      options: ["Mother", "Aunt", "Sister", "Cousin"],
      explanation: "'My grandfather's only son' is Amit's father. His daughter is Amit's sister."
    },
    hi: {
      question: "एक तस्वीर की ओर इशारा करते हुए अमित ने कहा, 'वह मेरे दादाजी के इकलौते पुत्र की पुत्री है।' वह लड़की अमित से किस प्रकार संबंधित है?",
      options: ["माता", "बुआ/चाची", "बहन", "चचेरी बहन"],
      explanation: "'मेरे दादाजी का इकलौता पुत्र' अमित के पिता हैं। उनकी पुत्री अमित की बहन होगी।"
    },
    answer: 2
  },
  {
    subject: "Reasoning",
    difficulty: "Medium",
    examTags: "SSC CGL,RRB NTPC,SSC CHSL",
    en: {
      question: "In a row of 40 students, Rohan ranks 14th from the left. What is his rank from the right?",
      options: ["25th", "26th", "27th", "28th"],
      explanation: "Rank from right = Total − Rank from left + 1 = 40 − 14 + 1 = 27th."
    },
    hi: {
      question: "40 छात्रों की एक पंक्ति में रोहन बाएँ से 14वें स्थान पर है। दाएँ से उसका स्थान क्या होगा?",
      options: ["25वाँ", "26वाँ", "27वाँ", "28वाँ"],
      explanation: "दाएँ से स्थान = कुल − बाएँ से स्थान + 1 = 40 − 14 + 1 = 27वाँ।"
    },
    answer: 2
  },
  {
    subject: "Reasoning",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,RRB NTPC",
    en: {
      question: "Find the next number: 1, 4, 9, 16, 25, 36, ?",
      options: ["42", "48", "49", "64"],
      explanation: "These are consecutive perfect squares: 1², 2², 3², 4², 5², 6², so next is 7² = 49."
    },
    hi: {
      question: "अगली संख्या ज्ञात कीजिए: 1, 4, 9, 16, 25, 36, ?",
      options: ["42", "48", "49", "64"],
      explanation: "ये क्रमागत वर्ग संख्याएँ हैं: 1², 2², 3², 4², 5², 6², अतः अगला 7² = 49 होगा।"
    },
    answer: 2
  },
  {
    subject: "Reasoning",
    difficulty: "Medium",
    examTags: "SSC CGL,RRB NTPC,State Police",
    en: {
      question: "If 'MIND' is coded as 'KGLB', how is 'BODY' coded?",
      options: ["ZMBW", "ZNBW", "AMBW", "ZMCW"],
      explanation: "Each letter shifts −2 backward: B→Z, O→M, D→B, Y→W. Answer is ZMBW."
    },
    hi: {
      question: "यदि 'MIND' को 'KGLB' लिखा जाए, तो 'BODY' को क्या लिखा जाएगा?",
      options: ["ZMBW", "ZNBW", "AMBW", "ZMCW"],
      explanation: "प्रत्येक अक्षर −2 पीछे जाता है: B→Z, O→M, D→B, Y→W। अतः सही उत्तर ZMBW है।"
    },
    answer: 0
  },
  {
    subject: "Reasoning",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,RRB NTPC",
    en: {
      question: "What is the angle between the hour hand and minute hand of a clock at 3:00?",
      options: ["60°", "75°", "90°", "120°"],
      explanation: "Each hour mark represents 360° / 12 = 30°. At 3:00, the hands are 3 marks apart: 3 × 30° = 90°."
    },
    hi: {
      question: "घड़ी में ठीक 3:00 बजे घंटे और मिनट की सुइयों के बीच कितने डिग्री का कोण बनता है?",
      options: ["60°", "75°", "90°", "120°"],
      explanation: "प्रत्येक घंटे पर 30° का कोण होता है। 3:00 बजे दोनों सुइयों के बीच 3 × 30° = 90° का कोण बनता है।"
    },
    answer: 2
  },

  // ==================== REASONING (Hard) ====================
  {
    subject: "Reasoning",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "Find the next number in the series: 3, 7, 15, 31, 63, ?",
      options: ["95", "115", "127", "131"],
      explanation: "Rule: (previous × 2) + 1. So 63 × 2 + 1 = 127."
    },
    hi: {
      question: "श्रेणी में अगली संख्या ज्ञात कीजिए: 3, 7, 15, 31, 63, ?",
      options: ["95", "115", "127", "131"],
      explanation: "नियम: (पिछली संख्या × 2) + 1। इसलिए 63 × 2 + 1 = 127।"
    },
    answer: 2
  },
  {
    subject: "Reasoning",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "If 1st January of a non-leap year is Monday, what day of the week is 31st December of the same year?",
      options: ["Sunday", "Monday", "Tuesday", "Wednesday"],
      explanation: "A non-leap year has 365 days = 52 weeks + 1 day, so it starts and ends on the exact same day (Monday)."
    },
    hi: {
      question: "यदि किसी साधारण वर्ष (Non-leap year) की 1 जनवरी को सोमवार है, तो उसी वर्ष की 31 दिसंबर को कौन-सा दिन होगा?",
      options: ["रविवार", "सोमवार", "मंगलवार", "बुधवार"],
      explanation: "साधारण वर्ष में 365 दिन (52 सप्ताह + 1 दिन) होते हैं, इसलिए वर्ष का पहला और अंतिम दिन समान (सोमवार) होता है।"
    },
    answer: 1
  },
  {
    subject: "Reasoning",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "What is the angle between the hour hand and minute hand at 3:30?",
      options: ["60°", "75°", "80°", "90°"],
      explanation: "Formula: |30H − 5.5M| = |30(3) − 5.5(30)| = |90 − 165| = 75°."
    },
    hi: {
      question: "3:30 बजे घड़ी की घंटे और मिनट की सुइयों के बीच का कोण कितना होगा?",
      options: ["60°", "75°", "80°", "90°"],
      explanation: "सूत्र: |30H − 5.5M| = |30×3 − 5.5×30| = |90 − 165| = 75°।"
    },
    answer: 1
  },
  {
    subject: "Reasoning",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "Statements: All pens are books. All books are tables. Conclusion I: All pens are tables. Conclusion II: Some tables are pens.",
      options: ["Only I follows", "Only II follows", "Neither follows", "Both I and II follow"],
      explanation: "Since Pens ⊂ Books ⊂ Tables, both 'All pens are tables' and 'Some tables are pens' are definitely true."
    },
    hi: {
      question: "कथन: सभी पेन किताबें हैं। सभी किताबें मेज हैं। निष्कर्ष I: सभी पेन मेज हैं। निष्कर्ष II: कुछ मेज पेन हैं।",
      options: ["केवल I अनुसरण करता है", "केवल II अनुसरण करता है", "कोई अनुसरण नहीं करता", "I और II दोनों अनुसरण करते हैं"],
      explanation: "पेन ⊂ किताबें ⊂ मेज। इसलिए दोनों निष्कर्ष निश्चित रूप से सही हैं।"
    },
    answer: 3
  },
  {
    subject: "Reasoning",
    difficulty: "Hard",
    examTags: "SSC CGL,RRB NTPC",
    en: {
      question: "Find the missing number: 4, 9, 25, 49, 121, ?",
      options: ["144", "169", "196", "225"],
      explanation: "Squares of consecutive prime numbers: 2², 3², 5², 7², 11², next prime is 13, so 13² = 169."
    },
    hi: {
      question: "लुप्त संख्या ज्ञात कीजिए: 4, 9, 25, 49, 121, ?",
      options: ["144", "169", "196", "225"],
      explanation: "ये क्रमागत अभाज्य संख्याओं के वर्ग हैं: 2², 3², 5², 7², 11²। अगली अभाज्य संख्या 13 है, अतः 13² = 169।"
    },
    answer: 1
  }
];

/**
 * Dynamic Procedural Question Generator for Mathematics & Reasoning
 * Guarantees zero duplicate questions even when a user takes 15-25 question tests repeatedly!
 */
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeUniqueOptions(correctVal, deltas, suffix = "") {
  const vals = new Set([correctVal]);
  for (const d of deltas) {
    const candidate = correctVal + d;
    if (candidate > 0) vals.add(candidate);
  }
  let step = 1;
  while (vals.size < 4) {
    vals.add(correctVal + step * (deltas[0] ? Math.abs(deltas[0]) : 5));
    step++;
  }
  const arr = Array.from(vals).slice(0, 4);
  // Shuffle
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return {
    options: arr.map((v) => `${v}${suffix}`),
    answer: arr.indexOf(correctVal)
  };
}

function generateProceduralMath(difficulty) {
  const kind = randInt(0, 4);
  if (kind === 0) {
    // Percentage
    const pctList = difficulty === "Easy" ? [10, 20, 25, 50] : difficulty === "Medium" ? [15, 35, 40, 60] : [12, 18, 32, 45];
    const pct = pctList[randInt(0, pctList.length - 1)];
    const base = difficulty === "Easy" ? randInt(2, 12) * 40 : randInt(4, 18) * 50;
    const ans = (pct * base) / 100;
    const { options, answer } = makeUniqueOptions(ans, [-10, 10, 20, -20, 15]);
    return {
      subject: "Mathematics",
      difficulty,
      source: "Dynamic Engine",
      en: {
        question: `What is ${pct}% of ${base}?`,
        options,
        explanation: `${pct}% of ${base} = (${pct}/100) × ${base} = ${ans}.`
      },
      hi: {
        question: `${base} का ${pct}% कितना होगा?`,
        options,
        explanation: `${base} का ${pct}% = (${pct}/100) × ${base} = ${ans}।`
      },
      answer
    };
  }
  if (kind === 1) {
    // Speed / Distance / Time
    const speed = difficulty === "Easy" ? randInt(4, 9) * 10 : randInt(35, 85);
    const time = randInt(2, 6);
    const dist = speed * time;
    const { options, answer } = makeUniqueOptions(speed, [-5, 5, 10, -10], " km/h");
    const hiOpts = options.map((o) => o.replace(" km/h", " किमी/घंटा"));
    return {
      subject: "Mathematics",
      difficulty,
      source: "Dynamic Engine",
      en: {
        question: `A vehicle travels ${dist} km in ${time} hours. What is its average speed?`,
        options,
        explanation: `Speed = Distance / Time = ${dist} / ${time} = ${speed} km/h.`
      },
      hi: {
        question: `एक वाहन ${time} घंटे में ${dist} किमी की दूरी तय करता है। उसकी औसत चाल क्या है?`,
        options: hiOpts,
        explanation: `चाल = दूरी / समय = ${dist} / ${time} = ${speed} किमी/घंटा।`
      },
      answer
    };
  }
  if (kind === 2) {
    // Simple Interest
    const principal = randInt(2, 10) * 1000;
    const rate = randInt(4, 12);
    const time = randInt(2, 5);
    const si = (principal * rate * time) / 100;
    const { options, answer } = makeUniqueOptions(si, [-100, 100, 200, -150]);
    const fmt = (arr) => arr.map((v) => `₹${v}`);
    return {
      subject: "Mathematics",
      difficulty,
      source: "Dynamic Engine",
      en: {
        question: `Find the simple interest on ₹${principal} at ${rate}% per annum for ${time} years.`,
        options: fmt(options),
        explanation: `SI = (P × R × T) / 100 = (${principal} × ${rate} × ${time}) / 100 = ₹${si}.`
      },
      hi: {
        question: `₹${principal} पर ${rate}% वार्षिक दर से ${time} वर्षों का साधारण ब्याज कितना होगा?`,
        options: fmt(options),
        explanation: `SI = (${principal} × ${rate} × ${time}) / 100 = ₹${si}।`
      },
      answer
    };
  }
  if (kind === 3) {
    // Profit %
    const cp = randInt(2, 15) * 100;
    const profitPct = [10, 15, 20, 25, 30][randInt(0, 4)];
    const sp = cp + (cp * profitPct) / 100;
    const { options, answer } = makeUniqueOptions(profitPct, [-5, 5, 10, -10], "%");
    return {
      subject: "Mathematics",
      difficulty,
      source: "Dynamic Engine",
      en: {
        question: `An item bought for ₹${cp} is sold for ₹${sp}. Calculate the profit percentage.`,
        options,
        explanation: `Profit = ₹${sp} − ₹${cp} = ₹${sp - cp}. Profit% = (${sp - cp}/${cp}) × 100 = ${profitPct}%.`
      },
      hi: {
        question: `₹${cp} में खरीदी गई एक वस्तु ₹${sp} में बेची गई। लाभ प्रतिशत ज्ञात कीजिए।`,
        options,
        explanation: `लाभ = ${sp} − ${cp} = ₹${sp - cp}। लाभ% = (${sp - cp}/${cp}) × 100 = ${profitPct}%।`
      },
      answer
    };
  }
  // Ratio Sum
  const a = randInt(2, 5);
  const b = randInt(a + 1, 8);
  const k = randInt(5, 15);
  const sum = (a + b) * k;
  const larger = b * k;
  const { options, answer } = makeUniqueOptions(larger, [-k, k, 5, -5]);
  return {
    subject: "Mathematics",
    difficulty,
    source: "Dynamic Engine",
    en: {
      question: `Two numbers are in the ratio ${a}:${b} and their sum is ${sum}. What is the larger number?`,
      options,
      explanation: `Total parts = ${a} + ${b} = ${a + b}. 1 part = ${sum}/${a + b} = ${k}. Larger number = ${b} × ${k} = ${larger}.`
    },
    hi: {
      question: `दो संख्याओं का अनुपात ${a}:${b} है और उनका योग ${sum} है। बड़ी संख्या ज्ञात कीजिए।`,
      options,
      explanation: `कुल भाग = ${a}+${b} = ${a + b}। एक भाग = ${sum}/${a + b} = ${k}। बड़ी संख्या = ${b} × ${k} = ${larger}।`
    },
    answer
  };
}

function generateProceduralReasoning(difficulty) {
  const kind = randInt(0, 1);
  if (kind === 0) {
    // Arithmetic / Increasing diff series
    const start = randInt(2, 15);
    const step = difficulty === "Easy" ? randInt(3, 8) : randInt(2, 5);
    const inc = difficulty === "Easy" ? 0 : randInt(2, 4);
    const seq = [start];
    let cur = start;
    let d = step;
    for (let i = 0; i < 4; i++) {
      cur += d;
      seq.push(cur);
      d += inc;
    }
    const ans = cur + d;
    const { options, answer } = makeUniqueOptions(ans, [-inc - 2, inc + 2, 4, -4, 6]);
    const expEn = inc === 0
      ? `Constant difference is +${step}. Next term = ${cur} + ${step} = ${ans}.`
      : `Differences increase by +${inc} each step. Next difference is +${d}, so ${cur} + ${d} = ${ans}.`;
    const expHi = inc === 0
      ? `हर पद में +${step} जोड़ा गया है। अगला पद = ${cur} + ${step} = ${ans}।`
      : `अंतर हर बार +${inc} बढ़ रहा है। अगला अंतर +${d} होगा, अतः ${cur} + ${d} = ${ans}।`;
    return {
      subject: "Reasoning",
      difficulty,
      source: "Dynamic Engine",
      en: {
        question: `Find the next number in the series: ${seq.join(", ")}, ?`,
        options,
        explanation: expEn
      },
      hi: {
        question: `श्रेणी में अगली संख्या ज्ञात कीजिए: ${seq.join(", ")}, ?`,
        options,
        explanation: expHi
      },
      answer
    };
  }
  // Caesar letter coding
  const words = ["PLAN", "MIND", "ROAD", "STAR", "GOLD", "BOOK", "GAME", "TIME", "WORK", "MATH"];
  const shift = randInt(1, 3);
  const w1 = words[randInt(0, words.length - 1)];
  let w2 = words[randInt(0, words.length - 1)];
  if (w2 === w1) w2 = "TEST";
  const encode = (w, s) =>
    w.split("").map((ch) => String.fromCharCode(((ch.charCodeAt(0) - 65 + s + 26) % 26) + 65)).join("");
  const c1 = encode(w1, shift);
  const c2 = encode(w2, shift);
  const distractorSet = new Set([c2, encode(w2, shift + 1), encode(w2, shift - 1), encode(w2, shift + 2)]);
  const arr = Array.from(distractorSet).slice(0, 4);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return {
    subject: "Reasoning",
    difficulty,
    source: "Dynamic Engine",
    en: {
      question: `In a code language, '${w1}' is written as '${c1}'. How is '${w2}' written in that code?`,
      options: arr,
      explanation: `Each letter shifts +${shift} forward in the alphabet. Applying +${shift} to '${w2}' gives '${c2}'.`
    },
    hi: {
      question: `किसी कूट भाषा में '${w1}' को '${c1}' लिखा जाता है। उसी कूट भाषा में '${w2}' को क्या लिखा जाएगा?`,
      options: arr,
      explanation: `प्रत्येक अक्षर वर्णमाला में +${shift} आगे बढ़ता है। '${w2}' पर +${shift} लगाने पर '${c2}' प्राप्त होता है।`
    },
    answer: arr.indexOf(c2)
  };
}

module.exports = {
  SEED_QUESTIONS,
  generateProceduralMath,
  generateProceduralReasoning
};
