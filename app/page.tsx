import EnquiryForm from "@/components/EnquiryForm";
import ProgrammeTabs from "@/components/ProgrammeTabs";
import Stories from "@/components/Stories";
import Faq from "@/components/Faq";
import ScrollReveal from "@/components/ScrollReveal";
import { IconApply, IconChat, IconDownload, IconGlobe, IconMail, IconMapPin, IconMessage, IconPhone, IconSocial, RecruiterLogo, SectionDivider } from "@/components/Icons";
import {
  site, tickerItems, heroBadges, keyNumbers, institutes, placementStats, recruiters, collaborations,
  whyTrident, gallery, scholarships, admissionSteps, socials,
} from "@/lib/content";

export default function Home() {
  return (
    <>
      <header className="header">
        <div className="wrap header__bar">
          <a href="#top" className="brand" aria-label={site.name}>
            <img src="/trident-logo.png" alt={site.name} className="brand__logo" />
          </a>
          <div className="header__actions">
            <span className="chip"><img src="/naac-logo.png" alt="NAAC" className="chip__logo" />NAAC Accredited</span>
            <span className="chip"><img src="/nba-logo.png" alt="NBA" className="chip__logo" />NBA Accredited Programmes</span>
            <a href={site.phoneHref} className="btn btn--outline">Call Now</a>
            <a href="#apply" className="btn btn--amber">Apply Now</a>
          </div>
        </div>
        <div className="ticker">
          <div className="marquee">
            {[...tickerItems, ...tickerItems].map((t, i) => <span key={i} aria-hidden={i >= tickerItems.length}>{t}</span>)}
          </div>
        </div>
      </header>

      <main id="top">
        <ScrollReveal />
        <section className="hero">
          <div className="wrap hero__inner">
            <div className="hero__copy">
              <span className="hero__tag">ADMISSIONS OPEN {site.admissionYear}</span>
              <h1>Trident Admissions 2027 — Engineering, Management, Computer Applications, Biotech &amp; Social Sciences</h1>
              <p className="hero__lead">
                Five institutes, one campus community in Bhubaneswar. B.Tech, M.Tech, Diploma, MBA, MCA, BBA, BCA, B.Sc &amp; M.Sc
                Biotechnology, MSW and MPH — approved by AICTE, affiliated to BPUT and Utkal University.
              </p>
              <div className="badges">
                {heroBadges.map((b) => (
                  <div className="badge" key={b.title}>
                    <img src={`/${b.title.toLowerCase()}-logo.png`} alt={b.title} className="badge__logo" />
                    <strong>{b.title}</strong>
                    <span>{b.sub}</span>
                  </div>
                ))}
              </div>
              <div className="hero__links">
                <a href={site.whatsappHref} className="btn btn--ghost" target="_blank" rel="noopener">WhatsApp us</a>
                <a href={site.brochureHref} className="btn btn--ghost" target="_blank" rel="noopener">Download brochure</a>
              </div>
            </div>
            <div className="form-card" id="apply"><EnquiryForm /></div>
          </div>
        </section>

        <section className="numbers" aria-label="Key numbers">
          <div className="wrap numbers__grid">
            {keyNumbers.map((k) => <div key={k.label}><strong>{k.value}</strong><span>{k.label}</span></div>)}
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>Choose your institute</h2>
              <p>Each Trident institute focuses on one field, with its own faculty, labs and placement support.</p>
            </div>
            <div className="grid">
              {institutes.map((it) => (
                <a key={it.code} href={it.url} className="card inst" target="_blank" rel="noopener">
                  <div className="inst__head">
                    <img src={`/${it.code.toLowerCase()}-logo.png`} alt={it.name} className="inst__logo" />
                  </div>
                  <h3>{it.name}</h3>
                  <p>{it.programmes}</p>
                  <span className="inst__link">{it.url.replace("https://", "")} →</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <SectionDivider variant="curve" from="#ffffff" to="#f6f8fb" />
        <section className="section section--soft">
          <div className="wrap">
            <div className="section-head">
              <h2>Trident placement highlights</h2>
              <p>A dedicated Training &amp; Placement cell prepares students from the first year — aptitude, communication, coding and interview training, followed by campus drives.</p>
            </div>
            <div className="grid">
              {placementStats.map((s) => <div className="card stat" key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
            </div>
            <h3 className="subhead">Our recruiters</h3>
            <div className="logos">
              <div className="marquee">
                {[...recruiters, ...recruiters].map((r, i) => (
                  <span key={i} aria-hidden={i >= recruiters.length} className="logos__item">
                    <RecruiterLogo name={r} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <SectionDivider variant="wave" from="#f6f8fb" to="#ffffff" />
        <section className="section"><div className="wrap"><Stories /></div></section>

        <SectionDivider variant="tilt" from="#ffffff" to="#0b1f3a" accent />
        <section className="section section--dark">
          <div className="wrap">
            <div className="section-head">
              <h2>Industry &amp; research collaborations</h2>
              <p>Learning goes beyond the classroom through research partnerships, live projects and an active innovation council.</p>
            </div>
            <div className="grid">
              {collaborations.map((c) => <div className="card card--dark" key={c.title}><h3>{c.title}</h3><p>{c.text}</p></div>)}
            </div>
          </div>
        </section>

        <SectionDivider variant="wave" from="#0b1f3a" to="#ffffff" />
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>35+ programmes across five disciplines</h2>
              <p>Pick a level to see what you can study at Trident.</p>
            </div>
            <ProgrammeTabs />
          </div>
        </section>

        <SectionDivider variant="zigzag" from="#ffffff" to="#f6f8fb" />
        <section className="section section--soft">
          <div className="wrap">
            <div className="section-head"><h2>Life and learning at Trident</h2></div>
            <div className="grid">
              {whyTrident.map((w, i) => (
                <div className="card" key={w.title}>
                  <span className="why__num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{w.title}</h3><p>{w.text}</p>
                </div>
              ))}
            </div>
            <div className="gallery">
              <div className="gallery__track">
                {[...gallery, ...gallery].map((g, i) => (
                  <div className="gallery__item" key={i} aria-hidden={i >= gallery.length}>
                    {g.src ? <img src={g.src} alt={g.label} loading="lazy" /> : `[${g.label}]`}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <SectionDivider variant="curve" from="#f6f8fb" to="#ffffff" />
        <section className="section">
          <div className="wrap fees">
            <div className="fees__main">
              <div className="section-head">
                <h2>Fees, scholarships &amp; financial aid</h2>
                <p>Merit deserves support. Scholarships are awarded on board marks, entrance scores and special achievement.</p>
              </div>
              <div className="fees__grid">
                {scholarships.map((s) => <div className="card" key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>)}
              </div>
            </div>
            <div className="steps">
              <h3>How to get admission</h3>
              <ol>{admissionSteps.map((s) => <li key={s}>{s}</li>)}</ol>
              <a href="#apply" className="btn btn--amber">Apply Now</a>
            </div>
          </div>
        </section>

        <SectionDivider variant="tilt" from="#ffffff" to="#f6f8fb" />
        <section className="section section--soft">
          <div className="wrap faq">
            <div className="section-head"><h2>Frequently asked questions</h2></div>
            <Faq />
          </div>
        </section>

        <SectionDivider variant="curve" from="#f6f8fb" to="#f2a900" />
        <section className="cta">
          <div className="wrap cta__inner">
            <h2>Seats for {site.admissionYear} are filling. Talk to a counsellor today.</h2>
            <div className="cta__actions">
              <a href="#apply" className="btn btn--navy">Apply Now</a>
              <a href={site.phoneHref} className="btn btn--outline">{site.phoneDisplay}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__grid">
          <div className="footer__col footer__col--brand">
            <img src="/trident-logo-footer.png" alt={site.name} className="footer__logo" />
            <p className="footer__desc">
              Where Education Meets Excellence — Trident Group of Institutions empowers future professionals with quality education, innovation, and industry-ready skills.
            </p>
            <div className="footer__contact">
              <a href="https://contactus.tat.ac.in/" target="_blank" rel="noopener" className="footer__item">
                <IconMapPin />
                <span>F2/A, Chandaka Industrial Estate, In front of Infocity, Bhubaneswar, Odisha, Pin: 751024, India</span>
              </a>
              <a href={site.phoneHref} className="footer__item">
                <IconPhone />
                <span>+91 98611 91195</span>
              </a>
              <a href="mailto:info@trident.ac.in" className="footer__item">
                <IconMail />
                <span>info@trident.ac.in</span>
              </a>
            </div>
          </div>
          <div className="footer__col">
            <strong>Our institutes</strong>
            {institutes.map((i) => (
              <a key={i.code} href={i.url} target="_blank" rel="noopener" className="footer__item">
                <IconGlobe />
                <span>{i.name} ({i.code})</span>
              </a>
            ))}
          </div>
          <div className="footer__col">
            <strong>Follow us</strong>
            <div className="footer__socials">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label} title={s.label} className="footer__social">
                  <IconSocial name={s.label} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="wrap footer__legal">
          © {new Date().getFullYear()} {site.name}. Approved by AICTE · Affiliated to BPUT &amp; Utkal University · Govt. of Odisha.
        </div>
      </footer>

      <nav className="actionbar" aria-label="Quick actions">
        <a href="#apply" className="actionbar__primary"><IconApply />Apply Now</a>
        <a href={site.phoneHref}><IconPhone />Call Us</a>
        <a href={site.whatsappHref} target="_blank" rel="noopener"><IconChat />WhatsApp</a>
        <a href={site.brochureHref} target="_blank" rel="noopener"><IconDownload />Brochure</a>
        <a href="#apply"><IconMessage />Enquire</a>
      </nav>
    </>
  );
}
