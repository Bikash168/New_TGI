type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24", "aria-hidden": true };

export const IconApply = (p: P) => (<svg {...base} {...p}><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></svg>);
export const IconPhone = (p: P) => (<svg {...base} {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>);
export const IconChat = (p: P) => (<svg {...base} {...p}><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z" /></svg>);
export const IconDownload = (p: P) => (<svg {...base} {...p}><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M5 21h14" /></svg>);
export const IconMessage = (p: P) => (<svg {...base} {...p}><path d="M4 4h16v12H5.2L4 17.2z" /></svg>);
export const IconLeft = (p: P) => (<svg {...base} strokeWidth={2.5} width={20} height={20} {...p}><path d="M15 6l-6 6 6 6" /></svg>);
export const IconRight = (p: P) => (<svg {...base} strokeWidth={2.5} width={20} height={20} {...p}><path d="M9 6l6 6-6 6" /></svg>);
export const IconMapPin = (p: P) => (<svg {...base} {...p}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>);
export const IconMail = (p: P) => (<svg {...base} {...p}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>);
export const IconGlobe = (p: P) => (<svg {...base} {...p}><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>);

export function IconSocial({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "Facebook":
      return <svg {...base} className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>;
    case "Instagram":
      return <svg {...base} className={className}><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>;
    case "YouTube":
      return <svg {...base} className={className}><rect x="2" y="5" width="20" height="14" rx="4" /><polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" /></svg>;
    case "LinkedIn":
      return <svg {...base} className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>;
    case "X":
      return <svg {...base} className={className}><path d="M4 4l16 16" /><path d="M20 4L4 20" /></svg>;
    default:
      return null;
  }
}

const recruiterBrands: Record<string, { bg: string; fg: string; abbr: string }> = {
  "TCS": { bg: "#0f2d52", fg: "#ffffff", abbr: "tcs" },
  "Infosys": { bg: "#007cc3", fg: "#ffffff", abbr: "Infy" },
  "Cognizant": { bg: "#0033a0", fg: "#ffffff", abbr: "CTS" },
  "Tech Mahindra": { bg: "#e31837", fg: "#ffffff", abbr: "TM" },
  "IBM": { bg: "#1f70c1", fg: "#ffffff", abbr: "IBM" },
  "Deloitte": { bg: "#111111", fg: "#86bc25", abbr: "D." },
  "HCL Tech": { bg: "#006bb6", fg: "#ffffff", abbr: "HCL" },
  "Virtusa": { bg: "#002b49", fg: "#00a9e0", abbr: "V" },
  "Axis Bank": { bg: "#97144d", fg: "#ffffff", abbr: "AXIS" },
  "Berger Paints": { bg: "#d71920", fg: "#ffed00", abbr: "BP" },
};

const recruiterImages: Record<string, string> = {
  "Berger Paints": "/berger-paints-logo.png",
  "TCS": "/tcs-logo.jpg",
  "Infosys": "/infosys-logo.png",
  "Cognizant": "/cognizant-logo.jpg",
  "Axis Bank": "/axis-bank-logo.png",
  "IBM": "/ibm-logo.png",
  "Tech Mahindra": "/tech-mahindra-logo.jpg",
  "Deloitte": "/deloitte-logo.png",
  "HCL Tech": "/hcl-logo.png",
  "Virtusa": "/virtusa-logo.webp",
  "ICICI Bank": "/icici-bank-logo.webp",
  "Bandhan Bank": "/bandhan-bank-logo.jpg",
  "HDFC Bank": "/hdfc-bank-logo.png",
  "Capgemini": "/capgemini-logo.png",
  "Accenture": "/accenture-logo.png",
};

export function RecruiterLogo({ name }: { name: string }) {
  const imageSrc = recruiterImages[name];
  if (imageSrc) {
    return (
      <span className="recruiter-logo">
        <img src={imageSrc} alt={name} className="recruiter-logo__img" />
      </span>
    );
  }
  const brand = recruiterBrands[name] ?? { bg: "#0b1f3a", fg: "#ffffff", abbr: name.slice(0, 2).toUpperCase() };
  return (
    <span className="recruiter-logo">
      <span className="recruiter-logo__badge" style={{ backgroundColor: brand.bg, color: brand.fg }} aria-hidden="true">
        {brand.abbr}
      </span>
      <span className="recruiter-logo__name">{name}</span>
    </span>
  );
}

export function SectionDivider({
  variant = "curve",
  from = "#ffffff",
  to = "#f6f8fb",
  accent = false,
}: {
  variant?: "curve" | "wave" | "tilt" | "zigzag";
  from?: string;
  to?: string;
  accent?: boolean;
}) {
  const paths: Record<string, string> = {
    curve: "M0,0 Q720,56 1440,0 L1440,56 L0,56 Z",
    wave: "M0,24 C360,56 720,-8 1080,28 C1260,46 1380,32 1440,20 L1440,56 L0,56 Z",
    tilt: "M0,48 L1440,0 L1440,56 L0,56 Z",
    zigzag: "M0,36 L180,10 L360,38 L540,12 L720,38 L900,12 L1080,38 L1260,10 L1440,36 L1440,56 L0,56 Z",
  };
  const strokePaths: Record<string, string> = {
    curve: "M0,0 Q720,56 1440,0",
    wave: "M0,24 C360,56 720,-8 1080,28 C1260,46 1380,32 1440,20",
    tilt: "M0,48 L1440,0",
    zigzag: "M0,36 L180,10 L360,38 L540,12 L720,38 L900,12 L1080,38 L1260,10 L1440,36",
  };
  return (
    <div className="divider" style={{ backgroundColor: from }} aria-hidden="true">
      <svg viewBox="0 0 1440 56" preserveAspectRatio="none">
        <path d={paths[variant]} fill={to} />
        {accent && <path d={strokePaths[variant]} fill="none" stroke="#f2a900" strokeWidth="3" />}
      </svg>
    </div>
  );
}
