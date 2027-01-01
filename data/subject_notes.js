"use strict";

/**
 * Complete High-Yield VVI Revision Notes Library (Hindi + English)
 * Covers ALL 11 subjects + General Knowledge for UPSC, State PSC, SSC, Railways, Banking, Police, Defence & Teaching.
 */

const ALL_SUBJECT_NOTES = {
  "Indian Polity": {
    en: {
      title: "Indian Polity – High-Yield VVI Revision Notes",
      keyPoints: [
        "Fundamental Rights (Part III, Art. 12–35): Equality (14–18), Freedom (19–22), Against Exploitation (23–24), Religion (25–28), Culture/Education (29–30), Constitutional Remedies (Art. 32 – Heart & Soul by Dr. Ambedkar).",
        "Article 21: Right to Life & Personal Liberty — along with Art. 20, cannot be suspended even during National Emergency (44th Amendment, 1978).",
        "DPSP (Part IV, Art. 36–51): Borrowed from Ireland; non-justiciable guiding principles for welfare state.",
        "Basic Structure Doctrine: Established in Kesavananda Bharati v. State of Kerala (1973, 13-judge bench).",
        "Emergency Provisions: Art. 352 (National), Art. 356 (President's Rule / State), Art. 360 (Financial – never declared).",
        "Key Amendments: 42nd (Mini Constitution, 1976), 44th (Right to Property moved to Art. 300A), 52nd (Anti-Defection, 10th Schedule), 61st (Voting age 21→18), 73rd (Panchayati Raj, 11th Schedule), 74th (Municipalities, 12th Schedule).",
        "Minimum Ages: Panchayat (21 yrs), Lok Sabha (25 yrs), Rajya Sabha (30 yrs), President/Governor (35 yrs).",
        "Key Bodies: Finance Commission (Art. 280), Election Commission (Art. 324), UPSC (Art. 315), CAG (Art. 148), Attorney General (Art. 76)."
      ]
    },
    hi: {
      title: "भारतीय राजव्यवस्था (Indian Polity) – VVI रिवीजन नोट्स",
      keyPoints: [
        "मौलिक अधिकार (भाग III, अनु. 12–35): समानता (14–18), स्वतंत्रता (19–22), शोषण विरुद्ध (23–24), धर्म (25–28), संस्कृति व शिक्षा (29–30), संवैधानिक उपचार (अनु. 32 – डॉ. अंबेडकर द्वारा 'संविधान की आत्मा')।",
        "अनुच्छेद 21: प्राण और दैहिक स्वतंत्रता का अधिकार — अनु. 20 के साथ यह राष्ट्रीय आपातकाल में भी निलंबित नहीं होता (44वाँ संशोधन, 1978)।",
        "राज्य के नीति निदेशक तत्व (भाग IV, अनु. 36–51): आयरलैंड से लिए गए; न्यायालय में प्रवर्तनीय नहीं।",
        "मूल ढाँचे का सिद्धांत (Basic Structure): केशवानंद भारती मामला (1973, 13 न्यायाधीशों की पीठ) में स्थापित।",
        "आपातकाल अनुच्छेद: अनु. 352 (राष्ट्रीय), अनु. 356 (राष्ट्रपति शासन / राज्य), अनु. 360 (वित्तीय – अभी तक नहीं लगा)।",
        "प्रमुख संशोधन: 42वाँ (लघु संविधान, 1976), 44वाँ (संपत्ति अधिकार अनु. 300A), 52वाँ (दलबदल/10वीं अनुसूची), 61वाँ (मतदान आयु 21→18), 73वाँ (पंचायती राज/11वीं अनुसूची), 74वाँ (नगर पालिका/12वीं अनुसूची)।",
        "न्यूनतम आयु: पंचायत (21), लोकसभा (25), राज्यसभा (30), राष्ट्रपति/राज्यपाल (35 वर्ष)।",
        "प्रमुख संवैधानिक संस्थाएँ: वित्त आयोग (अनु. 280), निर्वाचन आयोग (अनु. 324), UPSC (अनु. 315), CAG (अनु. 148), महान्यायवादी (अनु. 76)।"
      ]
    }
  },
  "History": {
    en: {
      title: "Indian History – High-Yield VVI Revision Notes",
      keyPoints: [
        "Indus Valley Sites: Harappa (Ravi river), Mohenjo-daro (Great Bath, Indus), Lothal (Dockyard, Gujarat), Kalibangan (Ploughed field, Rajasthan).",
        "Maurya Empire: Founded by Chandragupta Maurya (322 BCE) with Kautilya's help. Ashoka's 13th Major Rock Edict describes the Kalinga War (261 BCE).",
        "Important Battles: First Battle of Panipat (1526: Babur vs Ibrahim Lodi), Battle of Plassey (1757: Clive vs Siraj-ud-Daulah), Battle of Buxar (1764: Hector Munro vs Combined forces).",
        "Socio-Religious Reforms: Brahmo Samaj (1828, Raja Ram Mohan Roy), Arya Samaj (1875, Dayananda Saraswati), Ramakrishna Mission (1897, Swami Vivekananda), Satyashodhak Samaj (1873, Jyotirao Phule).",
        "British Land Revenue: Permanent Settlement (1793, Cornwallis – Bengal/Bihar), Ryotwari (Thomas Munro – Madras/Bombay), Mahalwari (Holt Mackenzie – NW India).",
        "Key INC Sessions: 1885 Bombay (W. C. Bonnerjee), 1907 Surat Split, 1916 Lucknow Pact (A. C. Mazumdar), 1929 Lahore 'Purna Swaraj' (J. L. Nehru), 1931 Karachi (Sardar Patel).",
        "Gandhian Timeline: Champaran (1917), Non-Cooperation (1920), Dandi March (12 Mar 1930), Quit India Movement (8 Aug 1942 – 'Do or Die')."
      ]
    },
    hi: {
      title: "भारतीय इतिहास (History) – VVI रिवीजन नोट्स",
      keyPoints: [
        "सिंधु घाटी स्थल: हड़प्पा (रावी नदी), मोहनजोदड़ो (वृहद स्नानागार, सिंधु), लोथल (बंदरगाह/गोदीवाड़ा, गुजरात), कालीबंगा (जुते हुए खेत, राजस्थान)।",
        "मौर्य साम्राज्य: संस्थापक चंद्रगुप्त मौर्य (322 ई.पू., चाणक्य की मदद से)। अशोक के 13वें शिलालेख में कलिंग युद्ध (261 ई.पू.) का वर्णन है।",
        "प्रमुख युद्ध: पानीपत प्रथम (1526: बाबर बनाम इब्राहिम लोदी), प्लासी (1757: क्लाइव बनाम सिराजुद्दौला), बक्सर (1764: हेक्टर मुनरो)।",
        "समाज सुधार आंदोलन: ब्रह्म समाज (1828, राजा राममोहन राय), आर्य समाज (1875, दयानंद सरस्वती), रामकृष्ण मिशन (1897, विवेकानंद), सत्यशोधक समाज (1873, ज्योतिराव फुले)।",
        "भू-राजस्व व्यवस्था: स्थायी बंदोबस्त (1793, लॉर्ड कॉर्नवालिस), रैयतवाड़ी (थॉमस मुनरो), महालवाड़ी (हॉल्ट मैकेंजी)।",
        "कांग्रेस अधिवेशन: 1885 बंबई (व्योमेश चंद्र बनर्जी), 1907 सूरत विभाजन, 1916 लखनऊ (अंबिका चरण मजूमदार), 1929 लाहौर 'पूर्ण स्वराज' (नेहरू), 1931 कराची (पटेल)।",
        "गांधी युग: चंपारण (1917), असहयोग (1920), दांडी मार्च (12 मार्च 1930), भारत छोड़ो आंदोलन (8 अगस्त 1942 – 'करो या मरो')।"
      ]
    }
  },
  "Geography": {
    en: {
      title: "Geography (India & World) – VVI Revision Notes",
      keyPoints: [
        "Tropic of Cancer (23°30′ N): Passes through 8 Indian states — Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram.",
        "Coastline & Borders: Longest coastline — Gujarat (~1,600 km). Longest land border — Bangladesh (4,096 km). Palk Strait separates India & Sri Lanka.",
        "Key Rivers: Ganga (longest in India), Kosi ('Sorrow of Bihar'), Damodar ('Sorrow of Bengal'), Narmada & Tapi (west-flowing, rift valley). Narmada & Son originate from Amarkantak.",
        "Lakes: Wular (largest freshwater, J&K), Chilika (largest brackish lagoon, Odisha), Sambhar (inland salt lake, Rajasthan), Loktak (floating Phumdis, Manipur).",
        "Soils: Alluvial (most fertile, Indo-Gangetic plain), Black/Regur (best for cotton, Deccan Trap), Red (iron oxide), Laterite (tea/coffee/cashew).",
        "Atmosphere Layers: Troposphere (weather), Stratosphere (Ozone layer O3), Mesosphere (coldest, meteors burn), Thermosphere (ionosphere/radio waves).",
        "Important Passes & Peaks: Zoji La (Srinagar–Leh), Nathu La (Sikkim), Shipki La (HP). Nanda Devi (7,816 m) is highest peak wholly in India."
      ]
    },
    hi: {
      title: "भूगोल (Geography) – VVI रिवीजन नोट्स",
      keyPoints: [
        "कर्क रेखा (23°30′ उत्तरी अक्षांश): भारत के 8 राज्यों (गुजरात, राजस्थान, म.प्र., छत्तीसगढ़, झारखंड, प. बंगाल, त्रिपुरा, मिजोरम) से गुजरती है।",
        "तटरेखा और सीमाएँ: सबसे लंबी तटरेखा — गुजरात (~1,600 किमी)। सबसे लंबी स्थलीय सीमा — बांग्लादेश (4,096 किमी)। पाक जलडमरूमध्य भारत व श्रीलंका को अलग करता है।",
        "प्रमुख नदियाँ: गंगा (सबसे लंबी), कोसी ('बिहार का शोक'), दामोदर ('बंगाल का शोक'), नर्मदा व ताप्ती (पश्चिम की ओर बहने वाली)। अमरकंटक से नर्मदा और सोन निकलती हैं।",
        "प्रमुख झीलें: वूलर (सबसे बड़ी मीठे पानी की, J&K), चिल्का (सबसे बड़ी खारे पानी की लैगून, ओडिशा), सांभर (राजस्थान), लोकटक (मणिपुर)।",
        "मिट्टियाँ: जलोढ़ (सर्वाधिक उपजाऊ), काली/रेगुर (कपास के लिए सर्वोत्तम), लाल (आयरन ऑक्साइड), लैटेराइट (चाय/कॉफी/काजू)।",
        "वायुमंडल की परतें: क्षोभमंडल (मौसम), समतापमंडल (ओजोन परत O3), मध्यमंडल (सबसे ठंडी), तापमंडल (आयनमंडल/रेडियो तरंगें)।",
        "प्रमुख दर्रे व चोटियाँ: जोजिला (श्रीनगर–लेह), नाथू ला (सिक्किम), शिपकी ला (हिमाचल)। नंदा देवी (7,816 मी) पूर्णतः भारत में सबसे ऊँची चोटी है।"
      ]
    }
  },
  "Economy": {
    en: {
      title: "Indian Economy & Banking – VVI Revision Notes",
      keyPoints: [
        "RBI Basics: Established 1935 (Hilton Young Commission), nationalized 1949, HQ in Mumbai (since 1937).",
        "Monetary Policy Tools: Repo Rate (RBI lends short-term to banks), Reverse Repo, Bank Rate (long-term), CRR (cash reserve with RBI), SLR (liquid assets kept by banks themselves).",
        "NITI Aayog: Replaced Planning Commission on 1 Jan 2015; PM is ex-officio Chairperson; acts as policy think-tank.",
        "Five-Year Plans: 1st (Harrod-Domar – Agriculture), 2nd (P. C. Mahalanobis – Heavy Industry), 5th (Garibi Hatao).",
        "GST: Implemented 1 July 2017 (101st Amendment); subsumed indirect taxes (VAT, Excise, Service Tax) — NOT Income/Corporate tax.",
        "Inflation Benchmarks: CPI (Combined) released by NSO (MoSPI) is RBI's target benchmark (4% ± 2%). Stagflation = High inflation + High unemployment + Low growth.",
        "Direct vs Indirect Tax: Direct (Income Tax, Corporate Tax) — burden cannot be shifted. Indirect (GST, Customs) — shifted to consumer."
      ]
    },
    hi: {
      title: "भारतीय अर्थव्यवस्था एवं बैंकिंग – VVI रिवीजन नोट्स",
      keyPoints: [
        "RBI परिचय: स्थापना 1935 (हिल्टन यंग आयोग), राष्ट्रीयकरण 1949, मुख्यालय मुंबई (1937 से)।",
        "मौद्रिक नीति उपकरण: रेपो दर (RBI द्वारा बैंकों को अल्पकालिक ऋण), रिवर्स रेपो, बैंक दर, CRR (नकद आरक्षित अनुपात), SLR (वैधानिक तरलता अनुपात)।",
        "नीति आयोग: 1 जनवरी 2015 को योजना आयोग की जगह बना; अध्यक्ष प्रधानमंत्री होते हैं।",
        "पंचवर्षीय योजनाएँ: पहली (हैरोड-डोमर – कृषि), दूसरी (महालनोबिस – भारी उद्योग), पाँचवीं (गरीबी हटाओ)।",
        "GST: 1 जुलाई 2017 से लागू (101वाँ संशोधन); अप्रत्यक्ष कर (VAT, उत्पाद, सेवा कर) समाहित — आयकर व निगम कर शामिल नहीं।",
        "मुद्रास्फीति: CPI (संयुक्त) NSO द्वारा जारी होता है (RBI लक्ष्य 4% ± 2%)। स्टैगफ्लेशन = उच्च महंगाई + मंदी + बेरोजगारी।",
        "प्रत्यक्ष बनाम अप्रत्यक्ष कर: प्रत्यक्ष (आयकर, निगम कर) — भार हस्तांतरित नहीं होता। अप्रत्यक्ष (GST) — उपभोक्ता पर जाता है।"
      ]
    }
  },
  "General Science": {
    en: {
      title: "General Science – High-Frequency Exam Cheat Sheet",
      keyPoints: [
        "Key SI Units: Current = Ampere, Voltage = Volt, Resistance = Ohm, Power = Watt, Force = Newton, Pressure = Pascal, Work/Energy = Joule.",
        "Vitamins & Deficiency: A → Night Blindness, B1 → Beriberi, C → Scurvy, D → Rickets (sunlight synthesis), K → Blood clotting failure.",
        "Human Body: Powerhouse = Mitochondria; Protein factory = Ribosome; Suicidal bag = Lysosome; Insulin (Pancreas) regulates sugar; O− Universal Donor; AB+ Universal Recipient.",
        "Human Brain: Cerebrum (intelligence/memory), Cerebellum (balance/posture), Medulla Oblongata (heartbeat/breathing).",
        "Chemistry Essentials: Pure water pH = 7; Stomach acid = HCl; Baking Soda = NaHCO3; Washing Soda = Na2CO3; Liquid metal = Mercury (Hg); Gold = Au, Silver = Ag.",
        "Alloys: Brass = Cu + Zn, Bronze = Cu + Sn, Solder = Pb + Sn, Stainless Steel = Fe + Cr + Ni + C.",
        "Physics Shortcuts: Ohm's Law V = IR; Myopia → Concave lens, Hypermetropia → Convex lens; Sky blue → Rayleigh Scattering; Earth Escape Velocity = 11.2 km/s; Sound cannot travel in vacuum."
      ]
    },
    hi: {
      title: "सामान्य विज्ञान – VVI परीक्षा रिवीजन शीट",
      keyPoints: [
        "प्रमुख SI मात्रक: धारा = एम्पियर, विभवांतर = वोल्ट, प्रतिरोध = ओम, शक्ति = वाट, बल = न्यूटन, दाब = पास्कल, कार्य/ऊर्जा = जूल।",
        "विटामिन और कमी: A → रतौंधी, B1 → बेरी-बेरी, C → स्कर्वी, D → रिकेट्स (सूर्य प्रकाश से), K → रक्त का थक्का न जमना।",
        "कोशिका व शरीर: पावरहाउस = माइटोकॉन्ड्रिया; प्रोटीन फैक्ट्री = राइबोसोम; आत्महत्या की थैली = लाइसोसोम; इंसुलिन (अग्न्याशय) शुगर नियंत्रित करता है; O− सर्वदाता।",
        "मस्तिष्क: सेरेब्रम (बुद्धि/स्मृति), सेरेबेलम (संतुलन), मेडुला (हृदय गति/श्वसन)।",
        "रसायन: शुद्ध जल pH = 7; आमाशय अम्ल = HCl; बेकिंग सोडा = NaHCO3; धावन सोडा = Na2CO3; द्रव धातु = पारा (Hg); सोना = Au।",
        "मिश्र धातुएँ: पीतल = Cu + Zn, काँसा = Cu + Sn, सोल्डर = Pb + Sn।",
        "भौतिकी: ओम नियम V = IR; निकट दृष्टि दोष → अवतल लेंस, दूर दृष्टि → उत्तल लेंस; नीला आकाश → प्रकीर्णन; पलायन वेग = 11.2 किमी/से; ध्वनि निर्वात में नहीं चलती।"
      ]
    }
  },
  "Mathematics": {
    en: {
      title: "Quantitative Aptitude – Must-Know VVI Formulas",
      keyPoints: [
        "Percentage Fractions: 50%=1/2, 25%=1/4, 20%=1/5, 16.67%=1/6, 12.5%=1/8, 10%=1/10, 33.33%=1/3.",
        "Price/Consumption: Price ↑ r% → Reduce consumption by [r/(100+r)] × 100%.",
        "Profit & Loss: Profit% = (SP−CP)/CP × 100. Discount is always calculated on Marked Price (MP).",
        "Simple & Compound Interest: SI = (P×R×T)/100. For 2 years, CI − SI = P × (R/100)².",
        "Time & Work: If A takes a days and B takes b days, together = (a×b)/(a+b) days. Pipes: Add inlet rates, subtract outlet rate.",
        "Speed, Distance & Time: km/h → m/s multiply by 5/18; m/s → km/h multiply by 18/5.",
        "Algebra Identities: If x + 1/x = n → x² + 1/x² = n² − 2, and x³ + 1/x³ = n³ − 3n.",
        "Mensuration: Circle Area = πr², Circumference = 2πr, Cylinder Volume = πr²h, Cone Volume = (1/3)πr²h."
      ]
    },
    hi: {
      title: "गणित (Mathematics) – सबसे महत्वपूर्ण VVI सूत्र",
      keyPoints: [
        "प्रतिशत भिन्न: 50%=1/2, 25%=1/4, 20%=1/5, 16.67%=1/6, 12.5%=1/8, 33.33%=1/3।",
        "मूल्य व खपत: मूल्य r% बढ़े → खपत कमी% = [r/(100+r)] × 100।",
        "लाभ और हानि: लाभ% = (विक्रय−क्रय)/क्रय × 100। छूट हमेशा अंकित मूल्य (MP) पर दी जाती है।",
        "ब्याज: SI = (P×R×T)/100। 2 वर्षों के लिए CI − SI = P × (R/100)²।",
        "कार्य और समय: A=a दिन, B=b दिन → मिलकर = (a×b)/(a+b) दिन। नल: खाली करने वाला नल घटाएँ।",
        "चाल-दूरी-समय: km/h → m/s के लिए × 5/18, और m/s → km/h के लिए × 18/5।",
        "बीजगणित: यदि x + 1/x = n, तो x² + 1/x² = n² − 2 और x³ + 1/x³ = n³ − 3n।",
        "क्षेत्रमिति: वृत्त क्षेत्रफल = πr², परिधि = 2πr, बेलन आयतन = πr²h, शंकु आयतन = (1/3)πr²h।"
      ]
    }
  },
  "Reasoning": {
    en: {
      title: "Reasoning – VVI Patterns & Shortcut Tricks",
      keyPoints: [
        "Number Series Priority: (1) Constant diff, (2) Double difference, (3) × ratio ± k, (4) Squares/Cubes (n²±1, n³±1), (5) Prime numbers (2, 3, 5, 7, 11, 13...).",
        "Alphabet Positions (EJOTY): E=5, J=10, O=15, T=20, Y=25. Opposite pair sum is always 27 (A↔Z, B↔Y, C↔X, M↔N).",
        "Ranking Formula: Total = Left + Right − 1. Hence Right = Total − Left + 1.",
        "Clock Angle Formula: Smaller angle between hands = |30H − 5.5M| (if >180°, subtract from 360°).",
        "Calendar Rule: Non-leap year (365 days) has 1 odd day (starts & ends on same day). Leap year (366 days) has 2 odd days.",
        "Direction Sense: North–East–South–West clockwise. Cancel opposite directions (N vs S, E vs W), then apply Pythagoras if perpendicular."
      ]
    },
    hi: {
      title: "रीजनिंग (Reasoning) – VVI पैटर्न व शॉर्टकट ट्रिक्स",
      keyPoints: [
        "संख्या श्रेणी क्रम: (1) समान अंतर, (2) दोहरा अंतर, (3) गुणा ± k, (4) वर्ग/घन (n²±1, n³±1), (5) अभाज्य संख्याएँ (2, 3, 5, 7, 11, 13...)।",
        "अक्षर क्रम (EJOTY): E=5, J=10, O=15, T=20, Y=25। विपरीत अक्षरों का योग हमेशा 27 होता है (A↔Z, B↔Y, M↔N)।",
        "रैंकिंग सूत्र: कुल = बाएँ + दाएँ − 1। अतः दाएँ = कुल − बाएँ + 1।",
        "घड़ी का कोण: |30H − 5.5M| (यदि मान 180° से अधिक आए तो 360° से घटाएँ)।",
        "कैलेंडर: साधारण वर्ष (365 दिन) = 1 विषम दिन (पहला व अंतिम दिन समान)। लीप वर्ष (366 दिन) = 2 विषम दिन।",
        "दिशा ज्ञान: उत्तर–पूर्व–दक्षिण–पश्चिम। विपरीत दिशाएँ घटाएँ, लंबवत हों तो पाइथागोरस लगाएँ।"
      ]
    }
  },
  "Computer Awareness": {
    en: {
      title: "Computer Awareness – Banking & SSC VVI Notes",
      keyPoints: [
        "CPU Components: ALU (Arithmetic Logic Unit), CU (Control Unit), Registers (fastest temporary memory).",
        "Memory Units: 8 Bits = 1 Byte, 1 KB = 1024 B, 1 MB = 1024 KB, 1 GB = 1024 MB, 1 TB = 1024 GB.",
        "Volatile vs Non-Volatile: RAM & Cache are volatile (cleared on power off). ROM, SSD, HDD are non-volatile.",
        "Key Shortcuts: Ctrl+C (Copy), Ctrl+V (Paste), Ctrl+Z (Undo), Ctrl+Y (Redo), Shift+Delete (Permanent delete), Win+L (Lock PC).",
        "Networking Protocols & Ports: HTTP (80), HTTPS (443 – TLS encrypted), FTP (21), SMTP (25 – email send), POP3 (110), DNS (53).",
        "Generations: 1st (Vacuum Tubes), 2nd (Transistors), 3rd (IC Chips), 4th (Microprocessors), 5th (AI & ULSI)."
      ]
    },
    hi: {
      title: "कंप्यूटर जागरूकता – बैंकिंग व SSC VVI नोट्स",
      keyPoints: [
        "CPU के भाग: ALU (गणित व तर्क), CU (नियंत्रण इकाई), रजिस्टर (सबसे तेज अस्थायी मेमोरी)।",
        "मेमोरी इकाइयाँ: 8 बिट = 1 बाइट, 1 KB = 1024 B, 1 MB = 1024 KB, 1 GB = 1024 MB, 1 TB = 1024 GB।",
        "मेमोरी प्रकार: RAM और Cache अस्थायी (Volatile) हैं। ROM, SSD और HDD स्थायी (Non-Volatile) हैं।",
        "प्रमुख शॉर्टकट: Ctrl+C (कॉपी), Ctrl+V (पेस्ट), Ctrl+Z (Undo), Shift+Delete (स्थायी डिलीट), Win+L (स्क्रीन लॉक)।",
        "प्रोटोकॉल व पोर्ट: HTTP (80), HTTPS (443 – सुरक्षित), FTP (21), SMTP (25 – ईमेल भेजना), DNS (53)।",
        "कंप्यूटर पीढ़ियाँ: 1ली (वैक्यूम ट्यूब), 2री (ट्रांजिस्टर), 3री (IC चिप), 4थी (माइक्रोप्रोसेसर), 5वीं (AI)।"
      ]
    }
  },
  "English Language": {
    en: {
      title: "English Language – SSC & Banking VVI Cheat Sheet",
      keyPoints: [
        "High-Freq Synonyms/Antonyms: Abundant ↔ Scarce, Candid ↔ Deceitful, Diligent ↔ Lazy, Benevolent ↔ Cruel, Ephemeral ↔ Permanent.",
        "Top Idioms: Break the ice (start conversation), Once in a blue moon (rarely), Burn the midnight oil (study late), Hit the nail on the head (exact right).",
        "One-Word Substitutions: Polyglot (speaks many languages), Altruist (helps others), Agnostic (doubts God's knowledge), Omniscient (knows everything).",
        "Voice Change Rule: Simple Past (V2) → Passive 'was/were + V3'. Continuous → 'being + V3'. Perfect → 'been + V3'.",
        "Golden Grammar Rules: 'Each/Every/Neither/Either' take a singular verb. 'Since' = point of time; 'For' = duration."
      ]
    },
    hi: {
      title: "English Language – SSC व बैंकिंग VVI नोट्स",
      keyPoints: [
        "प्रमुख Synonyms/Antonyms: Abundant (प्रचुर) ↔ Scarce (कम), Diligent (परिश्रमी) ↔ Lazy, Benevolent (दयालु) ↔ Cruel, Ephemeral (क्षणिक) ↔ Permanent।",
        "महत्वपूर्ण मुहावरे: Break the ice (चुप्पी तोड़कर बात शुरू करना), Once in a blue moon (कभी-कभार), Burn the midnight oil (देर रात तक पढ़ना)।",
        "One-Word: Polyglot (बहुभाषी), Altruist (परोपकारी), Agnostic (अज्ञेयवादी), Omniscient (सर्वज्ञ)।",
        "Active→Passive: Simple Past (V2) → was/were + V3। Continuous → being + V3। Perfect → been + V3।",
        "व्याकरण नियम: Each/Every/Neither के साथ Singular verb लगता है। Since = निश्चित समय, For = अवधि।"
      ]
    }
  },
  "Hindi Grammar": {
    en: {
      title: "हिन्दी व्याकरण (Hindi Grammar) – VVI नोट्स",
      keyPoints: [
        "संधि ट्रिक: दीर्घ (आ/ई/ऊ जैसे विद्या+आलय=विद्यालय), गुण (ए/ओ/अर् जैसे नर+इंद्र=नरेंद्र), वृद्धि (ऐ/औ), यण (य/व/र से पहले आधा वर्ण)।",
        "समास पहचान: अव्ययीभाव (यथा/प्रति/आ — यथाशक्ति), तत्पुरुष (कारक चिह्न लोप), द्वंद्व (और/योजक — माता-पिता), बहुव्रीहि (तीसरा अर्थ — लंबोदर)।",
        "पर्यायवाची ट्रिक: जल + ज = कमल (जलज, पंकज, नीरज); जल + द = बादल (जलद, नीरद, वारिद); जल + धि = समुद्र (जलधि, वारिधि)।",
        "महत्वपूर्ण विलोम: आकाश–पाताल, उत्थान–पतन, अनुराग–विराग, अज्ञ–विज्ञ, जटिल–सरल, उत्कृष्ट–निकृष्ट।",
        "मुहावरे: आँख का तारा (अत्यंत प्रिय), नौ दो ग्यारह होना (भाग जाना), आग बबूला होना (अत्यंत क्रोधित होना)।"
      ]
    },
    hi: {
      title: "हिन्दी व्याकरण – SSC GD / Police / TET VVI नोट्स",
      keyPoints: [
        "संधि ट्रिक: दीर्घ (आ/ई/ऊ — विद्या+आलय=विद्यालय), गुण (ए/ओ/अर् — नर+इंद्र=नरेंद्र), वृद्धि (ऐ/औ), यण (य/व से पहले आधा वर्ण — प्रति+एक=प्रत्येक)।",
        "समास पहचान: अव्ययीभाव (यथा/प्रति/आ — यथाशक्ति), तत्पुरुष (कारक चिह्न लोप), द्वंद्व (माता-पिता), बहुव्रीहि (तीसरा विशेष अर्थ — लंबोदर)।",
        "पर्यायवाची गोल्डन ट्रिक: जल+ज = कमल (पंकज, नीरज); जल+द = बादल (जलद, वारिद); जल+धि = समुद्र (जलधि, नीरधि)।",
        "प्रमुख विलोम: आकाश–पाताल, उत्थान–पतन, अनुराग–विराग, अज्ञ–विज्ञ, उत्कृष्ट–निकृष्ट।",
        "प्रमुख मुहावरे: आँख का तारा (अत्यंत प्रिय), नौ दो ग्यारह होना (भाग जाना), कमर कसना (तैयार हो जाना)।"
      ]
    }
  },
  "Current Affairs & Static GK": {
    en: {
      title: "Current Affairs & Static GK – High-Yield VVI Notes",
      keyPoints: [
        "Important National/World Days: 15 Jan (Army Day), 28 Feb (National Science Day – Raman Effect), 22 Mar (Water Day), 22 Apr (Earth Day), 5 Jun (Environment Day), 21 Jun (Yoga Day).",
        "International HQs: ICJ (The Hague, Netherlands), WHO/ILO/WTO (Geneva), UN HQ & UNICEF (New York), UNESCO (Paris), IAEA/OPEC (Vienna).",
        "Space & Science Centres: ISRO HQ (Bengaluru), Satish Dhawan Space Centre (Sriharikota, AP), Vikram Sarabhai (Thiruvananthapuram), DRDO HQ (New Delhi).",
        "Classic Books: Discovery of India (J. L. Nehru), Hind Swaraj (M. K. Gandhi), Annihilation of Caste (B. R. Ambedkar), Gitanjali (R. N. Tagore).",
        "Awards: Highest Civilian = Bharat Ratna (1954). Highest Wartime Gallantry = Param Vir Chakra. Classical Dances: Bharatanatyam (TN), Kuchipudi (AP), Kathakali (Kerala), Kathak (UP), Odissi (Odisha)."
      ]
    },
    hi: {
      title: "समसामयिकी एवं स्टैटिक GK – VVI नोट्स",
      keyPoints: [
        "प्रमुख दिवस: 15 जनवरी (थल सेना दिवस), 28 फरवरी (राष्ट्रीय विज्ञान दिवस – रमन प्रभाव), 22 मार्च (जल दिवस), 22 अप्रैल (पृथ्वी दिवस), 5 जून (पर्यावरण दिवस), 21 जून (योग दिवस)।",
        "अंतर्राष्ट्रीय मुख्यालय: ICJ (द हेग), WHO/ILO/WTO (जिनेवा), UN व UNICEF (न्यूयॉर्क), UNESCO (पेरिस), IAEA/OPEC (वियना)।",
        "अंतरिक्ष व रक्षा: ISRO मुख्यालय (बेंगलुरु), सतीश धवन केंद्र (श्रीहरिकोटा), DRDO मुख्यालय (नई दिल्ली)।",
        "प्रमुख पुस्तकें: डिस्कवरी ऑफ इंडिया (नेहरू), हिंद स्वराज (गांधी), गीतांजलि (रवींद्रनाथ टैगोर), एनिहिलेशन ऑफ कास्ट (डॉ. अंबेडकर)।",
        "पुरस्कार व नृत्य: सर्वोच्च नागरिक सम्मान = भारत रत्न (1954)। भरतनाट्यम (तमिलनाडु), कुचिपुड़ी (आंध्र प्रदेश), कथकली (केरल), कथक (उ.प्र.), ओडिसी (ओडिशा)।"
      ]
    }
  }
};

// Fallback alias for General Knowledge
ALL_SUBJECT_NOTES["General Knowledge"] = ALL_SUBJECT_NOTES["Current Affairs & Static GK"];

module.exports = { ALL_SUBJECT_NOTES };
