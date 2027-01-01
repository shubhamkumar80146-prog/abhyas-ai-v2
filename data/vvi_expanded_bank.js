"use strict";

/**
 * Expanded Verified Bilingual VVI Question Bank (All 11 Subjects, All Exam Families)
 * Built from curated, factually verified competitive exam tables (SSC, UPSC, PSC, RRB, Banking, Police, Defence, TET).
 * Every MCQ uses plausible same-category distractors and deterministic hashing (zero duplicates).
 */

function pickDistractors(items, correctIdx, getLabel, count = 3, seedOffset = 0) {
  const pool = [];
  const used = new Set([getLabel(items[correctIdx]).toLowerCase()]);
  // Deterministic pseudo-spread so distractors vary naturally while remaining reproducible
  const step = Math.max(1, ((correctIdx * 7 + seedOffset * 3 + 5) % Math.max(1, items.length - 1)) || 1);
  let idx = (correctIdx + step) % items.length;
  let guard = 0;
  while (pool.length < count && guard < items.length * 3) {
    guard++;
    const cand = items[idx];
    const lbl = getLabel(cand);
    const low = lbl.toLowerCase();
    if (idx !== correctIdx && !used.has(low)) {
      used.add(low);
      pool.push(cand);
    }
    idx = (idx + step) % items.length;
    if (guard % items.length === 0) idx = (idx + 1) % items.length;
  }
  return pool;
}

function makeMcq({ subject, difficulty, examTags, qEn, qHi, ansEn, ansHi, distEn, distHi, expEn, expHi, answerPos }) {
  const pos = answerPos % 4;
  const optsEn = [];
  const optsHi = [];
  let di = 0;
  for (let i = 0; i < 4; i++) {
    if (i === pos) {
      optsEn.push(ansEn);
      optsHi.push(ansHi);
    } else {
      optsEn.push(distEn[di]);
      optsHi.push(distHi[di]);
      di++;
    }
  }
  return {
    subject,
    difficulty: difficulty || "Medium",
    examTags: examTags || "SSC CGL, SSC CHSL, RRB NTPC, UPPSC, BPSC",
    en: { question: qEn, options: optsEn, explanation: expEn },
    hi: { question: qHi, options: optsHi, explanation: expHi },
    answer: pos
  };
}

const EXPANDED = [];

// ===================== 1. INDIAN POLITY (Articles + Amendments + Borrowed Features) =====================
const POLITY_ARTICLES = [
  { art: "Article 14", en: "Equality before law", hi: "कानून के समक्ष समानता", diff: "Easy" },
  { art: "Article 15", en: "Prohibition of discrimination on grounds of religion, race, caste, sex or place of birth", hi: "धर्म, नस्ल, जाति, लिंग या जन्मस्थान के आधार पर भेदभाव का निषेध", diff: "Medium" },
  { art: "Article 16", en: "Equality of opportunity in public employment", hi: "लोक नियोजन के विषय में अवसर की समता", diff: "Medium" },
  { art: "Article 17", en: "Abolition of Untouchability", hi: "अस्पृश्यता (छुआछूत) का अंत", diff: "Easy" },
  { art: "Article 18", en: "Abolition of Titles", hi: "उपाधियों का अंत", diff: "Medium" },
  { art: "Article 19", en: "Protection of six rights regarding freedom of speech and expression", hi: "वाक् और अभिव्यक्ति की स्वतंत्रता सहित छह अधिकार", diff: "Easy" },
  { art: "Article 20", en: "Protection in respect of conviction for offences", hi: "अपराधों के लिए दोषसिद्धि के संबंध में संरक्षण", diff: "Hard" },
  { art: "Article 21A", en: "Right to Free and Compulsory Education (6–14 years)", hi: "निःशुल्क और अनिवार्य शिक्षा का अधिकार (6–14 वर्ष)", diff: "Easy" },
  { art: "Article 23", en: "Prohibition of traffic in human beings and forced labour", hi: "मानव के दुर्व्यापार और बलात् श्रम का प्रतिषेध", diff: "Medium" },
  { art: "Article 24", en: "Prohibition of employment of children in factories (below 14 years)", hi: "14 वर्ष से कम आयु के बच्चों का कारखानों में नियोजन निषेध", diff: "Easy" },
  { art: "Article 25", en: "Freedom of conscience and free profession, practice and propagation of religion", hi: "अंतःकरण और धर्म के अबाध रूप से मानने व प्रचार की स्वतंत्रता", diff: "Medium" },
  { art: "Article 32", en: "Right to Constitutional Remedies (Writs)", hi: "संवैधानिक उपचारों का अधिकार (रिट)", diff: "Easy" },
  { art: "Article 40", en: "Organisation of Village Panchayats", hi: "ग्राम पंचायतों का गठन", diff: "Easy" },
  { art: "Article 44", en: "Uniform Civil Code for citizens", hi: "नागरिकों के लिए एक समान नागरिक संहिता (UCC)", diff: "Medium" },
  { art: "Article 50", en: "Separation of judiciary from executive", hi: "कार्यपालिका से न्यायपालिका का पृथक्करण", diff: "Hard" },
  { art: "Article 51", en: "Promotion of international peace and security", hi: "अंतर्राष्ट्रीय शांति और सुरक्षा की अभिवृद्धि", diff: "Hard" },
  { art: "Article 51A", en: "Fundamental Duties of citizens", hi: "नागरिकों के मौलिक कर्तव्य", diff: "Easy" },
  { art: "Article 61", en: "Procedure for impeachment of the President", hi: "राष्ट्रपति पर महाभियोग चलाने की प्रक्रिया", diff: "Medium" },
  { art: "Article 72", en: "Power of President to grant pardons", hi: "राष्ट्रपति की क्षमादान शक्ति", diff: "Medium" },
  { art: "Article 76", en: "Attorney General of India", hi: "भारत के महान्यायवादी (Attorney General)", diff: "Medium" },
  { art: "Article 108", en: "Joint sitting of both Houses of Parliament", hi: "संसद के दोनों सदनों की संयुक्त बैठक", diff: "Medium" },
  { art: "Article 110", en: "Definition of Money Bill", hi: "धन विधेयक (Money Bill) की परिभाषा", diff: "Easy" },
  { art: "Article 112", en: "Annual Financial Statement (Union Budget)", hi: "वार्षिक वित्तीय विवरण (केंद्रीय बजट)", diff: "Medium" },
  { art: "Article 123", en: "Power of President to promulgate Ordinances", hi: "राष्ट्रपति की अध्यादेश जारी करने की शक्ति", diff: "Hard" },
  { art: "Article 148", en: "Comptroller and Auditor General (CAG) of India", hi: "भारत के नियंत्रक एवं महालेखा परीक्षक (CAG)", diff: "Medium" },
  { art: "Article 165", en: "Advocate General of the State", hi: "राज्य का महाधिवक्ता (Advocate General)", diff: "Hard" },
  { art: "Article 213", en: "Power of Governor to promulgate Ordinances", hi: "राज्यपाल की अध्यादेश जारी करने की शक्ति", diff: "Hard" },
  { art: "Article 226", en: "Power of High Courts to issue certain Writs", hi: "उच्च न्यायालयों की रिट जारी करने की शक्ति", diff: "Medium" },
  { art: "Article 280", en: "Finance Commission of India", hi: "भारत का वित्त आयोग", diff: "Easy" },
  { art: "Article 312", en: "All-India Services", hi: "अखिल भारतीय सेवाएँ", diff: "Hard" },
  { art: "Article 315", en: "Public Service Commissions (UPSC & SPSCs)", hi: "संघ और राज्यों के लिए लोक सेवा आयोग", diff: "Medium" },
  { art: "Article 324", en: "Election Commission of India", hi: "भारत का निर्वाचन आयोग", diff: "Easy" },
  { art: "Article 352", en: "Proclamation of National Emergency", hi: "राष्ट्रीय आपातकाल की उद्घोषणा", diff: "Easy" },
  { art: "Article 356", en: "President's Rule in States", hi: "राज्यों में राष्ट्रपति शासन", diff: "Easy" },
  { art: "Article 360", en: "Financial Emergency", hi: "वित्तीय आपातकाल", diff: "Easy" },
  { art: "Article 368", en: "Power of Parliament to amend the Constitution", hi: "संविधान संशोधन करने की संसद की शक्ति", diff: "Easy" }
];

POLITY_ARTICLES.forEach((item, i) => {
  const dist = pickDistractors(POLITY_ARTICLES, i, (x) => x.art, 3, 1);
  EXPANDED.push(makeMcq({
    subject: "Indian Polity",
    difficulty: item.diff,
    examTags: "UPSC CSE, UPSC CDS, BPSC, UPPSC, MPPSC, RPSC RAS, JPSC, SSC CGL, SSC CHSL, SSC CPO, RRB NTPC, RRB Group D, UP Police, Bihar Police, Delhi Police, State Police, CTET, UPTET",
    qEn: `Which Article of the Indian Constitution deals with "${item.en}"?`,
    qHi: `भारतीय संविधान का कौन-सा अनुच्छेद "${item.hi}" से संबंधित है?`,
    ansEn: item.art,
    ansHi: item.art.replace("Article", "अनुच्छेद"),
    distEn: dist.map((d) => d.art),
    distHi: dist.map((d) => d.art.replace("Article", "अनुच्छेद")),
    expEn: `${item.art} of the Constitution of India provides for ${item.en}.`,
    expHi: `भारतीय संविधान का ${item.art.replace("Article", "अनुच्छेद")} "${item.hi}" का प्रावधान करता है।`,
    answerPos: i
  }));
});

