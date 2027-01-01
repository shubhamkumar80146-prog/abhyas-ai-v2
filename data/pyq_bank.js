"use strict";

/**
 * Competition-Grade PYQ-Level Bilingual Question Bank (Medium & Hard only)
 * Tailored STRICTLY to exam families:
 *   - Railways (RRB Group D / NTPC / ALP / JE / RPF) — Physics/Chem/Bio numericals, formulas, rail GK
 *   - SSC (CGL / CHSL / CPO / MTS / GD / Steno) — Tier-1/2 Polity, History, Geo, Economy, English, Computer
 *   - UPSC & State PSC (CSE / CDS / CAPF / BPSC / UPPSC / MPPSC / RAS / JPSC) — Conceptual & statement-based
 *   - Banking & Insurance (IBPS PO/Clerk / SBI PO/Clerk / RBI / LIC) — RBI, Basel, NPA, PSL, Digital Payments
 *   - Police & Defence (UP Police / Bihar Police / Delhi Police / NDA / Agniveer) — Hindi Vyakaran, Polity, Defence
 *   - Teaching & Science Entrance (CTET / UPTET / CUET / NEET / JEE Main) — Pedagogy & Core Science
 *
 * NOTE: Every answer & numerical calculation is mathematically/factually verified.
 * pyqTag denotes exam-pattern level honestly without fabricating shift dates.
 */

