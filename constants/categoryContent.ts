export type CategoryItem = {
  title: string;
  meta?: string;
  detail?: string;
  tag?: string;
};

export type CategorySection = {
  title: string;
  kind: 'banners' | 'contacts' | 'events' | 'links' | 'resources';
  items: CategoryItem[];
};

export type CategoryContent = {
  slug: string;
  label: string;
  count: number;
  summary: string;
  sections: CategorySection[];
};

export const CATEGORY_CONTENT: CategoryContent[] = [
  {
    slug: 'academic-life',
    label: 'Academic Life',
    count: 48,
    summary: 'Registration, grading, attendance, academic support, and semester planning.',
    sections: [
      {
        title: 'Common student tasks',
        kind: 'links',
        items: [
          { title: 'Calculate GPA / CGPA', meta: 'Tool', detail: 'Estimate current standing before add/drop or finals.' },
          { title: 'Course registration guide', meta: 'Step by step', detail: 'Prerequisites, clashes, credit limits, and add/drop flow.' },
          { title: 'Attendance and grading rules', meta: 'Policy', detail: 'Minimum attendance, marks split, retakes, and probation basics.' },
        ],
      },
      {
        title: 'Academic help points',
        kind: 'contacts',
        items: [
          { title: 'Program Office', meta: 'Block A, Room 106', detail: 'Course enrollment, section changes, and degree audit questions.' },
          { title: 'Department Coordinator', meta: 'CS Office, 1st Floor', detail: 'Timetable, advisor appointments, and academic requests.' },
          { title: 'Teaching Assistant Desk', meta: 'Lab Corridor', detail: 'Lab support, assignment questions, and past paper guidance.' },
        ],
      },
    ],
  },
  {
    slug: 'career-internships',
    label: 'Career & Internships',
    count: 34,
    summary: 'Open internships, career prep, alumni guidance, and placement office updates.',
    sections: [
      {
        title: 'Available internships',
        kind: 'banners',
        items: [
          { title: 'Software Engineering Intern - Systems Ltd', meta: 'Due May 24', detail: 'Open for CS, SE, and AI juniors. Apply through placement office.', tag: 'On-site' },
          { title: 'Data Analyst Intern - Jazz', meta: 'Due May 29', detail: 'Python, SQL, dashboards. Hybrid role for final-year students.', tag: 'Hybrid' },
          { title: 'Product Design Intern - Educative', meta: 'Due June 2', detail: 'Portfolio required. UI/UX and research track.', tag: 'Remote' },
        ],
      },
      {
        title: 'Career support',
        kind: 'links',
        items: [
          { title: 'CV review slots', meta: 'Career Office', detail: 'Book a 15-minute review before applying.' },
          { title: 'Mock interview panel', meta: 'Every Thursday', detail: 'Technical and behavioral practice with seniors.' },
        ],
      },
    ],
  },
  {
    slug: 'campus-admin',
    label: 'Campus & Admin',
    count: 22,
    summary: 'Find the right office, person, location, and student service fast.',
    sections: [
      {
        title: 'People and locations',
        kind: 'contacts',
        items: [
          { title: 'Student Affairs Desk', meta: 'Admin Block, Ground Floor', detail: 'ID cards, letters, complaints, and general student requests.' },
          { title: 'Printing and Photocopy Counter', meta: 'Library Basement', detail: 'Assignments, forms, notes, binding, and urgent prints.' },
          { title: 'Librarian', meta: 'Main Library Entrance', detail: 'Book issue, fines, research access, and library cards.' },
          { title: 'TA Coordination Desk', meta: 'Department Office', detail: 'TA allocations, lab support contacts, and office hour schedules.' },
        ],
      },
      {
        title: 'Quick admin requests',
        kind: 'links',
        items: [
          { title: 'Bonafide letter request', meta: '2-3 working days', detail: 'Needed for visas, bank accounts, internships, and hostel matters.' },
          { title: 'Lost ID replacement', meta: 'Student Affairs', detail: 'Fee challan plus replacement form required.' },
        ],
      },
    ],
  },
  {
    slug: 'policies-rules',
    label: 'Policies & Rules',
    count: 19,
    summary: 'Academic integrity, exams, withdrawals, late submissions, and conduct rules.',
    sections: [
      {
        title: 'Important policies',
        kind: 'links',
        items: [
          { title: 'Academic integrity and plagiarism', meta: 'Must read', detail: 'Similarity limits, allowed collaboration, and disciplinary outcomes.' },
          { title: 'Exam conduct rules', meta: 'Before finals', detail: 'Entry time, permitted items, seating, and unfair means policy.' },
          { title: 'Course withdrawal vs failing', meta: 'Advisor recommended', detail: 'Deadlines, transcript impact, and when to ask for help.' },
        ],
      },
      {
        title: 'Where to ask',
        kind: 'contacts',
        items: [
          { title: 'Academic Advisor', meta: 'By appointment', detail: 'Best first stop for withdrawals, probation, and workload concerns.' },
          { title: 'Examination Office', meta: 'Admin Block, Room 204', detail: 'Exam clashes, seating issues, and result corrections.' },
        ],
      },
    ],
  },
  {
    slug: 'mental-health-wellbeing',
    label: 'Mental Health & Wellbeing',
    count: 15,
    summary: 'Counseling, peer support, stress management, and emergency help.',
    sections: [
      {
        title: 'Support resources',
        kind: 'resources',
        items: [
          { title: 'Campus counseling appointment', meta: 'Confidential', detail: 'Book through Student Affairs or request a private slot.' },
          { title: 'Peer support group', meta: 'Wednesdays, 4 PM', detail: 'Student-led space for academic stress and adjustment support.' },
          { title: 'Urgent mental health help', meta: 'Immediate support', detail: 'Contact campus security or a trusted staff member if safety is at risk.' },
        ],
      },
      {
        title: 'Wellbeing guides',
        kind: 'links',
        items: [
          { title: 'Managing exam anxiety', meta: '5 minute read', detail: 'Simple prep and grounding routines before high-pressure exams.' },
          { title: 'What to do when you are falling behind', meta: 'Practical plan', detail: 'How to talk to instructors and recover your semester.' },
        ],
      },
    ],
  },
  {
    slug: 'societies-extracurriculars',
    label: 'Societies & Extracurriculars',
    count: 28,
    summary: 'Society events, recruitment drives, leadership opportunities, and club contacts.',
    sections: [
      {
        title: 'Upcoming society events',
        kind: 'events',
        items: [
          { title: 'Developer Student Club Hack Night', meta: 'May 22, 5 PM', detail: 'Lab 4. Bring a laptop and a team of up to four.', tag: 'Tech' },
          { title: 'Debating Society Open House', meta: 'May 26, 3 PM', detail: 'Auditorium. Intro session plus trial speeches.', tag: 'Speaking' },
          { title: 'Music Society Jam Session', meta: 'June 1, 6 PM', detail: 'Cafe courtyard. Open mic and signups for the summer showcase.', tag: 'Arts' },
        ],
      },
      {
        title: 'Get involved',
        kind: 'links',
        items: [
          { title: 'How to join a society', meta: 'Recruitment guide', detail: 'Membership forms, interviews, and expected commitment.' },
          { title: 'Start a new society', meta: 'Student Affairs', detail: 'Proposal format, faculty advisor, and minimum member count.' },
        ],
      },
    ],
  },
  {
    slug: 'hostel-accommodation',
    label: 'Hostel & Accommodation',
    count: 11,
    summary: 'Hostel allocation, rules, room changes, fees, and nearby accommodation help.',
    sections: [
      {
        title: 'Hostel essentials',
        kind: 'links',
        items: [
          { title: 'Hostel allocation process', meta: 'Applications open soon', detail: 'Eligibility, documents, priority rules, and waitlist flow.' },
          { title: 'Room change request', meta: 'Warden office', detail: 'When room changes are allowed and who approves them.' },
          { title: 'Hostel rules and curfew', meta: 'Read before move-in', detail: 'Entry timings, visitors, quiet hours, and fines.' },
        ],
      },
      {
        title: 'Contacts',
        kind: 'contacts',
        items: [
          { title: 'Hostel Warden', meta: 'Hostel Office', detail: 'Allocation, discipline, room issues, and urgent approvals.' },
          { title: 'Maintenance Desk', meta: 'Ground Floor Lobby', detail: 'Electricity, plumbing, furniture, and internet complaints.' },
        ],
      },
    ],
  },
  {
    slug: 'financial-aid-fees',
    label: 'Financial Aid & Fees',
    count: 17,
    summary: 'Fee deadlines, challans, scholarships, installments, and aid office help.',
    sections: [
      {
        title: 'Fee and aid actions',
        kind: 'banners',
        items: [
          { title: 'Semester fee challan submission', meta: 'Due May 19', detail: 'Upload proof after bank payment to avoid late fine.', tag: 'Urgent' },
          { title: 'Need-based aid application', meta: 'Due May 31', detail: 'Income documents, CNIC copies, and academic record required.', tag: 'Aid' },
          { title: 'Merit scholarship review', meta: 'June cycle', detail: 'Check CGPA criteria and credit-hour requirements.', tag: 'Scholarship' },
        ],
      },
      {
        title: 'Where to go',
        kind: 'contacts',
        items: [
          { title: 'Accounts Office', meta: 'Admin Block, Room 102', detail: 'Fee challans, ledger corrections, and installment approvals.' },
          { title: 'Financial Aid Office', meta: 'Student Affairs Wing', detail: 'Aid forms, document checks, scholarship status, and appeals.' },
        ],
      },
    ],
  },
];

export function getCategoryContent(slug: string) {
  return CATEGORY_CONTENT.find(category => category.slug === slug);
}