const POLITY_BORROWED = [
  { src: "USA", srcHi: "अमेरिका (USA)", feat: "Fundamental Rights & Judicial Review", featHi: "मौलिक अधिकार एवं न्यायिक पुनरावलोकन" },
  { src: "UK (Britain)", srcHi: "ब्रिटेन (UK)", feat: "Parliamentary System & Single Citizenship", featHi: "संसदीय प्रणाली एवं एकल नागरिकता" },
  { src: "Ireland", srcHi: "आयरलैंड", feat: "Directive Principles of State Policy (DPSP)", featHi: "राज्य के नीति निदेशक तत्व (DPSP)" },
  { src: "Canada", srcHi: "कनाडा", feat: "Federation with a Strong Centre", featHi: "सशक्त केंद्र के साथ संघीय व्यवस्था" },
  { src: "Australia", srcHi: "ऑस्ट्रेलिया", feat: "Concurrent List & Joint Sitting of Parliament", featHi: "समवर्ती सूची एवं संसद की संयुक्त बैठक" },
  { src: "USSR (Russia)", srcHi: "सोवियत संघ (रूस)", feat: "Fundamental Duties & Five-Year Plans", featHi: "मौलिक कर्तव्य एवं पंचवर्षीय योजनाएँ" },
  { src: "South Africa", srcHi: "दक्षिण अफ्रीका", feat: "Procedure for Amendment of the Constitution", featHi: "संविधान संशोधन की प्रक्रिया" },
  { src: "Germany (Weimar)", srcHi: "जर्मनी (वाइमर)", feat: "Suspension of Fundamental Rights during Emergency", featHi: "आपातकाल के दौरान मौलिक अधिकारों का निलंबन" },
  { src: "France", srcHi: "फ्रांस", feat: "Ideals of Liberty, Equality and Fraternity", featHi: "स्वतंत्रता, समानता और बंधुत्व के आदर्श" },
  { src: "Japan", srcHi: "जापान", feat: "Procedure Established by Law", featHi: "विधि द्वारा स्थापित प्रक्रिया" }
];
POLITY_BORROWED.forEach((item, i) => {
  const dist = pickDistractors(POLITY_BORROWED, i, (x) => x.src, 3, 2);
  EXPANDED.push(makeMcq({
    subject: "Indian Polity",
    difficulty: i % 2 === 0 ? "Easy" : "Medium",
    examTags: "UPSC CSE, BPSC, UPPSC, SSC CGL, SSC CHSL, SSC GD, RRB NTPC, UP Police, Bihar Police, CTET, UPTET",
    qEn: `From which country's Constitution was "${item.feat}" borrowed in India?`,
    qHi: `भारतीय संविधान में "${item.featHi}" किस देश के संविधान से लिया गया है?`,
    ansEn: item.src,
    ansHi: item.srcHi,
    distEn: dist.map((d) => d.src),
    distHi: dist.map((d) => d.srcHi),
    expEn: `The feature "${item.feat}" was adopted from the Constitution of ${item.src}.`,
    expHi: `"${item.featHi}" का प्रावधान ${item.srcHi} के संविधान से ग्रहण किया गया है।`,
    answerPos: i + 1
  }));
});

// ===================== 2. HISTORY (Battles + Movements + Founders + Indus) =====================
const HISTORY_EVENTS = [
  { ev: "First Battle of Panipat", evHi: "पानीपत का प्रथम युद्ध", yr: "1526", desc: "Babur defeated Ibrahim Lodi and founded the Mughal Empire.", descHi: "बाबर ने इब्राहिम लोदी को हराकर मुगल साम्राज्य की नींव रखी।" },
  { ev: "Battle of Khanwa", evHi: "खानवा का युद्ध", yr: "1527", desc: "Babur defeated Rana Sanga of Mewar.", descHi: "बाबर ने मेवाड़ के राणा सांगा को पराजित किया।" },
  { ev: "Battle of Chausa", evHi: "चौसा का युद्ध", yr: "1539", desc: "Sher Shah Suri defeated Humayun.", descHi: "शेरशाह सूरी ने हुमायूँ को पराजित किया।" },
  { ev: "Second Battle of Panipat", evHi: "पानीपत का द्वितीय युद्ध", yr: "1556", desc: "Akbar's forces (Bairam Khan) defeated Hemu.", descHi: "अकबर (बैरम खान) की सेना ने हेमू को हराया।" },
  { ev: "Battle of Haldighati", evHi: "हल्दीघाटी का युद्ध", yr: "1576", desc: "Fought between Maharana Pratap and Akbar's general Man Singh.", descHi: "महाराणा प्रताप और अकबर के सेनापति मान सिंह के बीच लड़ा गया।" },
  { ev: "Battle of Plassey", evHi: "प्लासी का युद्ध", yr: "1757", desc: "Robert Clive defeated Siraj-ud-Daulah, starting British political dominance.", descHi: "रॉबर्ट क्लाइव ने सिराजुद्दौला को हराया, ब्रिटिश प्रभुत्व की शुरुआत।" },
  { ev: "Third Battle of Panipat", evHi: "पानीपत का तृतीय युद्ध", yr: "1761", desc: "Ahmad Shah Abdali defeated the Marathas.", descHi: "अहमद शाह अब्दाली ने मराठों को पराजित किया।" },
  { ev: "Battle of Buxar", evHi: "बक्सर का युद्ध", yr: "1764", desc: "British defeated Mir Qasim, Shuja-ud-Daulah and Shah Alam II.", descHi: "अंग्रेजों ने मीर कासिम, शुजाउद्दौला और शाह आलम द्वितीय की संयुक्त सेना को हराया।" },
  { ev: "First War of Independence (Revolt)", evHi: "1857 का प्रथम स्वतंत्रता संग्राम (क्रांति)", yr: "1857", desc: "Started at Meerut on 10 May 1857 against British East India Company rule.", descHi: "10 मई 1857 को मेरठ से ईस्ट इंडिया कंपनी के विरुद्ध प्रारंभ।" },
  { ev: "Formation of Indian National Congress", evHi: "भारतीय राष्ट्रीय कांग्रेस की स्थापना", yr: "1885", desc: "Founded by A.O. Hume in Bombay; first president W.C. Bonnerjee.", descHi: "ए.ओ. ह्यूम द्वारा बम्बई में स्थापित; प्रथम अध्यक्ष व्योमेश चंद्र बनर्जी।" },
  { ev: "Partition of Bengal", evHi: "बंगाल विभाजन", yr: "1905", desc: "Announced by Lord Curzon; led to Swadeshi Movement.", descHi: "लॉर्ड कर्जन द्वारा घोषित; इसके विरोध में स्वदेशी आंदोलन चला।" },
  { ev: "Champaran Satyagraha", evHi: "चम्पारण सत्याग्रह", yr: "1917", desc: "Mahatma Gandhi's first Satyagraha in India against tinkathia indigo system.", descHi: "नील किसानों (तिनकठिया प्रथा) के पक्ष में गाँधीजी का भारत में पहला सत्याग्रह।" },
  { ev: "Jallianwala Bagh Massacre", evHi: "जलियाँवाला बाग हत्याकांड", yr: "1919", desc: "Occurred on 13 April 1919 in Amritsar on General Dyer's orders.", descHi: "13 अप्रैल 1919 को अमृतसर में जनरल डायर के आदेश पर घटित।" },
  { ev: "Non-Cooperation Movement launched", evHi: "असहयोग आंदोलन की शुरुआत", yr: "1920", desc: "Launched by Mahatma Gandhi; withdrawn after Chauri Chaura (1922).", descHi: "गाँधीजी द्वारा शुरू; चौरी-चौरा कांड (1922) के बाद स्थगित।" },
  { ev: "Kakori Train Action", evHi: "काकोरी ट्रेन एक्शन", yr: "1925", desc: "Carried out by HRA revolutionaries near Lucknow.", descHi: "हिंदुस्तान रिपब्लिकन एसोसिएशन के क्रांतिकारियों द्वारा लखनऊ के पास।" },
  { ev: "Purna Swaraj Resolution (Lahore)", evHi: "पूर्ण स्वराज प्रस्ताव (लाहौर अधिवेशन)", yr: "1929", desc: "Passed under Jawaharlal Nehru's presidency at Lahore Session.", descHi: "जवाहरलाल नेहरू की अध्यक्षता में लाहौर अधिवेशन में पारित।" },
  { ev: "Dandi March (Civil Disobedience)", evHi: "दांडी मार्च (सविनय अवज्ञा आंदोलन)", yr: "1930", desc: "Gandhiji marched from Sabarmati Ashram to Dandi to break Salt Law.", descHi: "नमक कानून तोड़ने हेतु साबरमती से दांडी तक यात्रा।" },
  { ev: "Poona Pact", evHi: "पूना पैक्ट", yr: "1932", desc: "Signed between Mahatma Gandhi and Dr. B.R. Ambedkar.", descHi: "महात्मा गाँधी और डॉ. भीमराव अंबेडकर के बीच समझौता।" },
  { ev: "Quit India Movement", evHi: "भारत छोड़ो आंदोलन", yr: "1942", desc: "Launched on 8 August 1942 with the slogan 'Do or Die'.", descHi: "8 अगस्त 1942 को 'करो या मरो' नारे के साथ प्रारंभ।" },
  { ev: "Cabinet Mission Plan", evHi: "कैबिनेट मिशन योजना", yr: "1946", desc: "Led to the formation of the Constituent Assembly of India.", descHi: "इसके अंतर्गत भारत की संविधान सभा का गठन हुआ।" }
];

