import d1 from './day1.mjs';
import d2 from './day2.mjs';
import d3 from './day3.mjs';
import d4 from './day4.mjs';
import d5 from './day5.mjs';
import d6 from './day6.mjs';
import d7 from './day7.mjs';
import d8 from './day8.mjs';
import d9 from './day9.mjs';

import { bonus } from './bonus.mjs';
import { videos } from './videos.mjs';

// Bonus exercises are appended after each day's core exercises and flagged.
export const days = [d1, d2, d3, d4, d5, d6, d7, d8, d9].map((d) => {
  const vids = videos[d.id] || [];
  const core = vids.filter((v) => v.core);
  // A "Watch" step goes first when the day has core videos.
  const watch = core.length
    ? [{ id: 'watch', label: 'Watch the short videos for today. Skip any topic you already know.', min: 25, auto: 'videos' }]
    : [];
  return {
    ...d,
    plan: [...watch, ...d.plan],
    videos: vids,
    exercises: [...d.exercises, ...(bonus[d.id] || []).map((e) => ({ ...e, bonus: true }))],
  };
});

// The whole path to May. Only "built" stages have day pages. The rest are the plan.
export const stages = [
  {
    id: 'python',
    title: 'Python refresher',
    dates: 'Dec 14 - Dec 19',
    status: 'built',
    summary:
      'Get fluent again: loops, dictionaries, exceptions, files, JSON and APIs, classes and unit tests. Ends with a small GitHub CLI project.',
    outcome: 'You can write and test small Python programs without AI.',
  },
  {
    id: 'llm',
    title: 'LLM calls, structured output, scoring',
    dates: 'Dec 20 - Dec 22',
    status: 'built',
    summary:
      'Day 7: your first API call, tokens and cost. Day 8: prompts that return JSON you can parse and check. Day 9: run model-written tests and score them.',
    outcome: 'You have every building block for Project 1.',
  },
  {
    id: 'project1',
    title: 'Project 1: do LLM-written tests catch bugs?',
    dates: 'Dec 23 - Jan 3',
    status: 'next',
    summary:
      'An eval tool built on your QA edge. A model writes tests from a spec. You run them against a correct function and buggy copies, then measure the catch rate for 3 prompt versions. CLI first, then a small web page. README with a results table.',
    outcome: 'A public repo and a live demo with real numbers. This is what you show in applications.',
  },
  {
    id: 'ship',
    title: 'Start applying and talking to people',
    dates: 'Jan 4 - Jan 12',
    status: 'next',
    summary:
      'Resume, LinkedIn and a target list are ready before Jan 4. Then apply daily, message people, and ask for feedback on Project 1.',
    outcome: 'About 15 applications sent and about 10 conversations started.',
  },
  {
    id: 'rag',
    title: 'Project 2: RAG chatbot',
    dates: 'Jan 12 - Feb 28',
    status: 'later',
    summary:
      'Embeddings, chunking, vector search and citations over your own PDFs, with a FastAPI backend. Reuse your eval harness to score answers.',
    outcome: 'Portfolio project 2 that also shows how you measure quality.',
  },
  {
    id: 'agents',
    title: 'Project 3: agent with tools',
    dates: 'Mar 1 - Mar 31',
    status: 'later',
    summary:
      'Tool use, function calling, a simple agent loop with guardrails and logging. Work through the AWS Generative AI Developer plan in parallel.',
    outcome: 'Portfolio project 3 and AWS skills to put on your resume.',
  },
  {
    id: 'interview',
    title: 'Interview prep',
    dates: 'Apr 1 - May 31',
    status: 'later',
    summary:
      'Python and SQL drills, ML basics, how to design an LLM app, behavioral stories, and mock interviews.',
    outcome: 'You pass technical screens and explain your projects clearly.',
  },
];

export const milestones = [
  { when: 'Dec 19', what: 'Python refresher done, mini project working' },
  { when: 'Dec 22', what: 'First LLM call and a scoring run working' },
  { when: 'Jan 3', what: 'Project 1 live with real results in the README' },
  { when: 'Jan 12', what: 'About 15 applications sent, about 10 conversations started' },
  { when: 'Feb 28', what: 'Project 2 (RAG chatbot) finished' },
  { when: 'Mar 31', what: 'Project 3 (agent) finished' },
  { when: 'May', what: 'Interviews, offers, and graduation' },
];

export const rhythm = [
  'Dec 14 to Jan 12: about 2.5 hours every day.',
  'From Jan 12 to May: about 2.5 hours on 4 days a week.',
  'Of those 4 days, 3 are for building and learning and 1 is for applications, networking and interview practice.',
  'From Jan 4, spend at least 1 hour a day on applications and messages. Quality over volume: tailor your resume for each role type.',
];

