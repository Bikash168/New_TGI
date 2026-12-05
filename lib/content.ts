// All page content lives here. Edit this file to update numbers, programmes and copy.
// Values in [BRACKETS] are placeholders: replace them with official, verified figures before going live.

export const site = {
  name: "Trident Group of Institutions",
  tagline: "Bhubaneswar, Odisha · Since 1998",
  admissionYear: "2027–28",
  phoneDisplay: "+91 98611 91195",
  phoneHref: "tel:+919861191195",
  whatsappHref: "https://wa.me/919861191195",
  brochureHref: "https://trident.ac.in/wp-content/uploads/2026/09/Trident-Credentials.pdf",
  address: "Chandaka Industrial Estate, Infocity, Bhubaneswar, Odisha 751024",
};

export const tickerItems = [
  "Admissions open for 2027–28",
  "B.Tech · M.Tech · Diploma · MBA · MCA · BBA · BCA · B.Sc & M.Sc Biotech · MSW · MPH",
  "Scholarships on merit and entrance rank",
  `Call / WhatsApp ${site.phoneDisplay}`,
];

export const heroBadges = [
  { title: "NAAC", sub: "Accredited" },
  { title: "NBA", sub: "Accredited programmes" },
  { title: "AICTE", sub: "Approved" },
  { title: "SIRO", sub: "Recognised by DSIR" },
];

export const keyNumbers = [
  { value: "1998", label: "Year of establishment" },
  { value: "20,000+", label: "Students transformed" },
  { value: "5", label: "Institutes in Bhubaneswar" },
  { value: "35+", label: "UG, PG & diploma programmes" },
];

export const institutes = [
  {
    code: "TAT",
    name: "Trident Academy of Technology",
    programmes: "B.Tech (9 branches incl. CSE AI & ML, Data Science, VLSI), M.Tech, Integrated M.Tech, Diploma, MBA, MCA",
    url: "https://tat.ac.in",
  },
  {
    code: "TACT",
    name: "Trident Academy of Creative Technology",
    programmes: "MBA (HR, Finance, Marketing, Systems, International Business, Sustainability) and MCA",
    url: "https://tact.ac.in",
  },
  {
    code: "TAPS",
    name: "Trident Academy of Professional Studies",
    programmes: "BBA and BCA — undergraduate management and computer applications",
    url: "https://taps.ac.in",
  },
  {
    code: "TSBS",
    name: "Trident School of Biotech Sciences",
    programmes: "B.Sc (Hons) & M.Sc Biotechnology, Applied Microbiology, Bio-Informatics, Environmental Science, MSW, MPH",
    url: "https://tsbs.ac.in",
  },
];

export const placementStats = [
  { value: "₹ 24 LPA", label: "Highest package 2026" },
  { value: "₹ 5.4 LPA", label: "Average package 2026" },
  { value: "850+", label: "Offers made 2026" },
  { value: "180+", label: "Recruiters on campus 2026" },
];

// Confirm this list with the Training & Placement cell.
export const recruiters = [
  "TCS", "Infosys", "Cognizant", "Tech Mahindra", "IBM",
  "Deloitte", "HCL Tech", "Virtusa", "Axis Bank", "Berger Paints",
  "ICICI Bank", "Bandhan Bank", "HDFC Bank", "Capgemini", "Accenture",
];

export type Story = { name: string; programme: string; pkg: string; company: string; quote: string; photo?: string };