HISTORY_EVENTS.forEach((item, i) => {
  const dist = pickDistractors(HISTORY_EVENTS, i, (x) => x.yr, 3, 3);
  EXPANDED.push(makeMcq({
    subject: "History",
    difficulty: i % 3 === 0 ? "Easy" : "Medium",
    examTags: "UPSC CSE, UPSC CDS, UPSC NDA, BPSC, UPPSC, MPPSC, SSC CGL, SSC CHSL, SSC GD, SSC MTS, RRB NTPC, RRB Group D, UP Police, Bihar Police, Delhi Police, State Police, Army Agniveer, CTET, UPTET",
    qEn: `In which year did the ${item.ev} take place?`,
    qHi: `${item.evHi} किस वर्ष हुआ था?`,
    ansEn: item.yr,
    ansHi: item.yr,
    distEn: dist.map((d) => d.yr),
    distHi: dist.map((d) => d.yr),
    expEn: `${item.ev} (${item.yr}): ${item.desc}`,
    expHi: `${item.evHi} (${item.yr}): ${item.descHi}`,
    answerPos: i
  }));
});

const HISTORY_FOUNDERS = [
  { org: "Brahmo Samaj (1828)", orgHi: "ब्रह्म समाज (1828)", founder: "Raja Ram Mohan Roy", founderHi: "राजा राममोहन राय" },
  { org: "Arya Samaj (1875)", orgHi: "आर्य समाज (1875)", founder: "Swami Dayananda Saraswati", founderHi: "स्वामी दयानंद सरस्वती" },
  { org: "Ramakrishna Mission (1897)", orgHi: "रामकृष्ण मिशन (1897)", founder: "Swami Vivekananda", founderHi: "स्वामी विवेकानंद" },
  { org: "Satyashodhak Samaj (1873)", orgHi: "सत्यशोधक समाज (1873)", founder: "Jyotirao Phule", founderHi: "ज्योतिराव फुले" },
  { org: "Prarthana Samaj (1867)", orgHi: "प्रार्थना समाज (1867)", founder: "Atmaram Pandurang", founderHi: "आत्माराम पांडुरंग" },
  { org: "Forward Bloc (1939)", orgHi: "फॉरवर्ड ब्लॉक (1939)", founder: "Subhas Chandra Bose", founderHi: "सुभाष चंद्र बोस" },
  { org: "Ghadar Party (1913)", orgHi: "गदर पार्टी (1913)", founder: "Lala Har Dayal", founderHi: "लाला हरदयाल" },
  { org: "Maurya Empire", orgHi: "मौर्य साम्राज्य", founder: "Chandragupta Maurya", founderHi: "चंद्रगुप्त मौर्य" },
  { org: "Gupta Empire", orgHi: "गुप्त साम्राज्य", founder: "Sri Gupta", founderHi: "श्रीगुप्त" },
  { org: "Slave (Mamluk) Dynasty", orgHi: "गुलाम (मामलूक) वंश", founder: "Qutb-ud-din Aibak", founderHi: "कुतुबुद्दीन ऐबक" },
  { org: "Khilji Dynasty", orgHi: "खिलजी वंश", founder: "Jalal-ud-din Khilji", founderHi: "जलालुद्दीन खिलजी" },
  { org: "Tughlaq Dynasty", orgHi: "तुगलक वंश", founder: "Ghiyas-ud-din Tughlaq", founderHi: "गयासुद्दीन तुगलक" },
  { org: "Vijayanagara Empire (1336)", orgHi: "विजयनगर साम्राज्य (1336)", founder: "Harihara and Bukka", founderHi: "हरिहर और बुक्का" },
  { org: "Sikh Khalsa Panth (1699)", orgHi: "खालसा पंथ (1699)", founder: "Guru Gobind Singh", founderHi: "गुरु गोबिंद सिंह" },
  { org: "Servants of India Society (1905)", orgHi: "सर्वेंट्स ऑफ इंडिया सोसाइटी (1905)", founder: "Gopal Krishna Gokhale", founderHi: "गोपाल कृष्ण गोखले" }
];
HISTORY_FOUNDERS.forEach((item, i) => {
  const dist = pickDistractors(HISTORY_FOUNDERS, i, (x) => x.founder, 3, 4);
  EXPANDED.push(makeMcq({
    subject: "History",
    difficulty: i % 2 === 0 ? "Easy" : "Medium",
    examTags: "UPSC CSE, BPSC, UPPSC, SSC CGL, SSC CHSL, SSC GD, RRB NTPC, RRB Group D, UP Police, Bihar Police, Army Agniveer, CTET, UPTET",
    qEn: `Who was the founder of ${item.org}?`,
    qHi: `${item.orgHi} के संस्थापक कौन थे?`,
    ansEn: item.founder,
    ansHi: item.founderHi,
    distEn: dist.map((d) => d.founder),
    distHi: dist.map((d) => d.founderHi),
    expEn: `${item.org} was founded by ${item.founder}.`,
    expHi: `${item.orgHi} की स्थापना ${item.founderHi} ने की थी।`,
    answerPos: i + 2
  }));
});

// ===================== 3. GEOGRAPHY (Rivers, National Parks, Passes, Lakes) =====================
const GEO_PARKS = [
  { park: "Kaziranga National Park", parkHi: "काजीरंगा राष्ट्रीय उद्यान", state: "Assam", stateHi: "असम", note: "Famous for One-Horned Rhinoceros.", noteHi: "एक सींग वाले गैंडे के लिए प्रसिद्ध।" },
  { park: "Jim Corbett National Park", parkHi: "जिम कॉर्बेट राष्ट्रीय उद्यान", state: "Uttarakhand", stateHi: "उत्तराखंड", note: "India's first national park (est. 1936 as Hailey NP).", noteHi: "भारत का प्रथम राष्ट्रीय उद्यान (1936)।" },
  { park: "Gir National Park", parkHi: "गिर राष्ट्रीय उद्यान", state: "Gujarat", stateHi: "गुजरात", note: "Last natural habitat of the Asiatic Lion.", noteHi: "एशियाई शेरों का एकमात्र प्राकृतिक निवास।" },
  { park: "Sundarbans National Park", parkHi: "सुंदरवन राष्ट्रीय उद्यान", state: "West Bengal", stateHi: "पश्चिम बंगाल", note: "World's largest mangrove forest & Royal Bengal Tiger.", noteHi: "विश्व का सबसे बड़ा मैंग्रोव वन और रॉयल बंगाल टाइगर।" },
  { park: "Kanha National Park", parkHi: "कान्हा राष्ट्रीय उद्यान", state: "Madhya Pradesh", stateHi: "मध्य प्रदेश", note: "Famous for Barasingha (Swamp Deer).", noteHi: "बारहसिंगा के संरक्षण के लिए प्रसिद्ध।" },
  { park: "Keoladeo (Bharatpur) National Park", parkHi: "केवलादेव राष्ट्रीय उद्यान", state: "Rajasthan", stateHi: "राजस्थान", note: "UNESCO site famous for migratory birds.", noteHi: "प्रवासी पक्षियों के लिए प्रसिद्ध यूनेस्को स्थल।" },
  { park: "Bandipur National Park", parkHi: "बांदीपुर राष्ट्रीय उद्यान", state: "Karnataka", stateHi: "कर्नाटक", note: "Part of the Nilgiri Biosphere Reserve.", noteHi: "नीलगिरि बायोस्फीयर रिजर्व का हिस्सा।" },
  { park: "Periyar National Park", parkHi: "पेरियार राष्ट्रीय उद्यान", state: "Kerala", stateHi: "केरल", note: "Famous for elephants and Periyar Lake.", noteHi: "हाथियों और पेरियार झील के लिए प्रसिद्ध।" },
  { park: "Manas National Park", parkHi: "मानस राष्ट्रीय उद्यान", state: "Assam", stateHi: "असम", note: "UNESCO World Heritage Site on Bhutan border.", noteHi: "यूनेस्को विश्व धरोहर स्थल।" },
  { park: "Keibul Lamjao National Park", parkHi: "केइबुल लामजाओ राष्ट्रीय उद्यान", state: "Manipur", stateHi: "मणिपुर", note: "World's only floating national park (Loktak Lake).", noteHi: "लोकतक झील पर विश्व का एकमात्र तैरता राष्ट्रीय उद्यान।" },
  { park: "Hemis National Park", parkHi: "हेमिस राष्ट्रीय उद्यान", state: "Ladakh", stateHi: "लद्दाख", note: "Largest national park in India; known for Snow Leopard.", noteHi: "भारत का सबसे बड़ा राष्ट्रीय उद्यान; हिम तेंदुए के लिए प्रसिद्ध।" },
  { park: "Dudhwa National Park", parkHi: "दुधवा राष्ट्रीय उद्यान", state: "Uttar Pradesh", stateHi: "उत्तर प्रदेश", note: "Located in Lakhimpur Kheri district.", noteHi: "लखीमपुर खीरी जिले में स्थित।" },
  { park: "Valmiki National Park", parkHi: "वाल्मीकि राष्ट्रीय उद्यान", state: "Bihar", stateHi: "बिहार", note: "Only national park & tiger reserve in Bihar.", noteHi: "बिहार का एकमात्र राष्ट्रीय उद्यान एवं टाइगर रिजर्व।" },
  { park: "Simlipal National Park", parkHi: "सिमलीपाल राष्ट्रीय उद्यान", state: "Odisha", stateHi: "ओडिशा", note: "Famous biosphere reserve in Mayurbhanj.", noteHi: "मयूरभंज जिले का प्रसिद्ध बायोस्फीयर रिजर्व।" },
  { park: "Dachigam National Park", parkHi: "दाचीगाम राष्ट्रीय उद्यान", state: "Jammu & Kashmir", stateHi: "जम्मू-कश्मीर", note: "Home of the endangered Kashmir Stag (Hangul).", noteHi: "कश्मीरी हिरण (हंगुल) का निवास।" }
];
GEO_PARKS.forEach((item, i) => {
  const dist = pickDistractors(GEO_PARKS, i, (x) => x.state, 3, 2);
  EXPANDED.push(makeMcq({
    subject: "Geography",
    difficulty: i % 3 === 0 ? "Easy" : "Medium",
    examTags: "UPSC CSE, BPSC, UPPSC, SSC CGL, SSC CHSL, SSC GD, RRB NTPC, RRB Group D, UP Police, Bihar Police, Army Agniveer, CTET, UPTET",
    qEn: `In which state / UT is ${item.park} located?`,
    qHi: `${item.parkHi} किस राज्य / केंद्र शासित प्रदेश में स्थित है?`,
    ansEn: item.state,
    ansHi: item.stateHi,
    distEn: dist.map((d) => d.state),
    distHi: dist.map((d) => d.stateHi),
    expEn: `${item.park} is located in ${item.state}. ${item.note}`,
    expHi: `${item.parkHi} ${item.stateHi} में स्थित है। ${item.noteHi}`,
    answerPos: i + 1
  }));
});

