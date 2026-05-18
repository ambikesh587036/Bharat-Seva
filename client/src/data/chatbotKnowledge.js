export const chatbotFaqs = [
  'How do I apply for government scholarships?',
  'Best portals for internships?',
  'UPSC vs SSC – where to start?',
  'Documents needed for NSP?',
  'Free online courses for students?',
]

const responses = [
  {
    keys: ['scholarship', 'nsp', 'national scholarship'],
    reply:
      'Apply via the National Scholarship Portal (scholarships.gov.in). Register with Aadhaar, complete your profile, and choose schemes matching your category and course. Deadlines vary by state—check NSP regularly.',
  },
  {
    keys: ['private scholarship', 'buddy4study', 'vidyasaarathi'],
    reply:
      'Trusted private aggregators include Buddy4Study, Vidyasaarathi, CollegeDekho, and Leverage Edu. Each listing has its own eligibility—always verify on the official provider site before sharing documents.',
  },
  {
    keys: ['internship', 'intern'],
    reply:
      'Try Internshala, LinkedIn, and company career pages. Build a strong resume, keep DigiLocker certificates ready, and apply early in your semester break.',
  },
  {
    keys: ['resume', 'cv'],
    reply:
      'Use clear sections: education, skills, projects, internships. Keep it one page for students. Canva, Overleaf, and Naukri resume builders are popular starting points.',
  },
  {
    keys: ['coding', 'dsa', 'practice'],
    reply:
      'Practice on HackerRank, LeetCode, or CodeChef. Start with basics, then solve topic-wise problems. Consistency matters more than platform choice.',
  },
  {
    keys: ['upsc', 'civil services'],
    reply:
      'Official portal: upsc.gov.in. Begin with NCERT basics, follow the syllabus, and read Employment News for notifications. Preparation is long-term—plan 12–24 months.',
  },
  {
    keys: ['ssc', 'staff selection'],
    reply:
      'Official portal: ssc.nic.in. SSC conducts CGL, CHSL, MTS and more. Check eligibility (age, education) per notification and apply only on the official site.',
  },
  {
    keys: ['railway', 'rrb'],
    reply:
      'Railway jobs are notified by RRB zones on indianrailways.gov.in and employmentnews.gov.in. Beware of fake sites—never pay unofficial “agents”.',
  },
  {
    keys: ['exam', 'competitive'],
    reply:
      'For exams: UPSC (upsc.gov.in), SSC (ssc.nic.in), banking (ibps.in), and state PSC sites. Use free resources: SWAYAM, NPTEL, and library materials.',
  },
  {
    keys: ['digilocker', 'document', 'certificate'],
    reply:
      'DigiLocker (digilocker.gov.in) stores government-issued documents. Link Aadhaar, fetch marksheets, and use shared links when applying for scholarships or jobs.',
  },
  {
    keys: ['swayam', 'nptel', 'course', 'free course'],
    reply:
      'SWAYAM (swayam.gov.in) and NPTEL (nptel.ac.in) offer free courses from IITs and universities. Many include certificates—great for skills and your resume.',
  },
  {
    keys: ['career', 'guidance', 'what should i'],
    reply:
      'Explore interests via internships and online courses. For government careers, track UPSC/SSC/Railway notifications. For private sector, build projects and network on LinkedIn.',
  },
  {
    keys: ['engineering', 'btech', 'gate'],
    reply:
      'Engineering students: check AICTE schemes, GATE for M.Tech, and campus placements. NPTEL helps strengthen core subjects alongside your degree.',
  },
  {
    keys: ['hello', 'hi', 'help'],
    reply:
      'Hello! I’m Bharat Seva Student Assistant. Ask me about scholarships, careers, internships, exams, or government student portals.',
  },
]

export function getChatbotReply(message) {
  const q = message.trim().toLowerCase()
  if (!q) return 'Type a question or tap a suggestion below.'

  for (const item of responses) {
    if (item.keys.some((k) => q.includes(k))) return item.reply
  }

  return 'I can help with scholarships (NSP, private), internships, resume tips, UPSC/SSC/Railway portals, SWAYAM/NPTEL courses, and DigiLocker. Try rephrasing or pick a FAQ below.'
}
