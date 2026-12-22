// English translation of the blog posts. Same structure as content/blog.ts.
import type { BlogPost } from "@/content/blog";
import { blogSlugs } from "@/content/blogSlugs";

export const postsEn: BlogPost[] = [
  {
    key: "guia",
    slug: blogSlugs.guia.en,
    title: "How to find remote jobs in any country: the complete guide",
    seoTitle: "Remote jobs in any country: how to find them (complete guide)",
    description:
      "Where to look for remote jobs, which fields hire the most, how to avoid scams and how to apply with a real chance. A step-by-step guide for people who want to work from anywhere.",
    category: "Complete guide",
    keywords: [
      "international remote jobs",
      "remote work",
      "work from home jobs",
      "how to get a remote job",
      "work from anywhere jobs",
    ],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    readingMinutes: 11,
    cornerstone: true,
    answer:
      "To find remote jobs, search on sites that filter by remote work, such as [Vagas Remotas](/en/vagas), on LinkedIn with the \"Remote\" filter, and on companies' career pages. Pick a field where you already have experience, tailor your résumé to each job and always check where the job accepts candidates, because many remote jobs only hire people who live in a specific country or region.",
    keyPoints: [
      "A remote job is not an \"anywhere\" job: always read which locations are accepted.",
      "Technology, customer service, sales, marketing, finance and education have the most remote jobs.",
      "A legitimate company never charges you to take part in a hiring process.",
      "A résumé tailored to each job, with results in numbers, gets many more replies.",
    ],
    sections: [
      {
        id: "what-is-a-remote-job",
        heading: "What is a remote job?",
        blocks: [
          {
            type: "p",
            text:
              "A remote job is one where the work is done outside the company's office, usually from home, using a computer and the internet. There are four main models, and the posting should say which one applies:",
          },
          {
            type: "ul",
            items: [
              "**100% remote:** you never need to go to the office. There may be rare in-person meetings, announced in advance.",
              "**Hybrid:** part of the week at home and part at the office. You need to live near the company.",
              "**Remote with location restrictions:** you work from home, but the company only hires people who live in a specific country, region or time zone.",
              "**Remote from anywhere:** the company accepts candidates from any country, as long as you keep the agreed hours and meetings.",
            ],
          },
          {
            type: "p",
            text:
              "On Vagas Remotas, every job shows where it accepts candidates precisely because of the third case, which is the most common reason applications are rejected.",
          },
        ],
      },
      {
        id: "where-to-look",
        heading: "Where should you look for remote jobs?",
        blocks: [
          {
            type: "p",
            text:
              "Focus your search on a few places and check them every day. Remote jobs get many applicants in the first 48 hours, so applying early improves your chances.",
          },
          {
            type: "ol",
            items: [
              "**Job sites with a remote filter.** On [Vagas Remotas](/en/vagas) you can filter by field and immediately see the accepted location and the link to the original posting.",
              "**LinkedIn.** Use the job search with the \"Remote\" filter and set up a daily alert for the role you want.",
              "**Company career pages.** Many companies that work remotely post on their own site first.",
              "**Communities in your field.** Professional groups, newsletters and online events share jobs that never reach the big sites.",
              "**Referrals.** Tell your network you are looking for remote work. A referral is still the fastest way to an interview.",
            ],
          },
        ],
      },
      {
        id: "fields-that-hire-most",
        heading: "Which fields hire the most remote workers?",
        blocks: [
          {
            type: "p",
            text:
              "The fields with the most remote jobs are those where the work is delivered by computer. The table sums up the most common roles and what is usually required.",
          },
          {
            type: "table",
            caption: "Fields with the most remote jobs and what is usually required",
            head: ["Field", "Common roles", "What is usually required"],
            rows: [
              ["Technology", "Developer, QA, technical support, data", "Portfolio or GitHub, technical English"],
              ["Customer service", "Customer service, support, help desk", "Good writing, chat and email experience"],
              ["Sales", "SDR, account executive, customer success", "Targets met, CRM experience"],
              ["Marketing", "Social media, copywriter, paid media analyst", "Portfolio and campaign results"],
              ["Admin and finance", "Administrative assistant, accounts payable, tax", "Excel or spreadsheets, ERP"],
              ["Education", "Online teacher, tutor, instructional designer", "Online teaching experience"],
            ],
          },
        ],
      },
      {
        id: "how-to-apply",
        heading: "How to apply for a remote job, step by step",
        blocks: [
          {
            type: "ol",
            items: [
              "**Read the accepted location and time zone.** If the job only accepts people living in Canada, for example, there is no point applying from another country.",
              "**Check the contract type.** Employee, contractor or hiring through an employer of record (EOR) make a big difference to your net pay. If you live in Brazil, see the guide [Remote work in Brazil: CLT or PJ](/en/blog/remote-work-in-brazil-clt-or-pj).",
              "**Tailor your résumé.** Use the same words as the posting to describe your real experience. See [how to write a résumé for remote jobs](/en/blog/resume-for-remote-jobs).",
              "**Show that you work well on your own.** Mention projects you led independently, deadlines you met and the online tools you use.",
              "**Apply through the official link.** Open the company's original posting and follow its instructions.",
              "**Prepare for the video interview.** Test your camera, microphone and internet beforehand, and choose a quiet place.",
            ],
          },
        ],
      },
      {
        id: "scams",
        heading: "How can you spot remote job scams?",
        blocks: [
          {
            type: "p",
            text: "Scammers use remote jobs because candidates never visit the company. Be suspicious if you see any of these signs:",
          },
          {
            type: "ul",
            items: [
              "They ask for money for a course, a kit, registration or a \"hiring fee\".",
              "The salary is far above the market for simple work, like liking posts or reviewing products.",
              "Contact happens only on WhatsApp or Telegram, with no company email and no interview.",
              "They ask for bank details, passwords or a photo of your ID before any contract.",
              "The company has no website, no company registration and no professional profile you can verify.",
            ],
          },
          {
            type: "tip",
            title: "Golden rule",
            text: "A legitimate company never charges candidates to take part in a hiring process. If they asked for money, it is not a job.",
          },
        ],
      },
      {
        id: "foreign-companies",
        heading: "Can you work remotely for a company in another country?",
        blocks: [
          {
            type: "p",
            text:
              "Yes, when the job accepts candidates from the country or region where you live, such as \"Latin America\", \"Europe\" or \"anywhere\". In those cases you are usually hired as a contractor, paid in dollars or euros, or through an employer of record (EOR) that employs you in your own country. English is almost always required. Before accepting, understand the taxes and the exchange rate where you live. If you live in Brazil, see the guide [Remote work in Brazil: CLT or PJ](/en/blog/remote-work-in-brazil-clt-or-pj).",
          },
        ],
      },
      {
        id: "home-setup",
        heading: "What do you need to work from home?",
        blocks: [
          {
            type: "ul",
            items: [
              "A stable internet connection and, ideally, a backup (such as your phone's 4G).",
              "A computer that can handle the tools the job uses.",
              "A quiet corner for meetings.",
              "A routine with a start and end time, so you don't work all day.",
              "Good written communication: in remote work, most conversations happen by message.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Where can I find trustworthy remote jobs?",
        a: "On sites that link to the company's original posting, such as Vagas Remotas, on LinkedIn with the Remote filter, and on the companies' own career pages.",
      },
      {
        q: "Do I need experience to get a remote job?",
        a: "It helps a lot. Most remote jobs ask for previous experience, but there are customer service, sales and internship openings for beginners.",
      },
      {
        q: "Can a remote job require me to live in a specific place?",
        a: "Yes. Many remote jobs only accept people who live in a certain country, state or time zone. Always read the accepted location before applying.",
      },
      {
        q: "Can a company charge a fee to hire for a remote job?",
        a: "No. Charging to take part in a hiring process is a sign of a scam.",
      },
      {
        q: "Do remote jobs pay less than on-site jobs?",
        a: "Not necessarily. Pay depends on the role, the company and the contract type. Jobs at foreign companies tend to pay more but require English.",
      },
    ],
    related: ["curriculo", "clt-pj", "checklist", "linkedin"],
  },
  {
    key: "curriculo",
    slug: blogSlugs.curriculo.en,
    title: "Résumé for remote jobs: how to write it and what recruiters look for",
    seoTitle: "Résumé for remote jobs: template and tips that work",
    description:
      "How to write a résumé for remote jobs: structure, keywords, the skills recruiters look for and the mistakes that get candidates rejected.",
    category: "Résumé and interview",
    keywords: [
      "résumé for remote jobs",
      "remote work resume",
      "how to write a resume",
      "remote work skills",
      "remote interview",
    ],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    readingMinutes: 8,
    answer:
      "A good résumé for remote jobs is one or two pages long, opens with a three-line summary tied to the job, shows results in numbers and makes it clear that you have already worked independently and with online tools. Use the same keywords as the posting, include your city, state and time zone, and send it as a PDF with a professional file name.",
    keyPoints: [
      "A short summary at the top, written for the job.",
      "Results in numbers are worth more than a list of tasks.",
      "Remote tools (Slack, Teams, Google Workspace, Trello, CRM) appear in your skills.",
      "City, state and time zone help the recruiter confirm they can hire you.",
    ],
    sections: [
      {
        id: "structure",
        heading: "What is the ideal structure for a remote job résumé?",
        blocks: [
          {
            type: "ol",
            items: [
              "**Header:** name, target role, city and state, time zone, email, phone and a link to your LinkedIn or portfolio.",
              "**Professional summary:** three lines with your experience, your specialty and what you deliver.",
              "**Experience:** from the most recent job to the oldest, with two to four results for each.",
              "**Skills:** technical skills for your field and remote work tools.",
              "**Education and courses:** only those related to the job.",
              "**Languages:** with your real level (basic, intermediate, advanced or fluent).",
            ],
          },
        ],
      },
      {
        id: "what-recruiters-look-for",
        heading: "What do remote job recruiters look for in a résumé?",
        blocks: [
          {
            type: "p",
            text:
              "People hiring for remote roles want to reduce the risk of hiring someone who can't organize themselves. So they look for signs of **autonomy**, **written communication** and **delivering results**. Show this with examples, not adjectives.",
          },
          {
            type: "table",
            caption: "How to turn tasks into results on your résumé",
            head: ["Instead of", "Write"],
            rows: [
              ["Responsible for customer service", "Handled 60 customers a day by chat and email, with a 4.8 out of 5 satisfaction score"],
              ["Posted on social media", "Grew Instagram reach by 35% in six months"],
              ["Organized and proactive", "Organized the order flow in Trello and cut delivery delays in half"],
              ["Good team player", "Coordinated a team of 5 people across 3 states on Teams"],
            ],
          },
        ],
      },
      {
        id: "keywords",
        heading: "How do you use keywords to get past automated filters?",
        blocks: [
          {
            type: "p",
            text:
              "Many companies use applicant tracking systems (ATS) that read your résumé before a person does. To get through them:",
          },
          {
            type: "ul",
            items: [
              "Copy from the posting the job titles, tools and skills you actually have, and use exactly those words.",
              "Use simple headings such as \"Experience\" and \"Education\".",
              "Avoid tables, columns, icons and text inside images: the system may not read them.",
              "Save it as a PDF exported from a word processor, not a scanned photo.",
            ],
          },
        ],
      },
      {
        id: "skills",
        heading: "Which skills should you list for remote work?",
        blocks: [
          {
            type: "ul",
            items: [
              "**Communication:** Slack, Microsoft Teams, Google Meet, Zoom.",
              "**Organization:** Trello, Asana, Notion, Jira, Google Calendar.",
              "**Documents:** Google Workspace, Microsoft 365, Excel or Google Sheets.",
              "**Your field:** CRM (sales), Zendesk (customer service), Figma (design), Git (technology), ERP (finance).",
              "**Soft skills, with an example:** autonomy, time management, clear written communication.",
            ],
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Which mistakes get candidates rejected for remote jobs?",
        blocks: [
          {
            type: "ul",
            items: [
              "Sending the same résumé to every job.",
              "Forgetting to say where you live when the job has a location restriction.",
              "Overstating your English level: it gets tested in the interview.",
              "Spelling and grammar mistakes: in remote work, writing is your main way of communicating.",
              "A generic file name, like \"resume-final-2.pdf\". Prefer \"FirstName-LastName-Role.pdf\".",
            ],
          },
        ],
      },
      {
        id: "interview",
        heading: "How do you prepare for a video interview?",
        blocks: [
          {
            type: "ol",
            items: [
              "Test your internet, camera and microphone in the same app the company will use.",
              "Put the camera at eye level with the light in front of you.",
              "Keep the job posting and your résumé open on screen.",
              "Prepare an example of a project you led on your own from start to finish.",
              "Ask about the team's routine: hours, meetings and how work is tracked.",
            ],
          },
          {
            type: "tip",
            title: "Next step",
            text: "With your résumé ready, browse the [open remote jobs](/en/vagas) and the [complete guide to finding remote jobs](/en/blog/how-to-find-remote-jobs).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Does a résumé for remote jobs need a photo?",
        a: "No. In most countries a photo is optional, and for international jobs it is common not to include one.",
      },
      {
        q: "How long should my résumé be?",
        a: "One page if you have up to five years of experience, and two pages at most if you have more.",
      },
      {
        q: "Should I mention that I have worked from home before?",
        a: "Yes. Previous remote or hybrid experience is one of the things recruiters look for most. Mention the tools you used alongside it.",
      },
      {
        q: "Should I send my résumé as a PDF or Word file?",
        a: "As a PDF, unless the posting asks for another format. A PDF keeps its formatting on any computer.",
      },
    ],
    related: ["guia", "clt-pj", "checklist"],
  },
  {
    key: "clt-pj",
    slug: blogSlugs["clt-pj"].en,
    title: "Remote work in Brazil, CLT or PJ: rights, differences and how to choose",
    seoTitle: "Remote work in Brazil: CLT vs PJ, rights and the math",
    description:
      "The differences between remote work as a CLT employee (telework) and as a PJ contractor in Brazil: rights, taxes, who pays for equipment and internet, and how to compare offers. Includes foreign companies.",
    category: "Rights and contracts",
    keywords: [
      "remote work CLT or PJ",
      "telework CLT Brazil",
      "work from home rights Brazil",
      "CLT vs PJ which is better",
      "work for a foreign company from Brazil",
    ],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    readingMinutes: 9,
    answer:
      "In Brazil, remote work under the CLT (telework) means a formal employment contract with paid vacation, a 13th-month salary, FGTS and INSS paid by the company, and the rules on equipment and internet set out in the contract. As a PJ (contractor with your own company), you issue invoices and receive a higher gross amount, but you pay your own taxes and have none of those rights. To compare, a PJ offer usually needs to be 30% to 50% higher than the CLT salary to break even.",
    keyPoints: [
      "Telework under the CLT has the same rights as on-site work.",
      "Who pays for equipment and internet is defined in the employment contract.",
      "A PJ has no paid vacation, 13th-month salary or FGTS: the fee needs to cover that.",
      "Foreign companies usually hire as contractors, paying in foreign currency.",
    ],
    sections: [
      {
        id: "clt-telework",
        heading: "How does remote work under the CLT (telework) work?",
        blocks: [
          {
            type: "p",
            text:
              "Brazil's labor law (CLT) calls remote work **teletrabalho** (telework) and covers it in articles 75-A to 75-F, updated by Law 14,442 of 2022. The main points are:",
          },
          {
            type: "ul",
            items: [
              "Telework must be stated in the employment contract.",
              "It can be based on working hours (with time tracking and the right to overtime) or on output or tasks (with no time tracking).",
              "Going to the office now and then does not change the telework status.",
              "Who pays for equipment, internet and other expenses is agreed in writing in the contract. An allowance for this does not count as salary.",
              "People with disabilities and parents of children up to 4 years old get priority for telework positions.",
              "Interns and apprentices can also work remotely.",
            ],
          },
        ],
      },
      {
        id: "pj",
        heading: "How does remote work as a PJ work?",
        blocks: [
          {
            type: "p",
            text:
              "As a PJ (pessoa jurídica, a legal entity), you open a company, provide a service and issue an invoice every month. The agreed amount is gross: taxes, an accountant and savings for vacations and months without a contract all come out of it.",
          },
          {
            type: "ul",
            items: [
              "**MEI (individual micro-entrepreneur):** a fixed monthly tax, but with a revenue cap of R$ 81,000 a year in 2026 and a restricted list of activities. Many professions, such as software development, cannot be MEI.",
              "**Simples Nacional (ME):** a tax on revenue, with a rate that depends on the activity and the amount billed. Requires an accountant.",
              "There is no paid vacation, 13th-month salary, FGTS or unemployment insurance unless the contract includes them.",
            ],
          },
          {
            type: "tip",
            title: "Watch out",
            text: "If the company requires fixed hours, subordination and exclusivity like a regular job but hires you as a PJ, this may be a disguised employment relationship. If in doubt, consult a labor lawyer.",
          },
        ],
      },
      {
        id: "comparison",
        heading: "What is the difference between CLT and PJ in remote work?",
        blocks: [
          {
            type: "table",
            caption: "Remote work under the CLT vs. as a PJ",
            head: ["Item", "CLT (telework)", "PJ"],
            rows: [
              ["Paid vacation + 1/3 bonus", "Yes", "Only if the contract says so"],
              ["13th-month salary", "Yes", "No"],
              ["FGTS (8% a month)", "Yes", "No"],
              ["INSS (social security)", "Withheld and paid by the company", "You pay it"],
              ["Unemployment insurance", "Yes, if you meet the requirements", "No"],
              ["Equipment and internet", "Defined in the contract", "On you, unless agreed otherwise"],
              ["Gross amount", "Lower", "Higher"],
              ["Flexibility", "Lower", "Higher, you can have several clients"],
            ],
          },
        ],
      },
      {
        id: "how-to-compare",
        heading: "How do you compare a CLT offer with a PJ offer?",
        blocks: [
          {
            type: "p",
            text: "Add up everything the CLT job pays in a year and compare it with what is left from the PJ fee after costs. A simple way:",
          },
          {
            type: "ol",
            items: [
              "Multiply the CLT salary by 13.33 (12 salaries, the 13th salary and the vacation bonus).",
              "Add the FGTS (8% of each salary, the 13th salary and vacation pay) and the yearly value of benefits, such as meal vouchers and health insurance.",
              "From the yearly PJ amount, subtract taxes, the accountant, the INSS you will pay, health insurance and one month of savings per year.",
              "Compare the two totals. In practice, the PJ fee usually needs to be 30% to 50% higher to break even.",
            ],
          },
          {
            type: "p",
            text:
              "**Example:** a CLT salary of R$ 5,000 is worth about R$ 72,000 a year including the 13th salary, vacation and FGTS, not counting benefits. A PJ offer of R$ 6,000 a month (R$ 72,000 a year) only breaks even if your costs are close to zero, which never happens.",
          },
        ],
      },
      {
        id: "foreign-company",
        heading: "How does working remotely for a foreign company work?",
        blocks: [
          {
            type: "p",
            text: "Companies outside Brazil usually hire in one of three ways:",
          },
          {
            type: "ul",
            items: [
              "**Contractor:** you are a PJ in Brazil, issue a service export invoice and receive foreign currency through an account or exchange platform.",
              "**Employer of record (EOR):** a company in Brazil hires you on behalf of the foreign company, sometimes even under the CLT.",
              "**Direct contract as an individual:** less common; you declare the income every month through carnê-leão.",
            ],
          },
          {
            type: "p",
            text:
              "Before accepting, confirm that the job accepts candidates in Brazil, in which currency and on what date you get paid, and talk to an accountant about taxes. See also [how to find remote jobs](/en/blog/how-to-find-remote-jobs).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Do CLT employees working from home have the same rights?",
        a: "Yes. Telework under the CLT includes vacation, the 13th salary, FGTS and INSS just like on-site work. The difference is that the remote work rules are set in the contract.",
      },
      {
        q: "Does the company have to pay for my internet when I work from home?",
        a: "The law requires the contract to say who pays for equipment, internet and other expenses. If the company pays, that amount does not count as salary.",
      },
      {
        q: "How much more does a PJ need to earn to be worth it?",
        a: "Generally 30% to 50% above the CLT salary, depending on the benefits of the CLT job and the PJ's taxes.",
      },
      {
        q: "Does telework include overtime?",
        a: "Yes, when the contract is based on working hours with time tracking. In telework based on output or tasks, there is no time tracking and no overtime.",
      },
      {
        q: "Can I work for a foreign company as an MEI?",
        a: "It depends on the activity and revenue. Many professions cannot be MEI, and the yearly revenue cap is low for salaries in dollars. Talk to an accountant.",
      },
    ],
    related: ["guia", "curriculo", "checklist"],
  },
  {
    key: "checklist",
    slug: blogSlugs.checklist.en,
    title: "Remote job prep checklist: from résumé to interview",
    seoTitle: "Remote job checklist: résumé, LinkedIn and video interview",
    description:
      "A practical checklist to get ready for a remote job: résumé, LinkedIn, portfolio, equipment, video interview and follow-up after you apply.",
    category: "Checklist",
    keywords: [
      "remote job checklist",
      "how to prepare for a remote job",
      "video interview tips",
      "remote interview preparation",
      "linkedin for remote jobs",
    ],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    readingMinutes: 8,
    answer:
      "To get ready for a remote job, follow six steps: check that the job accepts people living in your country, tailor your résumé to the posting, update LinkedIn, gather proof of your work (portfolio or results), test your internet, camera and microphone, and practice your video interview answers. After applying, write down the date and send a polite follow-up if you hear nothing within a week.",
    keyPoints: [
      "First, check the accepted location: it is the most common reason remote applications get rejected.",
      "One résumé tailored to each job is worth more than ten generic ones.",
      "Remote companies want to see autonomy and clear written communication.",
      "Test your equipment the day before the interview, not five minutes before.",
    ],
    sections: [
      {
        id: "before-you-apply",
        heading: "What should you check before applying?",
        blocks: [
          {
            type: "p",
            text: "Spending ten minutes reading the posting carefully saves you from applications that will never get a reply. Tick each item:",
          },
          {
            type: "ul",
            items: [
              "**Accepted location:** does the job accept people living in your country? On [Vagas Remotas](/en/vagas) it shows on every card, under \"Accepts candidates from\".",
              "**Time zone:** do the working hours fit your routine?",
              "**Contract type:** employee, contractor or employer of record (EOR). If you live in Brazil, see the guide [Remote work in Brazil: CLT or PJ](/en/blog/remote-work-in-brazil-clt-or-pj).",
              "**Language:** is the posting in English? Then the interview probably will be too.",
              "**Must-have requirements:** do you meet most of them?",
            ],
          },
        ],
      },
      {
        id: "resume-and-linkedin",
        heading: "How do you get your résumé and LinkedIn ready?",
        blocks: [
          {
            type: "ol",
            items: [
              "**Tailor your résumé to the posting.** Use the job's own words to describe experience you really have. See [how to write a résumé for remote jobs](/en/blog/resume-for-remote-jobs).",
              "**Put results in numbers.** \"Handled 60 customers a day with a 4.8 rating\" says more than \"did customer service\".",
              "**Mention remote experience.** Projects done from home, work with teams in other cities and tools like Slack, Teams, Trello or Google Drive.",
              "**Update LinkedIn.** Photo, a headline with the role you want, a short summary and the same experience as your résumé.",
              "**Turn on \"Open to work\"** with remote selected.",
            ],
          },
        ],
      },
      {
        id: "proof-of-work",
        heading: "How do you show you deliver from a distance?",
        blocks: [
          {
            type: "p",
            text: "In remote work nobody sees you working, only what you deliver. So keep proof ready to show:",
          },
          {
            type: "ul",
            items: [
              "A portfolio, GitHub or folder with samples (texts, campaigns, spreadsheets, presentations).",
              "Two or three short stories about problems you solved on your own.",
              "Recommendations from former colleagues or managers on LinkedIn.",
              "Certificates for courses related to the job, without overdoing the list.",
            ],
          },
        ],
      },
      {
        id: "equipment",
        heading: "What equipment should you test before the interview?",
        blocks: [
          {
            type: "table",
            caption: "Equipment checklist for a video interview",
            head: ["Item", "How to test", "Plan B"],
            rows: [
              ["Internet", "Run a speed test and a video call with a friend", "Phone 4G hotspot"],
              ["Camera", "Open the camera and check framing and light on your face", "Phone camera on a stand"],
              ["Microphone and headset", "Record a short audio clip and listen", "Phone headset with mic"],
              ["Platform", "Install it and join the test room (Zoom, Meet or Teams)", "Browser version"],
              ["Room", "Check the background and noise at interview time", "The platform's blurred background"],
            ],
          },
          {
            type: "tip",
            title: "Tip",
            text: "Do the full test the day before, at the same time as the interview. That way you find noise, bad light or slow internet with time to fix it.",
          },
        ],
      },
      {
        id: "interview",
        heading: "How do you prepare for the video interview?",
        blocks: [
          {
            type: "ol",
            items: [
              "**Research the company:** what it does, who its customers are and how remote work runs there.",
              "**Prepare a one-minute introduction:** who you are, what you have done and why you want this job.",
              "**Practice answers about remote work:** how you plan your day, how you talk to the team and how you handle deadlines.",
              "**Use real examples:** the situation, what you did and the result.",
              "**Have two or three questions for the company,** such as \"How does the team communicate day to day?\".",
              "**Join five minutes early,** with the camera on, your phone on silent and water nearby.",
            ],
          },
        ],
      },
      {
        id: "after-applying",
        heading: "What should you do after applying?",
        blocks: [
          {
            type: "ul",
            items: [
              "Log the job, the date, the link and the contact in a spreadsheet.",
              "If you hear nothing within a week, send the recruiter a short, polite message.",
              "After the interview, send a thank-you email the same day.",
              "Keep applying: don't pause your search waiting for a single reply.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "How long does it take to prepare for a remote job?",
        a: "With a base résumé ready, tailoring it to one job takes 20 to 30 minutes. Interview prep takes one to two hours.",
      },
      {
        q: "Do I need expensive equipment for a video interview?",
        a: "No. A phone with a good camera, a headset with a mic and stable internet are enough. Light on your face and a quiet room matter most.",
      },
      {
        q: "What do remote companies look for most in an interview?",
        a: "Autonomy, organization and clear communication, especially in writing, on top of the skills the job needs.",
      },
      {
        q: "Can I use the same résumé for every job?",
        a: "You can keep a base résumé, but tailor the summary and keywords to each job. It greatly increases replies.",
      },
    ],
    related: ["guia", "curriculo", "clt-pj", "linkedin"],
  },
  {
    key: "linkedin",
    slug: blogSlugs.linkedin.en,
    title: "How to optimize your LinkedIn profile for remote jobs now that AI reads you",
    seoTitle: "How to optimize your LinkedIn profile for remote jobs (AI)",
    description:
      "To LinkedIn, you are a prompt read by AI. See which parts of your profile it reads and how to optimize yours for remote jobs, with headline examples.",
    category: "LinkedIn",
    keywords: [
      "how to optimize linkedin profile",
      "linkedin profile for remote jobs",
      "linkedin for remote work",
      "linkedin headline examples",
      "linkedin algorithm",
    ],
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    readingMinutes: 7,
    answer:
      "LinkedIn now uses artificial intelligence to read each person's profile and choose which posts from outside their network to show in their feed. The system reads your headline, summary, skills, work history, education and country. If you want remote work, make those parts clear and consistent: name the job you do, describe real results, keep your location truthful and post about the field you want to be hired in.",
    keyPoints: [
      "To LinkedIn, you are a prompt: your profile becomes a text that AI reads to understand what you do.",
      "The change applies to the feed. LinkedIn has not said it affects recruiter search or job suggestions.",
      "Headline, summary, skills, roles and education are read together, as a single text.",
      "The country on your profile counts, so don't invent a location to look \"anywhere\".",
      "A clear profile also helps the person who decides: the recruiter who opens your page.",
    ],
    sections: [
      {
        id: "what-changed",
        heading: "What changed on LinkedIn?",
        blocks: [
          {
            type: "p",
            text:
              "In November 2026, LinkedIn's engineering team [described a system called Profile Relevance](https://www.linkedin.com/blog/engineering/feed/profile-relevance-boosting-feed-relevance-with-llms-at-linkedin). It helps choose the posts that show up in your feed even though you don't follow their authors.",
          },
          {
            type: "p",
            text:
              "Until now, this kind of recommendation relied heavily on who you know and what you like. Now a language model, the same family of technology behind AI chats, reads the profile and the post and compares what they mean. A financial analyst can be shown a good article on month-end closing without knowing the person who wrote it.",
          },
          {
            type: "p",
            text:
              "According to LinkedIn, people in the tests hid 18.8% fewer posts. Among members with little activity, the interactions that spread a post rose 17.7%. In other words, your profile matters most when you are just starting to use the network.",
          },
        ],
      },
      {
        id: "you-are-a-prompt",
        heading: "Why say you are a prompt to LinkedIn?",
        blocks: [
          {
            type: "p",
            text: "**To LinkedIn, you are a prompt that AI reads.** A prompt is the text you give an artificial intelligence to work with. LinkedIn's engineers use that very word: the system gathers the professional information in your public profile into a \"member prompt\", and the model starts from it to decide which posts suit you.",
          },
          {
            type: "image",
            src: "/imagens/blog/linkedin-profile-prompt-read-by-ai.webp",
            width: 1200,
            height: 675,
            alt: "Diagram: headline, summary, skills, experience, education and country on a LinkedIn profile form a prompt that AI reads to choose the feed",
            caption: "Your LinkedIn profile works like a prompt: AI reads these six pieces of information to choose what to show in the feed.",
          },
          {
            type: "p",
            text: "The consequence is simple: a vague prompt gets a vague answer. If your profile only says \"dynamic professional\", the AI has little to work with. If it says \"support analyst, chat and email, Zendesk\", it understands the field, the role and the tool.",
          },
          {
            type: "tip",
            title: "Try the prompt test",
            text: "Copy the headline, summary and experience from your profile, without personal data, and paste them into an AI assistant with the question: \"What work does this person do, and which jobs would suit them?\" If the answer is wrong, rewrite the part that caused the confusion. This is a clarity exercise, not a copy of LinkedIn's system.",
          },
        ],
      },
      {
        id: "what-the-ai-reads",
        heading: "Which parts of your profile does the AI read?",
        blocks: [
          {
            type: "p",
            text: "LinkedIn listed the information it uses and said that name and gender are left out. The last column is our suggestion for people looking for remote work.",
          },
          {
            type: "table",
            caption: "Profile sections the system reads and how to adjust each one",
            head: ["Profile section", "What the system reads", "What to adjust for remote jobs"],
            rows: [
              ["Highlights", "Headline, summary and key skills", "The job title used in postings, your field and tools"],
              ["Experience", "Companies, titles, durations and descriptions", "One description per role, with results and remote work"],
              ["Education", "Schools, degrees and fields of study", "Completed courses related to the job you want"],
              ["Location", "The country on your profile", "The country where you really live"],
            ],
          },
        ],
      },
      {
        id: "what-stays-the-same",
        heading: "Does this change recruiter search?",
        blocks: [
          {
            type: "p",
            text:
              "There is no confirmation of that. LinkedIn's article is about the feed, not the search recruiters use or the jobs it suggests. Be wary of anyone who promises that adjusting your profile \"for the AI\" guarantees an interview.",
          },
          {
            type: "p",
            text:
              "The work is still worth doing for a simpler reason: recruiters read the same sections. If they can't tell what you do within a few seconds, they move on to the next candidate. And for a remote job, your profile is often the first contact a company has with you.",
          },
        ],
      },
      {
        id: "step-by-step",
        heading: "How to adjust your profile for remote jobs, step by step",
        blocks: [
          {
            type: "ol",
            items: [
              "**Pick a target.** Open five postings you like on [Vagas Remotas](/en/vagas) and write down the job title and the skills that keep coming up.",
              "**Rewrite your headline.** Combine job title, specialty and a tool or industry. \"Seeking new opportunities\" doesn't say what you can do.",
              "**Start the summary with your work.** Use the first two sentences to say what problem you solve and for whom. Your personal story can come later.",
              "**Describe every role.** A job without a description is just a name. Write what you did, which tools you used and what got better.",
              "**Show your remote experience.** Mention teams in other cities or time zones, online meetings and written documentation, if they were part of your routine.",
              "**Clean up your skills.** Remove the ones unrelated to your target and put those that appear in postings at the top.",
              "**Check your location.** Many remote jobs only accept certain countries, and a false one costs you time and trust.",
              "**Compare it with your résumé.** Dates and titles have to match. See [how to write a résumé for remote jobs](/en/blog/resume-for-remote-jobs).",
            ],
          },
          {
            type: "tip",
            title: "Applying in another language?",
            text: "LinkedIn lets you keep your profile in more than one language. If you apply to companies abroad, create a separate version instead of mixing two languages in the same text.",
          },
        ],
      },
      {
        id: "headline-examples",
        heading: "LinkedIn headline examples: before and after",
        blocks: [
          {
            type: "image",
            src: "/imagens/blog/linkedin-headline-before-after-remote-job.webp",
            width: 1200,
            height: 675,
            alt: "LinkedIn headline example for a remote job: before, \"Open to new opportunities\"; after, \"Front-end developer, React and TypeScript, online stores\"",
            caption: "LinkedIn headline before and after: the second one gives the role, tools and industry.",
          },
          {
            type: "table",
            caption: "Made-up headline examples, by field",
            head: ["Field", "Before", "After"],
            rows: [
              ["Customer service", "Open to new opportunities", "Customer support analyst, chat and email, Zendesk, English and Portuguese"],
              ["Technology", "Dev who loves a challenge", "Front-end developer, React and TypeScript, online stores"],
              ["Finance", "Dynamic, proactive professional", "Accounts payable analyst, SAP and Excel, service companies"],
              ["Marketing", "Marketing, sales, events and much more", "Content and SEO writer for software companies"],
            ],
          },
          {
            type: "p",
            text: "The headlines on the right aren't more creative. They just answer the question that matters: what does this person do? Only use what you can back up in an interview.",
          },
        ],
      },
      {
        id: "what-to-post",
        heading: "Do I need to post to be found?",
        blocks: [
          {
            type: "p",
            text:
              "You don't have to, but the new system can help people with few contacts, because it takes posts to people outside their network. There is one condition: before being recommended this way, a post needs at least one like, comment or share from someone who isn't your connection.",
          },
          {
            type: "p",
            text: "If you want to start, choose topics that fit the job in your headline:",
          },
          {
            type: "ul",
            items: [
              "A work problem you solved and how you did it, without exposing company data.",
              "A tool you use every day and a trick that saves time.",
              "What you learned in a course, applied to a concrete case.",
              "A well-explained comment on a post by someone in your field, which already shows what you know.",
            ],
          },
          {
            type: "p",
            text: "One useful post every two weeks is a realistic pace while you are also applying. If time is short, fix your profile first and follow the [remote job prep checklist](/en/blog/remote-job-prep-checklist).",
          },
        ],
      },
      {
        id: "quick-test",
        heading: "How do you know if your profile is clear?",
        blocks: [
          {
            type: "p",
            text: "Ask someone outside your field to look at your profile for thirty seconds and answer three questions: what do I do, what kind of company have I worked for, and what job am I looking for? If they get one wrong, you know which part to rewrite.",
          },
          {
            type: "p",
            text: "The technical information in this article comes from LinkedIn's engineering team.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "What does it mean that my LinkedIn profile is a prompt?",
        a: "It means LinkedIn turns the professional information in your public profile into a text that an AI model reads. The clearer that text is, the easier it is for the AI to understand your field and your role.",
      },
      {
        q: "What is LinkedIn's Profile Relevance?",
        a: "It is a system that uses artificial intelligence to compare each person's professional profile with the content of posts, and to recommend posts in the feed from people they don't follow yet.",
      },
      {
        q: "Does LinkedIn use my name or gender in this analysis?",
        a: "According to LinkedIn, no. The system uses professional information from your public profile, such as headline, summary, skills, experience and education, plus your country.",
      },
      {
        q: "Does filling my profile with keywords help?",
        a: "Probably not. The system compares the meaning of the text, and a loose list of terms says little about your work. Use the terms of your field inside sentences that describe what you did.",
      },
      {
        q: "Can I list another country on my profile to get a job abroad?",
        a: "It's not a good idea. The company will check where you live because of contracts and taxes. Look for jobs that accept candidates from your country instead.",
      },
      {
        q: "If I change my profile, does the system notice?",
        a: "Yes. LinkedIn says it refreshes its reading of profiles that have changed, but it doesn't give an exact timeframe.",
      },
    ],
    sources: [
      {
        name: "Profile Relevance: Boosting Feed Relevance with LLMs at LinkedIn",
        publisher: "LinkedIn Engineering",
        url: "https://www.linkedin.com/blog/engineering/feed/profile-relevance-boosting-feed-relevance-with-llms-at-linkedin",
      },
    ],
    related: ["checklist", "curriculo", "guia"],
  },
];