const GEO_PASSES = [
  { pass: "Zoji La", passHi: "ज़ोजिला दर्रा", state: "Ladakh", stateHi: "लद्दाख", note: "Connects Srinagar and Leh." },
  { pass: "Rohtang Pass", passHi: "रोहतांग दर्रा", state: "Himachal Pradesh", stateHi: "हिमाचल प्रदेश", note: "Connects Kullu Valley with Lahaul-Spiti." },
  { pass: "Shipki La", passHi: "शिपकी ला दर्रा", state: "Himachal Pradesh", stateHi: "हिमाचल प्रदेश", note: "Sutlej river enters India through this pass." },
  { pass: "Nathu La", passHi: "नाथू ला दर्रा", state: "Sikkim", stateHi: "सिक्किम", note: "Connects Sikkim with Tibet (China)." },
  { pass: "Jelep La", passHi: "जेलेप ला दर्रा", state: "Sikkim", stateHi: "सिक्किम", note: "Trade route between India and Tibet." },
  { pass: "Bomdi La", passHi: "बोमडिला दर्रा", state: "Arunachal Pradesh", stateHi: "अरुणाचल प्रदेश", note: "Connects Arunachal Pradesh with Lhasa." },
  { pass: "Diphu Pass", passHi: "दिफू दर्रा", state: "Arunachal Pradesh", stateHi: "अरुणाचल प्रदेश", note: "Tri-junction of India, China and Myanmar." },
  { pass: "Lipulekh Pass", passHi: "लिपुलेख दर्रा", state: "Uttarakhand", stateHi: "उत्तराखंड", note: "Used for Kailash Mansarovar Yatra." },
  { pass: "Banihal Pass", passHi: "बनिहाल दर्रा", state: "Jammu & Kashmir", stateHi: "जम्मू-कश्मीर", note: "Contains the Jawahar Tunnel connecting Jammu & Srinagar." },
  { pass: "Palghat Gap", passHi: "पालघाट दर्रा", state: "Kerala – Tamil Nadu", stateHi: "केरल – तमिलनाडु", note: "Connects Kochi and Coimbatore across Western Ghats." }
];
GEO_PASSES.forEach((item, i) => {
  const dist = pickDistractors(GEO_PASSES, i, (x) => x.state, 3, 5);
  EXPANDED.push(makeMcq({
    subject: "Geography",
    difficulty: "Medium",
    examTags: "UPSC CSE, UPSC CDS, BPSC, UPPSC, SSC CGL, SSC CHSL, RRB NTPC, UP Police, Army Agniveer",
    qEn: `${item.pass} is situated in which Indian state / region?`,
    qHi: `${item.passHi} भारत के किस राज्य / क्षेत्र में स्थित है?`,
    ansEn: item.state,
    ansHi: item.stateHi,
    distEn: dist.map((d) => d.state),
    distHi: dist.map((d) => d.stateHi),
    expEn: `${item.pass} (${item.state}): ${item.note}`,
    expHi: `${item.passHi} ${item.stateHi} में स्थित है। (${item.note})`,
    answerPos: i
  }));
});

const GEO_RIVERS = [
  { river: "Ganga", riverHi: "गंगा", origin: "Gangotri Glacier (Gaumukh)", originHi: "गंगोत्री ग्लेशियर (गोमुख)" },
  { river: "Yamuna", riverHi: "यमुना", origin: "Yamunotri Glacier", originHi: "यमुनोत्री ग्लेशियर" },
  { river: "Narmada", riverHi: "नर्मदा", origin: "Amarkantak Plateau", originHi: "अमरकंटक पठार" },
  { river: "Godavari", riverHi: "गोदावरी", origin: "Trimbakeshwar (Nashik)", originHi: "त्र्यंबकेश्वर (नासिक)" },
  { river: "Krishna", riverHi: "कृष्णा", origin: "Mahabaleshwar", originHi: "महाबलेश्वर" },
  { river: "Kaveri", riverHi: "कावेरी", origin: "Talakaveri (Brahmagiri Hills)", originHi: "तालकावेरी (ब्रह्मगिरि पहाड़ी)" },
  { river: "Brahmaputra", riverHi: "ब्रह्मपुत्र", origin: "Angsi Glacier (Tibet)", originHi: "आंग्सी ग्लेशियर (तिब्बत)" },
  { river: "Indus", riverHi: "सिंधु", origin: "Bokhar Chu Glacier near Lake Mansarovar", originHi: "मानसरोवर के निकट बोखर चू ग्लेशियर" },
  { river: "Mahanadi", riverHi: "महानदी", origin: "Sihawa Hills (Chhattisgarh)", originHi: "सिहावा पहाड़ियाँ (छत्तीसगढ़)" },
  { river: "Tapi (Tapti)", riverHi: "तापी (ताप्ती)", origin: "Multai (Satpura Range)", originHi: "मुलताई (सतपुड़ा श्रेणी)" }
];
GEO_RIVERS.forEach((item, i) => {
  const dist = pickDistractors(GEO_RIVERS, i, (x) => x.origin, 3, 1);
  EXPANDED.push(makeMcq({
    subject: "Geography",
    difficulty: "Easy",
    examTags: "UPSC CSE, BPSC, UPPSC, SSC CGL, SSC CHSL, SSC GD, RRB NTPC, RRB Group D, UP Police, Bihar Police",
    qEn: `Where does the ${item.river} River originate?`,
    qHi: `${item.riverHi} नदी का उद्गम स्थल कहाँ है?`,
    ansEn: item.origin,
    ansHi: item.originHi,
    distEn: dist.map((d) => d.origin),
    distHi: dist.map((d) => d.originHi),
    expEn: `The ${item.river} River originates from ${item.origin}.`,
    expHi: `${item.riverHi} नदी ${item.originHi} से निकलती है।`,
    answerPos: i + 3
  }));
});

