export const SOCIETY = {
  name: "Lex Excelsior Moot Court Society",
  short: "Lex Excelsior",
  institution: "Sardar Vallabhbhai National School of Law",
  founded: 1998,
  tagline: "Advocacy, argued in earnest.",
  email: "convenor@lexexcelsior.edu.in",
  phone: "+91 80 4172 9930",
  address:
    "Moot Court Hall, Block C, SVNSL Campus, Nagarbhavi, Bengaluru 560072",
};

export const STATS = [
  { label: "Years Active", value: 27, suffix: "" },
  { label: "Moots Hosted", value: 64, suffix: "" },
  { label: "Institutions Participated", value: 410, suffix: "+" },
  { label: "National & International Awards", value: 138, suffix: "" },
];

export type Moot = {
  slug: string;
  name: string;
  edition: string;
  status: "upcoming" | "past";
  year: string;
  dates: string;
  venue: string;
  proposition: string;
  summary: string;
  eligibility: string[];
  fee: string;
  prize: string;
  teams: string;
  image: string;
  schedule: { date: string; title: string; detail: string }[];
};

export const MOOTS: Moot[] = [
  {
    slug: "excelsior-national-2026",
    name: "Excelsior National Moot Court Competition",
    edition: "XVIII Edition",
    status: "upcoming",
    year: "2026",
    dates: "6 – 8 November 2026",
    venue: "Justice V. R. Krishna Iyer Moot Court Hall, SVNSL",
    proposition: "Constitutional Law & Emerging Data Sovereignty",
    summary:
      "The Society's flagship national rounds return for an eighteenth year, this time on the constitutional limits of state data localisation mandates. Preliminary rounds are judged by sitting High Court advocates; the final bench is drawn from the Supreme Court bar.",
    eligibility: [
      "Open to students enrolled in a three or five-year LL.B. programme",
      "Teams of three: two speakers and one researcher",
      "Maximum two teams per institution",
      "No cross-institutional teams permitted",
    ],
    fee: "₹4,500 per team (inclusive of accommodation for three)",
    prize: "₹1,50,000 winners' purse and a six-week chambers internship",
    teams: "36 teams",
    image: "moot-1",
    schedule: [
      {
        date: "12 Aug 2026",
        title: "Registration opens",
        detail: "Provisional forms accepted through the Society portal.",
      },
      {
        date: "20 Sep 2026",
        title: "Memorial submission",
        detail: "Soft copies by 23:59 IST; hard copies at registration desk.",
      },
      {
        date: "6 Nov 2026",
        title: "Inauguration & preliminary rounds",
        detail: "Two preliminary rounds, common exchange of memorials.",
      },
      {
        date: "8 Nov 2026",
        title: "Final round & valedictory",
        detail: "Final bench, awards and the Chief Justice's address.",
      },
    ],
  },
  {
    slug: "vidhi-shastra-2025",
    name: "Vidhi Shastra Memorial Moot",
    edition: "IX Edition",
    status: "past",
    year: "2025",
    dates: "14 – 16 February 2025",
    venue: "Convocation Hall, SVNSL",
    proposition: "Commercial Arbitration & Enforcement of Foreign Awards",
    summary:
      "An invitational arbitration moot conducted in memory of Prof. R. Vidhi Shastra, with a bench composed of practising arbitrators from three jurisdictions.",
    eligibility: [
      "Invitational: twenty-four institutions",
      "Teams of three, one reserve permitted",
      "Written submissions capped at 35 pages",
    ],
    fee: "₹3,000 per team",
    prize: "₹75,000 winners' purse",
    teams: "24 teams",
    image: "moot-2",
    schedule: [
      {
        date: "14 Feb 2025",
        title: "Preliminary rounds",
        detail: "Three rounds across six courtrooms.",
      },
      {
        date: "16 Feb 2025",
        title: "Final round",
        detail: "Won by National Law Institute, Pune.",
      },
    ],
  },
  {
    slug: "aequitas-intra-2024",
    name: "Aequitas Intra-Collegiate Moot",
    edition: "XXII Edition",
    status: "past",
    year: "2024",
    dates: "19 – 20 October 2024",
    venue: "Moot Court Hall, Block C",
    proposition: "Criminal Procedure & Custodial Rights",
    summary:
      "The Society's internal selection moot, used to constitute the institution's travelling teams for the following season. Judged entirely by alumni of the Society.",
    eligibility: [
      "Open only to students of SVNSL",
      "Teams of two speakers",
      "First-year students encouraged to register",
    ],
    fee: "No registration fee",
    prize: "Direct selection to the travelling squad",
    teams: "48 teams",
    image: "moot-3",
    schedule: [
      {
        date: "19 Oct 2024",
        title: "Qualifying rounds",
        detail: "Four rounds, blind judging.",
      },
      {
        date: "20 Oct 2024",
        title: "Semi-finals & final",
        detail: "Alumni bench, open to the student body.",
      },
    ],
  },
  {
    slug: "excelsior-national-2024",
    name: "Excelsior National Moot Court Competition",
    edition: "XVII Edition",
    status: "past",
    year: "2024",
    dates: "8 – 10 November 2024",
    venue: "Justice V. R. Krishna Iyer Moot Court Hall, SVNSL",
    proposition: "Environmental Law & Inter-State River Disputes",
    summary:
      "The seventeenth national edition drew thirty-four institutions and a final bench chaired by a former Judge of the High Court of Karnataka.",
    eligibility: [
      "Open to all recognised law schools",
      "Teams of three",
      "Maximum two teams per institution",
    ],
    fee: "₹4,000 per team",
    prize: "₹1,25,000 winners' purse",
    teams: "34 teams",
    image: "moot-4",
    schedule: [
      {
        date: "8 Nov 2024",
        title: "Preliminary rounds",
        detail: "Two rounds with exchanged memorials.",
      },
      {
        date: "10 Nov 2024",
        title: "Final round",
        detail: "Won by Government Law College, Kochi.",
      },
    ],
  },
];