export const jobTrack = {
  note: 'This is general guidance, not legal advice. Confirm every work-authorization question with your school’s international student office (your DSO) and, for sponsorship, an immigration attorney.',
  sections: [
    {
      title: 'Do this first: email your DSO about CPT',
      body: [
        'Internships during your degree usually need Curricular Practical Training (CPT). Email your school’s international student office (DSO) this week and ask: when can I be CPT eligible, and how does the process work?',
        'Knowing this early decides whether you can take an internship in spring or summer. It takes 10 minutes.',
      ],
      links: [],
    },
    {
      title: 'The honest market picture (and why this plan ships early)',
      body: [
        'Entry-level hiring is tight. LinkedIn data shows entry-level US hiring fell about 6% from Dec 2025 to Feb 2026.',
        'Skills in demand are moving your way. NACE reports demand for AI skills in entry-level jobs nearly tripled since fall 2025, and CompTIA finds 41% of tech listings ask for some AI skills.',
        'H-1B selection is now wage-weighted from the FY2027 registrations, which may hurt entry-level roles. Extra fees and wage rises were only proposed when this was written. Check the current rules.',
        'Cap-exempt employers (universities, nonprofits, government research organizations) are not in the H-1B lottery. Add them to your target list.',
        'Internships are the usual first rung. A real project with numbers is what gets you the interview.',
        'No plan can promise a job. This one gives you proof of work, early applications and real conversations, which is the best use of your time.',
      ],
      links: [],
    },
    {
      title: 'The role to aim for: AI evals and quality',
      body: [
        'Your testing years are rare in AI teams. Many teams need people who can build test sets, score model outputs and catch regressions.',
        'Search titles such as AI quality engineer, LLM evaluation engineer, SDET (AI), applied AI engineer and ML test engineer, as well as AI engineer intern.',
      ],
      links: [],
    },
    {
      title: 'Your work authorization path (F-1 student)',
      body: [
        'Internships during your degree usually need Curricular Practical Training (CPT) authorization. Ask your DSO before you accept any offer.',
        'After graduation, post-completion OPT lets F-1 graduates in a STEM field work in the US. A job offer is not required to apply for OPT itself.',
        'A STEM OPT extension adds 24 months, and your employer must be enrolled in E-Verify.',
        'Long-term, most people move to an H-1B visa, which requires employer sponsorship.',
      ],
      links: [
        {
          label: 'USCIS: options for STEM professionals',
          href: 'https://www.uscis.gov/working-in-the-united-states/options-for-noncitizen-stem-professionals-to-work-in-the-united-states',
        },
      ],
    },
    {
      title: 'Find employers that hire international students',
      body: [
        'Use sponsorship history as a signal, not a guarantee. A company that sponsored before is more likely to do it again.',
        'Filter by E-Verify employers for STEM OPT jobs.',
        'Handshake and several job sites have work authorization filters. Browser extensions such as FrogHire.ai can flag H-1B friendly and E-Verify employers on LinkedIn and Indeed.',
      ],
      links: [
        { label: 'MyVisaJobs: employers by sponsorship history', href: 'https://www.myvisajobs.com' },
        { label: 'H1B Grader: sponsors, salaries and LCAs', href: 'https://h1bgrader.com/' },
        {
          label: 'E-Verify: find participating employers',
          href: 'https://www.e-verify.gov/about-e-verify/e-verify-data/how-to-find-participating-employers',
        },
        {
          label: 'USCIS H-1B Employer Data Hub',
          href: 'https://www.uscis.gov/tools/reports-and-studies/h-1b-employer-data-hub',
        },
      ],
    },
    {
      title: 'Titles to search (including adjacent roles)',
      body: [
        'AI engineer intern, LLM application developer, machine learning engineer intern, applied AI engineer.',
        'Software engineer (AI team), SDET or QA automation engineer with an AI focus, AI quality engineer, solutions engineer.',
        'Data analyst or data scientist roles with Python and ML are good stepping stones.',
      ],
      links: [],
    },
    {
      title: 'Weekly application routine (from Jan 4)',
      body: [
        'Daily: 1 hour. Apply to 3 to 5 well-matched roles and send 1 networking message.',
        'Weekly: update a tracking sheet (company, role, date, status, contact, follow-up date). Follow up on applications that are 7 days old.',
        'Use your school’s career center, alumni network and Handshake. Referrals beat cold applications.',
        'Keep a 1-page resume. Put projects above education, with a link and one measurable result for each.',
      ],
      links: [],
    },
    {
      title: 'Message template for a referral request',
      body: [
        'Hi NAME, I am a master’s student in Data Science and AI finishing in May 2027, with 16 months of test automation experience. I built a RAG chatbot and I am building an LLM evaluation tool. I saw the ROLE opening at COMPANY and would love 15 minutes to ask how your team hires, or a referral if you think I am a fit. Here is my project: LINK. Thank you!',
      ],
      links: [],
    },
  ],
};