// ===================== 4. ECONOMY & BANKING (Institutions + HQ + Policy) =====================
const ECON_FACTS = [
  { q: "Reserve Bank of India (RBI) was established on 1 April", qHi: "भारतीय रिजर्व बैंक (RBI) की स्थापना 1 अप्रैल को किस वर्ष हुई थी?", a: "1935", aHi: "1935", d: ["1947", "1949", "1955"], exp: "RBI was established on 1 April 1935 on recommendation of the Hilton Young Commission and nationalized on 1 Jan 1949." },
  { q: "In which year was the State Bank of India (SBI) established?", qHi: "भारतीय स्टेट बैंक (SBI) की स्थापना किस वर्ष हुई थी?", a: "1955", aHi: "1955", d: ["1935", "1949", "1969"], exp: "Imperial Bank of India was renamed State Bank of India on 1 July 1955." },
  { q: "Where is the headquarters of NABARD?", qHi: "नाबार्ड (NABARD) का मुख्यालय कहाँ स्थित है?", a: "Mumbai", aHi: "मुंबई", d: ["New Delhi", "Kolkata", "Lucknow"], dHi: ["नई दिल्ली", "कोलकाता", "लखनऊ"], exp: "NABARD (est. 12 July 1982, B. Sivaraman Committee) is headquartered in Mumbai." },
  { q: "Where is the headquarters of SIDBI?", qHi: "सिडबी (SIDBI) का मुख्यालय कहाँ स्थित है?", a: "Lucknow", aHi: "लखनऊ", d: ["Mumbai", "New Delhi", "Bengaluru"], dHi: ["मुंबई", "नई दिल्ली", "बेंगलुरु"], exp: "Small Industries Development Bank of India (SIDBI, est. 1990) has its HQ in Lucknow." },
  { q: "Where is the headquarters of SEBI?", qHi: "सेबी (SEBI) का मुख्यालय कहाँ स्थित है?", a: "Mumbai", aHi: "मुंबई", d: ["New Delhi", "Ahmedabad", "Chennai"], dHi: ["नई दिल्ली", "अहमदाबाद", "चेन्नई"], exp: "Securities and Exchange Board of India (SEBI, statutory status 1992) is headquartered in Mumbai." },
  { q: "Where is the headquarters of IRDAI?", qHi: "इरडा (IRDAI) का मुख्यालय कहाँ स्थित है?", a: "Hyderabad", aHi: "हैदराबाद", d: ["Mumbai", "New Delhi", "Pune"], dHi: ["मुंबई", "नई दिल्ली", "पुणे"], exp: "Insurance Regulatory and Development Authority of India (IRDAI) is headquartered in Hyderabad." },
  { q: "In which year were 14 major Indian commercial banks nationalized?", qHi: "भारत में 14 प्रमुख वाणिज्यिक बैंकों का राष्ट्रीयकरण किस वर्ष हुआ था?", a: "1969", aHi: "1969", d: ["1955", "1980", "1991"], exp: "14 banks with deposits ≥ ₹50 crore were nationalized on 19 July 1969." },
  { q: "In which year was GST (Goods and Services Tax) implemented in India?", qHi: "भारत में GST (वस्तु एवं सेवा कर) किस वर्ष लागू हुआ?", a: "2017", aHi: "2017", d: ["2015", "2016", "2018"], exp: "GST came into effect on 1 July 2017 via the 101st Constitutional Amendment Act." },
  { q: "NITI Aayog replaced the Planning Commission on", qHi: "नीति आयोग ने योजना आयोग का स्थान कब लिया?", a: "1 January 2015", aHi: "1 जनवरी 2015", d: ["15 August 2014", "1 April 2016", "26 January 2015"], dHi: ["15 अगस्त 2014", "1 अप्रैल 2016", "26 जनवरी 2015"], exp: "NITI Aayog (National Institution for Transforming India) began functioning on 1 Jan 2015; PM is its Chairperson." },
  { q: "Which committee recommended the establishment of GST in India?", qHi: "भारत में GST की सिफारिश किस समिति ने की थी?", a: "Kelkar Task Force", aHi: "केलकर समिति", d: ["Narasimham Committee", "Rangarajan Committee", "Sarkaria Commission"], dHi: ["नरसिम्हम समिति", "रंगराजन समिति", "सरकारिया आयोग"], exp: "The Vijay Kelkar Task Force (2003–04) recommended a comprehensive Goods & Services Tax." },
  { q: "Which committee is associated with Banking Sector Reforms in India?", qHi: "भारत में बैंकिंग क्षेत्र सुधार से कौन-सी समिति संबंधित है?", a: "Narasimham Committee", aHi: "नरसिम्हम समिति", d: ["Sarkaria Commission", "Mandal Commission", "Kelkar Committee"], dHi: ["सरकारिया आयोग", "मंडल आयोग", "केलकर समिति"], exp: "The M. Narasimham Committee (1991 & 1998) recommended sweeping banking sector reforms." },
  { q: "What is the rate at which RBI lends short-term funds to commercial banks against securities?", qHi: "वह दर जिस पर RBI प्रतिभूतियों के बदले वाणिज्यिक बैंकों को अल्पकालिक ऋण देता है?", a: "Repo Rate", aHi: "रेपो दर (Repo Rate)", d: ["Reverse Repo Rate", "SLR", "CRR"], dHi: ["रिवर्स रेपो दर", "SLR", "CRR"], exp: "Repo Rate is the key policy rate used by RBI's MPC to control inflation and liquidity." },
  { q: "Which of the following is a Direct Tax in India?", qHi: "निम्नलिखित में से कौन-सा भारत में प्रत्यक्ष कर (Direct Tax) है?", a: "Income Tax", aHi: "आयकर (Income Tax)", d: ["GST", "Customs Duty", "Excise Duty"], dHi: ["GST", "सीमा शुल्क", "उत्पाद शुल्क"], exp: "Direct taxes (Income Tax, Corporate Tax) are paid directly by the taxpayer and cannot be shifted." },
  { q: "Who is called the Father of the Green Revolution in India?", qHi: "भारत में हरित क्रांति का जनक किसे कहा जाता है?", a: "M.S. Swaminathan", aHi: "एम.एस. स्वामीनाथन", d: ["Verghese Kurien", "Norman Borlaug", "P.C. Mahalanobis"], dHi: ["वर्गीज कुरियन", "नॉर्मन बोरलॉग", "पी.सी. महालनोबिस"], exp: "Dr. M.S. Swaminathan pioneered high-yield wheat/rice varieties in India (Bharat Ratna 2024)." },
  { q: "Operation Flood (White Revolution) was led by", qHi: "ऑपरेशन फ्लड (श्वेत क्रांति) का नेतृत्व किसने किया था?", a: "Verghese Kurien", aHi: "वर्गीज कुरियन", d: ["M.S. Swaminathan", "Hiralal Chaudhuri", "Sam Pitroda"], dHi: ["एम.एस. स्वामीनाथन", "हीरालाल चौधरी", "सैम पित्रोदा"], exp: "Dr. Verghese Kurien (Milkman of India) spearheaded Amul and the White Revolution." },
  { q: "Which Five-Year Plan gave the slogan 'Garibi Hatao'?", qHi: "किस पंचवर्षीय योजना में 'गरीबी हटाओ' का नारा दिया गया था?", a: "Fifth Plan (1974–78)", aHi: "पाँचवीं पंचवर्षीय योजना (1974–78)", d: ["First Plan", "Second Plan", "Eighth Plan"], dHi: ["प्रथम योजना", "द्वितीय योजना", "आठवीं योजना"], exp: "The Fifth Five-Year Plan focused on poverty eradication ('Garibi Hatao') and self-reliance." },
  { q: "Which is the apex institution for microfinance/refinance of RRBs?", qHi: "क्षेत्रीय ग्रामीण बैंकों (RRB) के पुनर्वित्त की शीर्ष संस्था कौन-सी है?", a: "NABARD", aHi: "नाबार्ड (NABARD)", d: ["SEBI", "EXIM Bank", "NHB"], dHi: ["सेबी (SEBI)", "एक्ज़िम बैंक", "NHB"], exp: "NABARD supervises and refinances RRBs and Cooperative Banks." },
  { q: "New Economic Policy (LPG Reforms) in India was introduced in", qHi: "भारत में नई आर्थिक नीति (LPG सुधार) किस वर्ष लागू की गई थी?", a: "1991", aHi: "1991", d: ["1985", "1995", "2000"], exp: "Liberalization, Privatization & Globalization (LPG) reforms began in 1991 under PM P.V. Narasimha Rao & FM Dr. Manmohan Singh." },
  { q: "Which index is primarily used by RBI to target retail inflation?", qHi: "RBI खुदरा मुद्रास्फीति लक्ष्य के लिए मुख्यतः किस सूचकांक का उपयोग करता है?", a: "CPI (Combined)", aHi: "CPI (संयुक्त)", d: ["WPI", "Sensex", "IIP"], dHi: ["WPI", "सेंसेक्स", "IIP"], exp: "RBI targets CPI (Combined) inflation at 4% ± 2% (2% to 6%)." },
  { q: "Which financial year period does the Government of India follow?", qHi: "भारत सरकार किस वित्तीय वर्ष की अवधि का पालन करती है?", a: "1 April to 31 March", aHi: "1 अप्रैल से 31 मार्च", d: ["1 Jan to 31 Dec", "1 July to 30 June", "1 Oct to 30 Sep"], dHi: ["1 जनवरी से 31 दिसंबर", "1 जुलाई से 30 जून", "1 अक्टूबर से 30 सितंबर"], exp: "India's fiscal year runs from 1 April to 31 March." },
  { q: "Who prints currency notes of ₹10 and above in India?", qHi: "भारत में ₹10 और उससे अधिक के करेंसी नोट कौन जारी करता है?", a: "RBI", aHi: "भारतीय रिजर्व बैंक (RBI)", d: ["Ministry of Finance", "SBI", "SEBI"], dHi: ["वित्त मंत्रालय", "SBI", "SEBI"], exp: "RBI issues all currency notes except the ₹1 note (issued by Ministry of Finance, signed by Finance Secretary)." },
  { q: "How many digits are there in an Indian IFSC code?", qHi: "भारतीय IFSC कोड में कितने अक्षर/अंक होते हैं?", a: "11", aHi: "11", d: ["9", "10", "12"], exp: "IFSC is an 11-character alphanumeric code (first 4 letters = bank, 5th = 0, last 6 = branch)." },
  { q: "How many digits are there in an Indian MICR code on cheques?", qHi: "चेक पर छपे भारतीय MICR कोड में कितने अंक होते हैं?", a: "9", aHi: "9", d: ["11", "12", "16"], exp: "MICR code has 9 digits: 3 city + 3 bank + 3 branch." },
  { q: "Which body recommends the distribution of tax revenue between Centre and States?", qHi: "केंद्र और राज्यों के बीच कर राजस्व के बंटवारे की सिफारिश कौन करता है?", a: "Finance Commission", aHi: "वित्त आयोग", d: ["NITI Aayog", "RBI", "GST Council"], dHi: ["नीति आयोग", "RBI", "GST परिषद"], exp: "The Finance Commission (Art. 280) recommends vertical and horizontal tax devolution." },
  { q: "Which rate must banks maintain as liquid assets like gold and govt securities?", qHi: "बैंकों को अपनी जमा राशि का जो हिस्सा नकद, सोने या सरकारी प्रतिभूतियों में रखना होता है, उसे क्या कहते हैं?", a: "SLR", aHi: "SLR (वैधानिक तरलता अनुपात)", d: ["CRR", "Bank Rate", "MSF"], dHi: ["CRR", "बैंक दर", "MSF"], exp: "Statutory Liquidity Ratio (SLR) is kept by banks with themselves in liquid assets." },
  { q: "Cash Reserve Ratio (CRR) is deposited by banks with", qHi: "बैंक अपना नकद आरक्षित अनुपात (CRR) किसके पास रखते हैं?", a: "RBI", aHi: "RBI के पास", d: ["Ministry of Finance", "SBI", "Self Vault"], dHi: ["वित्त मंत्रालय", "SBI", "अपनी तिजोरी में"], exp: "CRR is the fraction of NDTL kept as cash with the Reserve Bank of India (no interest earned)." },
  { q: "What is the full form of GDP?", qHi: "GDP का पूरा नाम क्या है?", a: "Gross Domestic Product", aHi: "सकल घरेलू उत्पाद (Gross Domestic Product)", d: ["General Domestic Price", "Gross Development Plan", "Global Debt Policy"], dHi: ["सामान्य घरेलू मूल्य", "सकल विकास योजना", "वैश्विक ऋण नीति"], exp: "GDP measures total market value of all final goods and services produced within a country's borders in a year." },
  { q: "Who chairs the GST Council in India?", qHi: "भारत में GST परिषद की अध्यक्षता कौन करता है?", a: "Union Finance Minister", aHi: "केंद्रीय वित्त मंत्री", d: ["Prime Minister", "RBI Governor", "President"], dHi: ["प्रधानमंत्री", "RBI गवर्नर", "राष्ट्रपति"], exp: "The Union Finance Minister is the Chairperson of the GST Council (Art. 279A)." }
];
ECON_FACTS.forEach((item, i) => {
  EXPANDED.push(makeMcq({
    subject: "Economy",
    difficulty: i % 3 === 0 ? "Easy" : "Medium",
    examTags: "IBPS PO, IBPS Clerk, SBI PO, SBI Clerk, RBI Assistant, LIC AAO, SSC CGL, SSC CHSL, UPSC CSE, BPSC, UPPSC, RRB NTPC",
    qEn: item.q, qHi: item.qHi,
    ansEn: item.a, ansHi: item.aHi,
    distEn: item.d, distHi: item.dHi || item.d,
    expEn: item.exp, expHi: item.exp,
    answerPos: i + 1
  }));
});