export type Member = {
  name: string;
  role: string;
  year: string;
  bio: string;
  tier: string;
};

export const COMMITTEE_TIERS: {
  tier: string;
  blurb: string;
  members: Member[];
}[] = [
  {
    tier: "Office of the President",
    blurb:
      "Vested with the Society's academic direction and its standing before the faculty council.",
    members: [
      {
        name: "Ananya Raghunathan",
        role: "President",
        year: "Class of 2027",
        bio: "Two-time best speaker at national rounds; leads the Society's constitutional law bench.",
        tier: "President",
      },
      {
        name: "Devansh Mehrotra",
        role: "Vice President",
        year: "Class of 2027",
        bio: "Oversees the memorial review board and the intra-collegiate selection cycle.",
        tier: "Vice President",
      },
    ],
  },
  {
    tier: "Convenors",
    blurb:
      "Responsible for competition design, judging panels and the Society's external correspondence.",
    members: [
      {
        name: "Ishita Bhandari",
        role: "Convenor, Competitions",
        year: "Class of 2028",
        bio: "Curates propositions and coordinates the bench of practising advocates each season.",
        tier: "Convenor",
      },
      {
        name: "Rehan Qureshi",
        role: "Convenor, Research",
        year: "Class of 2028",
        bio: "Maintains the memorial archive and runs the Society's citation clinic.",
        tier: "Convenor",
      },
      {
        name: "Meera Sundaram",
        role: "Convenor, Outreach",
        year: "Class of 2028",
        bio: "Handles institutional invitations, partnerships and alumni relations.",
        tier: "Convenor",
      },
    ],
  },
  {
    tier: "Coordinators",
    blurb:
      "The operational core: logistics, records, publications and the courtroom floor itself.",
    members: [
      {
        name: "Kabir Sanghvi",
        role: "Coordinator, Logistics",
        year: "Class of 2029",
        bio: "Runs courtroom allotment, timing panels and travelling arrangements.",
        tier: "Coordinator",
      },
      {
        name: "Tanvi Deshpande",
        role: "Coordinator, Publications",
        year: "Class of 2029",
        bio: "Edits the Society's annual case comment and the results register.",
        tier: "Coordinator",
      },
      {
        name: "Aryan Nambiar",
        role: "Coordinator, Records",
        year: "Class of 2029",
        bio: "Custodian of scoresheets, results and the Society's permanent archive.",
        tier: "Coordinator",
      },
      {
        name: "Saanvi Kulkarni",
        role: "Coordinator, Digital",
        year: "Class of 2029",
        bio: "Manages the registration portal and live scoring during competition days.",
        tier: "Coordinator",
      },
    ],
  },
];

export type ResultRecord = {
  edition: string;
  competition: string;
  winner: string;
  runnerUp: string;
  bestMemorial: string;
  bestSpeaker: string;
  bestResearcher: string;
};

