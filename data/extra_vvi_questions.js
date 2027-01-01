"use strict";

/**
 * Extended VVI Competitive Exam Question Bank (UPSC, State PSC, SSC CGL, Banking, Railways, Defence, Teaching)
 * All subjects strictly tagged so choosing any subject returns ONLY that subject's questions.
 */

const EXTRA_VVI_QUESTIONS = [
  // ==================== INDIAN POLITY (UPSC / PSC / SSC / Police) ====================
  {
    subject: "Indian Polity",
    difficulty: "Easy",
    examTags: "UPSC CSE,BPSC,UPPSC,SSC CGL,SSC CHSL,RRB NTPC,State Police",
    en: {
      question: "Which Article of the Indian Constitution guarantees the 'Right to Life and Personal Liberty'?",
      options: ["Article 19", "Article 20", "Article 21", "Article 22"],
      explanation: "Article 21 declares that no person shall be deprived of his life or personal liberty except according to procedure established by law."
    },
    hi: {
      question: "भारतीय संविधान का कौन-सा अनुच्छेद 'प्राण और दैहिक स्वतंत्रता के संरक्षण' का अधिकार देता है?",
      options: ["अनुच्छेद 19", "अनुच्छेद 20", "अनुच्छेद 21", "अनुच्छेद 22"],
      explanation: "अनुच्छेद 21 जीवन और व्यक्तिगत स्वतंत्रता के अधिकार की गारंटी देता है। 44वें संशोधन (1978) के अनुसार आपातकाल में भी अनु. 20 व 21 निलंबित नहीं होते।"
    },
    answer: 2
  },
  {
    subject: "Indian Polity",
    difficulty: "Medium",
    examTags: "UPSC CSE,BPSC,UPPSC,MPPSC,SSC CGL,RRB NTPC",
    en: {
      question: "Which Constitutional Amendment made Panchayati Raj institutions a constitutional body?",
      options: ["71st Amendment", "72nd Amendment", "73rd Amendment", "74th Amendment"],
      explanation: "The 73rd Amendment Act, 1992 added Part IX and the 11th Schedule (29 subjects) for Panchayati Raj. The 74th covers Municipalities."
    },
    hi: {
      question: "किस संविधान संशोधन द्वारा पंचायती राज संस्थाओं को संवैधानिक दर्जा प्रदान किया गया?",
      options: ["71वाँ संशोधन", "72वाँ संशोधन", "73वाँ संशोधन", "74वाँ संशोधन"],
      explanation: "73वें संविधान संशोधन अधिनियम, 1992 द्वारा भाग IX और 11वीं अनुसूची (29 विषय) जोड़ी गई। 74वाँ संशोधन नगर पालिकाओं से संबंधित है।"
    },
    answer: 2
  },
  {
    subject: "Indian Polity",
    difficulty: "Hard",
    examTags: "UPSC CSE,UPSC CDS,BPSC,UPPSC,SSC CGL",
    en: {
      question: "In which landmark judgment did the Supreme Court establish the 'Basic Structure Doctrine' of the Constitution?",
      options: ["Golaknath Case (1967)", "Kesavananda Bharati Case (1973)", "Minerva Mills Case (1980)", "Maneka Gandhi Case (1978)"],
      explanation: "In Kesavananda Bharati v. State of Kerala (1973), a 13-judge bench ruled that Parliament can amend the Constitution but cannot destroy its Basic Structure."
    },
    hi: {
      question: "सर्वोच्च न्यायालय ने किस ऐतिहासिक मामले में संविधान के 'मूल ढाँचे का सिद्धांत' (Basic Structure Doctrine) दिया था?",
      options: ["गोलकनाथ मामला (1967)", "केशवानंद भारती मामला (1973)", "मिनर्वा मिल्स मामला (1980)", "मेनका गांधी मामला (1978)"],
      explanation: "केशवानंद भारती बनाम केरल राज्य (1973) में 13 न्यायाधीशों की पीठ ने कहा कि संसद संशोधन कर सकती है पर मूल ढाँचा नहीं बदल सकती।"
    },
    answer: 1
  },
  {
    subject: "Indian Polity",
    difficulty: "Medium",
    examTags: "UPSC CSE,BPSC,UPPSC,SSC CGL,SSC CHSL,RRB NTPC",
    en: {
      question: "Who administers the oath of office to the President of India?",
      options: ["Prime Minister", "Vice-President", "Chief Justice of India", "Speaker of Lok Sabha"],
      explanation: "Under Article 60, the Chief Justice of India (or the senior-most judge of the Supreme Court in their absence) administers the oath to the President."
    },
    hi: {
      question: "भारत के राष्ट्रपति को पद की शपथ कौन दिलाता है?",
      options: ["प्रधानमंत्री", "उपराष्ट्रपति", "भारत के मुख्य न्यायाधीश", "लोकसभा अध्यक्ष"],
      explanation: "अनुच्छेद 60 के अनुसार भारत के मुख्य न्यायाधीश (या उनकी अनुपस्थिति में सर्वोच्च न्यायालय के वरिष्ठतम न्यायाधीश) राष्ट्रपति को शपथ दिलाते हैं।"
    },
    answer: 2
  },
  {
    subject: "Indian Polity",
    difficulty: "Hard",
    examTags: "UPSC CSE,UPSC CDS,BPSC,UPPSC,RPSC RAS",
    en: {
      question: "Under which Article does the Supreme Court have the power to issue writs for the enforcement of Fundamental Rights?",
      options: ["Article 32", "Article 131", "Article 136", "Article 226"],
      explanation: "Article 32 empowers the Supreme Court to issue writs (called 'Heart and Soul' of the Constitution by Dr. Ambedkar). High Courts use Article 226."
    },
    hi: {
      question: "किस अनुच्छेद के अंतर्गत सर्वोच्च न्यायालय मौलिक अधिकारों के प्रवर्तन के लिए रिट जारी करता है?",
      options: ["अनुच्छेद 32", "अनुच्छेद 131", "अनुच्छेद 136", "अनुच्छेद 226"],
      explanation: "अनुच्छेद 32 के तहत सुप्रीम कोर्ट रिट जारी करता है (डॉ. अंबेडकर ने इसे संविधान की आत्मा कहा)। हाई कोर्ट अनुच्छेद 226 का प्रयोग करता है।"
    },
    answer: 0
  },
  {
    subject: "Indian Polity",
    difficulty: "Medium",
    examTags: "UPSC CSE,BPSC,SSC CGL,RRB NTPC,State Police",
    en: {
      question: "Who presides over the joint sitting of both Houses of Parliament?",
      options: ["President of India", "Vice-President", "Speaker of Lok Sabha", "Prime Minister"],
      explanation: "Under Article 118(4), the Speaker of the Lok Sabha presides over a joint sitting called by the President under Article 108."
    },
    hi: {
      question: "संसद के दोनों सदनों की संयुक्त बैठक की अध्यक्षता कौन करता है?",
      options: ["राष्ट्रपति", "उपराष्ट्रपति", "लोकसभा अध्यक्ष", "प्रधानमंत्री"],
      explanation: "अनुच्छेद 108 के तहत राष्ट्रपति संयुक्त बैठक बुलाते हैं, और अनुच्छेद 118(4) के अनुसार लोकसभा अध्यक्ष इसकी अध्यक्षता करते हैं।"
    },
    answer: 2
  },
  {
    subject: "Indian Polity",
    difficulty: "Easy",
    examTags: "SSC GD,SSC CHSL,RRB NTPC,State Police,BPSC",
    en: {
      question: "Which Constitutional Amendment lowered the voting age from 21 years to 18 years in India?",
      options: ["42nd Amendment", "52nd Amendment", "61st Amendment", "86th Amendment"],
      explanation: "The 61st Constitutional Amendment Act, 1988 (effective 1989) reduced the voting age from 21 to 18 years."
    },
    hi: {
      question: "किस संविधान संशोधन द्वारा भारत में मतदान की आयु 21 वर्ष से घटाकर 18 वर्ष की गई?",
      options: ["42वाँ संशोधन", "52वाँ संशोधन", "61वाँ संशोधन", "86वाँ संशोधन"],
      explanation: "61वें संविधान संशोधन अधिनियम, 1988 द्वारा मतदान की न्यूनतम आयु 21 से घटाकर 18 वर्ष कर दी गई।"
    },
    answer: 2
  },
  {
    subject: "Indian Polity",
    difficulty: "Hard",
    examTags: "UPSC CSE,UPSC CDS,BPSC,UPPSC,SSC CGL",
    en: {
      question: "The Finance Commission of India is constituted every 5 years by the President under which Article?",
      options: ["Article 265", "Article 275", "Article 280", "Article 300A"],
      explanation: "Article 280 empowers the President to constitute a Finance Commission every five years to recommend tax sharing between Centre and States."
    },
    hi: {
      question: "राष्ट्रपति द्वारा प्रत्येक 5 वर्ष पर वित्त आयोग का गठन किस अनुच्छेद के अंतर्गत किया जाता है?",
      options: ["अनुच्छेद 265", "अनुच्छेद 275", "अनुच्छेद 280", "अनुच्छेद 300A"],
      explanation: "अनुच्छेद 280 के तहत केंद्र और राज्यों के बीच करों के बंटवारे की सिफारिश हेतु वित्त आयोग का गठन किया जाता है।"
    },
    answer: 2
  },

  // ==================== HISTORY ====================
  {
    subject: "History",
    difficulty: "Easy",
    examTags: "UPSC CSE,BPSC,SSC CGL,SSC GD,RRB NTPC,State Police",
    en: {
      question: "Who founded the Maurya Empire?",
      options: ["Ashoka", "Bindusara", "Chandragupta Maurya", "Brihadratha"],
      explanation: "Chandragupta Maurya founded the Maurya Empire in 322 BCE with the guidance of Chanakya (Kautilya), overthrowing the Nanda dynasty."
    },
    hi: {
      question: "मौर्य साम्राज्य की स्थापना किसने की थी?",
      options: ["अशोक", "बिंदुसार", "चंद्रगुप्त मौर्य", "बृहद्रथ"],
      explanation: "चंद्रगुप्त मौर्य ने चाणक्य (कौटिल्य) की सहायता से 322 ईसा पूर्व में नंद वंश का अंत कर मौर्य साम्राज्य की स्थापना की।"
    },
    answer: 2
  },
  {
    subject: "History",
    difficulty: "Medium",
    examTags: "UPSC CSE,UPSC CDS,BPSC,UPPSC,SSC CGL,RRB NTPC",
    en: {
      question: "Which Indus Valley Civilization site is famous for its ancient dockyard?",
      options: ["Harappa", "Mohenjo-daro", "Lothal", "Kalibangan"],
      explanation: "Lothal (in Gujarat) had the world's earliest known dockyard connected to the Sabarmati river system."
    },
    hi: {
      question: "सिंधु घाटी सभ्यता का कौन-सा स्थल अपने प्राचीन बंदरगाह (गोदीवाड़ा / Dockyard) के लिए प्रसिद्ध है?",
      options: ["हड़प्पा", "मोहनजोदड़ो", "लोथल", "कालीबंगा"],
      explanation: "गुजरात स्थित लोथल सिंधु सभ्यता का प्रमुख बंदरगाह नगर था जहाँ विशाल गोदीवाड़ा (Dockyard) प्राप्त हुआ है।"
    },
    answer: 2
  },
  {
    subject: "History",
    difficulty: "Medium",
    examTags: "UPSC CSE,BPSC,UPPSC,SSC CGL,SSC CHSL",
    en: {
      question: "Who presided over the historic 1916 Lucknow Session of the Indian National Congress?",
      options: ["Bal Gangadhar Tilak", "Ambica Charan Mazumdar", "Annie Besant", "Dadabhai Naoroji"],
      explanation: "Ambica Charan Mazumdar presided over the 1916 Lucknow Session where Moderates and Extremists reunited and the Lucknow Pact was signed with the Muslim League."
    },
    hi: {
      question: "1916 के ऐतिहासिक लखनऊ कांग्रेस अधिवेशन की अध्यक्षता किसने की थी?",
      options: ["बाल गंगाधर तिलक", "अंबिका चरण मजूमदार", "एनी बेसेंट", "दादाभाई नौरोजी"],
      explanation: "1916 के लखनऊ अधिवेशन में अंबिका चरण मजूमदार अध्यक्ष थे, जहाँ नरम दल व गरम दल एक हुए और लखनऊ समझौता हुआ।"
    },
    answer: 1
  },
  {
    subject: "History",
    difficulty: "Hard",
    examTags: "UPSC CSE,UPSC CDS,BPSC,UPPSC,MPPSC",
    en: {
      question: "The 'Permanent Settlement' (Zamindari System) in Bengal was introduced in 1793 by whom?",
      options: ["Warren Hastings", "Lord Cornwallis", "Lord Wellesley", "Lord Dalhousie"],
      explanation: "Lord Cornwallis introduced the Permanent Settlement in 1793 across Bengal, Bihar, and Orissa. Ryotwari was introduced by Thomas Munro."
    },
    hi: {
      question: "बंगाल में 1793 में 'स्थायी बंदोबस्त' (जमींदारी प्रथा) किसने लागू किया था?",
      options: ["वॉरेन हेस्टिंग्स", "लॉर्ड कॉर्नवालिस", "लॉर्ड वेलेजली", "लॉर्ड डलहौजी"],
      explanation: "लॉर्ड कॉर्नवालिस ने 1793 में बंगाल, बिहार और ओडिशा में स्थायी बंदोबस्त लागू किया था।"
    },
    answer: 1
  },
  {
    subject: "History",
    difficulty: "Medium",
    examTags: "UPSC CSE,BPSC,SSC CGL,RRB NTPC,State Police",
    en: {
      question: "Who started the 'Dandi March' (Salt Satyagraha) on 12 March 1930?",
      options: ["Subhas Chandra Bose", "Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel"],
      explanation: "Mahatma Gandhi led 78 followers from Sabarmati Ashram to Dandi (240 miles) on 12 March 1930 to break the British salt law."
    },
    hi: {
      question: "12 मार्च 1930 को 'दांडी मार्च' (नमक सत्याग्रह) किसने प्रारंभ किया था?",
      options: ["सुभाष चंद्र बोस", "महात्मा गांधी", "जवाहरलाल नेहरू", "सरदार पटेल"],
      explanation: "महात्मा गांधी ने 12 मार्च 1930 को साबरमती आश्रम से 78 अनुयायियों के साथ दांडी यात्रा शुरू कर नमक कानून तोड़ा था।"
    },
    answer: 1
  },
  {
    subject: "History",
    difficulty: "Hard",
    examTags: "UPSC CSE,BPSC,UPPSC,SSC CGL",
    en: {
      question: "Which inscription of Ashoka describes the horrors of the Kalinga War?",
      options: ["Major Rock Edict I", "Major Rock Edict VII", "Major Rock Edict XIII", "Pillar Edict II"],
      explanation: "Major Rock Edict XIII vividly describes the Kalinga War (261 BCE) and Ashoka's transformation toward Dhamma (non-violence)."
    },
    hi: {
      question: "अशोक के किस शिलालेख में कलिंग युद्ध की भयावहता और हृदय परिवर्तन का वर्णन मिलता है?",
      options: ["शिलालेख I", "शिलालेख VII", "शिलालेख XIII (13वाँ)", "स्तंभलेख II"],
      explanation: "13वें वृहद शिलालेख में 261 ईसा पूर्व के कलिंग युद्ध और अशोक के धम्म विजय की नीति अपनाने का वर्णन है।"
    },
    answer: 2
  },
  {
    subject: "History",
    difficulty: "Easy",
    examTags: "SSC GD,SSC CHSL,RRB NTPC,State Police,BPSC",
    en: {
      question: "The First Battle of Panipat (1526) was fought between Babur and whom?",
      options: ["Rana Sanga", "Ibrahim Lodi", "Sher Shah Suri", "Hemu"],
      explanation: "Babur defeated Ibrahim Lodi in the First Battle of Panipat (21 April 1526), founding the Mughal Empire in India."
    },
    hi: {
      question: "पानीपत का प्रथम युद्ध (1526) बाबर और किसके बीच लड़ा गया था?",
      options: ["राणा सांगा", "इब्राहिम लोदी", "शेरशाह सूरी", "हेमू"],
      explanation: "21 अप्रैल 1526 को बाबर ने इब्राहिम लोदी को हराकर भारत में मुगल साम्राज्य की नींव रखी थी।"
    },
    answer: 1
  },

  // ==================== GEOGRAPHY ====================
  {
    subject: "Geography",
    difficulty: "Easy",
    examTags: "UPSC CSE,BPSC,SSC CGL,SSC GD,RRB NTPC,State Police",
    en: {
      question: "Which latitude passes almost through the middle of India?",
      options: ["Equator", "Tropic of Cancer", "Tropic of Capricorn", "Arctic Circle"],
      explanation: "The Tropic of Cancer (23°30′ N) passes through 8 Indian states: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram."
    },
    hi: {
      question: "कौन-सी अक्षांश रेखा भारत के लगभग मध्य से होकर गुजरती है?",
      options: ["भूमध्य रेखा", "कर्क रेखा", "मकर रेखा", "आर्कटिक वृत्त"],
      explanation: "कर्क रेखा (23°30′ उत्तरी अक्षांश) भारत के 8 राज्यों (गुजरात, राजस्थान, म.प्र., छत्तीसगढ़, झारखंड, प. बंगाल, त्रिपुरा, मिजोरम) से गुजरती है।"
    },
    answer: 1
  },
  {
    subject: "Geography",
    difficulty: "Medium",
    examTags: "UPSC CSE,UPSC CDS,BPSC,UPPSC,SSC CGL,RRB NTPC",
    en: {
      question: "Which soil in India is most suitable for cotton cultivation?",
      options: ["Alluvial Soil", "Black Soil (Regur)", "Laterite Soil", "Red Soil"],
      explanation: "Black soil (Regur soil), rich in lime, iron, and moisture-retention capacity, is ideal for growing cotton in the Deccan Trap."
    },
    hi: {
      question: "भारत में कपास की खेती के लिए कौन-सी मिट्टी सर्वाधिक उपयुक्त होती है?",
      options: ["जलोढ़ मिट्टी", "काली मिट्टी (रेगुर)", "लैटेराइट मिट्टी", "लाल मिट्टी"],
      explanation: "दक्कन के पठार में पाई जाने वाली काली (रेगुर) मिट्टी नमी धारण करने की क्षमता के कारण कपास के लिए सर्वोत्तम होती है।"
    },
    answer: 1
  },
  {
    subject: "Geography",
    difficulty: "Medium",
    examTags: "UPSC CSE,BPSC,UPPSC,SSC CGL,RRB NTPC",
    en: {
      question: "Which river originates from Amarkantak Plateau in Madhya Pradesh?",
      options: ["Godavari", "Narmada", "Krishna", "Kaveri"],
      explanation: "Both Narmada (west-flowing) and Son (north-flowing) originate from the Amarkantak plateau."
    },
    hi: {
      question: "मध्य प्रदेश के अमरकंटक पठार से किस नदी का उद्गम होता है?",
      options: ["गोदावरी", "नर्मदा", "कृष्णा", "कावेरी"],
      explanation: "नर्मदा (पश्चिम की ओर बहने वाली) और सोन नदियों का उद्गम अमरकंटक पठार से होता है।"
    },
    answer: 1
  },
  {
    subject: "Geography",
    difficulty: "Hard",
    examTags: "UPSC CSE,UPSC CDS,BPSC,UPPSC,RPSC RAS",
    en: {
      question: "Which atmospheric layer contains the ozone layer that absorbs harmful UV radiation?",
      options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"],
      explanation: "The Stratosphere (12–50 km altitude) houses the ozone layer (O3), protecting life on Earth from ultraviolet rays."
    },
    hi: {
      question: "हानिकारक पराबैंगनी (UV) किरणों को अवशोषित करने वाली ओजोन परत किस वायुमंडलीय परत में पाई जाती है?",
      options: ["क्षोभमंडल (Troposphere)", "समतापमंडल (Stratosphere)", "मध्यमंडल (Mesosphere)", "तापमंडल (Thermosphere)"],
      explanation: "समतापमंडल में ओजोन परत (O3) स्थित होती है जो सूर्य की हानिकारक UV किरणों से पृथ्वी की रक्षा करती है।"
    },
    answer: 1
  },
  {
    subject: "Geography",
    difficulty: "Medium",
    examTags: "UPSC CSE,SSC CGL,RRB NTPC,State Police",
    en: {
      question: "Which is the highest peak in the Indian Himalayan region (wholly in India)?",
      options: ["Mount Everest", "Kanchenjunga", "Nanda Devi", "Kamet"],
      explanation: "Nanda Devi (7,816 m) in Uttarakhand is the highest peak lying entirely within India. Kanchenjunga (8,586 m) sits on the India–Nepal border."
    },
    hi: {
      question: "पूरी तरह से भारत के भीतर स्थित हिमालय की सबसे ऊँची चोटी कौन-सी है?",
      options: ["माउंट एवरेस्ट", "कंचनजंगा", "नंदा देवी", "कामेट"],
      explanation: "उत्तराखंड स्थित नंदा देवी (7,816 मी) पूर्णतः भारत में स्थित सबसे ऊँची चोटी है। कंचनजंगा भारत-नेपाल सीमा पर है।"
    },
    answer: 2
  },

  // ==================== ECONOMY ====================
  {
    subject: "Economy",
    difficulty: "Easy",
    examTags: "UPSC CSE,IBPS PO,IBPS Clerk,SBI PO,SBI Clerk,SSC CGL,RRB NTPC",
    en: {
      question: "Which institution replaced the Planning Commission of India on 1 January 2015?",
      options: ["Finance Commission", "NITI Aayog", "RBI Monetary Council", "Economic Advisory Board"],
      explanation: "NITI Aayog (National Institution for Transforming India) replaced the Planning Commission in 2015 with the Prime Minister as its Chairperson."
    },
    hi: {
      question: "1 जनवरी 2015 को भारत के योजना आयोग के स्थान पर किस संस्था का गठन किया गया?",
      options: ["वित्त आयोग", "नीति आयोग (NITI Aayog)", "मौद्रिक परिषद", "आर्थिक सलाहकार बोर्ड"],
      explanation: "1 जनवरी 2015 को योजना आयोग की जगह नीति आयोग (National Institution for Transforming India) का गठन किया गया। इसके अध्यक्ष प्रधानमंत्री होते हैं।"
    },
    answer: 1
  },
  {
    subject: "Economy",
    difficulty: "Medium",
    examTags: "UPSC CSE,IBPS PO,SBI PO,RBI Assistant,SSC CGL,BPSC",
    en: {
      question: "What does 'CRR' stand for in Indian banking?",
      options: ["Credit Reserve Ratio", "Cash Reserve Ratio", "Capital Return Rate", "Central Repo Rate"],
      explanation: "CRR (Cash Reserve Ratio) is the minimum percentage of a bank's total deposits (NDTL) that must be kept in cash with the RBI."
    },
    hi: {
      question: "भारतीय बैंकिंग व्यवस्था में 'CRR' का पूर्ण रूप क्या है?",
      options: ["क्रेडिट रिजर्व रेश्यो", "कैश रिजर्व रेश्यो (नकद आरक्षित अनुपात)", "कैपिटल रिटर्न रेट", "सेंट्रल रेपो रेट"],
      explanation: "CRR (नकद आरक्षित अनुपात) वह न्यूनतम प्रतिशत है जो वाणिज्यिक बैंकों को अपनी कुल जमा का नकद रूप में RBI के पास रखना होता है।"
    },
    answer: 1
  },
  {
    subject: "Economy",
    difficulty: "Hard",
    examTags: "UPSC CSE,IBPS PO,SBI PO,RBI Assistant,BPSC,UPPSC",
    en: {
      question: "What is 'Stagflation' in economics?",
      options: ["High growth with low inflation", "High inflation combined with stagnant growth and high unemployment", "Negative inflation (deflation)", "Rapid drop in currency value"],
      explanation: "Stagflation is a difficult economic condition marked simultaneously by slow/stagnant GDP growth, high unemployment, and rising inflation."
    },
    hi: {
      question: "अर्थशास्त्र में 'स्टैगफ्लेशन' (Stagflation) का क्या अर्थ है?",
      options: ["कम मुद्रास्फीति के साथ उच्च विकास", "उच्च मुद्रास्फीति के साथ आर्थिक मंदी और बेरोजगारी", "नकारात्मक मुद्रास्फीति", "मुद्रा के मूल्य में तीव्र गिरावट"],
      explanation: "स्टैगफ्लेशन वह स्थिति है जब अर्थव्यवस्था में महंगाई (मुद्रास्फीति) ऊँची हो और साथ में आर्थिक विकास रुका हुआ व बेरोजगारी अधिक हो।"
    },
    answer: 1
  },
  {
    subject: "Economy",
    difficulty: "Medium",
    examTags: "UPSC CSE,IBPS PO,SBI PO,SSC CGL,RRB NTPC",
    en: {
      question: "Which agency calculates and publishes the Consumer Price Index (CPI) combined for India?",
      options: ["RBI", "NSO (MoSPI)", "SEBI", "Finance Ministry"],
      explanation: "The National Statistical Office (NSO) under MoSPI releases CPI (Combined), which RBI uses as the primary inflation target benchmark."
    },
    hi: {
      question: "भारत में उपभोक्ता मूल्य सूचकांक (CPI) कौन-सी संस्था जारी करती है?",
      options: ["RBI", "राष्ट्रीय सांख्यिकी कार्यालय (NSO)", "SEBI", "वित्त मंत्रालय"],
      explanation: "सांख्यिकी और कार्यक्रम कार्यान्वयन मंत्रालय के अंतर्गत NSO उपभोक्ता मूल्य सूचकांक (CPI) जारी करता है।"
    },
    answer: 1
  },

  // ==================== COMPUTER AWARENESS ====================
  {
    subject: "Computer Awareness",
    difficulty: "Easy",
    examTags: "IBPS PO,IBPS Clerk,SBI Clerk,SSC CGL,SSC CHSL,RRB NTPC,Delhi Police",
    en: {
      question: "Which of the following is considered the 'brain' of a computer system?",
      options: ["RAM", "Hard Disk", "CPU", "Motherboard"],
      explanation: "The Central Processing Unit (CPU) executes instructions and performs arithmetic/logic operations."
    },
    hi: {
      question: "निम्नलिखित में से किसे कंप्यूटर का 'मस्तिष्क' (Brain) कहा जाता है?",
      options: ["RAM", "हार्ड डिस्क", "CPU", "मदरबोर्ड"],
      explanation: "सेंट्रल प्रोसेसिंग यूनिट (CPU) सभी निर्देशों को प्रोसेस और नियंत्रित करता है।"
    },
    answer: 2
  },
  {
    subject: "Computer Awareness",
    difficulty: "Medium",
    examTags: "IBPS PO,IBPS Clerk,SBI Clerk,SSC CGL,SSC CHSL,RRB NTPC",
    en: {
      question: "Which shortcut key is used to permanently delete a file without moving it to the Recycle Bin in Windows?",
      options: ["Ctrl + Delete", "Shift + Delete", "Alt + Delete", "Ctrl + Shift + X"],
      explanation: "Shift + Delete bypasses the Recycle Bin and permanently removes the selected file or folder."
    },
    hi: {
      question: "Windows में किसी फाइल को Recycle Bin में भेजे बिना स्थायी रूप से डिलीट करने की शॉर्टकट की क्या है?",
      options: ["Ctrl + Delete", "Shift + Delete", "Alt + Delete", "Ctrl + Shift + X"],
      explanation: "Shift + Delete दबाने से फाइल Recycle Bin में नहीं जाती और सीधे स्थायी रूप से हट जाती है।"
    },
    answer: 1
  },
  {
    subject: "Computer Awareness",
    difficulty: "Medium",
    examTags: "IBPS PO,SBI PO,SSC CGL,SSC CHSL,RRB JE",
    en: {
      question: "Which protocol is used for secure encrypted web browsing (port 443)?",
      options: ["HTTP", "FTP", "HTTPS", "SMTP"],
      explanation: "HTTPS (Hypertext Transfer Protocol Secure) uses TLS/SSL encryption on port 443 to protect web traffic."
    },
    hi: {
      question: "सुरक्षित एवं एन्क्रिप्टेड वेब ब्राउजिंग (पोर्ट 443) के लिए किस प्रोटोकॉल का उपयोग होता है?",
      options: ["HTTP", "FTP", "HTTPS", "SMTP"],
      explanation: "HTTPS (TLS/SSL एन्क्रिप्शन के साथ) पोर्ट 443 पर डेटा को सुरक्षित रूप से भेजता है।"
    },
    answer: 2
  },
  {
    subject: "Computer Awareness",
    difficulty: "Easy",
    examTags: "IBPS Clerk,SSC GD,SSC CHSL,Delhi Police,RRB NTPC",
    en: {
      question: "1 Gigabyte (GB) is equal to how many Megabytes (MB) in binary storage?",
      options: ["512 MB", "1000 MB", "1024 MB", "2048 MB"],
      explanation: "In binary computing, 1 KB = 1024 B, 1 MB = 1024 KB, and 1 GB = 1024 MB."
    },
    hi: {
      question: "बाइनरी मेमोरी में 1 गीगाबाइट (GB) कितने मेगाबाइट (MB) के बराबर होता है?",
      options: ["512 MB", "1000 MB", "1024 MB", "2048 MB"],
      explanation: "बाइनरी प्रणाली में 1 GB = 1024 MB और 1 MB = 1024 KB होता है।"
    },
    answer: 2
  },
  {
    subject: "Computer Awareness",
    difficulty: "Hard",
    examTags: "IBPS PO,SBI PO,SSC CGL,RRB JE",
    en: {
      question: "Which memory is volatile and loses its stored data as soon as power is turned off?",
      options: ["ROM", "RAM", "SSD", "EPROM"],
      explanation: "RAM (Random Access Memory) is volatile temporary memory. ROM, SSD, and EPROM are non-volatile."
    },
    hi: {
      question: "कौन-सी मेमोरी अस्थायी (Volatile) होती है और बिजली बंद होते ही उसका डेटा मिट जाता है?",
      options: ["ROM", "RAM", "SSD", "EPROM"],
      explanation: "RAM (Random Access Memory) एक वोलाटाइल मेमोरी है, जबकि ROM और SSD स्थायी मेमोरी हैं।"
    },
    answer: 1
  },

  // ==================== ENGLISH LANGUAGE ====================
  {
    subject: "English Language",
    difficulty: "Easy",
    examTags: "SSC CGL,SSC CHSL,SSC MTS,SSC CPO,IBPS PO,IBPS Clerk,SBI PO,CDS,NDA",
    en: {
      question: "Choose the correct synonym of the word 'ABUNDANT'.",
      options: ["Scarce", "Plentiful", "Empty", "Weak"],
      explanation: "'Abundant' means existing in large quantities. Its synonym is 'Plentiful', and antonym is 'Scarce'."
    },
    hi: {
      question: "शब्द 'ABUNDANT' (प्रचुर) का सही पर्यायवाची (Synonym) चुनिए।",
      options: ["Scarce (कम)", "Plentiful (प्रचुर)", "Empty (खाली)", "Weak (कमजोर)"],
      explanation: "'Abundant' का अर्थ बहुत अधिक मात्रा में होता है, जिसका सही Synonym 'Plentiful' है।"
    },
    answer: 1
  },
  {
    subject: "English Language",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,SSC CPO,IBPS PO,SBI PO,UPSC CDS,NDA",
    en: {
      question: "What is the meaning of the idiom 'Break the ice'?",
      options: ["To start a fight", "To make people feel relaxed and start a conversation", "To cancel a plan", "To work very hard"],
      explanation: "'Break the ice' means to initiate conversation in a socially awkward or tense situation."
    },
    hi: {
      question: "मुहावरे 'Break the ice' का सही अर्थ क्या है?",
      options: ["झगड़ा शुरू करना", "चुप्पी तोड़कर बातचीत शुरू करना", "योजना रद्द करना", "कठिन परिश्रम करना"],
      explanation: "'Break the ice' का अर्थ किसी असहज स्थिति में चुप्पी तोड़कर सहज बातचीत शुरू करना होता है।"
    },
    answer: 1
  },
  {
    subject: "English Language",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,SSC CPO,IBPS PO,CDS,NDA",
    en: {
      question: "One word substitution: 'A person who speaks many languages'.",
      options: ["Monoglot", "Polyglot", "Agnostic", "Altruist"],
      explanation: "A 'Polyglot' speaks many languages. An 'Altruist' helps others selflessly; 'Agnostic' doubts knowledge of God."
    },
    hi: {
      question: "One Word Substitution: 'कई भाषाएँ बोलने वाला व्यक्ति' को अंग्रेजी में क्या कहते हैं?",
      options: ["Monoglot", "Polyglot", "Agnostic", "Altruist"],
      explanation: "कई भाषाएँ जानने/बोलने वाले व्यक्ति को 'Polyglot' (बहुभाषी) कहते हैं।"
    },
    answer: 1
  },
  {
    subject: "English Language",
    difficulty: "Hard",
    examTags: "SSC CGL,IBPS PO,SBI PO,UPSC CDS",
    en: {
      question: "Choose the correct passive voice: 'The teacher praised the honest student.'",
      options: ["The honest student is praised by the teacher.", "The honest student was praised by the teacher.", "The honest student had been praised by the teacher.", "The teacher was praised by the honest student."],
      explanation: "Simple past active ('praised') changes to passive 'was/were + V3' → 'was praised'."
    },
    hi: {
      question: "सही Passive Voice चुनिए: 'The teacher praised the honest student.'",
      options: ["The honest student is praised by the teacher.", "The honest student was praised by the teacher.", "The honest student had been praised by the teacher.", "The teacher was praised by the honest student."],
      explanation: "Simple Past (V2 = praised) का Passive Voice 'was/were + V3' होता है, अतः 'was praised' सही है।"
    },
    answer: 1
  },

  // ==================== HINDI GRAMMAR ====================
  {
    subject: "Hindi Grammar",
    difficulty: "Easy",
    examTags: "SSC GD,UP Police,Bihar Police,UPTET,CTET,BPSC,State Police",
    en: {
      question: "'कमल' शब्द का सही पर्यायवाची कौन-सा है?",
      options: ["जलद", "पंकज", "नीरद", "वारिद"],
      explanation: "'पंकज' (कीचड़ में जन्म लेने वाला) कमल का पर्यायवाची है। 'जलद', 'नीरद' और 'वारिद' बादल के पर्यायवाची हैं।"
    },
    hi: {
      question: "'कमल' शब्द का सही पर्यायवाची कौन-सा है?",
      options: ["जलद", "पंकज", "नीरद", "वारिद"],
      explanation: "'पंकज' कमल का पर्यायवाची है। जिन शब्दों के अंत में 'द' हो (जलद, नीरद, वारिद) वे बादल के पर्यायवाची होते हैं।"
    },
    answer: 1
  },
  {
    subject: "Hindi Grammar",
    difficulty: "Medium",
    examTags: "SSC GD,UP Police,Bihar Police,UPTET,CTET,BPSC",
    en: {
      question: "'विद्यालय' शब्द में कौन-सी संधि है?",
      options: ["गुण संधि", "दीर्घ स्वर संधि", "वृद्धि संधि", "यण संधि"],
      explanation: "विद्या + आलय = विद्यालय (आ + आ = आ)। समान स्वर मिलकर दीर्घ बनाते हैं, अतः यह दीर्घ स्वर संधि है।"
    },
    hi: {
      question: "'विद्यालय' शब्द में कौन-सी संधि है?",
      options: ["गुण संधि", "दीर्घ स्वर संधि", "वृद्धि संधि", "यण संधि"],
      explanation: "विद्या + आलय = विद्यालय (आ + आ = आ), इसलिए यह दीर्घ स्वर संधि है।"
    },
    answer: 1
  },
  {
    subject: "Hindi Grammar",
    difficulty: "Medium",
    examTags: "SSC GD,UP Police,Bihar Police,UPTET,CTET",
    en: {
      question: "'यथाशक्ति' शब्द में कौन-सा समास है?",
      options: ["तत्पुरुष समास", "कर्मधारय समास", "अव्ययीभाव समास", "द्वंद्व समास"],
      explanation: "जहाँ प्रथम पद अव्यय हो (यथा, प्रति, आ, अनु), वहाँ अव्ययीभाव समास होता है। यथाशक्ति = शक्ति के अनुसार।"
    },
    hi: {
      question: "'यथाशक्ति' शब्द में कौन-सा समास है?",
      options: ["तत्पुरुष समास", "कर्मधारय समास", "अव्ययीभाव समास", "द्वंद्व समास"],
      explanation: "जिस समास का पहला पद अव्यय या उपसर्ग हो (जैसे यथा, प्रति, आ), वह अव्ययीभाव समास होता है।"
    },
    answer: 2
  },
  {
    subject: "Hindi Grammar",
    difficulty: "Easy",
    examTags: "SSC GD,UP Police,Bihar Police,UPTET,CTET",
    en: {
      question: "'आकाश' शब्द का विलोम शब्द क्या है?",
      options: ["धरती", "पाताल", "समुद्र", "पर्वत"],
      explanation: "'आकाश' का शुद्ध विलोम 'पाताल' होता है, जबकि 'धरती' का विलोम 'आसमान' या 'गगन' माना जाता है।"
    },
    hi: {
      question: "'आकाश' शब्द का शुद्ध विलोम शब्द क्या है?",
      options: ["धरती", "पाताल", "समुद्र", "पर्वत"],
      explanation: "व्याकरण के अनुसार 'आकाश' का शुद्ध विलोम शब्द 'पाताल' है।"
    },
    answer: 1
  },

  // ==================== CURRENT AFFAIRS & STATIC GK ====================
  {
    subject: "Current Affairs & Static GK",
    difficulty: "Easy",
    examTags: "UPSC CSE,BPSC,SSC CGL,SSC GD,RRB NTPC,IBPS PO,State Police",
    en: {
      question: "When is National Science Day celebrated every year in India?",
      options: ["15 January", "28 February", "22 April", "5 June"],
      explanation: "National Science Day is celebrated on 28 February to mark C. V. Raman's discovery of the Raman Effect (1928)."
    },
    hi: {
      question: "भारत में राष्ट्रीय विज्ञान दिवस प्रतिवर्ष कब मनाया जाता है?",
      options: ["15 जनवरी", "28 फरवरी", "22 अप्रैल", "5 जून"],
      explanation: "सर सी. वी. रमन द्वारा 'रमन प्रभाव' की खोज (28 फरवरी 1928) के सम्मान में प्रतिवर्ष 28 फरवरी को राष्ट्रीय विज्ञान दिवस मनाया जाता है।"
    },
    answer: 1
  },
  {
    subject: "Current Affairs & Static GK",
    difficulty: "Medium",
    examTags: "UPSC CSE,BPSC,SSC CGL,RRB NTPC,IBPS PO",
    en: {
      question: "Where is the headquarters of the International Court of Justice (ICJ)?",
      options: ["Geneva", "New York", "The Hague", "Vienna"],
      explanation: "The ICJ is the only principal UN organ located outside New York — at the Peace Palace in The Hague, Netherlands."
    },
    hi: {
      question: "अंतर्राष्ट्रीय न्यायालय (ICJ) का मुख्यालय कहाँ स्थित है?",
      options: ["जिनेवा", "न्यूयॉर्क", "द हेग (नीदरलैंड)", "वियना"],
      explanation: "संयुक्त राष्ट्र का एकमात्र प्रमुख अंग जो न्यूयॉर्क के बाहर है — द हेग (नीदरलैंड) के पीस पैलेस में स्थित है।"
    },
    answer: 2
  },
  {
    subject: "Current Affairs & Static GK",
    difficulty: "Medium",
    examTags: "UPSC CSE,BPSC,SSC CGL,SSC CHSL,RRB NTPC",
    en: {
      question: "Who is the author of the famous book 'Discovery of India'?",
      options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Dr. B. R. Ambedkar", "Maulana Abul Kalam Azad"],
      explanation: "Jawaharlal Nehru wrote 'The Discovery of India' while imprisoned in Ahmednagar Fort (1942–1946)."
    },
    hi: {
      question: "प्रसिद्ध पुस्तक 'डिस्कवरी ऑफ इंडिया' (भारत एक खोज) के लेखक कौन हैं?",
      options: ["महात्मा गांधी", "जवाहरलाल नेहरू", "डॉ. भीमराव अंबेडकर", "मौलाना अबुल कलाम आजाद"],
      explanation: "पंडित जवाहरलाल नेहरू ने यह पुस्तक अहमदनगर जेल (1942–46) में लिखी थी।"
    },
    answer: 1
  },
  {
    subject: "Current Affairs & Static GK",
    difficulty: "Easy",
    examTags: "SSC GD,SSC CGL,RRB NTPC,IBPS PO,UPSC CDS",
    en: {
      question: "Where is ISRO's Satish Dhawan Space Centre (launch pad) located?",
      options: ["Bengaluru", "Thiruvananthapuram", "Sriharikota", "Hyderabad"],
      explanation: "Satish Dhawan Space Centre (SHAR) is located in Sriharikota, Andhra Pradesh. ISRO HQ is in Bengaluru."
    },
    hi: {
      question: "ISRO का सतीश धवन अंतरिक्ष केंद्र (रॉकेट प्रक्षेपण केंद्र) कहाँ स्थित है?",
      options: ["बेंगलुरु", "तिरुवनंतपुरम", "श्रीहरिकोटा", "हैदराबाद"],
      explanation: "सतीश धवन अंतरिक्ष केंद्र (SHAR) आंध्र प्रदेश के श्रीहरिकोटा में स्थित है। ISRO का मुख्यालय बेंगलुरु में है।"
    },
    answer: 2
  },
  {
    subject: "Current Affairs & Static GK",
    difficulty: "Hard",
    examTags: "UPSC CSE,BPSC,SSC CGL,IBPS PO,SBI PO",
    en: {
      question: "Which is India's highest civilian award?",
      options: ["Padma Vibhushan", "Bharat Ratna", "Padma Bhushan", "Param Vir Chakra"],
      explanation: "Bharat Ratna (instituted 1954) is India's highest civilian award. Param Vir Chakra is the highest wartime gallantry award."
    },
    hi: {
      question: "भारत का सर्वोच्च नागरिक सम्मान कौन-सा है?",
      options: ["पद्म विभूषण", "भारत रत्न", "पद्म भूषण", "परमवीर चक्र"],
      explanation: "1954 में स्थापित 'भारत रत्न' भारत का सर्वोच्च नागरिक सम्मान है। परमवीर चक्र सर्वोच्च सैन्य वीरता पुरस्कार है।"
    },
    answer: 1
  },

  // ==================== BALANCED VVI ADDITIONS (≥10Q PER SUBJECT) ====================
  // --- Economy (+2 -> 10 total) ---
  {
    subject: "Economy",
    difficulty: "Easy",
    examTags: "UPSC CSE,BPSC,SSC CGL,IBPS PO,SBI Clerk,RRB NTPC",
    en: {
      question: "Where is the headquarters of NABARD (National Bank for Agriculture and Rural Development) located?",
      options: ["New Delhi", "Mumbai", "Hyderabad", "Pune"],
      explanation: "NABARD was established on 12 July 1982 on the recommendation of the B. Sivaraman Committee, with its headquarters in Mumbai."
    },
    hi: {
      question: "नाबार्ड (NABARD) का मुख्यालय कहाँ स्थित है?",
      options: ["नई दिल्ली", "मुंबई", "हैदराबाद", "पुणे"],
      explanation: "नाबार्ड की स्थापना 12 जुलाई 1982 को बी. शिवरामन समिति की सिफारिश पर हुई थी और इसका मुख्यालय मुंबई में है।"
    },
    answer: 1
  },
  {
    subject: "Economy",
    difficulty: "Medium",
    examTags: "UPSC CSE,SSC CGL,IBPS PO,SBI PO,RBI Assistant",
    en: {
      question: "Which body regulates the securities (stock) market in India?",
      options: ["RBI", "SEBI", "IRDAI", "TRAI"],
      explanation: "SEBI (Securities and Exchange Board of India) regulates the capital/stock market in India. It received statutory powers in 1992."
    },
    hi: {
      question: "भारत में शेयर (प्रतिभूति) बाजार का नियामक कौन है?",
      options: ["RBI", "SEBI", "IRDAI", "TRAI"],
      explanation: "सेबी (SEBI) भारत में पूंजी और शेयर बाजार को नियंत्रित करता है। इसे 1992 में वैधानिक दर्जा मिला था।"
    },
    answer: 1
  },

  // --- Current Affairs & Static GK (+2 -> 10 total) ---
  {
    subject: "Current Affairs & Static GK",
    difficulty: "Easy",
    examTags: "SSC GD,SSC CGL,RRB NTPC,UP Police,Bihar Police,CTET",
    en: {
      question: "When is World Environment Day celebrated every year?",
      options: ["22 April", "5 June", "16 September", "11 July"],
      explanation: "World Environment Day is celebrated on 5 June every year since 1973, led by UNEP."
    },
    hi: {
      question: "विश्व पर्यावरण दिवस प्रतिवर्ष कब मनाया जाता है?",
      options: ["22 अप्रैल", "5 जून", "16 सितंबर", "11 जुलाई"],
      explanation: "विश्व पर्यावरण दिवस प्रतिवर्ष 5 जून को मनाया जाता है (22 अप्रैल = पृथ्वी दिवस, 16 सितंबर = ओजोन दिवस)।"
    },
    answer: 1
  },
  {
    subject: "Current Affairs & Static GK",
    difficulty: "Medium",
    examTags: "UPSC CSE,BPSC,SSC CGL,RRB NTPC,IBPS PO",
    en: {
      question: "Where is the headquarters of the World Health Organization (WHO) located?",
      options: ["Paris", "Geneva", "New York", "Rome"],
      explanation: "WHO was established on 7 April 1948 and its headquarters is in Geneva, Switzerland."
    },
    hi: {
      question: "विश्व स्वास्थ्य संगठन (WHO) का मुख्यालय कहाँ स्थित है?",
      options: ["पेरिस", "जिनेवा", "न्यूयॉर्क", "रोम"],
      explanation: "WHO की स्थापना 7 अप्रैल 1948 को हुई थी और इसका मुख्यालय जिनेवा (स्विट्जरलैंड) में है।"
    },
    answer: 1
  },

  // --- Computer Awareness (+5 -> 10 total) ---
  {
    subject: "Computer Awareness",
    difficulty: "Easy",
    examTags: "SSC CGL,SSC CHSL,IBPS Clerk,RRB NTPC,Delhi Police",
    en: {
      question: "What does 'URL' stand for in computer networking?",
      options: ["Universal Resource Link", "Uniform Resource Locator", "Unified Register Location", "Uniform Reference Line"],
      explanation: "URL stands for Uniform Resource Locator — the web address used to locate a resource on the Internet."
    },
    hi: {
      question: "कंप्यूटर नेटवर्किंग में 'URL' का पूर्ण रूप क्या है?",
      options: ["Universal Resource Link", "Uniform Resource Locator", "Unified Register Location", "Uniform Reference Line"],
      explanation: "URL का पूर्ण रूप Uniform Resource Locator होता है, जो इंटरनेट पर किसी वेब पेज का पता दर्शाता है।"
    },
    answer: 1
  },
  {
    subject: "Computer Awareness",
    difficulty: "Easy",
    examTags: "SSC CHSL,SSC CGL,IBPS Clerk,Delhi Police,UP Police",
    en: {
      question: "Which shortcut key is used to 'Paste' copied text in Windows?",
      options: ["Ctrl + C", "Ctrl + X", "Ctrl + V", "Ctrl + Z"],
      explanation: "Ctrl + V pastes copied/cut content. Ctrl + C copies, Ctrl + X cuts, and Ctrl + Z undoes the last action."
    },
    hi: {
      question: "विंडोज़ में कॉपी किए गए टेक्स्ट को 'पेस्ट' करने की शॉर्टकट कुंजी कौन-सी है?",
      options: ["Ctrl + C", "Ctrl + X", "Ctrl + V", "Ctrl + Z"],
      explanation: "Ctrl + V से पेस्ट, Ctrl + C से कॉपी, Ctrl + X से कट और Ctrl + Z से Undo होता है।"
    },
    answer: 2
  },
  {
    subject: "Computer Awareness",
    difficulty: "Medium",
    examTags: "SSC CGL,IBPS PO,SBI Clerk,RRB NTPC,Delhi Police",
    en: {
      question: "Which of the following is an example of system software?",
      options: ["MS Word", "Operating System (Linux)", "Adobe Photoshop", "Google Chrome"],
      explanation: "An Operating System (like Linux or Windows) is system software that manages hardware and runs application software."
    },
    hi: {
      question: "निम्नलिखित में से कौन-सा 'सिस्टम सॉफ्टवेयर' का उदाहरण है?",
      options: ["MS Word", "ऑपरेटिंग सिस्टम (Linux)", "Adobe Photoshop", "Google Chrome"],
      explanation: "ऑपरेटिंग सिस्टम (जैसे Linux या Windows) सिस्टम सॉफ्टवेयर है, जबकि बाकी सभी एप्लिकेशन सॉफ्टवेयर हैं।"
    },
    answer: 1
  },
  {
    subject: "Computer Awareness",
    difficulty: "Medium",
    examTags: "SSC CGL,IBPS PO,IBPS Clerk,SBI PO",
    en: {
      question: "How many bits are there in 1 Byte?",
      options: ["4 bits", "8 bits", "16 bits", "32 bits"],
      explanation: "1 Byte = 8 bits. 4 bits = 1 Nibble."
    },
    hi: {
      question: "1 बाइट (Byte) में कितने बिट (bits) होते हैं?",
      options: ["4 बिट", "8 बिट", "16 बिट", "32 बिट"],
      explanation: "1 बाइट = 8 बिट होता है, और 4 बिट को 1 निबल (Nibble) कहा जाता है।"
    },
    answer: 1
  },
  {
    subject: "Computer Awareness",
    difficulty: "Hard",
    examTags: "SSC CGL,IBPS PO,SBI PO,RRB NTPC",
    en: {
      question: "Which device connects two different networks and forwards data packets between them?",
      options: ["Hub", "Repeater", "Router", "Switch"],
      explanation: "A Router works at the Network Layer (Layer 3) of the OSI model and routes data packets between different networks."
    },
    hi: {
      question: "कौन-सा नेटवर्क डिवाइस दो अलग-अलग नेटवर्क को जोड़कर डेटा पैकेट आगे भेजता है?",
      options: ["हब (Hub)", "रिपीटर (Repeater)", "राउटर (Router)", "स्विच (Switch)"],
      explanation: "राउटर (Router) OSI मॉडल की नेटवर्क लेयर (Layer 3) पर कार्य करता है और अलग-अलग नेटवर्क के बीच डेटा पैकेट भेजता है।"
    },
    answer: 2
  },

  // --- English Language (+6 -> 10 total) ---
  {
    subject: "English Language",
    difficulty: "Easy",
    examTags: "SSC CGL,SSC CHSL,SSC MTS,IBPS Clerk,NDA",
    en: {
      question: "Choose the correct antonym of the word 'ANCIENT'.",
      options: ["Old", "Modern", "Historic", "Antique"],
      explanation: "'Ancient' means very old; its exact antonym is 'Modern' (recent/current)."
    },
    hi: {
      question: "'ANCIENT' (प्राचीन) शब्द का सही विलोम (Antonym) चुनें।",
      options: ["Old", "Modern", "Historic", "Antique"],
      explanation: "'Ancient' का अर्थ बहुत पुराना होता है, इसलिए इसका सही विलोम 'Modern' (आधुनिक) है।"
    },
    answer: 1
  },
  {
    subject: "English Language",
    difficulty: "Easy",
    examTags: "SSC CGL,SSC CHSL,IBPS PO,SBI Clerk,CTET",
    en: {
      question: "Choose the correctly spelt word.",
      options: ["Accomodation", "Accommodation", "Acommodation", "Acomodation"],
      explanation: "The correct spelling is 'Accommodation' — double 'c' and double 'm'."
    },
    hi: {
      question: "सही वर्तनी (Correctly spelt word) वाला शब्द चुनें।",
      options: ["Accomodation", "Accommodation", "Acommodation", "Acomodation"],
      explanation: "सही वर्तनी 'Accommodation' है — इसमें दो बार 'c' और दो बार 'm' आता है।"
    },
    answer: 1
  },
  {
    subject: "English Language",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,SSC CPO,IBPS PO,UPSC CDS",
    en: {
      question: "What is the meaning of the idiom 'Once in a blue moon'?",
      options: ["Very frequently", "Very rarely", "Every night", "Always on time"],
      explanation: "'Once in a blue moon' means something that happens very rarely."
    },
    hi: {
      question: "मुहावरे 'Once in a blue moon' का क्या अर्थ है?",
      options: ["Very frequently", "Very rarely", "Every night", "Always on time"],
      explanation: "'Once in a blue moon' का अर्थ है 'कभी-कभार' या बहुत दुर्लभ रूप से (Very rarely)।"
    },
    answer: 1
  },
  {
    subject: "English Language",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,UPSC CDS,NDA,IBPS PO",
    en: {
      question: "One word substitution: 'A person who loves mankind'.",
      options: ["Misanthrope", "Philanthropist", "Optimist", "Egoist"],
      explanation: "A Philanthropist loves and helps mankind. A Misanthrope hates mankind."
    },
    hi: {
      question: "One word substitution: 'A person who loves mankind' (मानव जाति से प्रेम करने वाला)।",
      options: ["Misanthrope", "Philanthropist", "Optimist", "Egoist"],
      explanation: "'Philanthropist' का अर्थ परोपकारी या मानव प्रेमी होता है, जबकि 'Misanthrope' मानव द्वेषी होता है।"
    },
    answer: 1
  },
  {
    subject: "English Language",
    difficulty: "Medium",
    examTags: "SSC CGL,SSC CHSL,IBPS PO,SBI PO",
    en: {
      question: "Choose the correct synonym of 'CANDID'.",
      options: ["Secretive", "Frank", "Lazy", "Cruel"],
      explanation: "'Candid' means honest, straightforward, and frank."
    },
    hi: {
      question: "'CANDID' शब्द का सही समानार्थी (Synonym) चुनें।",
      options: ["Secretive", "Frank", "Lazy", "Cruel"],
      explanation: "'Candid' का अर्थ स्पष्टवादी या ईमानदार होता है, इसलिए सही पर्यायवाची 'Frank' है।"
    },
    answer: 1
  },
  {
    subject: "English Language",
    difficulty: "Hard",
    examTags: "SSC CGL,SSC CPO,UPSC CDS,IBPS PO",
    en: {
      question: "Fill in the blank: 'Neither the teacher nor the students ___ present today.'",
      options: ["was", "is", "were", "has been"],
      explanation: "With 'neither...nor', the verb agrees with the nearest subject ('students', plural), so 'were' is correct."
    },
    hi: {
      question: "रिक्त स्थान भरें: 'Neither the teacher nor the students ___ present today.'",
      options: ["was", "is", "were", "has been"],
      explanation: "'Neither...nor' के नियम के अनुसार क्रिया निकटतम कर्ता ('students', बहुवचन) से मेल खाती है, इसलिए 'were' सही है।"
    },
    answer: 2
  },

  // --- Hindi Grammar (+6 -> 10 total) ---
  {
    subject: "Hindi Grammar",
    difficulty: "Easy",
    examTags: "SSC GD,UP Police,Bihar Police,UPTET,CTET",
    en: {
      question: "'नौ दो ग्यारह होना' मुहावरे का सही अर्थ क्या है?",
      options: ["गिनती सीखना", "भाग जाना", "गुस्सा होना", "जीत जाना"],
      explanation: "'नौ दो ग्यारह होना' एक प्रसिद्ध मुहावरा है जिसका अर्थ 'भाग जाना' होता है।"
    },
    hi: {
      question: "'नौ दो ग्यारह होना' मुहावरे का सही अर्थ क्या है?",
      options: ["गिनती सीखना", "भाग जाना", "गुस्सा होना", "जीत जाना"],
      explanation: "'नौ दो ग्यारह होना' का सही अर्थ 'भाग जाना' (या चंपत हो जाना) होता है।"
    },
    answer: 1
  },
  {
    subject: "Hindi Grammar",
    difficulty: "Easy",
    examTags: "SSC GD,UP Police,Bihar Police,UPTET,CTET",
    en: {
      question: "'सूर्य' शब्द का सही पर्यायवाची कौन-सा है?",
      options: ["शशि", "भास्कर", "राकेश", "मयंक"],
      explanation: "'सूर्य' के पर्यायवाची भास्कर, दिनकर, दिवाकर, रवि हैं। शशि, राकेश और मयंक 'चंद्रमा' के पर्यायवाची हैं।"
    },
    hi: {
      question: "'सूर्य' शब्द का सही पर्यायवाची कौन-सा है?",
      options: ["शशि", "भास्कर", "राकेश", "मयंक"],
      explanation: "'भास्कर', 'दिनकर', 'रवि' सूर्य के पर्यायवाची हैं, जबकि शशि, राकेश और मयंक चंद्रमा के पर्यायवाची हैं।"
    },
    answer: 1
  },
  {
    subject: "Hindi Grammar",
    difficulty: "Medium",
    examTags: "SSC GD,UP Police,Bihar Police,UPTET,CTET",
    en: {
      question: "'स्वागत' शब्द का सही संधि-विच्छेद क्या है?",
      options: ["स्वा + गत", "सु + आगत", "स्व + आगत", "स + आगत"],
      explanation: "'स्वागत' में यण स्वर संधि है: सु + आगत = स्वागत (उ + आ = वा)।"
    },
    hi: {
      question: "'स्वागत' शब्द का सही संधि-विच्छेद क्या है?",
      options: ["स्वा + गत", "सु + आगत", "स्व + आगत", "स + आगत"],
      explanation: "'स्वागत' शब्द में यण स्वर संधि है। नियम: उ + आ = व + आ, अतः सु + आगत = स्वागत।"
    },
    answer: 1
  },
  {
    subject: "Hindi Grammar",
    difficulty: "Medium",
    examTags: "SSC GD,UP Police,Bihar Police,UPTET,CTET",
    en: {
      question: "'माता-पिता' शब्द में कौन-सा समास है?",
      options: ["द्विगु समास", "द्वंद्व समास", "बहुव्रीहि समास", "तत्पुरुष समास"],
      explanation: "जिस समास में दोनों पद प्रधान हों और विग्रह में 'और' आए, वहाँ द्वंद्व समास होता है (माता और पिता)।"
    },
    hi: {
      question: "'माता-पिता' शब्द में कौन-सा समास है?",
      options: ["द्विगु समास", "द्वंद्व समास", "बहुव्रीहि समास", "तत्पुरुष समास"],
      explanation: "जहाँ दोनों पद प्रधान हों और बीच में योजक चिह्न (-) आए, वहाँ द्वंद्व समास होता है ('माता और पिता')।"
    },
    answer: 1
  },
  {
    subject: "Hindi Grammar",
    difficulty: "Medium",
    examTags: "SSC GD,UP Police,Bihar Police,UPTET,CTET",
    en: {
      question: "'अमृत' शब्द का सही विलोम शब्द क्या है?",
      options: ["जल", "विष", "सुधा", "अमीय"],
      explanation: "'अमृत' का विलोम 'विष' है। सुधा और अमीय 'अमृत' के पर्यायवाची हैं।"
    },
    hi: {
      question: "'अमृत' शब्द का सही विलोम शब्द क्या है?",
      options: ["जल", "विष", "सुधा", "अमीय"],
      explanation: "'अमृत' का शुद्ध विलोम 'विष' होता है। सुधा और अमीय इसके पर्यायवाची हैं।"
    },
    answer: 1
  },
  {
    subject: "Hindi Grammar",
    difficulty: "Hard",
    examTags: "SSC GD,UP Police,Bihar Police,UPTET,CTET",
    en: {
      question: "'दशानन' शब्द में मुख्यतः कौन-सा समास माना जाता है?",
      options: ["तत्पुरुष समास", "बहुव्रीहि समास", "अव्ययीभाव समास", "द्वंद्व समास"],
      explanation: "'दशानन' (दस हैं आनन जिसके अर्थात् रावण) अन्य पद प्रधान होने के कारण बहुव्रीहि समास है।"
    },
    hi: {
      question: "'दशानन' शब्द में मुख्यतः कौन-सा समास माना जाता है?",
      options: ["तत्पुरुष समास", "बहुव्रीहि समास", "अव्ययीभाव समास", "द्वंद्व समास"],
      explanation: "'दशानन' का विशेष अर्थ 'रावण' होता है, अतः अन्य पद प्रधान होने से यह बहुव्रीहि समास है।"
    },
    answer: 1
  }
];

module.exports = { EXTRA_VVI_QUESTIONS };