export const stories: Story[] = [
  {
    name: "Ananya Mohanty",
    programme: "B.Tech CSE, 2025",
    pkg: "₹ 12 LPA",
    company: "TCS",
    quote: "Weekly coding bootcamps and mock interviews at Trident gave me the confidence to crack my dream role.",
    photo: "/campus-coding.jpg",
  },
  {
    name: "Rohan Pattnaik",
    programme: "MBA (Finance), 2025",
    pkg: "₹ 9.5 LPA",
    company: "Axis Bank",
    quote: "Case-study workshops and corporate mentoring helped me transition smoothly from campus to banking.",
    photo: "/library-photo.jpg",
  },
  {
    name: "Subhamita Das",
    programme: "M.Sc Biotechnology, 2025",
    pkg: "₹ 7.2 LPA",
    company: "Berger Paints",
    quote: "Hands-on lab research and industry projects at TSBS prepared me for real-world R&D challenges.",
    photo: "/campus-biotech.jpg",
  },
  {
    name: "Aditya Nayak",
    programme: "B.Tech ECE, 2025",
    pkg: "₹ 10.8 LPA",
    company: "Infosys",
    quote: "From robotics clubs to placement cell training, Trident supported every step of my engineering journey.",
    photo: "/lab-photo.jpg",
  },
  {
    name: "Priyanka Behera",
    programme: "MCA, 2025",
    pkg: "₹ 8.4 LPA",
    company: "Cognizant",
    quote: "Supportive faculty and full-stack project labs made me industry-ready well before final placements.",
    photo: "/campus-event.jpg",
  },
];

export const collaborations = [
  { title: "Research MoUs", text: "Collaborations with BRIC-ILS, CSIR-IMMT, IIT and NIC for joint research, internships and student projects." },
  { title: "SIRO by DSIR", text: "Recognised as a Scientific & Industrial Research Organisation by the Department of Scientific & Industrial Research." },
  { title: "Innovation & start-ups", text: "An Institution's Innovation Council runs hackathons, expert talks and venture mentoring — plus an MBA in Innovation, Entrepreneurship & Venture Development." },
  { title: "Industry-ready curriculum", text: "Specialisations in AI & ML, Data Science, VLSI Design and Electric Vehicle Technology, built around current industry needs." },
];

export type Level = "ug" | "pg" | "int" | "dip";

export const levels: { key: Level; label: string }[] = [
  { key: "ug", label: "Undergraduate" },
  { key: "pg", label: "Postgraduate" },
  { key: "int", label: "Integrated" },
  { key: "dip", label: "Diploma" },
];

export const programmes: Record<Level, [string, string][]> = {
  ug: [
    ["B.Tech Computer Science & Engg.", "TAT"], ["B.Tech CSE (AI & ML)", "TAT"], ["B.Tech CSE (Data Science)", "TAT"],
    ["B.Tech Electronics (VLSI Design Technology)", "TAT"], ["B.Tech Electronics & Telecommunication", "TAT"],
    ["B.Tech Electrical & Electronics", "TAT"], ["B.Tech Mechanical", "TAT"], ["B.Tech Civil", "TAT"],
    ["B.Tech Biotechnology", "TAT"], ["BBA", "TAPS"], ["BCA", "TAPS"], ["B.Sc (Hons) Biotechnology", "TSBS"],
  ],
  pg: [
    ["M.Tech CSE", "TAT"], ["M.Tech CSE (AI & ML)", "TAT"], ["M.Tech Data Science", "TAT"],
    ["M.Tech Electronics (VLSI Design)", "TAT"], ["M.Tech Electronics & Telecom", "TAT"],
    ["M.Tech Electric Vehicle Technology", "TAT"], ["M.Tech Structural Engg.", "TAT"],
    ["M.Tech Industrial Safety Engg.", "TAT"], ["M.Tech Energy & Environmental Engg.", "TAT"],
    ["M.Tech Environmental Engg.", "TAT"], ["MBA", "TACT / TAT"], ["MBA IEV", "TAT"],
    ["MBA Environmental Management", "TAT"], ["MCA", "TACT / TAT"], ["M.Sc Biotechnology", "TSBS"],
    ["M.Sc Applied Microbiology", "TSBS"], ["M.Sc Bio-Informatics", "TSBS"], ["M.Sc Environmental Science", "TSBS"],
    ["MSW", "TSBS"], ["MPH", "TSBS"],
  ],
  int: [["Integrated M.Tech Biotechnology (5 yr)", "TAT"], ["Integrated M.Tech CSE (5 yr)", "TAT"]],
  dip: [["Diploma Civil", "TAT"], ["Diploma Electrical", "TAT"], ["Diploma Mechanical", "TAT"]],
};

