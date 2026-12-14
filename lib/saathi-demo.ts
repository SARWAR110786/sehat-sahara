/**
 * Demo replies for Saathi. Educational information only.
 * Used by /api/saathi until a real model or n8n workflow is connected.
 * Clinical review of this wording is in progress.
 */
export type Reply = { text: string; urgent?: boolean };

const EMERGENCY = /(bleed|khoon beh|behosh|unconscious|chest pain|seen[ae]y? (mein|me) dard|saans nahi|can'?t breathe|suicide|khudkushi|khud ?kushi|mar jana|marna chahta|marna chahti|emergency|overdose)/i;

const RULES: { m: RegExp; a: string }[] = [
  { m: /(khans|khaans|cough|\btb\b|tuberc|balgham|teebee)/i,
    a: "Do hafte se zyada khansi ho, khaas tor par bukhar, raat ko paseena ya wazan kam hone ke saath, to TB test karwana zaroori hai. Sirf khansi se diagnosis nahi hota. TB ka ilaaj mumkin hai aur aksar sarkari markaz mein muft hota hai." },
  { m: /(hiv|aids|eidz|ایڈز)/i,
    a: "HIV saath khana khane, haath milane, galay milne ya machhar se nahi phailta. Yeh khoon, unprotected sex, ek hi needle istemal karne ya maa se bachay ko ja sakta hai. Test confidential hota hai, aur ilaaj ke saath log lambi sehatmand zindagi guzarte hain." },
  { m: /(period|menstru|haiz|mahwari|mahvari|pad|puberty|baloghat)/i,
    a: "Periods ek normal aur sehatmand amal hain, is mein sharm ki koi baat nahi. Saaf pad ya kapra istemal karein aur 4 se 6 ghante mein badlein. Agar bahut zyada dard ho, bahut zyada khoon aaye ya periods 3 maheene se na aayein, to lady doctor ya LHW se baat karein." },
  { m: /(stress|pareshan|depress|udaas|anxiety|ghabrahat|tension|neend nahi)/i,
    a: "Aap jo mehsoos kar rahe hain woh ahem hai. Kisi bharose wale insaan se baat karna, thori der chalna aur neend ka khayal rakhna madad karta hai. Agar yeh ehsaas do hafte se zyada rahe ya rozmarra ki zindagi mushkil ho jaye, to kisi doctor ya counsellor se zaroor milein." },
  { m: /(heat|garmi|loo|lu lag|paani|water|flood|selab|sailab|diarr|dast)/i,
    a: "Shadeed garmi mein din mein baar baar saaf paani piyein, dopahar ki dhoop se bachein aur halkay kapre pehnein. Chakkar, ulti, tez bukhar ya behoshi ho to foran thandi jagah le jayein aur 1122 par call karein. Selab ke baad paani ubaal kar piyein." },
  { m: /(kahan|where|clinic|hospital|markaz|centre|center|lab|test kahan|qareeb|near)/i,
    a: "Main abhi asli markaz ki list nahi dikha sakta. Verified directory par kaam chal raha hai. Filhal apne qareebi sarkari hospital, BHU ya Lady Health Worker se poochein. HIV aur TB ka test aksar sarkari markaz mein muft hota hai." },
  { m: /(person|insaan|insan|human|navigator|counsel|kisi se baat)/i,
    a: "Trained navigator se baat karne ki suvidha abhi pilot ke liye tayyar ki ja rahi hai. Tab tak aap apne LHW ya qareebi health markaz se raabta kar sakte hain. Emergency mein 1122 par call karein." },
  { m: /(privacy|private|raaz|secret|data|record|koi aur dekh)/i,
    a: "Yeh demo aap ka naam nahi poochta aur baat cheet save nahi karta. Hum health data kabhi nahi bechte. Poori tafseel hamari Privacy page par hai." },
  { m: /^(salam|assalam|aoa|hi|hello|hey|adaab)/i,
    a: "Wa Alaikum Assalam! Main Saathi hoon. Aap TB, HIV, periods, stress ya garmi se bachao ke bare mein pooch sakte hain." },
  { m: /(shukriya|thanks|thank you|meharbani|thx)/i,
    a: "Khushi hui. Apna khayal rakhein. Koi aur sawal ho to zaroor poochein." },
];

const FALLBACK = "Yeh demo abhi kuch topics jaanta hai: TB, HIV, periods, stress, garmi aur privacy. Sehat ke kisi bhi faisle ke liye doctor se mashwara karein. Emergency mein 1122 par call karein.";

export function demoReply(input: string): Reply {
  const q = input.trim();
  if (EMERGENCY.test(q)) {
    return { urgent: true, text: "Yeh emergency lag rahi hai. Foran 1122 par call karein ya qareebi hospital jayein. Agar aap khud ko nuqsan pohanchane ka soch rahe hain, abhi kisi bharose wale insaan ko batayein. Aap akele nahi hain." };
  }
  const hit = RULES.find(r => r.m.test(q));
  return { text: hit ? hit.a : FALLBACK };
}

export const SUGGESTIONS = [
  { label: "TB", q: "Mujhe do hafton se khansi hai. Kya karun?" },
  { label: "HIV", q: "Kya HIV saath khana khane se hota hai?" },
  { label: "Periods", q: "Periods mein kin baaton ka khayal rakhun?" },
  { label: "Stress", q: "Main bahut pareshan rehti hoon." },
  { label: "Heat", q: "Garmi mein loo se kaise bachein?" },
  { label: "Privacy", q: "Kya meri baatein private rahengi?" },
];