const PYQ_BANK = [
  // ==================== RAILWAYS (RRB Group D / NTPC / ALP / JE / RPF) ====================
  {
    subject: "General Science", difficulty: "Medium",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, RPF, JEE Main, SSC CGL",
    pyqTag: "RRB Physics Numerical",
    en: {
      question: "Two resistors of 6 Ω and 3 Ω are connected in parallel across a 12 V battery. What is the total current drawn from the battery?",
      options: ["2 A", "4 A", "6 A", "9 A"],
      explanation: "Equivalent resistance in parallel: 1/R = 1/6 + 1/3 = 3/6 = 1/2 → R = 2 Ω. By Ohm's law, I = V/R = 12/2 = 6 A."
    },
    hi: {
      question: "6 Ω और 3 Ω के दो प्रतिरोधक समानांतर क्रम में 12 V बैटरी से जोड़े गए हैं। बैटरी से ली गई कुल धारा कितनी होगी?",
      options: ["2 A", "4 A", "6 A", "9 A"],
      explanation: "समानांतर में तुल्य प्रतिरोध: 1/R = 1/6 + 1/3 = 1/2 → R = 2 Ω। ओम के नियम से I = V/R = 12/2 = 6 A।"
    },
    answer: 2
  },
  {
    subject: "General Science", difficulty: "Medium",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, RPF, JEE Main",
    pyqTag: "RRB Physics Numerical",
    en: {
      question: "A body of mass 2 kg moves with a velocity of 10 m/s. What is its kinetic energy?",
      options: ["20 J", "50 J", "100 J", "200 J"],
      explanation: "Kinetic Energy KE = ½mv² = ½ × 2 × (10)² = 100 Joules."
    },
    hi: {
      question: "2 किग्रा द्रव्यमान की एक वस्तु 10 मीटर/सेकंड के वेग से चल रही है। उसकी गतिज ऊर्जा कितनी होगी?",
      options: ["20 J", "50 J", "100 J", "200 J"],
      explanation: "गतिज ऊर्जा KE = ½mv² = ½ × 2 × (10)² = 100 जूल।"
    },
    answer: 2
  },
  {
    subject: "General Science", difficulty: "Medium",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, RPF, JEE Main, NEET",
    pyqTag: "RRB Physics Numerical",
    en: {
      question: "What is the focal length of a lens whose power is −2.5 Dioptre (D)?",
      options: ["−40 cm (Concave)", "+40 cm (Convex)", "−25 cm (Concave)", "+25 cm (Convex)"],
      explanation: "Power P = 1/f (in metres) → f = 1/(−2.5) = −0.4 m = −40 cm. Negative power indicates a concave (diverging) lens."
    },
    hi: {
      question: "−2.5 डाइऑप्टर (D) क्षमता वाले लेंस की फोकस दूरी और प्रकृति क्या होगी?",
      options: ["−40 सेमी (अवतल)", "+40 सेमी (उत्तल)", "−25 सेमी (अवतल)", "+25 सेमी (उत्तल)"],
      explanation: "क्षमता P = 1/f (मीटर में) → f = 1/(−2.5) = −0.4 मीटर = −40 सेमी। ऋणात्मक क्षमता अवतल (अपसारी) लेंस दर्शाती है।"
    },
    answer: 0
  },
  {
    subject: "General Science", difficulty: "Hard",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, JEE Main",
    pyqTag: "RRB Physics Numerical",
    en: {
      question: "An electric heater rated 1000 W runs for 5 hours daily. How much electrical energy (in kWh / units) does it consume in 30 days?",
      options: ["100 units", "120 units", "150 units", "180 units"],
      explanation: "Energy per day = (1000 W × 5 h)/1000 = 5 kWh. In 30 days = 5 × 30 = 150 kWh (units)."
    },
    hi: {
      question: "1000 W का एक विद्युत हीटर प्रतिदिन 5 घंटे चलता है। 30 दिनों में वह कितनी विद्युत ऊर्जा (यूनिट/kWh) खर्च करेगा?",
      options: ["100 यूनिट", "120 यूनिट", "150 यूनिट", "180 यूनिट"],
      explanation: "प्रतिदिन ऊर्जा = (1000 × 5)/1000 = 5 kWh। 30 दिनों में = 5 × 30 = 150 यूनिट (kWh)।"
    },
    answer: 2
  },
  {
    subject: "General Science", difficulty: "Medium",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, NEET, JEE Main",
    pyqTag: "RRB Physics Numerical",
    en: {
      question: "A sound wave has a frequency of 500 Hz and wavelength of 0.68 m. What is the speed of sound in that medium?",
      options: ["170 m/s", "340 m/s", "500 m/s", "680 m/s"],
      explanation: "Wave speed v = f × λ = 500 × 0.68 = 340 m/s."
    },
    hi: {
      question: "एक ध्वनि तरंग की आवृत्ति 500 Hz और तरंगदैर्ध्य 0.68 मीटर है। उस माध्यम में ध्वनि की चाल कितनी होगी?",
      options: ["170 m/s", "340 m/s", "500 m/s", "680 m/s"],
      explanation: "तरंग की चाल v = f × λ = 500 × 0.68 = 340 मीटर/सेकंड।"
    },
    answer: 1
  },
  {
    subject: "General Science", difficulty: "Hard",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, JEE Main",
    pyqTag: "RRB Physics Numerical",
    en: {
      question: "A car starts from rest and accelerates uniformly at 4 m/s² for 5 seconds. What distance does it cover?",
      options: ["20 m", "40 m", "50 m", "100 m"],
      explanation: "Using s = ut + ½at² with u = 0: s = 0 + ½ × 4 × 5² = 2 × 25 = 50 m."
    },
    hi: {
      question: "एक कार विरामावस्था से चलकर 4 m/s² के एकसमान त्वरण से 5 सेकंड तक चलती है। वह कितनी दूरी तय करेगी?",
      options: ["20 मीटर", "40 मीटर", "50 मीटर", "100 मीटर"],
      explanation: "समीकरण s = ut + ½at² से (u = 0): s = ½ × 4 × 25 = 50 मीटर।"
    },
    answer: 2
  },
  {
    subject: "General Science", difficulty: "Medium",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, SSC CGL, NEET",
    pyqTag: "RRB Chemistry PYQ",
    en: {
      question: "Which law states that properties of elements are a periodic function of their atomic numbers?",
      options: ["Dobereiner's Triads", "Newlands' Octaves", "Mendeleev's Periodic Law", "Modern Periodic Law (Moseley)"],
      explanation: "Henry Moseley (1913) showed atomic number is the more fundamental property, forming the Modern Periodic Law."
    },
    hi: {
      question: "कौन-सा नियम कहता है कि तत्वों के गुणधर्म उनके परमाणु क्रमांक (Atomic Number) के आवर्त फलन होते हैं?",
      options: ["डॉबेराइनर का त्रिक नियम", "न्यूलैंड्स का अष्टक नियम", "मेंडेलीव का आवर्त नियम", "आधुनिक आवर्त नियम (मोज़ले)"],
      explanation: "हेनरी मोज़ले (1913) ने सिद्ध किया कि परमाणु क्रमांक अधिक मौलिक गुण है, जिस पर आधुनिक आवर्त सारणी आधारित है।"
    },
    answer: 3
  },
  {
    subject: "General Science", difficulty: "Medium",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, SSC CGL, NEET",
    pyqTag: "RRB Chemistry PYQ",
    en: {
      question: "The reaction Fe₂O₃ + 2Al → 2Fe + Al₂O₃ + Heat, used to join cracked railway tracks, is known as:",
      options: ["Electrolysis", "Thermit Reaction", "Calcination", "Saponification"],
      explanation: "The Thermit (aluminothermic) reaction is highly exothermic and produces molten iron to weld railway tracks."
    },
    hi: {
      question: "रेल की टूटी पटरियों को जोड़ने के लिए प्रयुक्त अभिक्रिया Fe₂O₃ + 2Al → 2Fe + Al₂O₃ + ऊष्मा कहलाती है:",
      options: ["विद्युत अपघटन", "थर्मिट अभिक्रिया", "निस्तापन", "साबुनीकरण"],
      explanation: "थर्मिट अभिक्रिया अत्यधिक ऊष्माक्षेपी होती है और पिघला लोहा उत्पन्न करके पटरियों की वेल्डिंग करती है।"
    },
    answer: 1
  },
  {
    subject: "General Science", difficulty: "Hard",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, NEET",
    pyqTag: "RRB Chemistry PYQ",
    en: {
      question: "Which acid is present in bee stings and nettle leaf hairs, causing burning pain?",
      options: ["Acetic acid", "Tartaric acid", "Methanoic (Formic) acid", "Oxalic acid"],
      explanation: "Methanoic acid (HCOOH, commonly Formic acid) causes irritation; rubbing mild base like baking soda neutralizes it."
    },
    hi: {
      question: "मधुमक्खी के डंक और बिच्छू-बूटी (नेट्टल) के पत्तों में कौन-सा अम्ल होता है जिससे जलन व दर्द होता है?",
      options: ["एसिटिक अम्ल", "टार्टरिक अम्ल", "मेथेनॉइक (फॉर्मिक) अम्ल", "ऑक्जेलिक अम्ल"],
      explanation: "मेथेनॉइक या फॉर्मिक अम्ल (HCOOH) जलन पैदा करता है; बेकिंग सोडा जैसे दुर्बल क्षार से इसे निष्प्रभावी किया जाता है।"
    },
    answer: 2
  },
  {
    subject: "General Science", difficulty: "Medium",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, NEET, SSC CGL",
    pyqTag: "RRB Biology PYQ",
    en: {
      question: "In Mendel's dihybrid cross, what is the phenotypic ratio obtained in the F2 generation?",
      options: ["3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1", "1 : 1 : 1 : 1"],
      explanation: "Mendel's dihybrid cross (e.g., Round-Yellow × Wrinkled-Green peas) produces a 9:3:3:1 phenotypic ratio in F2."
    },
    hi: {
      question: "मेंडल के द्विसंकर (Dihybrid) क्रॉस में F2 पीढ़ी में लक्षणप्ररूप (Phenotypic) अनुपात क्या प्राप्त होता है?",
      options: ["3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1", "1 : 1 : 1 : 1"],
      explanation: "द्विसंकर क्रॉस में F2 पीढ़ी का लक्षणप्ररूप अनुपात 9:3:3:1 होता है (एकसंकर में 3:1)।"
    },
    answer: 2
  },
  {
    subject: "General Science", difficulty: "Hard",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, NEET, UPSC CSE",
    pyqTag: "RRB Biology PYQ",
    en: {
      question: "Which plant tissue is responsible for transporting food (organic solutes) bidirectionally from leaves to other parts?",
      options: ["Xylem", "Phloem", "Parenchyma", "Sclerenchyma"],
      explanation: "Phloem conducts translocation of food (sucrose) both upward and downward; Xylem transports water & minerals upward only."
    },
    hi: {
      question: "पौधों में पत्तियों से बने भोजन को दोनों दिशाओं में अन्य भागों तक पहुँचाने के लिए कौन-सा ऊतक उत्तरदायी है?",
      options: ["जाइलम", "फ्लोएम", "पैरेन्काइमा", "स्क्लेरेन्काइमा"],
      explanation: "फ्लोएम (Phloem) भोजन का द्विदिश परिवहन करता है, जबकि जाइलम केवल जड़ से ऊपर जल एवं खनिज ले जाता है।"
    },
    answer: 1
  },
  {
    subject: "General Science", difficulty: "Medium",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, NEET",
    pyqTag: "RRB Biology PYQ",
    en: {
      question: "The breakdown of pyruvate into lactic acid in human muscle cells during sudden vigorous exercise occurs under:",
      options: ["Excess oxygen", "Lack of oxygen (Anaerobic)", "Presence of CO₂ only", "High nitrogen"],
      explanation: "Under oxygen deficit in muscles, pyruvate converts to lactic acid (3-carbon molecule) + little energy, causing cramps."
    },
    hi: {
      question: "अचानक तीव्र व्यायाम के दौरान मानव पेशी कोशिकाओं में पाइरूवेट का लैक्टिक अम्ल में विखंडन किस स्थिति में होता है?",
      options: ["अधिक ऑक्सीजन में", "ऑक्सीजन के अभाव (अवायवीय) में", "केवल CO₂ की उपस्थिति में", "अधिक नाइट्रोजन में"],
      explanation: "ऑक्सीजन के अभाव में पाइरूवेट लैक्टिक अम्ल में बदल जाता है, जिससे मांसपेशियों में ऐंठन (Cramps) होती है।"
    },
    answer: 1
  },
  {
    subject: "General Science", difficulty: "Medium",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, SSC CGL",
    pyqTag: "RRB Physics PYQ",
    en: {
      question: "What is the minimum distance required between a sound source and a reflecting surface to hear a distinct echo in air (at ~22°C)?",
      options: ["8.6 m", "12.5 m", "17.2 m", "34.4 m"],
      explanation: "Sound persists for 0.1 s in human ear; total distance = 344 × 0.1 = 34.4 m, so minimum one-way distance = 17.2 m."
    },
    hi: {
      question: "स्पष्ट प्रतिध्वनि (Echo) सुनने के लिए ध्वनि स्रोत और परावर्तक सतह के बीच न्यूनतम दूरी (22°C हवा में) कितनी होनी चाहिए?",
      options: ["8.6 मीटर", "12.5 मीटर", "17.2 मीटर", "34.4 मीटर"],
      explanation: "ध्वनि का प्रभाव मस्तिष्क में 0.1 सेकंड रहता है; कुल दूरी 344 × 0.1 = 34.4 मीटर, अतः एकतरफा न्यूनतम दूरी = 17.2 मीटर।"
    },
    answer: 2
  },
  {
    subject: "General Science", difficulty: "Hard",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, SSC CGL, JEE Main",
    pyqTag: "RRB Physics PYQ",
    en: {
      question: "If the radius of a cylindrical wire is doubled while keeping its length and material constant, its electrical resistance becomes:",
      options: ["4 times", "2 times", "Half (1/2)", "One-fourth (1/4)"],
      explanation: "R = ρL/A = ρL/(πr²). Doubling r increases area by 2² = 4 times, so resistance drops to R/4."
    },
    hi: {
      question: "यदि किसी तार की लंबाई और पदार्थ समान रखते हुए उसकी त्रिज्या दोगुनी कर दी जाए, तो उसका प्रतिरोध कितना हो जाएगा?",
      options: ["4 गुना", "2 गुना", "आधा (1/2)", "एक-चौथाई (1/4)"],
      explanation: "R = ρL/(πr²)। त्रिज्या दोगुनी होने पर क्षेत्रफल 4 गुना बढ़ता है, इसलिए प्रतिरोध 1/4 रह जाता है।"
    },
    answer: 3
  },
  {
    subject: "Current Affairs & Static GK", difficulty: "Medium",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, RPF",
    pyqTag: "RRB Railway GK PYQ",
    en: {
      question: "Where is the headquarters of the South Coast Railway (18th Zone of Indian Railways)?",
      options: ["Secunderabad", "Visakhapatnam", "Bhubaneswar", "Bilaspur"],
      explanation: "South Coast Railway (SCoR), announced as the 18th zone of Indian Railways, is headquartered at Visakhapatnam."
    },
    hi: {
      question: "भारतीय रेलवे के 18वें जोन 'दक्षिण तटीय रेलवे' (South Coast Railway) का मुख्यालय कहाँ है?",
      options: ["सिकंदराबाद", "विशाखापत्तनम", "भुवनेश्वर", "बिलासपुर"],
      explanation: "दक्षिण तटीय रेलवे (SCoR) जोन का मुख्यालय आंध्र प्रदेश के विशाखापत्तनम में है।"
    },
    answer: 1
  },
  {
    subject: "Current Affairs & Static GK", difficulty: "Medium",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, RPF",
    pyqTag: "RRB Railway GK PYQ",
    en: {
      question: "What is the track width of Indian Broad Gauge railway lines?",
      options: ["1.000 m", "1.435 m", "1.676 m", "0.762 m"],
      explanation: "Broad Gauge = 1.676 m (5 ft 6 in); Standard Gauge (Metro) = 1.435 m; Metre Gauge = 1.000 m."
    },
    hi: {
      question: "भारतीय रेलवे में ब्रॉड गेज (बड़ी लाइन) की पटरियों के बीच की चौड़ाई कितनी होती है?",
      options: ["1.000 मीटर", "1.435 मीटर", "1.676 मीटर", "0.762 मीटर"],
      explanation: "ब्रॉड गेज = 1.676 मीटर, स्टैंडर्ड गेज (मेट्रो) = 1.435 मीटर और मीटर गेज = 1.000 मीटर।"
    },
    answer: 2
  },
  {
    subject: "Current Affairs & Static GK", difficulty: "Medium",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, RPF",
    pyqTag: "RRB Railway GK PYQ",
    en: {
      question: "Where is the Integral Coach Factory (ICF), which manufactures Vande Bharat Express rakes, located?",
      options: ["Kapurthala", "Perambur (Chennai)", "Varanasi", "Chittaranjan"],
      explanation: "ICF is in Perambur, Chennai (est. 1955). RCF is in Kapurthala; CLW is in Chittaranjan; BLW is in Varanasi."
    },
    hi: {
      question: "वंदे भारत एक्सप्रेस के कोच बनाने वाली इंटीग्रल कोच फैक्ट्री (ICF) कहाँ स्थित है?",
      options: ["कपूरथला", "पेराम्बूर (चेन्नई)", "वाराणसी", "चित्तरंजन"],
      explanation: "ICF पेराम्बूर (चेन्नई) में है। RCF कपूरथला, CLW चित्तरंजन और BLW वाराणसी में स्थित हैं।"
    },
    answer: 1
  },
  {
    subject: "Current Affairs & Static GK", difficulty: "Medium",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RPF, SSC CGL",
    pyqTag: "RRB Static GK PYQ",
    en: {
      question: "Which railway station in India holds the record for the longest railway platform in the world?",
      options: ["Gorakhpur Junction", "Hubballi (SSS Hubballi Junction)", "Kollam Junction", "Kharagpur Junction"],
      explanation: "Shree Siddharoodha Swamiji (SSS) Hubballi Junction in Karnataka has a 1,507 m long platform — longest in the world."
    },
    hi: {
      question: "विश्व का सबसे लंबा रेलवे प्लेटफॉर्म भारत के किस स्टेशन पर स्थित है?",
      options: ["गोरखपुर जंक्शन", "हुबली (SSS हुबली जंक्शन)", "कोल्लम जंक्शन", "खड़गपुर जंक्शन"],
      explanation: "कर्नाटक के SSS हुबली जंक्शन का प्लेटफॉर्म (1,507 मीटर) विश्व का सबसे लंबा रेलवे प्लेटफॉर्म है।"
    },
    answer: 1
  },
  {
    subject: "General Science", difficulty: "Medium",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, RPF, SSC CGL",
    pyqTag: "RRB Chemistry PYQ",
    en: {
      question: "Which gas is mainly filled inside incandescent electric bulbs to prevent oxidation of the tungsten filament?",
      options: ["Oxygen", "Argon (with Nitrogen)", "Chlorine", "Hydrogen"],
      explanation: "Inert Argon mixed with Nitrogen prevents the hot tungsten filament (melting point ~3422°C) from evaporating or oxidizing."
    },
    hi: {
      question: "विद्युत बल्ब में टंगस्टन फिलामेंट को ऑक्सीकरण से बचाने के लिए कौन-सी गैस भरी जाती है?",
      options: ["ऑक्सीजन", "आर्गन (नाइट्रोजन के साथ)", "क्लोरीन", "हाइड्रोजन"],
      explanation: "अक्रिय आर्गन और नाइट्रोजन गैसें उच्च तापमान वाले टंगस्टन फिलामेंट को जलने और वाष्पित होने से रोकती हैं।"
    },
    answer: 1
  },
  {
    subject: "General Science", difficulty: "Hard",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, JEE Main",
    pyqTag: "RRB Physics Numerical",
    en: {
      question: "A 100 g bullet is fired at 200 m/s from a 5 kg gun. What is the recoil velocity of the gun?",
      options: ["2 m/s", "4 m/s", "5 m/s", "10 m/s"],
      explanation: "Conservation of momentum: M·V = m·v → 5 × V = 0.1 × 200 = 20 → V = 4 m/s (opposite direction)."
    },
    hi: {
      question: "5 किग्रा की बंदूक से 100 ग्राम की गोली 200 m/s के वेग से छोड़ी जाती है। बंदूक का प्रतिक्षेप वेग (Recoil velocity) क्या होगा?",
      options: ["2 m/s", "4 m/s", "5 m/s", "10 m/s"],
      explanation: "संवेग संरक्षण से: 5 × V = 0.1 × 200 = 20 → V = 4 m/s (विपरीत दिशा में)।"
    },
    answer: 1
  },

  // ==================== UPSC CSE / STATE PSC (Conceptual & Statement-Based) ====================
  {
    subject: "Indian Polity", difficulty: "Hard",
    examTags: "UPSC CSE, UPSC CDS, UPSC CAPF, BPSC, UPPSC, MPPSC, RPSC RAS, JPSC",
    pyqTag: "UPSC Prelims Style",
    en: {
      question: "Which Constitutional Amendment Act reduced the voting age in Lok Sabha and State Assembly elections from 21 years to 18 years?",
      options: ["42nd Amendment (1976)", "44th Amendment (1978)", "61st Amendment (1988)", "73rd Amendment (1992)"],
      explanation: "The 61st Amendment Act, 1988 (enforced March 1989) amended Article 326 to lower voting age from 21 to 18."
    },
    hi: {
      question: "किस संविधान संशोधन अधिनियम द्वारा लोकसभा और विधानसभा चुनावों में मतदान की आयु 21 वर्ष से घटाकर 18 वर्ष की गई?",
      options: ["42वाँ संशोधन (1976)", "44वाँ संशोधन (1978)", "61वाँ संशोधन (1988)", "73वाँ संशोधन (1992)"],
      explanation: "61वें संविधान संशोधन अधिनियम, 1988 (लागू मार्च 1989) द्वारा अनुच्छेद 326 में संशोधन करके मतदान आयु 21 से 18 वर्ष की गई।"
    },
    answer: 2
  },
  {
    subject: "Indian Polity", difficulty: "Hard",
    examTags: "UPSC CSE, UPSC CDS, UPSC CAPF, BPSC, UPPSC, MPPSC, RPSC RAS, JPSC",
    pyqTag: "UPSC Prelims Style",
    en: {
      question: "Which of the following is NOT a Constitutional Body in India?",
      options: ["Finance Commission", "Election Commission of India", "NITI Aayog", "Comptroller and Auditor General"],
      explanation: "NITI Aayog is an extra-constitutional executive body created by Cabinet resolution (1 Jan 2015). Others are under Articles 280, 324, and 148."
    },
    hi: {
      question: "निम्नलिखित में से कौन-सा भारत में एक संवैधानिक निकाय (Constitutional Body) नहीं है?",
      options: ["वित्त आयोग", "भारत का निर्वाचन आयोग", "नीति आयोग", "नियंत्रक एवं महालेखा परीक्षक (CAG)"],
      explanation: "नीति आयोग मंत्रिमंडल के प्रस्ताव से बना गैर-संवैधानिक निकाय है, जबकि अन्य अनुच्छेद 280, 324 और 148 में वर्णित हैं।"
    },
    answer: 2
  },
  {
    subject: "Indian Polity", difficulty: "Hard",
    examTags: "UPSC CSE, UPSC CDS, BPSC, UPPSC, MPPSC, RPSC RAS, JPSC, SSC CGL",
    pyqTag: "UPSC Prelims Style",
    en: {
      question: "In the landmark Minerva Mills case (1980), the Supreme Court held that the Indian Constitution is founded on the bedrock of balance between:",
      options: ["Union and State powers", "Fundamental Rights and DPSP", "Legislature and Executive", "Supreme Court and High Courts"],
      explanation: "In Minerva Mills v. Union of India (1980), SC ruled that harmony & balance between Part III (FR) and Part IV (DPSP) is part of the Basic Structure."
    },
    hi: {
      question: "मिनर्वा मिल्स मामले (1980) में सर्वोच्च न्यायालय ने कहा कि भारतीय संविधान किसके संतुलन की नींव पर आधारित है?",
      options: ["संघ और राज्य शक्तियाँ", "मौलिक अधिकार एवं नीति निदेशक तत्व (DPSP)", "विधायिका और कार्यपालिका", "सुप्रीम कोर्ट और हाई कोर्ट"],
      explanation: "मिनर्वा मिल्स (1980) निर्णय के अनुसार मौलिक अधिकार (भाग III) और DPSP (भाग IV) के बीच संतुलन संविधान के मूल ढाँचे का भाग है।"
    },
    answer: 1
  },
  {
    subject: "Indian Polity", difficulty: "Medium",
    examTags: "UPSC CSE, UPSC CDS, BPSC, UPPSC, MPPSC, RPSC RAS, SSC CGL, SSC CPO",
    pyqTag: "UPSC / PSC PYQ Pattern",
    en: {
      question: "Which Schedule of the Indian Constitution contains provisions regarding disqualification on ground of defection (Anti-Defection Law)?",
      options: ["Eighth Schedule", "Ninth Schedule", "Tenth Schedule", "Eleventh Schedule"],
      explanation: "Added by the 52nd Amendment Act, 1985, the 10th Schedule governs disqualification for defection."
    },
    hi: {
      question: "भारतीय संविधान की किस अनुसूची में दलबदल के आधार पर अयोग्यता (दलबदल विरोधी कानून) के प्रावधान हैं?",
      options: ["आठवीं अनुसूची", "नौवीं अनुसूची", "दसवीं अनुसूची", "ग्यारहवीं अनुसूची"],
      explanation: "52वें संविधान संशोधन (1985) द्वारा जोड़ी गई दसवीं अनुसूची में दलबदल विरोधी कानून शामिल है।"
    },
    answer: 2
  },
  {
    subject: "Indian Polity", difficulty: "Hard",
    examTags: "UPSC CSE, BPSC, UPPSC, MPPSC, RPSC RAS, JPSC",
    pyqTag: "UPSC Prelims Style",
    en: {
      question: "What is the maximum permissible gap between two consecutive sessions of the Indian Parliament?",
      options: ["3 months", "4 months", "6 months", "12 months"],
      explanation: "Article 85(1) mandates that not more than 6 months shall intervene between the last sitting of one session and the first sitting of the next."
    },
    hi: {
      question: "भारतीय संसद के दो क्रमिक सत्रों के बीच अधिकतम अनुमत अंतराल कितना हो सकता है?",
      options: ["3 माह", "4 माह", "6 माह", "12 माह"],
      explanation: "अनुच्छेद 85(1) के अनुसार एक सत्र की अंतिम बैठक और अगले सत्र की प्रथम बैठक के बीच 6 माह से अधिक अंतर नहीं हो सकता।"
    },
    answer: 2
  },
  {
    subject: "Indian Polity", difficulty: "Medium",
    examTags: "UPSC CSE, UPSC CDS, BPSC, UPPSC, SSC CGL, UP Police",
    pyqTag: "PSC / CGL PYQ Pattern",
    en: {
      question: "Who decides whether a Bill is a Money Bill or not in the Lok Sabha?",
      options: ["President of India", "Prime Minister", "Speaker of the Lok Sabha", "Union Finance Minister"],
      explanation: "Under Article 110(3), the decision of the Speaker of the Lok Sabha is final on whether a Bill is a Money Bill."
    },
    hi: {
      question: "लोकसभा में कोई विधेयक 'धन विधेयक' (Money Bill) है या नहीं, इसका अंतिम निर्णय कौन करता है?",
      options: ["भारत के राष्ट्रपति", "प्रधानमंत्री", "लोकसभा अध्यक्ष (Speaker)", "केंद्रीय वित्त मंत्री"],
      explanation: "अनुच्छेद 110(3) के अनुसार किसी विधेयक के धन विधेयक होने का निर्णय लोकसभा अध्यक्ष द्वारा किया जाता है।"
    },
    answer: 2
  },
  {
    subject: "History", difficulty: "Hard",
    examTags: "UPSC CSE, UPSC CDS, BPSC, UPPSC, MPPSC, RPSC RAS, JPSC",
    pyqTag: "UPSC Prelims Style",
    en: {
      question: "Which is the correct chronological order of the following movements led by Mahatma Gandhi?",
      options: [
        "Kheda → Champaran → Ahmedabad → Non-Cooperation",
        "Champaran → Ahmedabad → Kheda → Non-Cooperation",
        "Ahmedabad → Champaran → Non-Cooperation → Kheda",
        "Champaran → Non-Cooperation → Kheda → Ahmedabad"
      ],
      explanation: "Champaran (April 1917) → Ahmedabad Mill Strike (Feb–Mar 1918) → Kheda Satyagraha (Mar–June 1918) → Non-Cooperation (1920)."
    },
    hi: {
      question: "महात्मा गाँधी द्वारा संचालित निम्नलिखित आंदोलनों का सही कालानुक्रम क्या है?",
      options: [
        "खेड़ा → चंपारण → अहमदाबाद → असहयोग",
        "चंपारण → अहमदाबाद → खेड़ा → असहयोग",
        "अहमदाबाद → चंपारण → असहयोग → खेड़ा",
        "चंपारण → असहयोग → खेड़ा → अहमदाबाद"
      ],
      explanation: "चंपारण (1917) → अहमदाबाद मिल हड़ताल (फरवरी 1918) → खेड़ा सत्याग्रह (मार्च 1918) → असहयोग आंदोलन (1920)।"
    },
    answer: 1
  },
  {
    subject: "History", difficulty: "Hard",
    examTags: "UPSC CSE, BPSC, UPPSC, MPPSC, RPSC RAS, SSC CGL",
    pyqTag: "UPSC Prelims Style",
    en: {
      question: "The famous 'Wood's Despatch' of 1854 is popularly regarded as the 'Magna Carta' of:",
      options: ["Indian Press Freedom", "English Education in India", "Indian Civil Services", "Land Revenue Reforms"],
      explanation: "Sir Charles Wood's Despatch (1854) laid the blueprint for modern education hierarchy and universities in Calcutta, Bombay & Madras (1857)."
    },
    hi: {
      question: "1854 का प्रसिद्ध 'वुड का डिस्पैच' (Wood's Despatch) किसका 'मैग्ना कार्टा' माना जाता है?",
      options: ["भारतीय प्रेस की स्वतंत्रता", "भारत में अंग्रेजी शिक्षा", "भारतीय सिविल सेवाएँ", "भू-राजस्व सुधार"],
      explanation: "चार्ल्स वुड के डिस्पैच (1854) ने आधुनिक शिक्षा प्रणाली तथा कलकत्ता, बम्बई और मद्रास विश्वविद्यालयों की नींव रखी।"
    },
    answer: 1
  },
  {
    subject: "History", difficulty: "Medium",
    examTags: "UPSC CSE, BPSC, UPPSC, SSC CGL, SSC CHSL, RRB NTPC",
    pyqTag: "UPSC / SSC PYQ Pattern",
    en: {
      question: "Which Indus Valley site is known as the 'Dockyard City' where evidence of a tidal dock was discovered?",
      options: ["Harappa", "Mohenjo-daro", "Lothal", "Kalibangan"],
      explanation: "Lothal (Gujarat, on Bhogava river) excavated by S.R. Rao had the world's earliest known tidal dockyard."
    },
    hi: {
      question: "सिंधु घाटी सभ्यता का कौन-सा स्थल 'गोदीवाड़ा' (Dockyard) के साक्ष्य के लिए प्रसिद्ध है?",
      options: ["हड़प्पा", "मोहनजोदड़ो", "लोथल", "कालीबंगा"],
      explanation: "गुजरात में भोगवा नदी के किनारे स्थित लोथल की खुदाई एस.आर. राव ने की थी; यहाँ प्राचीन गोदीवाड़ा मिला।"
    },
    answer: 2
  },
  {
    subject: "Geography", difficulty: "Hard",
    examTags: "UPSC CSE, UPSC CDS, BPSC, UPPSC, MPPSC, RPSC RAS, SSC CGL",
    pyqTag: "UPSC Prelims Style",
    en: {
      question: "Which of the following Peninsular rivers flows westwards through a rift valley and forms an estuary rather than a delta?",
      options: ["Godavari", "Krishna", "Narmada", "Mahanadi"],
      explanation: "Narmada (and Tapi) flow westward through rift valleys between Vindhya-Satpura ranges and drain into the Arabian Sea forming estuaries."
    },
    hi: {
      question: "निम्नलिखित में से कौन-सी प्रायद्वीपीय नदी भ्रंश घाटी (Rift Valley) से पश्चिम की ओर बहती है और डेल्टा की बजाय ज्वारनदमुख (Estuary) बनाती है?",
      options: ["गोदावरी", "कृष्णा", "नर्मदा", "महानदी"],
      explanation: "नर्मदा और तापी नदियाँ भ्रंश घाटी से पश्चिम की ओर बहकर अरब सागर में ज्वारनदमुख बनाती हैं।"
    },
    answer: 2
  },
  {
    subject: "Geography", difficulty: "Hard",
    examTags: "UPSC CSE, BPSC, UPPSC, MPPSC, RPSC RAS, SSC CGL",
    pyqTag: "UPSC Prelims Style",
    en: {
      question: "The Tropic of Cancer (23°30'N) passes through 8 Indian states. Which of the following is NOT one of them?",
      options: ["Tripura", "Mizoram", "Odisha", "Jharkhand"],
      explanation: "Tropic of Cancer passes through Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura & Mizoram — NOT Odisha."
    },
    hi: {
      question: "कर्क रेखा (23°30' उत्तरी अक्षांश) भारत के 8 राज्यों से गुजरती है। इनमें से कौन-सा राज्य शामिल नहीं है?",
      options: ["त्रिपुरा", "मिजोरम", "ओडिशा", "झारखंड"],
      explanation: "कर्क रेखा गुजरात, राजस्थान, मध्य प्रदेश, छत्तीसगढ़, झारखंड, पश्चिम बंगाल, त्रिपुरा और मिजोरम से गुजरती है — ओडिशा से नहीं।"
    },
    answer: 2
  },
  {
    subject: "Geography", difficulty: "Medium",
    examTags: "UPSC CSE, UPSC CDS, BPSC, UPPSC, SSC CGL, RRB NTPC",
    pyqTag: "UPSC / SSC PYQ Pattern",
    en: {
      question: "Which layer of Earth's atmosphere contains the ozone layer that absorbs harmful ultraviolet (UV) radiation?",
      options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"],
      explanation: "The ozone layer lies mainly in the lower Stratosphere (15–35 km altitude)."
    },
    hi: {
      question: "पृथ्वी के वायुमंडल की किस परत में ओजोन परत पाई जाती है जो हानिकारक पराबैंगनी (UV) किरणों को अवशोषित करती है?",
      options: ["क्षोभमंडल", "समतापमंडल (Stratosphere)", "मध्यमंडल", "तापमंडल"],
      explanation: "ओजोन परत मुख्यतः समतापमंडल (15–35 किमी ऊँचाई) में स्थित होती है।"
    },
    answer: 1
  },

  // ==================== BANKING & INSURANCE (IBPS PO/Clerk / SBI / RBI / LIC) ====================
  {
    subject: "Economy", difficulty: "Medium",
    examTags: "IBPS PO, IBPS Clerk, SBI PO, SBI Clerk, RBI Assistant, LIC AAO",
    pyqTag: "IBPS PO Banking",
    en: {
      question: "What is the maximum deposit insurance coverage per depositor per bank provided by DICGC in India?",
      options: ["₹1 lakh", "₹2 lakh", "₹5 lakh", "₹10 lakh"],
      explanation: "DICGC (wholly owned subsidiary of RBI) insures both principal and interest up to ₹5 lakh per depositor per bank since Feb 2020."
    },
    hi: {
      question: "भारत में DICGC द्वारा प्रति जमाकर्ता प्रति बैंक अधिकतम कितना जमा बीमा कवर दिया जाता है?",
      options: ["₹1 लाख", "₹2 लाख", "₹5 लाख", "₹10 लाख"],
      explanation: "फरवरी 2020 से DICGC (RBI की सहायक संस्था) प्रति जमाकर्ता प्रति बैंक ₹5 लाख तक का बीमा कवर प्रदान करती है।"
    },
    answer: 2
  },
  {
    subject: "Economy", difficulty: "Hard",
    examTags: "IBPS PO, SBI PO, RBI Assistant, LIC AAO, UPSC CSE",
    pyqTag: "IBPS PO Mains",
    en: {
      question: "Under RBI norms, what is the Priority Sector Lending (PSL) target for Domestic Scheduled Commercial Banks (excluding RRBs/SFBs)?",
      options: ["25% of ANBC", "33% of ANBC", "40% of ANBC", "50% of ANBC"],
      explanation: "Domestic commercial banks must lend 40% of Adjusted Net Bank Credit (ANBC) or CEOBE to priority sectors (RRBs & SFBs: 75%)."
    },
    hi: {
      question: "RBI मानदंडों के अनुसार घरेलू अनुसूचित वाणिज्यिक बैंकों के लिए प्राथमिकता क्षेत्र ऋण (PSL) का लक्ष्य क्या है?",
      options: ["ANBC का 25%", "ANBC का 33%", "ANBC का 40%", "ANBC का 50%"],
      explanation: "घरेलू वाणिज्यिक बैंकों को ANBC का 40% प्राथमिकता क्षेत्र (कृषि, MSME, शिक्षा आदि) में देना अनिवार्य है (RRB/SFB: 75%)।"
    },
    answer: 2
  },
  {
    subject: "Economy", difficulty: "Hard",
    examTags: "IBPS PO, SBI PO, RBI Assistant, LIC AAO, IBPS Clerk, SBI Clerk",
    pyqTag: "IBPS / RBI Banking",
    en: {
      question: "How many members comprise the Monetary Policy Committee (MPC) of India, which sets the Repo Rate?",
      options: ["4 members", "5 members", "6 members", "7 members"],
      explanation: "MPC (statutory under Section 45ZB of RBI Act, 1934) has 6 members: 3 from RBI (Governor as ex-officio Chair) + 3 appointed by Govt."
    },
    hi: {
      question: "रेपो दर निर्धारित करने वाली भारत की मौद्रिक नीति समिति (MPC) में कुल कितने सदस्य होते हैं?",
      options: ["4 सदस्य", "5 सदस्य", "6 सदस्य", "7 सदस्य"],
      explanation: "MPC में 6 सदस्य होते हैं — 3 RBI से (गवर्नर पदेन अध्यक्ष) और 3 भारत सरकार द्वारा नामित।"
    },
    answer: 2
  },
  {
    subject: "Economy", difficulty: "Medium",
    examTags: "IBPS PO, IBPS Clerk, SBI PO, SBI Clerk, RBI Assistant, LIC AAO",
    pyqTag: "IBPS PO Banking",
    en: {
      question: "A loan asset is generally classified as a Non-Performing Asset (NPA) when interest or principal remains overdue for more than:",
      options: ["30 days", "60 days", "90 days", "180 days"],
      explanation: "Under RBI IRAC norms, a term loan turns NPA if overdue for >90 days (agricultural loans follow crop season rules)."
    },
    hi: {
      question: "बैंक ऋण को सामान्यतः गैर-निष्पादित आस्ति (NPA) कब घोषित किया जाता है?",
      options: ["30 दिन से अधिक बकाया", "60 दिन से अधिक बकाया", "90 दिन से अधिक बकाया", "180 दिन से अधिक बकाया"],
      explanation: "RBI नियमों के अनुसार जब मूलधन या ब्याज 90 दिन से अधिक समय तक बकाया रहता है, तो वह ऋण NPA बन जाता है।"
    },
    answer: 2
  },
  {
    subject: "Economy", difficulty: "Hard",
    examTags: "IBPS PO, SBI PO, RBI Assistant, LIC AAO",
    pyqTag: "IBPS / SBI PO PYQ",
    en: {
      question: "Which tool introduced by RBI in 2022 allows banks to park surplus funds overnight without any government security collateral?",
      options: ["Repo Rate", "Marginal Standing Facility (MSF)", "Standing Deposit Facility (SDF)", "Bank Rate"],
      explanation: "SDF (introduced April 2022) replaces Reverse Repo as the floor of the Liquidity Adjustment Facility (LAF) corridor without collateral."
    },
    hi: {
      question: "2022 में RBI द्वारा शुरू किया गया कौन-सा उपकरण बैंकों को बिना सरकारी प्रतिभूति गिरवी रखे अतिरिक्त नकदी जमा करने की सुविधा देता है?",
      options: ["रेपो दर", "MSF", "स्थायी जमा सुविधा (SDF)", "बैंक दर"],
      explanation: "अप्रैल 2022 में लागू SDF बिना कोलैटरल के LAF कॉरिडोर की निचली सीमा (Floor) के रूप में कार्य करता है।"
    },
    answer: 2
  },
  {
    subject: "Economy", difficulty: "Medium",
    examTags: "IBPS PO, IBPS Clerk, SBI PO, SBI Clerk, RBI Assistant, SSC CGL",
    pyqTag: "Banking PYQ Pattern",
    en: {
      question: "Which Act empowers banks and financial institutions in India to auction residential/commercial properties of defaulters without court intervention?",
      options: ["RBI Act, 1934", "Banking Regulation Act, 1949", "SARFAESI Act, 2002", "FEMA, 1999"],
      explanation: "The SARFAESI Act, 2002 allows secured creditors to recover NPAs by enforcing security interest without going to court."
    },
    hi: {
      question: "कौन-सा अधिनियम बैंकों को बिना न्यायालय के हस्तक्षेप के डिफॉल्टरों की गिरवी संपत्ति बेचकर NPA वसूली का अधिकार देता है?",
      options: ["RBI अधिनियम, 1934", "बैंकिंग विनियमन अधिनियम, 1949", "सरफेसी (SARFAESI) अधिनियम, 2002", "FEMA, 1999"],
      explanation: "SARFAESI अधिनियम, 2002 सुरक्षित ऋणदाताओं को बिना कोर्ट जाए संपत्ति जब्त कर वसूली की शक्ति देता है।"
    },
    answer: 2
  },
  {
    subject: "Economy", difficulty: "Hard",
    examTags: "IBPS PO, SBI PO, RBI Assistant, LIC AAO",
    pyqTag: "IBPS PO Mains",
    en: {
      question: "What is the minimum amount required to transfer funds through RTGS (Real Time Gross Settlement) in India?",
      options: ["₹50,000", "₹1,00,000", "₹2,00,000", "No minimum limit"],
      explanation: "RTGS is meant for high-value instant transfers with a minimum of ₹2 lakh and no upper cap (available 24×7)."
    },
    hi: {
      question: "भारत में RTGS (रियल टाइम ग्रॉस सेटलमेंट) के माध्यम से फंड ट्रांसफर करने की न्यूनतम राशि कितनी है?",
      options: ["₹50,000", "₹1,00,000", "₹2,00,000", "कोई न्यूनतम सीमा नहीं"],
      explanation: "RTGS बड़े मूल्य के लेनदेन के लिए है; इसकी न्यूनतम सीमा ₹2 लाख है और कोई अधिकतम सीमा नहीं है (24×7 उपलब्ध)।"
    },
    answer: 2
  },
  {
    subject: "Computer Awareness", difficulty: "Medium",
    examTags: "IBPS PO, IBPS Clerk, SBI PO, SBI Clerk, RBI Assistant, Delhi Police, SSC CGL",
    pyqTag: "IBPS Computer PYQ",
    en: {
      question: "In the OSI networking model, which layer is responsible for routing packets across different networks using IP addresses?",
      options: ["Data Link Layer (Layer 2)", "Network Layer (Layer 3)", "Transport Layer (Layer 4)", "Session Layer (Layer 5)"],
      explanation: "Layer 3 (Network Layer) handles logical addressing (IP) and packet routing (routers operate here)."
    },
    hi: {
      question: "OSI नेटवर्किंग मॉडल में IP एड्रेस के माध्यम से पैकेट राउटिंग के लिए कौन-सी परत उत्तरदायी होती है?",
      options: ["डेटा लिंक लेयर (Layer 2)", "नेटवर्क लेयर (Layer 3)", "ट्रांसपोर्ट लेयर (Layer 4)", "सेशन लेयर (Layer 5)"],
      explanation: "लेयर 3 (नेटवर्क लेयर) IP लॉजिकल एड्रेसिंग और राउटिंग करती है; राउटर इसी लेयर पर काम करते हैं।"
    },
    answer: 1
  },
  {
    subject: "Computer Awareness", difficulty: "Hard",
    examTags: "IBPS PO, IBPS Clerk, SBI PO, SBI Clerk, RBI Assistant, SSC CGL, Delhi Police",
    pyqTag: "IBPS / SSC Computer PYQ",
    en: {
      question: "Which default TCP port number is used by HTTPS (secure web traffic)?",
      options: ["21", "80", "110", "443"],
      explanation: "Standard ports: FTP = 21, SSH = 22, HTTP = 80, POP3 = 110, HTTPS = 443."
    },
    hi: {
      question: "सुरक्षित वेब ट्रैफिक (HTTPS) द्वारा डिफ़ॉल्ट रूप से कौन-सा TCP पोर्ट नंबर उपयोग किया जाता है?",
      options: ["21", "80", "110", "443"],
      explanation: "मानक पोर्ट: FTP = 21, HTTP = 80, POP3 = 110 और HTTPS = 443।"
    },
    answer: 3
  },
  {
    subject: "Computer Awareness", difficulty: "Medium",
    examTags: "IBPS PO, IBPS Clerk, SBI Clerk, SSC CGL, Delhi Police, RRB NTPC",
    pyqTag: "IBPS Computer PYQ",
    en: {
      question: "Which memory is the fastest and sits directly between the CPU registers and main RAM?",
      options: ["SSD", "Cache Memory (SRAM)", "ROM", "Virtual Memory"],
      explanation: "Cache memory (built with SRAM) minimizes CPU wait time by storing frequently accessed instructions and data."
    },
    hi: {
      question: "कौन-सी मेमोरी सबसे तेज़ होती है और CPU तथा मुख्य RAM के बीच स्थित रहती है?",
      options: ["SSD", "कैश मेमोरी (SRAM)", "ROM", "वर्चुअल मेमोरी"],
      explanation: "कैश मेमोरी (SRAM) बार-बार उपयोग किए जाने वाले डेटा को स्टोर करके CPU की गति बढ़ाती है।"
    },
    answer: 1
  },
  {
    subject: "Computer Awareness", difficulty: "Medium",
    examTags: "IBPS PO, IBPS Clerk, SBI PO, Delhi Police, SSC CGL, SSC CHSL",
    pyqTag: "SSC / IBPS Computer PYQ",
    en: {
      question: "Which SQL command is classified under DDL (Data Definition Language) to remove a table completely along with its structure?",
      options: ["DELETE", "TRUNCATE", "DROP", "UPDATE"],
      explanation: "DROP (DDL) deletes the table data AND structure permanently. DELETE (DML) removes rows and can be rolled back."
    },
    hi: {
      question: "किस SQL कमांड (DDL) द्वारा किसी टेबल को उसके डेटा और संरचना सहित स्थायी रूप से हटाया जाता है?",
      options: ["DELETE", "TRUNCATE", "DROP", "UPDATE"],
      explanation: "DROP टेबल की संरचना सहित सब हटा देता है; DELETE केवल पंक्तियाँ (rows) हटाता है।"
    },
    answer: 2
  },

  // ==================== SSC CGL / CHSL / CPO / MTS / STENO ====================
  {
    subject: "English Language", difficulty: "Medium",
    examTags: "SSC CGL, SSC CHSL, SSC CPO, SSC Stenographer, SSC MTS, IBPS PO, SBI PO, UPSC CDS",
    pyqTag: "SSC CGL Tier-1/2",
    en: {
      question: "Choose the correct passive voice: \"The committee will announce the results tomorrow.\"",
      options: [
        "The results were announced by the committee tomorrow.",
        "The results will be announced by the committee tomorrow.",
        "The results are announced by the committee tomorrow.",
        "The results would be announced by the committee tomorrow."
      ],
      explanation: "Future simple active ('will + V1') converts to passive as 'will + be + V3'."
    },
    hi: {
      question: "सही Passive Voice चुनें: \"The committee will announce the results tomorrow.\"",
      options: [
        "The results were announced by the committee tomorrow.",
        "The results will be announced by the committee tomorrow.",
        "The results are announced by the committee tomorrow.",
        "The results would be announced by the committee tomorrow."
      ],
      explanation: "Future Simple Active ('will + V1') का Passive रूप 'will + be + V3' होता है।"
    },
    answer: 1
  },
  {
    subject: "English Language", difficulty: "Hard",
    examTags: "SSC CGL, SSC CHSL, SSC CPO, SSC Stenographer, IBPS PO, SBI PO, UPSC CDS, UPSC NDA",
    pyqTag: "SSC CGL Tier-2",
    en: {
      question: "Identify the part with a grammatical error: \"Neither the manager / nor the employees / was aware of / the revised policy.\"",
      options: ["Neither the manager", "nor the employees", "was aware of", "the revised policy."],
      explanation: "With 'neither...nor', the verb agrees with the nearer subject ('employees', plural) → use 'were aware of'."
    },
    hi: {
      question: "व्याकरण की त्रुटि वाला भाग चुनें: \"Neither the manager / nor the employees / was aware of / the revised policy.\"",
      options: ["Neither the manager", "nor the employees", "was aware of", "the revised policy."],
      explanation: "'Neither...nor' में verb नज़दीकी कर्ता ('employees', बहुवचन) के अनुसार आती है, अतः 'were aware of' सही होगा।"
    },
    answer: 2
  },
  {
    subject: "English Language", difficulty: "Medium",
    examTags: "SSC CGL, SSC CHSL, SSC CPO, SSC Stenographer, IBPS Clerk, CTET, CUET",
    pyqTag: "SSC CGL PYQ Pattern",
    en: {
      question: "What does the idiom \"To burn the midnight oil\" mean?",
      options: ["To waste resources", "To work or study late into the night", "To start a heated argument", "To spend money carelessly"],
      explanation: "'To burn the midnight oil' means working or studying diligently late at night."
    },
    hi: {
      question: "मुहावरे \"To burn the midnight oil\" का सही अर्थ क्या है?",
      options: ["संसाधन बर्बाद करना", "देर रात तक मेहनत से पढ़ाई या काम करना", "झगड़ा शुरू करना", "लापरवाही से खर्च करना"],
      explanation: "इस मुहावरे का अर्थ है देर रात तक परिश्रमपूर्वक अध्ययन या कार्य करना।"
    },
    answer: 1
  },
  {
    subject: "English Language", difficulty: "Hard",
    examTags: "SSC CGL, SSC CHSL, SSC CPO, SSC Stenographer, IBPS PO, UPSC CDS",
    pyqTag: "SSC CGL Tier-2",
    en: {
      question: "Choose the most accurate indirect speech: He said to me, \"Where do you live?\"",
      options: [
        "He asked me where do I live.",
        "He asked me where I lived.",
        "He told me where I lived.",
        "He asked me that where I lived."
      ],
      explanation: "In interrogative indirect speech, omit 'that', change 'said to' → 'asked', shift tense back (live → lived), and use statement order."
    },
    hi: {
      question: "सही Indirect Speech चुनें: He said to me, \"Where do you live?\"",
      options: [
        "He asked me where do I live.",
        "He asked me where I lived.",
        "He told me where I lived.",
        "He asked me that where I lived."
      ],
      explanation: "प्रश्नवाचक वाक्य के Indirect में 'that' नहीं लगता, 'asked' आता है और वाक्य सामान्य क्रम (where I lived) में बदलता है।"
    },
    answer: 1
  },
  {
    subject: "English Language", difficulty: "Medium",
    examTags: "SSC CGL, SSC CHSL, SSC CPO, SSC MTS, IBPS PO, SBI PO, CUET",
    pyqTag: "SSC CGL PYQ Pattern",
    en: {
      question: "Choose the antonym (opposite meaning) of \"Ephemeral\":",
      options: ["Fleeting", "Temporary", "Permanent", "Fragile"],
      explanation: "'Ephemeral' means lasting for a very short time; its opposite is 'Permanent' (enduring)."
    },
    hi: {
      question: "\"Ephemeral\" का विपरीतार्थी शब्द (Antonym) क्या है?",
      options: ["Fleeting", "Temporary", "Permanent", "Fragile"],
      explanation: "'Ephemeral' का अर्थ क्षणभंगुर होता है, अतः इसका विलोम 'Permanent' (स्थायी) है।"
    },
    answer: 2
  },
  {
    subject: "Indian Polity", difficulty: "Medium",
    examTags: "SSC CGL, SSC CHSL, SSC CPO, SSC MTS, UP Police, Bihar Police, RRB NTPC, UPSC CSE",
    pyqTag: "Constitutional Writ PYQ",
    en: {
      question: "Which writ is issued by a higher court to prohibit a lower court or tribunal from exceeding its jurisdiction?",
      options: ["Mandamus", "Habeas Corpus", "Prohibition", "Quo Warranto"],
      explanation: "Prohibition ('to forbid') stops an inferior court from overstepping its jurisdiction. Mandamus commands performance of public duty."
    },
    hi: {
      question: "कौन-सी रिट किसी उच्चतर न्यायालय द्वारा निचली अदालत को अपने अधिकार क्षेत्र से बाहर जाने से रोकने हेतु जारी की जाती है?",
      options: ["परमादेश (Mandamus)", "बंदी प्रत्यक्षीकरण (Habeas Corpus)", "प्रतिषेध (Prohibition)", "अधिकार-पृच्छा (Quo Warranto)"],
      explanation: "प्रतिषेध (Prohibition) का अर्थ 'मना करना' है; यह निचली अदालत को अधिकार-सीमा पार करने से रोकती है।"
    },
    answer: 2
  },

  // ==================== POLICE & DEFENCE (Hindi Vyakaran, Defence GK) ====================
  {
    subject: "Hindi Grammar", difficulty: "Medium",
    examTags: "UP Police, Bihar Police, State Police, SSC GD, UPTET, CTET",
    pyqTag: "UP Police / SSC GD PYQ",
    en: {
      question: "'नीलकमल' शब्द में कौन-सा समास है?",
      options: ["द्वंद्व समास", "कर्मधारय समास", "द्विगु समास", "अव्ययीभाव समास"],
      explanation: "'नीलकमल' (नीला है जो कमल) में विशेषण-विशेष्य का संबंध है, अतः कर्मधारय समास है।"
    },
    hi: {
      question: "'नीलकमल' शब्द में कौन-सा समास है?",
      options: ["द्वंद्व समास", "कर्मधारय समास", "द्विगु समास", "अव्ययीभाव समास"],
      explanation: "'नीलकमल' (नीला है जो कमल) में विशेषण-विशेष्य संबंध होने से कर्मधारय समास होता है।"
    },
    answer: 1
  },
  {
    subject: "Hindi Grammar", difficulty: "Medium",
    examTags: "UP Police, Bihar Police, State Police, SSC GD, UPTET, CTET",
    pyqTag: "UP Police / TET PYQ",
    en: {
      question: "'सूर्योदय' शब्द का सही संधि-विच्छेद और संधि का नाम क्या है?",
      options: ["सूर्य + उदय (गुण संधि)", "सूर्यो + दय (वृद्धि संधि)", "सूर्य + दय (दीर्घ संधि)", "सूर + उदय (यण संधि)"],
      explanation: "अ/आ + उ/ऊ = ओ (सूर्य + उदय = सूर्योदय) — यह गुण स्वर संधि का उदाहरण है।"
    },
    hi: {
      question: "'सूर्योदय' शब्द का सही संधि-विच्छेद और संधि का नाम क्या है?",
      options: ["सूर्य + उदय (गुण संधि)", "सूर्यो + दय (वृद्धि संधि)", "सूर्य + दय (दीर्घ संधि)", "सूर + उदय (यण संधि)"],
      explanation: "अ + उ → ओ नियम से सूर्य + उदय = सूर्योदय (गुण स्वर संधि) बनता है।"
    },
    answer: 0
  },
  {
    subject: "Hindi Grammar", difficulty: "Hard",
    examTags: "UP Police, Bihar Police, State Police, SSC GD, UPTET, CTET",
    pyqTag: "UP Police SI PYQ",
    en: {
      question: "\"पीपर पात सरिस मन डोला\" — इस पंक्ति में कौन-सा अलंकार है?",
      options: ["रूपक अलंकार", "उपमा अलंकार", "उत्प्रेक्षा अलंकार", "यमक अलंकार"],
      explanation: "जहाँ वाचक शब्द 'सरिस', 'सा', 'सी', 'सम' से तुलना हो, वहाँ उपमा अलंकार होता है।"
    },
    hi: {
      question: "\"पीपर पात सरिस मन डोला\" — इस पंक्ति में कौन-सा अलंकार है?",
      options: ["रूपक अलंकार", "उपमा अलंकार", "उत्प्रेक्षा अलंकार", "यमक अलंकार"],
      explanation: "'सरिस' वाचक शब्द द्वारा मन की तुलना पीपल के पत्ते से की गई है, अतः उपमा अलंकार है।"
    },
    answer: 1
  },
  {
    subject: "Hindi Grammar", difficulty: "Medium",
    examTags: "UP Police, Bihar Police, State Police, SSC GD, UPTET, CTET",
    pyqTag: "UP Police / SSC GD PYQ",
    en: {
      question: "निम्नलिखित में से 'अग्नि' का तत्सम-तद्भव सही युग्म कौन-सा है?",
      options: ["अग्नि (तद्भव) – आग (तत्सम)", "अग्नि (तत्सम) – आग (तद्भव)", "अग्नि – अनल", "आग – पावक"],
      explanation: "संस्कृत मूल शब्द 'अग्नि' तत्सम है और इसका हिंदी रूपांतरण 'आग' तद्भव है।"
    },
    hi: {
      question: "निम्नलिखित में से 'अग्नि' का सही तत्सम-तद्भव युग्म कौन-सा है?",
      options: ["अग्नि (तद्भव) – आग (तत्सम)", "अग्नि (तत्सम) – आग (तद्भव)", "अग्नि – अनल", "आग – पावक"],
      explanation: "संस्कृत से सीधे आया 'अग्नि' तत्सम शब्द है तथा उसका परिवर्तित रूप 'आग' तद्भव है।"
    },
    answer: 1
  },
  {
    subject: "Hindi Grammar", difficulty: "Medium",
    examTags: "UP Police, Bihar Police, State Police, SSC GD, UPTET, CTET",
    pyqTag: "UP Police SI PYQ",
    en: {
      question: "शृंगार रस का स्थायी भाव क्या होता है?",
      options: ["उत्साह", "रति", "क्रोध", "शोक"],
      explanation: "शृंगार रस का स्थायी भाव 'रति' (प्रेम), वीर का 'उत्साह', रौद्र का 'क्रोध' और करुण का 'शोक' होता है।"
    },
    hi: {
      question: "शृंगार रस का स्थायी भाव क्या होता है?",
      options: ["उत्साह", "रति", "क्रोध", "शोक"],
      explanation: "शृंगार → रति, वीर → उत्साह, रौद्र → क्रोध, करुण → शोक।"
    },
    answer: 1
  },
  {
    subject: "Current Affairs & Static GK", difficulty: "Medium",
    examTags: "UPSC NDA, UPSC CDS, UPSC CAPF, Army Agniveer, Airforce Navy, UP Police, Delhi Police",
    pyqTag: "Defence / CDS PYQ",
    en: {
      question: "Which is the correct equivalent rank in the Indian Air Force to a 'Colonel' in the Indian Army?",
      options: ["Wing Commander", "Group Captain", "Squadron Leader", "Air Commodore"],
      explanation: "Army Colonel = Air Force Group Captain = Navy Captain."
    },
    hi: {
      question: "भारतीय थल सेना के 'कर्नल' (Colonel) के समकक्ष भारतीय वायु सेना में कौन-सी रैंक होती है?",
      options: ["विंग कमांडर", "ग्रुप कैप्टन", "स्क्वाड्रन लीडर", "एयर कमोडोर"],
      explanation: "आर्मी कर्नल = एयरफोर्स ग्रुप कैप्टन = नेवी कैप्टन।"
    },
    answer: 1
  },
  {
    subject: "Current Affairs & Static GK", difficulty: "Medium",
    examTags: "UPSC NDA, UPSC CDS, Army Agniveer, Airforce Navy, RRB NTPC, SSC CGL",
    pyqTag: "Defence / NTPC PYQ",
    en: {
      question: "The supersonic cruise missile BrahMos is a joint venture between India (DRDO) and which country?",
      options: ["France", "Israel", "Russia", "USA"],
      explanation: "BrahMos is named after the Brahmaputra (India) and Moskva (Russia) rivers — developed jointly by DRDO & NPO Mashinostroyeniya."
    },
    hi: {
      question: "सुपरसोनिक क्रूज़ मिसाइल 'ब्रह्मोस' भारत (DRDO) और किस देश का संयुक्त उपक्रम है?",
      options: ["फ्रांस", "इज़राइल", "रूस", "अमेरिका"],
      explanation: "ब्रह्मोस का नाम ब्रह्मपुत्र (भारत) और मोस्कवा (रूस) नदियों के नाम पर रखा गया है।"
    },
    answer: 2
  },

  // ==================== TEACHING (CTET / UPTET) & ENTRANCE (NEET / JEE / CUET) ====================
  {
    subject: "General Science", difficulty: "Medium",
    examTags: "CTET, UPTET",
    pyqTag: "CTET Pedagogy PYQ",
    en: {
      question: "According to Jean Piaget's theory of cognitive development, children develop 'logical thinking about concrete events' during which stage?",
      options: ["Sensorimotor (0–2 yrs)", "Pre-operational (2–7 yrs)", "Concrete Operational (7–11 yrs)", "Formal Operational (11+ yrs)"],
      explanation: "In the Concrete Operational stage (7–11 years), children grasp conservation, classification, and logical operations on concrete objects."
    },
    hi: {
      question: "जीन पियाजे के संज्ञानात्मक विकास सिद्धांत के अनुसार, बच्चे किस अवस्था में मूर्त घटनाओं के प्रति तार्किक चिंतन विकसित करते हैं?",
      options: ["संवेदी-पेशीय (0–2 वर्ष)", "पूर्व-संक्रियात्मक (2–7 वर्ष)", "मूर्त संक्रियात्मक (7–11 वर्ष)", "औपचारिक संक्रियात्मक (11+ वर्ष)"],
      explanation: "मूर्त संक्रियात्मक अवस्था (7–11 वर्ष) में बच्चा संरक्षण, वर्गीकरण और ठोस वस्तुओं पर तार्किक सोच विकसित करता है।"
    },
    answer: 2
  },
  {
    subject: "General Science", difficulty: "Medium",
    examTags: "CTET, UPTET",
    pyqTag: "CTET Pedagogy PYQ",
    en: {
      question: "Lev Vygotsky's term for the gap between what a learner can do independently and with guidance is called:",
      options: ["Equilibration", "Zone of Proximal Development (ZPD)", "Assimilation", "Schema"],
      explanation: "ZPD is the difference between independent performance and assisted performance through scaffolding by a More Knowledgeable Other (MKO)."
    },
    hi: {
      question: "लेव वायगोत्स्की के अनुसार वह अंतराल जहाँ बच्चा स्वयं कार्य करने और सहयोग से कार्य करने के बीच होता है, क्या कहलाता है?",
      options: ["संतुलन (Equilibration)", "समीपस्थ विकास का क्षेत्र (ZPD)", "आत्मसातकरण (Assimilation)", "स्कीमा (Schema)"],
      explanation: "ZPD (समीपस्थ विकास क्षेत्र) में शिक्षक/सहपाठी द्वारा दी गई सहायता को पाड़ (Scaffolding) कहते हैं।"
    },
    answer: 1
  },
  {
    subject: "General Science", difficulty: "Hard",
    examTags: "NEET, RRB Group D, RRB NTPC, SSC CGL",
    pyqTag: "NEET Biology PYQ",
    en: {
      question: "Which enzyme in human pancreatic juice digests emulsified fats into fatty acids and glycerol?",
      options: ["Pepsin", "Trypsin", "Lipase", "Amylase"],
      explanation: "Pancreatic Lipase breaks down fats (emulsified by bile juice) into fatty acids and glycerol; Pepsin/Trypsin digest proteins."
    },
    hi: {
      question: "मानव अग्नाशयी रस में कौन-सा एंजाइम पायसीकृत वसा को वसीय अम्ल और ग्लिसरॉल में तोड़ता है?",
      options: ["पेप्सिन", "ट्रिप्सिन", "लाइपेज", "एमाइलेज"],
      explanation: "लाइपेज (Lipase) वसा का पाचन करता है, जबकि पेप्सिन और ट्रिप्सिन प्रोटीन पचाते हैं।"
    },
    answer: 2
  },
  {
    subject: "General Science", difficulty: "Hard",
    examTags: "NEET, RRB Group D, RRB NTPC, RRB ALP, JEE Main",
    pyqTag: "NEET / JEE Chemistry PYQ",
    en: {
      question: "Which blood vessel carries oxygenated blood from the lungs to the left atrium of the human heart?",
      options: ["Pulmonary Artery", "Pulmonary Vein", "Vena Cava", "Aorta"],
      explanation: "Pulmonary Vein is the ONLY vein carrying oxygenated blood (lungs → left atrium). Pulmonary Artery carries deoxygenated blood."
    },
    hi: {
      question: "कौन-सी रक्त वाहिका फेफड़ों से ऑक्सीजनयुक्त रक्त को मानव हृदय के बाएँ अलिंद में लाती है?",
      options: ["फुफ्फुसीय धमनी (Pulmonary Artery)", "फुफ्फुसीय शिरा (Pulmonary Vein)", "महाशिरा (Vena Cava)", "महाधमनी (Aorta)"],
      explanation: "फुफ्फुसीय शिरा एकमात्र शिरा है जो शुद्ध (ऑक्सीजनयुक्त) रक्त फेफड़ों से हृदय तक लाती है।"
    },
    answer: 1
  }
];

module.exports = { PYQ_BANK };
