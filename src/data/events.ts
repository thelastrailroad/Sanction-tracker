import type { DeskEvent } from "./types";

export const EVENTS: DeskEvent[] = [
  {
    id: "e-2026-12-08-agoa-letter",
    date: "2026-12-08",
    title: "US sends SA fresh letter outlining outstanding AGOA eligibility issues",
    summary:
      "Trade Minister Parks Tau confirms receipt of a US letter detailing outstanding concerns affecting South Africa’s AGOA eligibility (barriers to trade/investment, corruption, national-security issues). Document just arrived; Pretoria has not yet reviewed or responded. Benefits set to end 31 Dec / suspension 1 Jan 2027 per prior USTR notice. Tau notes prior concessions on market access and ongoing talks on poultry/pork; also engaging China/EU/UK on critical minerals.",
    kind: "us-action",
    severity: "elevated",
    channels: ["trade"],
    actors: ["US", "SA"],
    source: "Bloomberg / Moneyweb / News24",
    sourceUrl: "https://www.moneyweb.co.za/news/south-africa/sa-reviews-new-us-demands-as-duty-free-access-nears-end/",
    flagged: true,
  },
  {
    id: "e-2026-12-07-g20-bar",
    date: "2026-12-07",
    title: "US bars SA officials including Ramaphosa from G20 summit in Florida",
    summary:
      "Trump administration has barred South African President Cyril Ramaphosa and other government officials from attending the G20 summit next week (14-15 Dec) at Trump National Doral near Miami. Excludes the only African G20 member. Follows earlier US boycott of the 2025 Johannesburg summit, protocol clash over presidency handover, and ongoing disputes over land policy, farm violence claims, ICJ case vs Israel, and ties with Iran/Russia. SA says it remains a full G20 member and will attend the subsequent UK-hosted summit. No formal invitation was issued.",
    kind: "us-action",
    severity: "high",
    channels: ["diplomatic"],
    actors: ["US", "SA"],
    source: "AP / Washington Post",
    sourceUrl: "https://www.washingtonpost.com/world/2026/12/07/south-africa-g20-trump-united-states/263a13ce-f1fb-11f1-86fa-1c77a3d526b5_story.html",
    flagged: true,
  },
  {
    id: "e-2026-11-02-agoa-suspend",
    date: "2026-11-02",
    title: "US notifies intent to terminate South Africa from AGOA effective 1 January 2027",
    summary:
      "USTR Ambassador Jamieson Greer: President Trump found the governments of South Africa and Rwanda engaging in practices inconsistent with AGOA eligibility criteria. For SA: barriers that undermine American trade and investment, corruption, and threats to US national security and foreign policy interests. Notification to Congress and the SA government. Suspension effective 1 January 2027. SA was the largest AGOA beneficiary (~$1.7 billion in 2025 exports under the program). Ambassador Bozell called the outcome ‘predictable and preventable’ from Pretoria’s rejection of US concerns.",
    kind: "us-action",
    severity: "high",
    channels: ["trade"],
    actors: ["US", "SA"],
    source: "USTR / Reuters",
    sourceUrl: "https://ustr.gov/about/policy-offices/press-office/press-releases/2026/november/ambassador-greer-issues-statement-president-trumps-intent-terminate-rwanda-and-south-africa-agoa",
    flagged: true,
  },
  {
    id: "e-2026-10-16-graham-eo",
    date: "2026-10-16",
    title: "Trump issues EO implementing Graham Act — broad waivers, 500% Russia duty framework",
    summary:
      "EO implements the 18 Sep Act. Waives most new blocking sanctions and tariff provisions for now (certification to Congress that waiver is in national interest). Sets 500% ad valorem increase on Russian goods and authorises 100% on top-5 Russian energy importers and evasion facilitators if they continue purchases after 18 Oct. Existing Russia EOs remain. Secondary-sanctions hook for SA facilitation stays live but not triggered.",
    kind: "us-action",
    severity: "elevated",
    channels: ["financial", "trade", "military"],
    actors: ["US", "RU"],
    source: "White House",
    sourceUrl: "https://www.whitehouse.gov/presidential-actions/2026/10/implementing-the-lindsey-o-graham-sanctioning-russia-and-iran-act-of-2026/",
    flagged: true,
  },
  {
    id: "e-2026-09-29-demarche",
    date: "2026-09-29",
    title: "DIRCO démarches Bozell over ‘undiplomatic conduct’",
    summary:
      "Pretoria called in the US ambassador on 29 Sep — DIRCO said it was the third démarche since he sat. Trigger was the post-visa media blitz and the embassy op-ed restating the five asks. State: not interested in dialogue for dialogue’s sake. Formal protest, not a policy U-turn.",
    kind: "sa-response",
    severity: "elevated",
    channels: ["diplomatic", "visa"],
    actors: ["SA", "US"],
    source: "Reuters / Daily Maverick",
    sourceUrl: "https://www.dailymaverick.co.za/article/2026-09-29-us-ambassador-bozell-demarched-by-sa-government/",
    flagged: true,
  },
];