// ===================== 5. CURRENT AFFAIRS & STATIC GK (Days + Dances + HQ + Books) =====================
const STATIC_DAYS = [
  { day: "National Youth Day", dayHi: "राष्ट्रीय युवा दिवस", date: "12 January", dateHi: "12 जनवरी" },
  { day: "Army Day (India)", dayHi: "भारतीय थल सेना दिवस", date: "15 January", dateHi: "15 जनवरी" },
  { day: "National Voters' Day", dayHi: "राष्ट्रीय मतदाता दिवस", date: "25 January", dateHi: "25 जनवरी" },
  { day: "National Science Day", dayHi: "राष्ट्रीय विज्ञान दिवस", date: "28 February", dateHi: "28 फरवरी" },
  { day: "International Women's Day", dayHi: "अंतर्राष्ट्रीय महिला दिवस", date: "8 March", dateHi: "8 मार्च" },
  { day: "World Water Day", dayHi: "विश्व जल दिवस", date: "22 March", dateHi: "22 मार्च" },
  { day: "World Health Day", dayHi: "विश्व स्वास्थ्य दिवस", date: "7 April", dateHi: "7 अप्रैल" },
  { day: "Earth Day", dayHi: "पृथ्वी दिवस", date: "22 April", dateHi: "22 अप्रैल" },
  { day: "World Environment Day", dayHi: "विश्व पर्यावरण दिवस", date: "5 June", dateHi: "5 जून" },
  { day: "International Yoga Day", dayHi: "अंतर्राष्ट्रीय योग दिवस", date: "21 June", dateHi: "21 जून" },
  { day: "Kargil Vijay Diwas", dayHi: "कारगिल विजय दिवस", date: "26 July", dateHi: "26 जुलाई" },
  { day: "National Sports Day", dayHi: "राष्ट्रीय खेल दिवस", date: "29 August", dateHi: "29 अगस्त" },
  { day: "Hindi Diwas", dayHi: "हिंदी दिवस", date: "14 September", dateHi: "14 सितंबर" },
  { day: "World Ozone Day", dayHi: "विश्व ओजोन दिवस", date: "16 September", dateHi: "16 सितंबर" },
  { day: "Indian Air Force Day", dayHi: "भारतीय वायु सेना दिवस", date: "8 October", dateHi: "8 अक्टूबर" },
  { day: "Constitution Day (Samvidhan Diwas)", dayHi: "संविधान दिवस", date: "26 November", dateHi: "26 नवंबर" },
  { day: "Navy Day (India)", dayHi: "भारतीय नौसेना दिवस", date: "4 December", dateHi: "4 दिसंबर" },
  { day: "Human Rights Day", dayHi: "मानव अधिकार दिवस", date: "10 December", dateHi: "10 दिसंबर" }
];
STATIC_DAYS.forEach((item, i) => {
  const dist = pickDistractors(STATIC_DAYS, i, (x) => x.date, 3, 4);
  EXPANDED.push(makeMcq({
    subject: "Current Affairs & Static GK",
    difficulty: i % 2 === 0 ? "Easy" : "Medium",
    examTags: "SSC CGL, SSC CHSL, SSC GD, SSC MTS, RRB NTPC, RRB Group D, RPF, UP Police, Bihar Police, Delhi Police, Army Agniveer, Airforce Navy, CTET, UPTET",
    qEn: `When is ${item.day} celebrated every year?`,
    qHi: `${item.dayHi} प्रतिवर्ष कब मनाया जाता है?`,
    ansEn: item.date, ansHi: item.dateHi,
    distEn: dist.map((d) => d.date), distHi: dist.map((d) => d.dateHi),
    expEn: `${item.day} is observed every year on ${item.date}.`,
    expHi: `${item.dayHi} हर वर्ष ${item.dateHi} को मनाया जाता है।`,
    answerPos: i
  }));
});

const STATIC_DANCES = [
  { dance: "Bharatanatyam", danceHi: "भरतनाट्यम", state: "Tamil Nadu", stateHi: "तमिलनाडु" },
  { dance: "Kathak", danceHi: "कथक", state: "Uttar Pradesh", stateHi: "उत्तर प्रदेश" },
  { dance: "Kathakali", danceHi: "कथकली", state: "Kerala", stateHi: "केरल" },
  { dance: "Kuchipudi", danceHi: "कुचिपुड़ी", state: "Andhra Pradesh", stateHi: "आंध्र प्रदेश" },
  { dance: "Odissi", danceHi: "ओडिसी", state: "Odisha", stateHi: "ओडिशा" },
  { dance: "Manipuri", danceHi: "मणिपुरी", state: "Manipur", stateHi: "मणिपुर" },
  { dance: "Sattriya", danceHi: "सत्रिया", state: "Assam", stateHi: "असम" },
  { dance: "Bhangra", danceHi: "भांगड़ा", state: "Punjab", stateHi: "पंजाब" },
  { dance: "Garba", danceHi: "गरबा", state: "Gujarat", stateHi: "गुजरात" },
  { dance: "Bihu", danceHi: "बिहू", state: "Assam", stateHi: "असम" },
  { dance: "Ghoomar", danceHi: "घूमर", state: "Rajasthan", stateHi: "राजस्थान" },
  { dance: "Lavani", danceHi: "लावणी", state: "Maharashtra", stateHi: "महाराष्ट्र" }
];
STATIC_DANCES.forEach((item, i) => {
  const dist = pickDistractors(STATIC_DANCES, i, (x) => x.state, 3, 2);
  EXPANDED.push(makeMcq({
    subject: "Current Affairs & Static GK",
    difficulty: "Easy",
    examTags: "SSC CGL, SSC CHSL, SSC GD, RRB NTPC, RRB Group D, UP Police, Bihar Police, State Police, CTET, UPTET",
    qEn: `${item.dance} is a famous dance form of which Indian state?`,
    qHi: `${item.danceHi} किस भारतीय राज्य का प्रसिद्ध नृत्य है?`,
    ansEn: item.state, ansHi: item.stateHi,
    distEn: dist.map((d) => d.state), distHi: dist.map((d) => d.stateHi),
    expEn: `${item.dance} belongs to ${item.state}.`,
    expHi: `${item.danceHi} ${item.stateHi} राज्य से संबंधित है।`,
    answerPos: i + 2
  }));
});

const STATIC_HQ = [
  { org: "WHO (World Health Organization)", hq: "Geneva, Switzerland", hqHi: "जिनेवा, स्विट्ज़रलैंड" },
  { org: "UNESCO", hq: "Paris, France", hqHi: "पेरिस, फ्रांस" },
  { org: "UNICEF", hq: "New York, USA", hqHi: "न्यूयॉर्क, अमेरिका" },
  { org: "World Bank & IMF", hq: "Washington, D.C., USA", hqHi: "वाशिंगटन डी.सी., अमेरिका" },
  { org: "FAO (Food & Agriculture Org.)", hq: "Rome, Italy", hqHi: "रोम, इटली" },
  { org: "WTO (World Trade Organization)", hq: "Geneva, Switzerland", hqHi: "जिनेवा, स्विट्ज़रलैंड" },
  { org: "ISRO", hq: "Bengaluru, India", hqHi: "बेंगलुरु, भारत" },
  { org: "DRDO", hq: "New Delhi, India", hqHi: "नई दिल्ली, भारत" },
  { org: "SAARC", hq: "Kathmandu, Nepal", hqHi: "काठमांडू, नेपाल" },
  { org: "ASEAN", hq: "Jakarta, Indonesia", hqHi: "जकार्ता, इंडोनेशिया" },
  { org: "ADB (Asian Development Bank)", hq: "Manila, Philippines", hqHi: "मनीला, फिलीपींस" },
  { org: "NATO", hq: "Brussels, Belgium", hqHi: "ब्रुसेल्स, बेल्जियम" }
];
STATIC_HQ.forEach((item, i) => {
  const dist = pickDistractors(STATIC_HQ, i, (x) => x.hq, 3, 3);
  EXPANDED.push(makeMcq({
    subject: "Current Affairs & Static GK",
    difficulty: "Medium",
    examTags: "SSC CGL, SSC CHSL, RRB NTPC, IBPS PO, SBI PO, UPSC CDS, UPSC NDA, UP Police, Delhi Police",
    qEn: `Where is the headquarters of ${item.org}?`,
    qHi: `${item.org} का मुख्यालय कहाँ स्थित है?`,
    ansEn: item.hq, ansHi: item.hqHi,
    distEn: dist.map((d) => d.hq), distHi: dist.map((d) => d.hqHi),
    expEn: `The headquarters of ${item.org} is located in ${item.hq}.`,
    expHi: `${item.org} का मुख्यालय ${item.hqHi} में स्थित है।`,
    answerPos: i + 1
  }));
});

