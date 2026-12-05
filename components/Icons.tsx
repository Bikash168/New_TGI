type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24", "aria-hidden": true };

export const IconApply = (p: P) => (<svg {...base} {...p}><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></svg>);
export const IconPhone = (p: P) => (<svg {...base} {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>);
export const IconChat = (p: P) => (<svg {...base} {...p}><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z" /></svg>);
export const IconDownload = (p: P) => (<svg {...base} {...p}><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M5 21h14" /></svg>);
export const IconMessage = (p: P) => (<svg {...base} {...p}><path d="M4 4h16v12H5.2L4 17.2z" /></svg>);
export const IconLeft = (p: P) => (<svg {...base} strokeWidth={2.5} width={20} height={20} {...p}><path d="M15 6l-6 6 6 6" /></svg>);
export const IconRight = (p: P) => (<svg {...base} strokeWidth={2.5} width={20} height={20} {...p}><path d="M9 6l6 6-6 6" /></svg>);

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
