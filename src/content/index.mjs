import d1 from './day1.mjs';
import d2 from './day2.mjs';
import d3 from './day3.mjs';
import d4 from './day4.mjs';
import d5 from './day5.mjs';
import d6 from './day6.mjs';

import { bonus } from './bonus.mjs';

// Bonus exercises are appended after each day's core exercises and flagged.
export const days = [d1, d2, d3, d4, d5, d6].map((d) => ({
  ...d,
  exercises: [...d.exercises, ...(bonus[d.id] || []).map((e) => ({ ...e, bonus: true }))],
}));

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
    title: 'LLM APIs and prompting',
    dates: 'Dec 20 - Dec 26',
    status: 'next',
    summary:
      'Call an LLM API from Python, control output with prompts and structured JSON, count tokens and cost, handle errors and retries, build a small CLI chatbot.',
    outcome: 'You can build a working LLM script and explain how it behaves.',
  },
  {
    id: 'rag',
    title: 'Project 1: RAG chatbot',
    dates: 'Dec 27 - Jan 3',
    status: 'next',
    summary:
      'Embeddings, chunking, vector search, retrieval and citations. Build a chatbot that answers questions about your own PDFs with a FastAPI backend.',
    outcome: 'Portfolio project 1, running locally with a clear README.',
  },
  {
    id: 'ship',
    title: 'Deploy on AWS, resume, start applying',
    dates: 'Jan 4 - Jan 12',
    status: 'next',
    summary:
      'Deploy project 1 (Lambda or Bedrock), write the resume and LinkedIn around your testing + AI edge, and start applying every day.',
    outcome: 'A live demo link, a resume that matches, and your first applications sent.',
  },
  {
    id: 'evals',
    title: 'Project 2: LLM evaluation harness',
    dates: 'Jan 12 - Feb 28',
    status: 'later',
    summary:
      'Build a test and eval suite for LLM outputs: datasets, scoring, regression runs, a report. Add Docker and SQL on the way. This is your QA advantage.',
    outcome: 'Portfolio project 2 that no other junior candidate has.',
  },
  {
    id: 'agents',
    title: 'Project 3: agent with tools + AWS Bedrock plan',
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
  { when: 'Jan 3', what: 'RAG chatbot working locally' },
  { when: 'Jan 12', what: 'Project 1 deployed, resume ready, first applications sent' },
  { when: 'Feb 28', what: 'Project 2 (LLM eval harness) finished' },
  { when: 'Mar 31', what: 'Project 3 (agent) finished' },
  { when: 'May', what: 'Interviews, offers, and graduation' },
];

export const rhythm = [
  'Dec 14 to Jan 12: about 2.5 hours every day.',
  'From Jan 12 to May: about 2.5 hours on 4 days a week.',
  'Of those 4 days, 3 are for building and learning and 1 is for applications, networking and interview practice.',
  'From Jan 4, spend at least 1 hour a day on applications. Quality over volume: tailor your resume for each role type.',
];

export const jobTrack = {
  note: 'This is general guidance, not legal advice. Confirm every work-authorization question with your school’s international student office (your DSO) and, for sponsorship, an immigration attorney.',
  sections: [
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