// ===================== 6. GENERAL SCIENCE (SI Units + Chem Formulas + Vitamins/Diseases) =====================
const SCI_UNITS = [
  { qty: "Force", qtyHi: "बल", unit: "Newton (N)", unitHi: "न्यूटन (N)" },
  { qty: "Work / Energy", qtyHi: "कार्य / ऊर्जा", unit: "Joule (J)", unitHi: "जूल (J)" },
  { qty: "Power", qtyHi: "शक्ति", unit: "Watt (W)", unitHi: "वाट (W)" },
  { qty: "Pressure", qtyHi: "दाब", unit: "Pascal (Pa)", unitHi: "पास्कल (Pa)" },
  { qty: "Electric Current", qtyHi: "विद्युत धारा", unit: "Ampere (A)", unitHi: "एम्पियर (A)" },
  { qty: "Electrical Resistance", qtyHi: "विद्युत प्रतिरोध", unit: "Ohm (Ω)", unitHi: "ओम (Ω)" },
  { qty: "Potential Difference", qtyHi: "विभवांतर", unit: "Volt (V)", unitHi: "वोल्ट (V)" },
  { qty: "Electric Charge", qtyHi: "विद्युत आवेश", unit: "Coulomb (C)", unitHi: "कूलम्ब (C)" },
  { qty: "Frequency", qtyHi: "आवृत्ति", unit: "Hertz (Hz)", unitHi: "हर्ट्ज़ (Hz)" },
  { qty: "Magnetic Flux", qtyHi: "चुंबकीय फ्लक्स", unit: "Weber (Wb)", unitHi: "वेबर (Wb)" },
  { qty: "Sound Intensity (Level)", qtyHi: "ध्वनि तीव्रता स्तर", unit: "Decibel (dB)", unitHi: "डेसीबल (dB)" },
  { qty: "Luminous Intensity", qtyHi: "ज्योति तीव्रता", unit: "Candela (cd)", unitHi: "कैंडेला (cd)" }
];
SCI_UNITS.forEach((item, i) => {
  const dist = pickDistractors(SCI_UNITS, i, (x) => x.unit, 3, 2);
  EXPANDED.push(makeMcq({
    subject: "General Science",
    difficulty: "Easy",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, RRB JE, SSC CGL, SSC CHSL, SSC GD, NEET, JEE Main, Army Agniveer, Airforce Navy, UP Police, Bihar Police",
    qEn: `What is the SI / standard unit of ${item.qty}?`,
    qHi: `${item.qtyHi} का SI / मानक मात्रक क्या है?`,
    ansEn: item.unit, ansHi: item.unitHi,
    distEn: dist.map((d) => d.unit), distHi: dist.map((d) => d.unitHi),
    expEn: `The standard unit of ${item.qty} is ${item.unit}.`,
    expHi: `${item.qtyHi} का मात्रक ${item.unitHi} होता है।`,
    answerPos: i
  }));
});

const SCI_CHEM = [
  { name: "Baking Soda", nameHi: "बेकिंग सोडा", f: "NaHCO₃" },
  { name: "Washing Soda", nameHi: "धोने का सोडा", f: "Na₂CO₃·10H₂O" },
  { name: "Bleaching Powder", nameHi: "ब्लीचिंग पाउडर", f: "CaOCl₂" },
  { name: "Plaster of Paris", nameHi: "प्लास्टर ऑफ पेरिस", f: "CaSO₄·½H₂O" },
  { name: "Gypsum", nameHi: "जिप्सम", f: "CaSO₄·2H₂O" },
  { name: "Common Salt", nameHi: "साधारण नमक", f: "NaCl" },
  { name: "Caustic Soda", nameHi: "कास्टिक सोडा", f: "NaOH" },
  { name: "Quicklime", nameHi: "बिना बुझा चूना", f: "CaO" },
  { name: "Slaked Lime", nameHi: "बुझा हुआ चूना", f: "Ca(OH)₂" },
  { name: "Laughing Gas (Nitrous Oxide)", nameHi: "हँसाने वाली गैस", f: "N₂O" },
  { name: "Dry Ice (Solid CO₂)", nameHi: "शुष्क बर्फ", f: "CO₂" },
  { name: "Heavy Water", nameHi: "भारी जल", f: "D₂O" }
];
SCI_CHEM.forEach((item, i) => {
  const dist = pickDistractors(SCI_CHEM, i, (x) => x.f, 3, 4);
  EXPANDED.push(makeMcq({
    subject: "General Science",
    difficulty: "Medium",
    examTags: "RRB Group D, RRB NTPC, RRB ALP, SSC CGL, SSC CHSL, NEET, JEE Main, UP Police, Army Agniveer",
    qEn: `What is the chemical formula of ${item.name}?`,
    qHi: `${item.nameHi} का रासायनिक सूत्र क्या है?`,
    ansEn: item.f, ansHi: item.f,
    distEn: dist.map((d) => d.f), distHi: dist.map((d) => d.f),
    expEn: `The chemical formula of ${item.name} is ${item.f}.`,
    expHi: `${item.nameHi} का रासायनिक सूत्र ${item.f} है।`,
    answerPos: i + 1
  }));
});

const SCI_VIT = [
  { v: "Vitamin A", dis: "Night Blindness", disHi: "रतौंधी" },
  { v: "Vitamin B1", dis: "Beriberi", disHi: "बेरी-बेरी" },
  { v: "Vitamin B3", dis: "Pellagra", disHi: "पेलाग्रा" },
  { v: "Vitamin B12", dis: "Pernicious Anaemia", disHi: "एनीमिया (रक्ताल्पता)" },
  { v: "Vitamin C", dis: "Scurvy", disHi: "स्कर्वी" },
  { v: "Vitamin D", dis: "Rickets", disHi: "रिकेट्स (सूखा रोग)" },
  { v: "Vitamin E", dis: "Infertility / Muscle weakness", disHi: "प्रजनन क्षमता में कमी" },
  { v: "Vitamin K", dis: "Failure of blood clotting", disHi: "रक्त का थक्का न जमना" },
  { v: "Iodine (Mineral)", dis: "Goitre", disHi: "घेंघा (Goitre)" },
  { v: "Iron (Mineral)", dis: "Anaemia", disHi: "एनीमिया (खून की कमी)" }
];
SCI_VIT.forEach((item, i) => {
  const dist = pickDistractors(SCI_VIT, i, (x) => x.dis, 3, 3);
  EXPANDED.push(makeMcq({
    subject: "General Science",
    difficulty: "Easy",
    examTags: "RRB Group D, RRB NTPC, SSC CGL, SSC GD, NEET, CTET, UPTET, UP Police, Bihar Police",
    qEn: `Deficiency of ${item.v} causes which disease / condition?`,
    qHi: `${item.v} की कमी से कौन-सा रोग होता है?`,
    ansEn: item.dis, ansHi: item.disHi,
    distEn: dist.map((d) => d.dis), distHi: dist.map((d) => d.disHi),
    expEn: `Deficiency of ${item.v} leads to ${item.dis}.`,
    expHi: `${item.v} की कमी से ${item.disHi} होता है।`,
    answerPos: i + 2
  }));
});

// ===================== 7. COMPUTER AWARENESS (Shortcuts + Full Forms + Ports) =====================
const COMP_SHORTCUTS = [
  { key: "Ctrl + C", act: "Copy selected item", actHi: "चयनित आइटम कॉपी करना" },
  { key: "Ctrl + V", act: "Paste copied item", actHi: "कॉपी किया आइटम पेस्ट करना" },
  { key: "Ctrl + X", act: "Cut selected item", actHi: "चयनित आइटम कट करना" },
  { key: "Ctrl + Z", act: "Undo the last action", actHi: "पिछला कार्य पूर्ववत (Undo) करना" },
  { key: "Ctrl + Y", act: "Redo an undone action", actHi: "Redo करना" },
  { key: "Ctrl + A", act: "Select all content", actHi: "सभी सामग्री चुनना" },
  { key: "Ctrl + F", act: "Find text in a document", actHi: "दस्तावेज़ में टेक्स्ट खोजना" },
  { key: "Ctrl + H", act: "Find and Replace text", actHi: "टेक्स्ट खोजना और बदलना (Replace)" },
  { key: "Ctrl + P", act: "Print the document", actHi: "दस्तावेज़ प्रिंट करना" },
  { key: "Ctrl + S", act: "Save the current file", actHi: "फाइल सेव करना" },
  { key: "Shift + Delete", act: "Delete permanently (skip Recycle Bin)", actHi: "फाइल को स्थायी रूप से डिलीट करना" },
  { key: "Alt + Tab", act: "Switch between open applications", actHi: "खुले ऐप्स के बीच स्विच करना" },
  { key: "Alt + F4", act: "Close the active window", actHi: "सक्रिय विंडो बंद करना" },
  { key: "F2", act: "Rename selected file or folder", actHi: "फाइल या फोल्डर का नाम बदलना (Rename)" },
  { key: "F5", act: "Refresh active window / Start slideshow", actHi: "रिफ्रेश करना / स्लाइड शो शुरू करना" }
];
COMP_SHORTCUTS.forEach((item, i) => {
  const dist = pickDistractors(COMP_SHORTCUTS, i, (x) => x.key, 3, 2);
  EXPANDED.push(makeMcq({
    subject: "Computer Awareness",
    difficulty: "Easy",
    examTags: "IBPS PO, IBPS Clerk, SBI PO, SBI Clerk, RBI Assistant, LIC AAO, SSC CGL, SSC CHSL, RRB NTPC, Delhi Police",
    qEn: `Which keyboard shortcut is used to "${item.act}"?`,
    qHi: `"${item.actHi}" के लिए कौन-सा कीबोर्ड शॉर्टकट प्रयोग होता है?`,
    ansEn: item.key, ansHi: item.key,
    distEn: dist.map((d) => d.key), distHi: dist.map((d) => d.key),
    expEn: `${item.key} performs: ${item.act}.`,
    expHi: `${item.key} का कार्य: ${item.actHi}।`,
    answerPos: i
  }));
});

