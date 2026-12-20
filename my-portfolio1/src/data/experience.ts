export type Role = {
  company: string;
  title: string;
  dates: string;
  points: string[];
  tags: string[];
};

export const experience: Role[] = [
  {
    company: 'STATS ChipPAC Ltd',
    title: 'Full Stack Software Engineer Intern',
    dates: 'Jan 2026 – Jun 2026',
    points: [
      'Built a VB.NET web app on Oracle and MySQL to replace the paper approval forms passed from desk to desk on the production line. Approvers now get an email and can sign off any time, even heads of department working from home.',
      'Designed the 8-stage approval flow, where the form changes at each stage: one stage just approves, another attaches supporting documents, another picks materials from a dropdown, and each stage sees only the fields meant for it.',
      'Rewrote the SQL data access layer to cut the unnecessary data the old system sent with every form, so submissions now go through much faster.',
      'Added audit trails that log every form action to a database, so approvals can be monitored.',
      'Tested that every form saved to the database completely and correctly, deployed it to a server, ran UAT with users and fixed critical bugs found after go-live.',
      "Went through code reviews with my senior manager on TortoiseGit and proposed removing the form's hard-coded limit of 8 inputs so users can add as many as they need.",
    ],
    tags: ['VB.NET', 'Oracle', 'MySQL', 'SQL', 'TortoiseGit'],
  },
  {
    company: 'INNOMFG Pte Ltd',
    title: 'Test Socket Design Intern',
    dates: 'Jun 2025 – Aug 2025',
    points: [
      'Inspected test sockets for semiconductor packages alongside engineers, who taught me what to look out for.',
      'Flagged faulty sockets where the chip was not making proper contact.',
    ],
    tags: ['Semiconductors', 'Test & Inspection'],
  },
  {
    company: 'Singapore Polytechnic',
    title: 'Assistant Technical Executive',
    dates: 'Jun 2022 – Aug 2022',
    points: [
      "Wired sensors measuring a vertical farm's temperature, current and surroundings to an Arduino, which sent the readings as JSON through an API to our dashboard.",
      "Programmed the system in Java and sent the same data to Singapore's DECADA IoT platform, where we built a dashboard anyone could view from anywhere.",
      'Led the rollout of sewer units across Singapore that tested wastewater for COVID-19, so infected clusters could be locked down; handed the project over to NEA.',
    ],
    tags: ['Arduino', 'Java', 'IoT', 'DECADA'],
  },
];
