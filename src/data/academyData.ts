export const LUKULU_LINKS = {
  mainWebsite: 'https://www.lukuluacademy.com/',
  studentPortalGithub: 'https://djnastor.github.io/LAR-curriculumn/',
  dawSimulator: 'https://lukulu-daw-simulator.vercel.app/',
  recordingsLabel: 'https://lukulurecordings-6934.vercel.app/',
  beatport: 'https://www.beatport.com/label/lukulu-recordings/90528',
  traxsource: 'https://www.traxsource.com/label/53294/lukulu-recordings',
  email: 'lukulurecordings@gmail.com',
  phone: '+27 73 093 3554',
  phoneHref: 'tel:+27730933554',
  whatsappHref: 'https://wa.me/27730933554',
} as const;

export type DawKey = 'FL Studio' | 'Cubase' | 'Reason';

export type CourseModule = {
  code: string;
  track: DawKey | 'Music Business';
  title: string;
  level: string;
  duration: string;
  description: string;
  outcome: string;
  topics: string[];
};

export const ALL_COURSES: CourseModule[] = [
  {
    code: 'FL-01',
    track: 'FL Studio',
    title: 'FL Studio Foundations',
    level: 'Beginner',
    duration: '4 weeks',
    description: 'Learn the main FL Studio tools while building your first complete Afro House or electronic beat.',
    outcome: 'Finish and export one organised beat project.',
    topics: ['Interface and project setup', 'Channel Rack and drum patterns', 'Piano Roll basics', 'Simple song arrangement'],
  },
  {
    code: 'FL-02',
    track: 'FL Studio',
    title: 'Beat Architecture',
    level: 'Intermediate',
    duration: '6 weeks',
    description: 'Create stronger Afro House percussion, log/sub basslines, melodies and club-ready arrangements.',
    outcome: 'Build a three-beat portfolio in your chosen style.',
    topics: ['Groove and percussive swing', 'Sampling and sound choice', 'Bass and melody writing', 'Transitions and arrangement'],
  },
  {
    code: 'FL-03',
    track: 'FL Studio',
    title: 'Mixing Systems',
    level: 'Intermediate',
    duration: '6 weeks',
    description: 'Use a repeatable FL Studio mixing process to make clear, punchy, balanced tracks.',
    outcome: 'Deliver one feedback-ready mix and organised stems.',
    topics: ['Mixer routing and gain staging', 'EQ and compression', 'Vocal and instrument balance', 'Automation and mix checks'],
  },
  {
    code: 'FL-04',
    track: 'FL Studio',
    title: 'Mastering for Streaming',
    level: 'Advanced',
    duration: '4 weeks',
    description: 'Prepare clean, competitive masters for Spotify, Apple Music, Beatport and Traxsource.',
    outcome: 'Export a final master and platform-ready versions.',
    topics: ['Mix preparation', 'Tone and dynamics', 'Loudness and limiting', 'Quality control and exports'],
  },
  {
    code: 'CB-01',
    track: 'Cubase',
    title: 'Cubase Foundations',
    level: 'Beginner',
    duration: '5 weeks',
    description: 'Set up Cubase, record audio and MIDI, and complete a structured production from scratch.',
    outcome: 'Finish one recorded and arranged Cubase project.',
    topics: ['Audio and device setup', 'MIDI and instrument tracks', 'Audio recording and editing', 'Arrangement and export'],
  },
  {
    code: 'CB-02',
    track: 'Cubase',
    title: 'Music Production Workflow',
    level: 'Intermediate',
    duration: '6 weeks',
    description: 'Develop ideas faster with practical writing, chord pads, recording and editing systems.',
    outcome: 'Turn a short loop idea into a complete production.',
    topics: ['Project templates', 'Chord and melody tools', 'Comping and audio editing', 'Automation and track polish'],
  },
  {
    code: 'CB-03',
    track: 'Cubase',
    title: 'Vocal & Mix Production',
    level: 'Intermediate',
    duration: '6 weeks',
    description: 'Record, clean up, align and mix studio-quality vocals alongside electronic instrumentation.',
    outcome: 'Deliver a mixed vocal production and instrumental bounce.',
    topics: ['Vocal chain & tracking', 'Pitch and timing cleanup', 'Group bus processing', 'Master delivery'],
  },
  {
    code: 'CB-04',
    track: 'Cubase',
    title: 'Advanced Stem Mastering',
    level: 'Advanced',
    duration: '4 weeks',
    description: 'Finalise club and streaming masters inside Cubase using reference metering and stem control.',
    outcome: 'Deliver club premaster + streaming master versions.',
    topics: ['Stem balance diagnostics', 'Dynamic EQ & glue compression', 'True-peak limiting', 'ISRC & export prep'],
  },
  {
    code: 'RS-01',
    track: 'Reason',
    title: 'Reason Rack Foundations',
    level: 'Beginner',
    duration: '4 weeks',
    description: 'Master Reason’s virtual studio rack, drum sequencers, synthesisers and sequencer workflow.',
    outcome: 'Complete one arranged track using Reason Rack instruments.',
    topics: ['Rack signal flow & cabling', 'Redrum & Kong drum design', 'Subtractor & Thor synth basics', 'Sequencer arrangement'],
  },
  {
    code: 'R14-CERT',
    track: 'Reason',
    title: 'Reason Sound Design & Synthesis',
    level: 'Intermediate',
    duration: '6 weeks',
    description: 'Design custom Afro-Tech leads, atmospheric pads and percussive patches inside Reason 14.',
    outcome: 'Build a custom combinator patch bank and original demo track.',
    topics: ['Combinator macro design', 'CV modulation routing', 'SSL console mixing workflow', 'Exporting stems & patches'],
  },
  {
    code: 'MB-01',
    track: 'Music Business',
    title: 'Copyright, SAMRO & CAPASSO Rights',
    level: 'Beginner',
    duration: '3 weeks',
    description: 'Understand master vs publishing rights and how South African collection societies pay creators.',
    outcome: 'Complete your song split sheets and rights registration checklist.',
    topics: ['Composition vs master rights', 'SAMRO, CAPASSO & SAMPRA overview', 'Producer & vocalist split sheets', 'Protecting your demos'],
  },
  {
    code: 'MB-02',
    track: 'Music Business',
    title: 'Metadata & Release Organisation',
    level: 'Beginner',
    duration: '3 weeks',
    description: 'Organise ISRCs, artwork specs, WAV masters, credits and catalogue folders cleanly before release day.',
    outcome: 'Assemble a complete label-ready release package.',
    topics: ['ISRC & UPC fundamentals', 'Audio & cover artwork standards', ' stem archiving & naming conventions', 'Distributor delivery'],
  },
  {
    code: 'MB-03',
    track: 'Music Business',
    title: 'Independent Label & Release Strategy',
    level: 'Intermediate',
    duration: '4 weeks',
    description: 'Plan singles and EPs for Afro House & electronic outlets including Beatport, Traxsource and Spotify.',
    outcome: 'Create a 6-week release rollout and pitching calendar.',
    topics: ['Label pitching vs self-releasing', 'Beatport & Traxsource editorial timelines', 'EPK & DJ promo packs', 'Audience growth'],
  },
  {
    code: 'MB-04',
    track: 'Music Business',
    title: 'Sustainable Artist & Producer Career',
    level: 'All levels',
    duration: '4 weeks',
    description: 'Build multiple income streams across releases, bookings, sync licensing and studio services.',
    outcome: 'Draft a 12-month independent artist/producer operating plan.',
    topics: ['Booking & performance basics', 'Beat licensing & studio pricing', 'Contracts & red flags', 'Long-term catalogue value'],
  },
];