// Options shown in the enquiry form's programme dropdown.
export const formProgrammes = [
  "B.Tech (TAT)", "M.Tech (TAT)", "Integrated M.Tech (TAT)", "Diploma (TAT)",
  "MBA (TACT / TAT)", "MCA (TACT / TAT)", "BBA (TAPS)", "BCA (TAPS)",
  "B.Sc / M.Sc Biotechnology (TSBS)", "MSW (TSBS)", "MPH (TSBS)",
];

export const formStates = ["Odisha", "Jharkhand", "West Bengal", "Bihar", "Chhattisgarh", "Andhra Pradesh", "Other"];

export const whyTrident = [
  { title: "City campus", text: "A ten-acre campus in Bhubaneswar’s IT corridor, surrounded by corporate offices." },
  { title: "Labs & computer centres", text: "Department laboratories and advanced computer centres for hands-on learning." },
  { title: "Innovation council", text: "Hackathons, idea competitions and start-up mentoring through the IIC." },
  { title: "Library & learning", text: "A well-stocked central library with digital resources." },
  { title: "Sports & culture", text: "Cricket field, recreation centres, food courts and a grand multipurpose hall." },
  { title: "Hostels", text: "[Hostel facilities for boys and girls — add details]" },
];

// Put photos in /public/images and set src, e.g. "/images/campus.jpg".
export const gallery: { label: string; src?: string }[] = [
  { label: "Campus photo", src: "/campus-photo.jpg" },
  { label: "Lab photo", src: "/lab-photo.jpg" },
  { label: "Library photo", src: "/library-photo.jpg" },
  { label: "Campus tour video", src: "/campus-event.jpg" },
  { label: "Campus transport", src: "/campus-buses.jpg" },
  { label: "Coding lab", src: "/campus-coding.jpg" },
  { label: "Biotech lab", src: "/campus-biotech.jpg" },
  { label: "Campus sports", src: "/campus-sports.jpg" },
  { label: "Campus gym", src: "/campus-gym.jpg" },
];

export const scholarships = [
  { title: "Academic performance", text: "[Scholarship slabs by Class 12 / graduation %]" },
  { title: "Entrance rank", text: "[OJEE / JEE Main rank-based waivers]" },
  { title: "Sports & special merit", text: "[Sports, NCC, cultural achievers]" },
  { title: "Financial aid", text: "Government post-matric scholarships and education-loan assistance." },
];

export const admissionSteps = [
  "Submit the enquiry form or call us",
  "Talk to an admission counsellor",
  "Choose programme & check eligibility (OJEE / merit as applicable)",
  "Submit documents & pay the admission fee",
  "Report to campus — bridge classes help late entrants catch up",
];

export const faqs = [
  { q: "Is Trident accredited?", a: "Yes. Trident is NAAC accredited, has NBA-accredited programmes and is recognised as a SIRO by DSIR. Programmes are approved by AICTE and affiliated to BPUT and Utkal University." },
  { q: "How do I get B.Tech admission at Trident?", a: "Admission follows OJEE counselling and the Government of Odisha / BPUT norms. Fill in the enquiry form and a counsellor will guide you through eligibility and seats." },
  { q: "Which programmes are offered?", a: "B.Tech, M.Tech, Integrated M.Tech, Diploma, MBA, MCA, BBA, BCA, B.Sc and M.Sc in Biotechnology and allied sciences, MSW and MPH across four institutes." },
  { q: "Are scholarships available?", a: "Yes — merit, entrance-rank and special-achievement scholarships, plus help with government scholarships and education loans. [Add slab details]" },
  { q: "Where is the campus?", a: site.address },
];

export const socials = [
  { label: "Facebook", href: "https://facebook.com/tgi.trident" },
  { label: "Instagram", href: "https://instagram.com/tgi.trident" },
  { label: "YouTube", href: "https://youtube.com/@trident_tgi" },
  { label: "LinkedIn", href: "https://linkedin.com/company/trident-group-of-institutions-tgi" },
  { label: "X", href: "https://x.com/Trident_tgi" },
];