export const RESULTS: Record<string, ResultRecord[]> = {
  "2025": [
    {
      edition: "IX Edition",
      competition: "Vidhi Shastra Memorial Moot",
      winner: "National Law Institute, Pune",
      runnerUp: "Symbiosis College of Law, Hyderabad",
      bestMemorial: "Faculty of Law, Delhi",
      bestSpeaker: "Aarav Chandrasekhar, NLI Pune",
      bestResearcher: "Nikita Sen, Amity Law School",
    },
  ],
  "2024": [
    {
      edition: "XVII Edition",
      competition: "Excelsior National Moot Court Competition",
      winner: "Government Law College, Kochi",
      runnerUp: "University Institute of Legal Studies, Chandigarh",
      bestMemorial: "Gujarat National Institute of Law",
      bestSpeaker: "Rhea Kapadia, GLC Kochi",
      bestResearcher: "Vikram Ahluwalia, UILS Chandigarh",
    },
    {
      edition: "XXII Edition",
      competition: "Aequitas Intra-Collegiate Moot",
      winner: "Team Grotius, SVNSL",
      runnerUp: "Team Marbury, SVNSL",
      bestMemorial: "Team Halsbury, SVNSL",
      bestSpeaker: "Devansh Mehrotra",
      bestResearcher: "Tanvi Deshpande",
    },
  ],
  "2023": [
    {
      edition: "XVI Edition",
      competition: "Excelsior National Moot Court Competition",
      winner: "Bharati Vidyapeeth School of Law, Pune",
      runnerUp: "Christ Academy of Legal Studies, Bengaluru",
      bestMemorial: "School of Legal Studies, Kolkata",
      bestSpeaker: "Sana Fernandes, BVSL Pune",
      bestResearcher: "Harshit Bansal, CALS Bengaluru",
    },
    {
      edition: "VIII Edition",
      competition: "Vidhi Shastra Memorial Moot",
      winner: "Faculty of Law, Delhi",
      runnerUp: "National Law Institute, Pune",
      bestMemorial: "Institute of Law, Jaipur",
      bestSpeaker: "Kritika Iyer, Faculty of Law Delhi",
      bestResearcher: "Aman Trivedi, ILS Jaipur",
    },
  ],
  "2022": [
    {
      edition: "XV Edition",
      competition: "Excelsior National Moot Court Competition",
      winner: "University Institute of Legal Studies, Chandigarh",
      runnerUp: "Government Law College, Kochi",
      bestMemorial: "Amity Law School, Noida",
      bestSpeaker: "Zoya Rahman, UILS Chandigarh",
      bestResearcher: "Pranav Achari, GLC Kochi",
    },
  ],
};

export const SPONSOR_TIERS = [
  {
    tier: "Title Sponsor",
    blurb:
      "The title partner underwrites the national rounds in full — the winners' purse, the visiting bench and the memorial archive.",
    sponsors: [
      {
        name: "Kothari & Ranganathan",
        note: "Advocates & Solicitors, Bengaluru",
      },
    ],
  },
  {
    tier: "Knowledge Partners",
    blurb:
      "Knowledge partners supply research access, judging expertise and the doctrinal material behind each proposition.",
    sponsors: [
      { name: "Lexview Reports", note: "Case law and citator access" },
      {
        name: "The Indian Law Review",
        note: "Peer-reviewed publication partner",
      },
      { name: "Chancery Press", note: "Legal publishing house" },
    ],
  },
  {
    tier: "Associate Sponsors",
    blurb:
      "Associate partners support hospitality, delegate travel and the Society's year-round training programme.",
    sponsors: [
      { name: "Meridian Chambers", note: "Litigation chambers" },
      { name: "Auctor Advisory", note: "Dispute resolution advisory" },
      { name: "Fern & Whitcombe", note: "Corporate law firm" },
      { name: "Ashvattha Trust", note: "Education foundation" },
    ],
  },
];

export const ALUMNI = [
  {
    name: "Justice (Retd.) Nandita Varma",
    year: "Class of 2003",
    position: "Former Judge, High Court of Karnataka",
    note: "President of the Society, 2002–03.",
  },
  {
    name: "Siddharth Rao",
    year: "Class of 2011",
    position: "Partner, Dispute Resolution — Kothari & Ranganathan",
    note: "Best Speaker, Excelsior National, 2010.",
  },
  {
    name: "Farah Siddiqui",
    year: "Class of 2015",
    position: "Advocate-on-Record, Supreme Court of India",
    note: "Convenor of Competitions, 2014–15.",
  },
  {
    name: "Aditya Menon",
    year: "Class of 2018",
    position: "Legal Counsel, International Chamber of Commerce",
    note: "Led the Society's first Vis Moot delegation.",
  },
  {
    name: "Priya Chatterjee",
    year: "Class of 2020",
    position: "Judicial Clerk, Supreme Court of India",
    note: "Best Memorial, Vidhi Shastra, 2019.",
  },
  {
    name: "Rohan Pillai",
    year: "Class of 2021",
    position: "Associate, Fern & Whitcombe",
    note: "Vice President of the Society, 2020–21.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "In twenty years on the bench I have judged few student competitions run with this degree of procedural discipline. The Society's record-keeping alone is a lesson to the profession.",
    author: "Justice (Retd.) A. S. Venkataraman",
    role: "Final Bench, Excelsior National 2024",
  },
  {
    quote:
      "We arrived expecting a well-run competition and left having been genuinely taught something. The memorial feedback we received was longer than our memorial.",
    author: "Rhea Kapadia",
    role: "Best Speaker, Government Law College, Kochi",
  },
];

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/committee", label: "Committee" },
  { to: "/moots", label: "Our Moots" },
  { to: "/achievements", label: "Achievements" },
  { to: "/sponsors", label: "Sponsors" },
  { to: "/gallery", label: "Gallery & Alumni" },
  { to: "/registration", label: "Register" },
  { to: "/contact", label: "Contact" },
] as const;