export const HERO_STEPS = [
  {
    num: '01',
    title: 'CHOOSE YOUR COURSE',
    text: 'Music Production & Business programs with approaches rooted in Afro House culture.',
  },
  {
    num: '02',
    title: 'STUDY REMOTELY',
    text: 'Learn around work and home. Access on any device with headphones and your software.',
  },
  {
    num: '03',
    title: 'PRACTICE AT YOUR CONVENIENCE',
    text: 'Revisit notes, check understanding, and master one subject at a time.',
  },
] as const;

export const HOW_IT_WORKS_CARDS = [
  {
    step: 'Step 01 · Enrolment',
    body: 'Choose your course and send a short application. We confirm your fees, access and next steps.',
  },
  {
    step: 'Step 02 · What You Need',
    body: 'An email address and internet access. Read notes on your phone; use a computer, headphones and your chosen software for production exercises.',
  },
  {
    step: 'Step 03 · Flexible Pace',
    body: 'Study remotely around work and home. Revisit notes, check your understanding and practise one subject at a time.',
  },
] as const;

export const MEMBERSHIP_PLANS = [
  {
    id: 'free',
    name: 'Free Starter',
    price: 'R0',
    period: 'forever',
    tagline: 'Explore the curriculum & browser sound tools',
    features: [
      'Introductory notes & curriculum preview',
      'Browser Sound Demo access',
      'Course & pathway guidance',
    ],
  },
  {
    id: 'plan_basic',
    name: 'Basic',
    price: 'R149',
    period: '/ month',
    tagline: 'For beginners building core foundations',
    features: [
      'All beginner Production & Business modules',
      'Downloadable PDF course booklets',
      'Interactive HTML lessons & module quizzes',
      'Student Hub access',
    ],
  },
  {
    id: 'plan_pro',
    name: 'Pro Academy',
    price: 'R349',
    period: '/ month',
    featured: true,
    tagline: 'For serious producers, artists & DJs',
    features: [
      'All 14 modules across every level',
      'FL Studio, Cubase, Reason & Music Business',
      'Structured practical assignments & mix feedback',
      'Demo submissions to Lukulu Recordings',
      'Discounted mastering at R100 / track',
    ],
  },
  {
    id: 'plan_vip',
    name: 'VIP Mentorship',
    price: 'R999',
    period: '/ month',
    tagline: 'Direct mentorship & label release pathway',
    features: [
      'Everything in Pro Academy',
      '1-on-1 producer & release mentorship',
      'Complimentary track mastering included',
      'Lukulu Recordings A&R release consideration',
    ],
  },
] as const;