const COMP_ABBR = [
  { abbr: "CPU", full: "Central Processing Unit" },
  { abbr: "RAM", full: "Random Access Memory" },
  { abbr: "ROM", full: "Read Only Memory" },
  { abbr: "ALU", full: "Arithmetic Logic Unit" },
  { abbr: "URL", full: "Uniform Resource Locator" },
  { abbr: "HTTP", full: "HyperText Transfer Protocol" },
  { abbr: "HTTPS", full: "HyperText Transfer Protocol Secure" },
  { abbr: "FTP", full: "File Transfer Protocol" },
  { abbr: "SMTP", full: "Simple Mail Transfer Protocol" },
  { abbr: "DNS", full: "Domain Name System" },
  { abbr: "LAN", full: "Local Area Network" },
  { abbr: "WAN", full: "Wide Area Network" },
  { abbr: "BIOS", full: "Basic Input Output System" },
  { abbr: "OS", full: "Operating System" },
  { abbr: "PDF", full: "Portable Document Format" }
];
COMP_ABBR.forEach((item, i) => {
  const dist = pickDistractors(COMP_ABBR, i, (x) => x.full, 3, 3);
  EXPANDED.push(makeMcq({
    subject: "Computer Awareness",
    difficulty: i % 2 === 0 ? "Easy" : "Medium",
    examTags: "IBPS PO, IBPS Clerk, SBI Clerk, RBI Assistant, SSC CGL, SSC CHSL, RRB NTPC, Delhi Police, UP Police",
    qEn: `What is the full form of "${item.abbr}" in computing?`,
    qHi: `कंप्यूटर में "${item.abbr}" का पूरा नाम (Full Form) क्या है?`,
    ansEn: item.full, ansHi: item.full,
    distEn: dist.map((d) => d.full), distHi: dist.map((d) => d.full),
    expEn: `${item.abbr} stands for ${item.full}.`,
    expHi: `${item.abbr} का पूर्ण रूप ${item.full} होता है।`,
    answerPos: i + 1
  }));
});

// ===================== 8. ENGLISH LANGUAGE (Synonyms + Antonyms + Idioms + One-Word) =====================
const ENG_SYN = [
  { w: "Abundant", s: "Plentiful" },
  { w: "Benevolent", s: "Kind-hearted" },
  { w: "Candid", s: "Frank" },
  { w: "Diligent", s: "Hardworking" },
  { w: "Eloquent", s: "Articulate" },
  { w: "Fragile", s: "Delicate" },
  { w: "Genuine", s: "Authentic" },
  { w: "Humble", s: "Modest" },
  { w: "Lucid", s: "Clear" },
  { w: "Meticulous", s: "Careful" },
  { w: "Obsolete", s: "Outdated" },
  { w: "Pragmatic", s: "Practical" },
  { w: "Resilient", s: "Adaptable" },
  { w: "Transient", s: "Temporary" },
  { w: "Vigilant", s: "Watchful" }
];
ENG_SYN.forEach((item, i) => {
  const dist = pickDistractors(ENG_SYN, i, (x) => x.s, 3, 2);
  EXPANDED.push(makeMcq({
    subject: "English Language",
    difficulty: i % 2 === 0 ? "Easy" : "Medium",
    examTags: "SSC CGL, SSC CHSL, SSC CPO, SSC MTS, SSC Stenographer, IBPS PO, IBPS Clerk, SBI PO, SBI Clerk, UPSC CDS, UPSC NDA, CTET, CUET",
    qEn: `Choose the synonym (most similar meaning) of "${item.w}":`,
    qHi: `"${item.w}" का समानार्थी शब्द (Synonym) चुनें:`,
    ansEn: item.s, ansHi: item.s,
    distEn: dist.map((d) => d.s), distHi: dist.map((d) => d.s),
    expEn: `"${item.w}" means "${item.s}".`,
    expHi: `"${item.w}" का अर्थ "${item.s}" होता है।`,
    answerPos: i
  }));
});

const ENG_OWS = [
  { ph: "One who speaks many languages", ans: "Polyglot" },
  { ph: "One who loves mankind", ans: "Philanthropist" },
  { ph: "One who hates mankind", ans: "Misanthrope" },
  { ph: "One who believes in God", ans: "Theist" },
  { ph: "One who does not believe in God", ans: "Atheist" },
  { ph: "One who is all-powerful", ans: "Omnipotent" },
  { ph: "One who knows everything", ans: "Omniscient" },
  { ph: "One who is present everywhere", ans: "Omnipresent" },
  { ph: "A speech delivered without preparation", ans: "Extempore" },
  { ph: "Handwriting that cannot be read", ans: "Illegible" },
  { ph: "A person who eats human flesh", ans: "Cannibal" },
  { ph: "A medicine that cures all diseases", ans: "Panacea" },
  { ph: "Murder of a king", ans: "Regicide" },
  { ph: "Government by the people", ans: "Democracy" },
  { ph: "One who walks in sleep", ans: "Somnambulist" }
];
ENG_OWS.forEach((item, i) => {
  const dist = pickDistractors(ENG_OWS, i, (x) => x.ans, 3, 4);
  EXPANDED.push(makeMcq({
    subject: "English Language",
    difficulty: "Medium",
    examTags: "SSC CGL, SSC CHSL, SSC CPO, SSC Stenographer, IBPS PO, SBI PO, UPSC CDS, UPSC NDA, CUET",
    qEn: `One-word substitution for: "${item.ph}"`,
    qHi: `वाक्यांश के लिए एक शब्द: "${item.ph}"`,
    ansEn: item.ans, ansHi: item.ans,
    distEn: dist.map((d) => d.ans), distHi: dist.map((d) => d.ans),
    expEn: `"${item.ph}" is called "${item.ans}".`,
    expHi: `"${item.ph}" के लिए सही एक शब्द "${item.ans}" है।`,
    answerPos: i + 1
  }));
});

// ===================== 9. HINDI GRAMMAR (विलोम + पर्यायवाची + अनेक शब्दों के लिए एक शब्द) =====================
const HI_VILOM = [
  { w: "आकाश", v: "पाताल" },
  { w: "अनुराग", v: "विराग" },
  { w: "अमृत", v: "विष" },
  { w: "आलोक", v: "अंधकार" },
  { w: "उत्थान", v: "पतन" },
  { w: "कृत्रिम", v: "प्राकृतिक" },
  { w: "गौरव", v: "लाघव" },
  { w: "जंगम", v: "स्थावर" },
  { w: "तिमिर", v: "प्रकाश" },
  { w: "नूतन", v: "पुरातन" },
  { w: "प्रत्यक्ष", v: "परोक्ष" },
  { w: "सार्थक", v: "निरर्थक" },
  { w: "हर्ष", v: "विषाद" },
  { w: "सापेक्ष", v: "निरपेक्ष" },
  { w: "स्वाधीन", v: "पराधीन" }
];
HI_VILOM.forEach((item, i) => {
  const dist = pickDistractors(HI_VILOM, i, (x) => x.v, 3, 2);
  EXPANDED.push(makeMcq({
    subject: "Hindi Grammar",
    difficulty: i % 2 === 0 ? "Easy" : "Medium",
    examTags: "SSC GD, UP Police, Bihar Police, State Police, UPTET, CTET, BPSC, UPPSC",
    qEn: `What is the antonym (विलोम) of "${item.w}"?`,
    qHi: `"${item.w}" का सही विलोम शब्द क्या है?`,
    ansEn: item.v, ansHi: item.v,
    distEn: dist.map((d) => d.v), distHi: dist.map((d) => d.v),
    expEn: `The opposite (विलोम) of "${item.w}" is "${item.v}".`,
    expHi: `"${item.w}" का विलोम शब्द "${item.v}" होता है।`,
    answerPos: i
  }));
});

const HI_ONEWORD = [
  { ph: "जिसका कोई शत्रु न हो", ans: "अजातशत्रु" },
  { ph: "जो सब कुछ जानता हो", ans: "सर्वज्ञ" },
  { ph: "जो बहुत कम जानता हो", ans: "अल्पज्ञ" },
  { ph: "जो कभी न मरे", ans: "अमर" },
  { ph: "जो कभी बूढ़ा न हो", ans: "अजर" },
  { ph: "जिसकी उपमा न दी जा सके", ans: "अनुपम" },
  { ph: "जिसे जीता न जा सके", ans: "अजेय" },
  { ph: "जो आँखों के सामने हो", ans: "प्रत्यक्ष" },
  { ph: "जो दिखाई न दे", ans: "अदृश्य" },
  { ph: "जिसका कोई आकार न हो", ans: "निराकार" },
  { ph: "कम बोलने वाला", ans: "मितभाषी" },
  { ph: "बहुत बोलने वाला", ans: "वाचाल" },
  { ph: "जिसे क्षमा न किया जा सके", ans: "अक्षम्य" },
  { ph: "सदा सत्य बोलने वाला", ans: "सत्यवादी" },
  { ph: "दूसरे के उपकार को मानने वाला", ans: "कृतज्ञ" }
];
HI_ONEWORD.forEach((item, i) => {
  const dist = pickDistractors(HI_ONEWORD, i, (x) => x.ans, 3, 3);
  EXPANDED.push(makeMcq({
    subject: "Hindi Grammar",
    difficulty: "Medium",
    examTags: "SSC GD, UP Police, Bihar Police, State Police, UPTET, CTET, UPPSC, BPSC",
    qEn: `Choose one word for: "${item.ph}"`,
    qHi: `"${item.ph}" वाक्यांश के लिए एक शब्द चुनिए:`,
    ansEn: item.ans, ansHi: item.ans,
    distEn: dist.map((d) => d.ans), distHi: dist.map((d) => d.ans),
    expEn: `The correct Hindi one-word term for "${item.ph}" is "${item.ans}".`,
    expHi: `"${item.ph}" के लिए सही एक शब्द "${item.ans}" है।`,
    answerPos: i + 1
  }));
});

module.exports = { EXPANDED_VVI_QUESTIONS: EXPANDED };
