import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "../site.css";

const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const api = (path) => `${API_BASE}${path}`;

const labels = {
  ne: {
    home: "गृहपृष्ठ",
    about: "हाम्रो परिचय",
    vision: "हाम्रो दृष्टि",
    mission: "हाम्रो ध्येय",
    chair: "अध्यक्षको सन्देश",
    board: "सञ्चालक समिति",
    management: "व्यवस्थापन टोली",
    committees: "समिति तथा उपसमिति",
    branches: "शाखा तथा सेवा केन्द्र",
    services: "हाम्रा सेवाहरू",
    savings: "बचत तथा निक्षेप",
    loans: "कर्जा योजना",
    remittance: "रेमिट्यान्स",
    insurance: "बीमा तथा सुरक्षा",
    news: "समाचार तथा सूचना",
    publications: "वित्तीय प्रतिवेदन",
    downloads: "डाउनलोड",
    gallery: "ग्यालरी",
    careers: "करियर",
    csr: "सामाजिक उत्तरदायित्व",
    contact: "सम्पर्क",
  },
  en: {
    home: "Home",
    about: "About us",
    vision: "Our Vision",
    mission: "Our Mission",
    chair: "Chairperson message",
    board: "Board of directors",
    management: "Management team",
    committees: "Committees",
    branches: "Branches & service centres",
    services: "Services",
    savings: "Savings schemes",
    loans: "Loan schemes",
    remittance: "Remittance",
    insurance: "Insurance",
    news: "News & notices",
    publications: "Financial reports",
    downloads: "Downloads",
    gallery: "Gallery",
    careers: "Careers",
    csr: "Community & CSR",
    contact: "Contact us",
  },
};
const pageIntro = {
  about: [
    "सदस्यको विश्वासबाट सुरु भएको समुदायमा आधारित सहकारी।",
    "A community cooperative built on member trust.",
  ],
  vision: [
    "पल्लवीको दीर्घकालीन दृष्टि र संस्थागत दिशा।",
    "Pallabi's long-term vision and institutional direction.",
  ],
  mission: [
    "सदस्य र समुदायका लागि हाम्रो ध्येय र कार्यदिशा।",
    "Our mission and working direction for members and the community.",
  ],
  chair: [
    "सहकार्य, पारदर्शिता र सदस्य समृद्धिप्रतिको प्रतिबद्धता।",
    "Our commitment to cooperation, transparency and member prosperity.",
  ],
  board: [
    "सदस्यले निर्वाचित गरेको सञ्चालक नेतृत्व।",
    "The board leadership elected by members.",
  ],
  management: [
    "संस्थाको दैनिक सेवा सञ्चालन गर्ने व्यवस्थापन टोली।",
    "The management team responsible for daily operations.",
  ],
  committees: [
    "सहकारीका समिति, जिम्मेवारी र सदस्यहरू।",
    "Cooperative committees and their members.",
  ],
  branches: [
    "देवदहभरिका सेवा स्थान र तिनका टोली।",
    "Our service locations and teams across Devdaha.",
  ],
  services: [
    "सदस्यको बचत, कर्जा र दैनिक वित्तीय आवश्यकताका सेवाहरू।",
    "Savings, credit and everyday financial services.",
  ],
  savings: [
    "उपलब्ध बचत विकल्पबारे नजिकको शाखामा बुझ्नुहोस्।",
    "Ask a nearby branch about current savings options.",
  ],
  loans: [
    "सदस्यको आवश्यकता र योग्यताअनुसार जिम्मेवार कर्जा सेवा।",
    "Responsible credit for eligible member needs.",
  ],
  remittance: [
    "बिल भुक्तानी, रेमिट्यान्स र मोबाइल सुविधा।",
    "Bill payment, remittance and mobile services.",
  ],
  insurance: [
    "सदस्यका लागि उपलब्ध सुरक्षा तथा बीमा सहयोग।",
    "Member protection and insurance support.",
  ],
  news: [
    "सहकारीका ताजा सूचना, गतिविधि र घोषणा।",
    "Latest notices, activities and announcements.",
  ],
  publications: [
    "आवधिक प्रतिवेदन खोज्नुहोस् र PDF हेर्नुहोस्।",
    "Search and view periodic reports.",
  ],
  downloads: [
    "फाराम, सूचना र अन्य सामग्री खोजेर डाउनलोड गर्नुहोस्।",
    "Find and download forms, notices and other materials.",
  ],
  gallery: [
    "सहकारीका कार्यक्रम र सामुदायिक गतिविधिका तस्बिर।",
    "Photos from cooperative and community activities.",
  ],
  careers: [
    "रिक्त पद, योग्यता, आवश्यक कागजात र आवेदन जानकारी।",
    "Vacancies, eligibility and application information.",
  ],
  csr: [
    "समुदायसँगको सहकार्यमा भएका काम र कार्यक्रम।",
    "Community programmes and cooperative contributions.",
  ],
  contact: [
    "हामीसँग सम्पर्क गर्नुहोस् वा नजिकको शाखा भेट्नुहोस्।",
    "Contact us or visit your nearest branch.",
  ],
};
const cleanNepali = (value) =>
  String(value || "")
    .replace(/\u093e\u0947/g, "\u094b")
    .replace(/\u093e\u0948/g, "\u094c");
const L = (ne, en, lang) =>
  lang === "ne" ? cleanNepali(ne || en) : en || ne || "";
const serviceGroup = (item) => {
  if (["general", "savings", "loans", "remittance", "insurance"].includes(item.group)) return item.group;
  const title = `${item.titleNe || ""} ${item.titleEn || ""}`;
  if (/loan|credit|कर्जा|ऋण/i.test(title)) return "loans";
  if (/saving|deposit|बचत|निक्षेप/i.test(title)) return "savings";
  if (/remit|digital|रेमिट|डिजिटल/i.test(title)) return "remittance";
  if (/insurance|protect|बीमा|सुरक्षा/i.test(title)) return "insurance";
  return "general";
};
const isCloudinaryRawFile = (value) => {
  try {
    const url = new URL(value);
    return url.origin === "https://res.cloudinary.com" && /^\/[^/]+\/raw\/upload\//.test(url.pathname) && !url.username && !url.password;
  } catch {
    return false;
  }
};
const A = ({ to, children, ...props }) => (
  <a href={to} {...props}>
    {children}
  </a>
);
function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("pallabi-language") === "en" ? "en" : "ne";
    } catch {
      return "ne";
    }
  }),
    [data, setData] = useState(null),
    [menu, setMenu] = useState(false),
    [query, setQuery] = useState(""),
    [popupOpen, setPopupOpen] = useState(true),
    [popupIndex, setPopupIndex] = useState(0),
    [bannerIndex, setBannerIndex] = useState(0),
    [selectedNotice, setSelectedNotice] = useState(null);
  const path = window.location.pathname,
    slug = path.startsWith("/pages/")
      ? decodeURIComponent(path.split("/")[2] || "about")
      : "home",
    serviceId = slug === "services" ? decodeURIComponent(path.split("/")[3] || "") : "";
  useEffect(() => {
    fetch(api("/api/content"), { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then(setData)
      .catch(() => {});
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.body.classList.toggle("ne", lang === "ne");
    try {
      localStorage.setItem("pallabi-language", lang);
    } catch {
      // The language still works for this page if storage is unavailable.
    }
  }, [lang]);
  useEffect(() => {
    const title = labels[lang][slug] || "Pallabi Cooperative";
    document.title = `${title} | Pallabi Cooperative`;
  }, [lang, slug]);
  const c = data || {},
    hp = c.homepage || {},
    settings = c.settings || {},
    t = labels[lang];
  const activePopups = (c.popups || [])
    .filter((item) => item.active === true || item.active === "true")
    .sort((a, b) => Number(b.priority || 0) - Number(a.priority || 0));
  const displayedPopups = (c.popupMode || "multiple") === "single"
    ? activePopups.slice(0, 1)
    : activePopups;
  const currentPopup = displayedPopups.length
    ? displayedPopups[Math.min(popupIndex, displayedPopups.length - 1)]
    : null;
  const activeBanners = (c.banners || [])
    .filter(
      (item) => item.image && (item.active === true || item.active === "true"),
    )
    .sort((a, b) => Number(b.priority || 0) - Number(a.priority || 0));
  const banners = (c.bannerMode || "single") === "multiple" && activeBanners.length
    ? activeBanners
    : hp.bannerImage
      ? [{ image: hp.bannerImage }]
      : activeBanners.slice(0, 1);
  const currentBanner = banners.length
    ? banners[Math.min(bannerIndex, banners.length - 1)]
    : null;
  useEffect(() => {
    if (banners.length < 2) return;
    const timer = setInterval(
      () => setBannerIndex((index) => (index + 1) % banners.length),
      5500,
    );
    return () => clearInterval(timer);
  }, [banners.length]);
  useEffect(() => {
    if (!selectedNotice) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedNotice(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedNotice]);
  const serviceEntries = (c.services || []).map((item, index) => ({
    item, id: String(item.id || `service-${index + 1}`),
  }));
  const selectedService = serviceId ? serviceEntries.find((entry) => entry.id === serviceId)?.item : null;
  const serviceSet = slug === "services" ? serviceEntries
    : serviceEntries.filter(({ item }) => serviceGroup(item) === slug);
  const chairPerson = (c.board || []).find((person) => {
    const role = `${person.roleNe || ""} ${person.roleEn || ""}`;
    return !/vice|deputy|उपाध्यक्ष/i.test(role) && /अध्यक्ष|chairperson|chairman|chairwoman|president/i.test(role);
  });
  const chairPhoto = hp.chairPhoto || chairPerson?.photo;
  const sectionTitle = (eyebrow, title, desc, href) => (
    <div className="sectionhead">
      <div>
        <div className="eyebrow" style={{ color: "var(--green)" }}>
          {eyebrow}
        </div>
        <h2>{title}</h2>
      </div>
      {desc && <p>{desc}</p>}
      {href && (
        <A className="textlink" to={href}>
          सबै हेर्नुहोस् →
        </A>
      )}
    </div>
  );
  const serviceCards = (items) => (
    <div className="grid3">
      {items.map((x, i) => (
        <article className="service" key={i}>
          <div className="symbol">{x.icon || "✦"}</div>
          <h3>{L(x.titleNe, x.titleEn, lang)}</h3>
          <p>{L(x.descriptionNe, x.descriptionEn, lang)}</p>
        </article>
      ))}
    </div>
  );
  const serviceCategoryCards = (entries) => entries.length ? (
    <div className="grid3 service-categories">
      {entries.map(({ item, id }) => (
        <A className="service service-link" to={`/pages/services/${encodeURIComponent(id)}`} key={id}>
          {item.image && <img className="service-cover" src={item.image} alt="" />}
          {item.logo ? <img className="service-logo" src={item.logo} alt="" /> : <div className="symbol">{item.icon || "✦"}</div>}
          <h3>{L(item.titleNe, item.titleEn, lang)}</h3>
          <p>{L(item.descriptionNe, item.descriptionEn, lang)}</p>
          <span className="service-more">{lang === "ne" ? "विवरण हेर्नुहोस् →" : "View services →"}</span>
        </A>
      ))}
    </div>
  ) : <p className="empty-message">{lang === "ne" ? "सेवाको विवरण चाँडै थपिनेछ।" : "Service details will be added soon."}</p>;
  const serviceProducts = (items) => items.length ? (
    <div className="grid3 service-products">
      {items.map((item, index) => (
        <article className="service product-card" key={index}>
          {item.image && <img className="service-cover" src={item.image} alt={L(item.titleNe, item.titleEn, lang)} />}
          {item.logo && <img className="service-logo" src={item.logo} alt="" />}
          <h3>{L(item.titleNe, item.titleEn, lang)}</h3>
          <p>{L(item.descriptionNe, item.descriptionEn, lang)}</p>
        </article>
      ))}
    </div>
  ) : <p className="empty-message">{lang === "ne" ? "थप योजनाको विवरण चाँडै थपिनेछ।" : "More details will be added soon."}</p>;
  const downloadMaterials = (items) => {
    const filtered = items
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => !query || JSON.stringify(item).toLowerCase().includes(query.toLowerCase()));
    return (
      <>
        <label className="page-search">
          <span>{lang === "ne" ? "सामग्री खोज्नुहोस्" : "Search materials"}</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={lang === "ne" ? "खोज्नुहोस्…" : "Search…"} />
        </label>
        <div className="grid3">
          {filtered.map(({ item, index }) => (
            <article className="service download-card" key={index}>
              <div className="symbol">↓</div>
              <h3>{L(item.titleNe, item.titleEn, lang)}</h3>
              <p>{L(item.descriptionNe, item.descriptionEn, lang)}</p>
              {item.url && <a className="pill" href={isCloudinaryRawFile(item.url) ? api(`/api/downloads/${index}`) : item.url} download={item.fileName || ""} target={isCloudinaryRawFile(item.url) ? undefined : "_blank"} rel="noreferrer">{lang === "ne" ? "डाउनलोड गर्नुहोस्" : "Download file"}</a>}
            </article>
          ))}
        </div>
        {!filtered.length && <p className="empty-message">{lang === "ne" ? "डाउनलोड सामग्री भेटिएन।" : "No download materials found."}</p>}
      </>
    );
  };
  const peopleCards = (items) =>
    items.length ? (
      <div className="boardrow">
        {items.map((x, i) => (
          <article className="person" key={i}>
            {x.photo ? (
              <img src={x.photo} alt={x.nameEn || ""} />
            ) : (
              <div className="person-mark">✦</div>
            )}
            <div>
              <small>{L(x.roleNe, x.roleEn, lang)}</small>
              <b>{L(x.nameNe, x.nameEn, lang)}</b>
              {lang === "ne" && x.nameEn && <span>{x.nameEn}</span>}
            </div>
          </article>
        ))}
      </div>
    ) : (
      <p className="empty-message">
        {lang === "ne" ? "विवरण चाँडै थपिनेछ।" : "Details will be added soon."}
      </p>
    );
  const peopleTree = (items) =>
    items.length ? (
      <div className="people-tree">
        {items.map((x, i) => (
          <article className="tree-person" key={i}>
            {x.photo ? (
              <img src={x.photo} alt={x.nameEn || x.nameNe || ""} />
            ) : (
              <div className="tree-person-mark">✦</div>
            )}
            <small>{L(x.roleNe, x.roleEn, lang)}</small>
            <b>{L(x.nameNe, x.nameEn, lang)}</b>
            {lang === "ne" && x.nameEn && <span>{x.nameEn}</span>}
            {x.branch && <em>{x.branch}</em>}
          </article>
        ))}
      </div>
    ) : (
      <p className="empty-message">
        {lang === "ne" ? "विवरण चाँडै थपिनेछ।" : "Details will be added soon."}
      </p>
    );
  const branchCards = (items) => (
    <div className="branch-grid">
      {items.map((x, i) => (
        <article className="branch" key={i}>
          <span className="branchno">
            {String(i + 1).padStart(2, "0")} · {x.type || "BRANCH"}
          </span>
          <h3>{L(x.nameNe, x.nameEn, lang)}</h3>
          <p>{L(x.addressNe, x.addressEn, lang)}</p>
          {(x.inchargeNe || x.inchargeEn) && (
            <div className="branch-incharge">
              <small>
                {lang === "ne" ? "शाखा / सेवा केन्द्र इन्चार्ज" : "Branch / service centre in-charge"}
              </small>
              <b>{L(x.inchargeNe, x.inchargeEn, lang)}</b>
              {x.inchargePhone && (
                <a href={`tel:${x.inchargePhone}`}>☎ {x.inchargePhone}</a>
              )}
            </div>
          )}
          {(x.phone || x.mobile) && (
            <a href={`tel:${x.phone || x.mobile}`}>☎ {x.phone || x.mobile}</a>
          )}
          {x.map && (
            <a target="_blank" rel="noreferrer" href={x.map}>
              {lang === "ne" ? "नक्सामा हेर्नुहोस् ↗" : "Get directions ↗"}
            </a>
          )}
        </article>
      ))}
    </div>
  );
  const notices = (items, docs = false) => (
    <>
      {docs && (
        <label className="page-search">
          <span>{lang === "ne" ? "प्रतिवेदन खोज्नुहोस्" : "Search reports"}</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === "ne" ? "खोज्नुहोस्…" : "Search…"}
          />
        </label>
      )}
      <div className={docs ? "grid3" : "notice-list"}>
        {items
          .map((x, index) => ({ x, index }))
          .filter(
            ({ x }) =>
              !query ||
              JSON.stringify(x).toLowerCase().includes(query.toLowerCase()),
          )
          .map(({ x, index }) => (
            <article
              className={
                docs
                  ? "service download-card"
                  : `notice ${x.image ? "has-image" : ""}`
              }
              key={index}
            >
              {docs ? (
                <>
                  <div className="symbol">PDF</div>
                  <h3>{L(x.titleNe, x.titleEn, lang)}</h3>
                  <p>{x.period || x.date || ""}</p>
                  <p>{L(x.summaryNe, x.summaryEn, lang)}</p>
                  {(x.url || x.pdf) && (
                    <a
                      className="pill"
                      href={isCloudinaryRawFile(x.url || x.pdf) || /^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\//.test(x.url || x.pdf) ? api(`/api/reports/${index}`) : (x.url || x.pdf)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {lang === "ne" ? "PDF हेर्नुहोस् ↗" : "View PDF ↗"}
                    </a>
                  )}
                </>
              ) : (
                <>
                  <div className="datebox">
                    <b>{(x.date || "").slice(-2) || "•"}</b>
                    <small>{(x.date || "").slice(5, 7) || "NEWS"}</small>
                  </div>
                  {x.image && (
                    <button
                      className="notice-media"
                      onClick={() => setSelectedNotice(x)}
                      aria-label={L(x.titleNe, x.titleEn, lang)}
                    >
                      <img className="notice-thumb" src={x.image} alt="" />
                    </button>
                  )}
                  <div>
                    <h3>
                      <button
                        className="notice-open"
                        onClick={() => setSelectedNotice(x)}
                      >
                        {L(x.titleNe, x.titleEn, lang)}
                      </button>
                    </h3>
                    <p>{L(x.summaryNe, x.summaryEn, lang)}</p>
                  </div>
                  <div className="notice-actions">
                    {x.pdf && (
                      <a href={x.pdf} target="_blank" rel="noreferrer">
                        PDF
                      </a>
                    )}
                    {(x.detailsUrl || x.url) && (
                      <a
                        href={x.detailsUrl || x.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {lang === "ne" ? "विवरण" : "DETAILS"}
                      </a>
                    )}
                  </div>
                </>
              )}
            </article>
          ))}
        {!items.length && (
          <p className="empty-message">
            {lang === "ne"
              ? "अहिलेसम्म सामग्री प्रकाशित गरिएको छैन।"
              : "No content has been published yet."}
          </p>
        )}
      </div>
    </>
  );
  function inner() {
    if (!pageIntro[slug]) {
      const custom = (c.pages || []).find((x) => x.slug === slug);
      if (custom)
        return (
          <section className="section white">
            <div className="wrap">
              <h1>{L(custom.titleNe, custom.titleEn, lang)}</h1>
              <p className="page-copy">
                {L(custom.bodyNe, custom.bodyEn, lang)}
              </p>
            </div>
          </section>
        );
      return (
        <section className="section white">
          <div className="wrap">
            <h1>{lang === "ne" ? "पेज भेटिएन" : "Page not found"}</h1>
            <A className="pill" to="/">
              {t.home}
            </A>
          </div>
        </section>
      );
    }
    const [ne, en] = pageIntro[slug];
    let content = null;
    if (slug === "about")
      content = (
        <div className="about-detail">
          <section className="about-story-block">
            <div>
              <div className="eyebrow">{lang === "ne" ? "हाम्रो यात्रा" : "OUR JOURNEY"}</div>
              <h2>{lang === "ne" ? "समुदायको विश्वासबाट बनेको संस्था" : "Built through community trust"}</h2>
            </div>
            <p className="page-copy">{L(hp.aboutNe, hp.aboutEn, lang)}</p>
          </section>
          <div className="about-facts">
            <article><strong>२०६०</strong><span>{lang === "ne" ? "नवदुर्गा बचत समूहको सुरुआत" : "Nava Durga Savings Group began"}</span></article>
            <article><strong>२३</strong><span>{lang === "ne" ? "संस्थापक सदस्य" : "Founding members"}</span></article>
            <article><strong>२०६८</strong><span>{lang === "ne" ? "पल्लवी सहकारीको औपचारिक दर्ता" : "Pallabi formally registered"}</span></article>
          </div>
          <h2 className="inner-heading">{lang === "ne" ? "हामी किन काम गर्छौं" : "What guides our work"}</h2>
          <div className="purpose-grid">
            {[
              ["◉", lang === "ne" ? "सदस्य केन्द्रित सेवा" : "Member-first service", lang === "ne" ? "सदस्यको आवश्यकता सुनेर सहज, जिम्मेवार र सम्मानजनक वित्तीय सेवा प्रदान गर्ने।" : "Deliver accessible, responsible and respectful financial services shaped by member needs."],
              ["◇", lang === "ne" ? "पारदर्शिता र विश्वास" : "Transparency and trust", lang === "ne" ? "स्पष्ट प्रक्रिया, उत्तरदायी नेतृत्व र सुरक्षित वित्तीय अभ्यासमार्फत दीर्घकालीन विश्वास निर्माण गर्ने।" : "Build lasting trust through clear processes, accountable leadership and safe financial practice."],
              ["✦", lang === "ne" ? "समुदायको उन्नति" : "Community progress", lang === "ne" ? "बचत, कर्जा, शिक्षा र स्थानीय पहलमार्फत परिवार तथा समुदायको दिगो विकासमा योगदान गर्ने।" : "Support sustainable family and community progress through savings, credit, education and local initiatives."],
            ].map(([icon, title, text]) => <article className="purpose-card" key={title}><i>{icon}</i><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      );
    else if (slug === "vision" || slug === "mission") {
      const item = c[slug] || {};
      const fallback =
        slug === "vision"
          ? [
              "प्रविधिमैत्री, सहज र प्रभावकारी सेवा दिने उत्कृष्ट सहकारी संस्था बन्ने।",
              "To be an excellent cooperative delivering accessible, technology-friendly and effective services.",
            ]
          : [
              "उद्यमशीलता र दिगो व्यवसाय प्रवर्द्धनमार्फत समुदायमा आधारित सहकारीलाई सुदृढ गर्ने।",
              "To strengthen a community-based cooperative through enterprise and sustainable business promotion.",
            ];
      content = (
        <article className="vision-mission-page">
          {item.bannerImage && (
            <img
              src={item.bannerImage}
              alt={L(item.titleNe, item.titleEn, lang)}
            />
          )}
          <div>
            <div className="eyebrow">
              {slug === "vision" ? t.vision : t.mission}
            </div>
            <h2>
              {L(
                item.titleNe ||
                  (slug === "vision" ? "हाम्रो दृष्टि" : "हाम्रो ध्येय"),
                item.titleEn ||
                  (slug === "vision" ? "Our Vision" : "Our Mission"),
                lang,
              )}
            </h2>
            <p className="page-copy">
              {L(item.bodyNe || fallback[0], item.bodyEn || fallback[1], lang)}
            </p>
            <div className="direction-grid">
              {(slug === "vision"
                ? [
                    [lang === "ne" ? "प्रविधिमैत्री पहुँच" : "Digital access", lang === "ne" ? "सदस्यले सजिलै बुझ्ने र प्रयोग गर्न सक्ने आधुनिक सेवा प्रणाली विकास गर्ने।" : "Develop modern services that members can easily understand and use."],
                    [lang === "ne" ? "विश्वसनीय संस्था" : "Trusted institution", lang === "ne" ? "पारदर्शिता, सुशासन र सुरक्षित अभ्यासमा आधारित नमुना सहकारी बन्ने।" : "Become a model cooperative grounded in transparency, governance and safe practice."],
                    [lang === "ne" ? "समावेशी समृद्धि" : "Inclusive prosperity", lang === "ne" ? "महिला, युवा, उद्यमी र सबै सदस्यलाई अवसरसँग जोड्दै साझा समृद्धि अघि बढाउने।" : "Connect women, youth, entrepreneurs and every member with opportunities for shared prosperity."],
                  ]
                : [
                    [lang === "ne" ? "बचत र वित्तीय अनुशासन" : "Savings discipline", lang === "ne" ? "नियमित बचत, वित्तीय साक्षरता र जिम्मेवार आर्थिक व्यवहारलाई प्रोत्साहन गर्ने।" : "Encourage regular savings, financial literacy and responsible financial habits."],
                    [lang === "ne" ? "उद्यम र रोजगारी" : "Enterprise and livelihoods", lang === "ne" ? "उत्पादनशील कर्जा, परामर्श र सहकार्यबाट स्थानीय उद्यम तथा रोजगारीलाई सहयोग गर्ने।" : "Support local enterprise and livelihoods through productive credit, guidance and cooperation."],
                    [lang === "ne" ? "गुणस्तरीय सदस्य सेवा" : "Quality member service", lang === "ne" ? "छिटो, सहज, निष्पक्ष र प्रविधिसहितको सेवा प्रत्येक सदस्यसम्म पुर्‍याउने।" : "Provide every member with prompt, accessible, fair and technology-enabled service."],
                    [lang === "ne" ? "सुशासन र सहभागिता" : "Governance and participation", lang === "ne" ? "सदस्य सहभागिता, उत्तरदायित्व र पारदर्शी निर्णय प्रक्रियालाई संस्थागत गर्ने।" : "Institutionalize member participation, accountability and transparent decision-making."],
                  ]
              ).map(([title, text]) => <section key={title}><h3>{title}</h3><p>{text}</p></section>)}
            </div>
          </div>
        </article>
      );
    } else if (slug === "chair")
      content = (
        <article className="message-panel chair-message">
          {chairPhoto && <div className="chair-message-photo"><img src={chairPhoto} alt={L(chairPerson?.nameNe, chairPerson?.nameEn, lang) || (lang === "ne" ? "अध्यक्ष" : "President")} /></div>}
          <div>
            <p className="page-copy">{L(hp.chairMessageNe, hp.chairMessageEn, lang)}</p>
            {chairPerson && <b>{L(chairPerson.nameNe, chairPerson.nameEn, lang)}</b>}
            <small>{lang === "ne" ? "अध्यक्ष, सञ्चालक समिति" : "President, Board of Directors"}</small>
          </div>
        </article>
      );
    else if (slug === "board")
      content = (
        <>
          <h2 className="inner-heading">{t.board}</h2>
          {peopleTree(c.board || [])}
        </>
      );
    else if (slug === "management")
      content = (
        <>
          <h2 className="inner-heading">{t.management}</h2>
          {peopleTree(c.management || [])}
        </>
      );
    else if (slug === "committees")
      content = (c.committees || []).length ? (
        serviceCards(
          (c.committees || []).map((x) => ({
            titleNe: x.nameNe,
            titleEn: x.nameEn,
            descriptionNe: x.membersNe,
            descriptionEn: x.membersEn,
          })),
        )
      ) : (
        <p className="empty-message">
          {lang === "ne"
            ? "समितिको विवरण चाँडै थपिनेछ।"
            : "Committee information will be added soon."}
        </p>
      );
    else if (slug === "branches") content = branchCards(c.branches || []);
    else if (
      ["services", "savings", "loans", "remittance", "insurance"].includes(slug)
    )
      content = serviceId ? (
        selectedService ? (
          <>
            <div className="service-detail-intro">
              {selectedService.image && <img className="service-detail-image" src={selectedService.image} alt={L(selectedService.titleNe, selectedService.titleEn, lang)} />}
              <div>
                {selectedService.logo && <img className="service-logo" src={selectedService.logo} alt="" />}
                <p className="page-copy">{L(selectedService.descriptionNe, selectedService.descriptionEn, lang)}</p>
              </div>
            </div>
            <h2 className="inner-heading">{lang === "ne" ? "उपलब्ध सेवा तथा योजना" : "Available services and plans"}</h2>
            {serviceProducts(Array.isArray(selectedService.items) ? selectedService.items : [])}
            <A className="textlink service-back" to="/pages/services">← {t.services}</A>
          </>
        ) : <p className="empty-message">{data ? (lang === "ne" ? "सेवा भेटिएन।" : "Service not found.") : (lang === "ne" ? "लोड हुँदैछ…" : "Loading…")}</p>
      ) : (
        <>
          {serviceCategoryCards(serviceSet)}
          <p className="rate-note">{lang === "ne"
            ? "ब्याजदर तथा विस्तृत सर्तका लागि नजिकको शाखामा सम्पर्क गर्नुहोस्।"
            : "Contact a branch for current rates and detailed terms."}</p>
        </>
      );
    else if (slug === "news") content = notices(c.notices || []);
    else if (slug === "publications")
      content = notices(c.publications || [], true);
    else if (slug === "downloads") content = downloadMaterials(c.downloads || []);
    else if (slug === "gallery")
      content = (
        <div className="gallery-grid">
          {(c.gallery || []).flatMap((album, albumIndex) =>
            [album.image, ...(Array.isArray(album.images) ? album.images : [])].filter(Boolean).map((image, photoIndex) => (
              <article className="gallery-card" key={`${albumIndex}-${photoIndex}`}>
                <a href={image} target="_blank" rel="noreferrer"><img src={image} alt={L(album.titleNe, album.titleEn, lang) || "Gallery photo"} /></a>
                <h3>{L(album.titleNe, album.titleEn, lang)}</h3>
                <small>{album.date}</small>
              </article>
            )),
          )}
          {!(c.gallery || []).some((album) => album.image || album.images?.length) && (
            <p className="empty-message">
              {lang === "ne"
                ? "तस्बिरहरू चाँडै थपिनेछन्।"
                : "Photos will be added soon."}
            </p>
          )}
        </div>
      );
    else if (slug === "careers")
      content = (
        <div className="grid3">
          {(c.careers || []).map((x, i) => (
            <article className="service career-card" key={i}>
              {x.image && <img className="career-image" src={x.image} alt="" />}
              <h3>{L(x.titleNe, x.titleEn, lang)}</h3>
              <p>{L(x.detailsNe, x.detailsEn, lang)}</p>
              <b>
                {lang === "ne"
                  ? "योग्यता तथा कागजात"
                  : "Requirements & documents"}
              </b>
              <p>{L(x.requirementsNe, x.requirementsEn, lang)}</p>
              {x.deadline && (
                <small>
                  {lang === "ne" ? "अन्तिम मिति: " : "Deadline: "}
                  {x.deadline}
                </small>
              )}
              <div className="career-actions">
                {x.pdf && (
                  <a
                    className="pill outline-dark"
                    href={x.pdf}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {lang === "ne" ? "PDF हेर्नुहोस्" : "View PDF"}
                  </a>
                )}
                {x.applyUrl && (
                  <a className="pill" href={x.applyUrl}>
                    {lang === "ne" ? "आवेदन गर्नुहोस्" : "Apply now"}
                  </a>
                )}
              </div>
            </article>
          ))}
          {!c.careers?.length && (
            <p className="empty-message">
              {lang === "ne"
                ? "हाल खुला पद छैन। नयाँ अवसर यहाँ देखिनेछ।"
                : "There are no open vacancies right now."}
            </p>
          )}
        </div>
      );
    else if (slug === "csr")
      content = serviceCards(
        (c.csr || []).map((x) => ({
          titleNe: x.titleNe,
          titleEn: x.titleEn,
          descriptionNe: x.detailsNe,
          descriptionEn: x.detailsEn,
          icon: "♡",
        })),
      );
    else if (slug === "contact")
      content = (
        <>
          <article className="service">
            <h3>{lang === "ne" ? "प्रधान कार्यालय" : "Head office"}</h3>
            <p>
              {lang === "ne"
                ? "देवदह ७, शितलनगर, रुपन्देही"
                : "Devdaha 7, Shitalnagar, Rupandehi"}
            </p>
            <p>
              <a href={`tel:${settings.phone}`}>{settings.phone}</a>
              <br />
              <a href={`tel:${settings.mobile}`}>{settings.mobile}</a>
              <br />
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </p>
            {settings.map && (
              <a
                className="more"
                href={settings.map}
                target="_blank"
                rel="noreferrer"
              >
                {lang === "ne" ? "नक्सामा हेर्नुहोस् ↗" : "Open map ↗"}
              </a>
            )}
          </article>
          <h2 className="inner-heading">{t.branches}</h2>
          {branchCards(c.branches || [])}
        </>
      );
    return (
      <>
        <section className="inner-hero">
          <div className="wrap">
            <div className="eyebrow">
              {lang === "ne" ? "पल्लवी सहकारी" : "PALLABI COOPERATIVE"}
            </div>
            <h1>{selectedService ? L(selectedService.titleNe, selectedService.titleEn, lang) : t[slug]}</h1>
            <p>{selectedService ? L(selectedService.descriptionNe, selectedService.descriptionEn, lang) : (lang === "ne" ? ne : en)}</p>
          </div>
        </section>
        <section className="section white">
          <div className="wrap">{content}</div>
        </section>
      </>
    );
  }
  const links = [
    "about",
    "vision",
    "mission",
    "chair",
    "board",
    "management",
    "committees",
    "branches",
  ];
  return (
    <>
      <div className="topline">
        <div className="wrap">
          <span>{settings.email || "pallabisahakari@gmail.com"}</span>
          <div className="topright">
            <a href={`tel:${settings.phone || "071577630"}`}>
              ☎ {settings.phone || "071-577630"}
            </a>
            <button
              className="language"
              onClick={() => setLang(lang === "ne" ? "en" : "ne")}
            >
              {lang === "ne" ? "ENGLISH" : "नेपाली"}
            </button>
          </div>
        </div>
      </div>
      <header className="mast">
        <div className="wrap">
          <A className="brand" to="/">
            <img src="/logo.png" alt="Pallabi Cooperative" />
            <span>
              <strong>पल्लवी बचत तथा ऋण सहकारी संस्था लि.</strong>
              <small>PALLABI SAVINGS & CREDIT COOPERATIVE</small>
            </span>
          </A>
          <div className="mast-contact">
            <span>
              ☎ <b>{settings.phone || "071-577630"}</b>
            </span>
            <span>
              ✉ <b>{settings.email || "pallabisahakari@gmail.com"}</b>
            </span>
          </div>
        </div>
      </header>
      <nav className="nav">
        <div className="wrap">
          <button
            className="iconbutton"
            onClick={() => setMenu(!menu)}
            aria-label="Menu"
          >
            ☰
          </button>
          <div className={`navlinks ${menu ? "open" : ""}`}>
            <A to="/">{t.home}</A>
            <div className="drop">
              <button>{lang === "ne" ? "हाम्रो परिचय" : "About us"}⌄</button>
              <div className="dropmenu">
                {links.map((k) => (
                  <A to={`/pages/${k}`} key={k}>
                    {t[k]}
                  </A>
                ))}
              </div>
            </div>
            <div className="drop">
              <button>{t.services}⌄</button>
              <div className="dropmenu">
                {[
                  "services",
                  "savings",
                  "loans",
                  "remittance",
                  "insurance",
                ].map((k) => (
                  <A to={`/pages/${k}`} key={k}>
                    {t[k]}
                  </A>
                ))}
              </div>
            </div>
            <A to="/pages/news">{t.news}</A>
            <A to="/pages/publications">{t.publications}</A>
            <A to="/pages/downloads">{t.downloads}</A>
            <A to="/pages/careers">{t.careers}</A>
            <A to="/pages/contact">{t.contact}</A>
          </div>
          <div className="navactions">
            <a className="pill" href={`tel:${settings.phone || "071577630"}`}>
              {lang === "ne" ? "फोन गर्नुहोस्" : "Call us"}
            </a>
          </div>
        </div>
      </nav>
      <main>
        {slug === "home" ? (
          <>
            <section
              className={`hero ${currentBanner?.image ? "has-visual" : ""}`}
              style={
                currentBanner?.image
                  ? { "--hero-image": `url("${currentBanner.image}")` }
                  : {}
              }
            >
              {currentBanner?.image && <div className="hero-visual" aria-hidden="true"><img src={currentBanner.image} alt="" /></div>}
              <div className="wrap">
                <div className="herocopy">
                  <div className="eyebrow">
                    {lang === "ne"
                      ? "सदस्यको साझा समृद्धि"
                      : "MEMBER OWNED · COMMUNITY FOCUSED"}
                  </div>
                  <h1>
                    {L(
                      currentBanner?.titleNe || hp.headlineNe,
                      currentBanner?.titleEn || hp.headlineEn,
                      lang,
                    )}
                  </h1>
                  <p>
                    {L(
                      currentBanner?.descriptionNe || hp.tickerNe,
                      currentBanner?.descriptionEn || hp.tickerEn,
                      lang,
                    )}
                  </p>
                  <div className="herobuttons">
                    <A className="pill" to="/pages/about">
                      {t.about} →
                    </A>
                    <A className="pill outline" to="/pages/services">
                      {t.services}
                    </A>
                  </div>
                  <div className="hero-note">
                    <i />{" "}
                    {lang === "ne"
                      ? "विश्वास, सहकार्य र समृद्धि"
                      : "Trust · Cooperation · Prosperity"}
                  </div>
                </div>
                {banners.length > 1 && (
                  <div
                    className="hero-slider-controls"
                    aria-label="Hero banner navigation"
                  >
                    <button
                      onClick={() =>
                        setBannerIndex(
                          (bannerIndex - 1 + banners.length) % banners.length,
                        )
                      }
                      aria-label="Previous banner"
                    >
                      ‹
                    </button>
                    <div>
                      {banners.map((_, index) => (
                        <button
                          key={index}
                          className={index === bannerIndex ? "active" : ""}
                          onClick={() => setBannerIndex(index)}
                          aria-label={`Show banner ${index + 1}`}
                        />
                      ))}
                    </div>
                    <button
                      onClick={() =>
                        setBannerIndex((bannerIndex + 1) % banners.length)
                      }
                      aria-label="Next banner"
                    >
                      ›
                    </button>
                  </div>
                )}
              </div>
            </section>
            <div className="ticker">
              <div className="wrap">
                <span className="ticker-label">
                  {lang === "ne" ? "सूचना" : "UPDATE"}
                </span>
                <p>{L(hp.tickerNe, hp.tickerEn, lang)}</p>
              </div>
            </div>
            <section className="section">
              <div className="wrap">
                {sectionTitle(
                  lang === "ne" ? "सदस्य सेवा" : "MEMBER SERVICES",
                  t.services,
                  lang === "ne"
                    ? "बचत, कर्जा र सामुदायिक सेवाका लागि यहाँबाट सुरु गर्नुहोस्।"
                    : "Start here for savings, credit and community services.",
                  "/pages/services",
                )}
                {serviceCategoryCards(serviceEntries.slice(0, 3))}
              </div>
            </section>
            <section className="section aboutband">
              <div className="wrap aboutgrid">
                <div
                  className="brand-visual"
                  style={{
                    minHeight: 360,
                    borderRadius: 8,
                    overflow: "hidden",
                  }}
                >
                  <img src="/logo.png" alt="Pallabi Cooperative emblem" />
                </div>
                <div className="aboutcopy">
                  <div className="eyebrow">
                    {lang === "ne" ? "हाम्रो परिचय" : "ABOUT PALLABI"}
                  </div>
                  <h2>
                    {lang === "ne"
                      ? "समुदायको विश्वास, साझा समृद्धि"
                      : "Community trust, shared prosperity"}
                  </h2>
                  <p>{L(hp.aboutNe, hp.aboutEn, lang)}</p>
                  <A className="textlink" to="/pages/about">
                    {lang === "ne" ? "हाम्रो कथा पढ्नुहोस् →" : "Read our story →"}
                  </A>
                </div>
              </div>
            </section>
            <section className="section white">
              <div className="wrap">
                {sectionTitle(
                  lang === "ne" ? "ताजा जानकारी" : "LATEST UPDATES",
                  lang === "ne"
                    ? "समाचार, सूचना र गतिविधि"
                    : "News, notices & updates",
                  null,
                  "/pages/news",
                )}
                {notices((c.notices || []).slice(0, 3))}
              </div>
            </section>
            <section className="section">
              <div className="wrap">
                {sectionTitle(
                  lang === "ne" ? "हाम्रो सञ्जाल" : "OUR NETWORK",
                  lang === "ne"
                    ? "शाखा तथा सेवा केन्द्रहरू"
                    : "Branches & service centres",
                  null,
                  "/pages/branches",
                )}
                {branchCards((c.branches || []).slice(0, 5))}
              </div>
            </section>
            <section className="chair-section" aria-labelledby="chair-heading">
              <div className="wrap">
                <div className="chair-panel">
                  <figure className="chair-profile">
                    <div className={`chair-image-frame ${chairPhoto ? "" : "is-emblem"}`}>
                      <img
                        src={chairPhoto || "/logo.png"}
                        alt={chairPhoto ? L(chairPerson?.nameNe, chairPerson?.nameEn, lang) || (lang === "ne" ? "अध्यक्ष" : "President") : "Pallabi Cooperative logo"}
                      />
                    </div>
                    <figcaption>
                      <strong>{chairPhoto && chairPerson ? L(chairPerson.nameNe, chairPerson.nameEn, lang) : (lang === "ne" ? "पल्लवी सहकारी" : "Pallabi Cooperative")}</strong>
                      {chairPhoto && <span>{lang === "ne" ? "अध्यक्ष, सञ्चालक समिति" : "Chairperson, Board of Directors"}</span>}
                    </figcaption>
                  </figure>
                  <div className="chair-content">
                    <div className="eyebrow">
                      {lang === "ne" ? "अध्यक्षको सन्देश" : "CHAIRPERSON’S MESSAGE"}
                    </div>
                    <h2 id="chair-heading">
                      {lang === "ne" ? "पल्लवी परिवारमा स्वागत छ" : "Welcome to Pallabi"}
                    </h2>
                    <p className="chair-excerpt">{L(hp.chairMessageNe, hp.chairMessageEn, lang)}</p>
                    <A className="chair-link" to="/pages/chair">
                      {lang === "ne" ? "पूरा सन्देश पढ्नुहोस्" : "Read the full message"}
                      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none">
                        <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </A>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : (
          inner()
        )}
      </main>
      <section className="cta">
        <div className="wrap">
          <div>
            <h2>
              {lang === "ne"
                ? "आफ्नो समुदायमा सकारात्मक परिवर्तन ल्याउनुहोस्।"
                : "Make a difference in your community."}
            </h2>
            <p>
              {lang === "ne"
                ? "रोजगारीका अवसर तथा सूचनाका लागि यहाँ हेर्नुहोस्।"
                : "Explore career opportunities and announcements."}
            </p>
          </div>
          <A className="pill" to="/pages/careers">
            {t.careers} →
          </A>
        </div>
      </section>
      <footer className="footer">
        <div className="wrap">
          <div className="footgrid">
            <div className="brandfooter">
              <A className="brand" to="/">
                <img src="/logo.png" alt="Pallabi logo" />
                <span>
                  <strong>पल्लवी बचत तथा ऋण सहकारी संस्था लि.</strong>
                  <small>PALLABI SAVINGS & CREDIT COOPERATIVE</small>
                </span>
              </A>
              <p>
                {lang === "ne"
                  ? "सहभागिताबाट समृद्धि। रुपन्देहीको देवदहभरिका सदस्यलाई सेवा।"
                  : "Prosperity through participation. Serving members across Devdaha, Rupandehi."}
              </p>
            </div>
            {[
              ["Explore", ["about", "services", "board", "news", "careers"]],
              ["Head office", ["branches", "contact", "publications", "downloads"]],
            ].map(([heading, items]) => (
              <div key={heading}>
                <h3>
                  {lang === "ne"
                    ? heading === "Explore"
                      ? "हेर्नुहोस्"
                      : "प्रधान कार्यालय"
                    : heading}
                </h3>
                <div className="footlinks">
                  {items.map((k) => (
                    <A to={`/pages/${k}`} key={k}>
                      {t[k]}
                    </A>
                  ))}
                </div>
              </div>
            ))}
            <div>
              <h3>{lang === "ne" ? "कार्यालय समय" : "Office hours"}</h3>
              <p>
                {L(settings.officeHoursNe, settings.officeHoursEn, lang) ||
                  "Mon–Fri · 9:00 AM–5:00 PM"}
              </p>
              <a
                href={`mailto:${settings.email || "pallabisahakari@gmail.com"}`}
              >
                {settings.email || "pallabisahakari@gmail.com"}
              </a>
            </div>
          </div>
          <div className="footbottom">
            <span>
              © {new Date().getFullYear()} Pallabi Savings & Credit Cooperative
              Ltd.
            </span>
            <span>
              {lang === "ne"
                ? "सदस्यको संस्था · समुदायको साथ"
                : "Member owned · Community focused"}
            </span>
          </div>
        </div>
      </footer>
      <div className="fixed-social">
        <a href={`tel:${settings.phone || "071577630"}`} title="Call">
          ☎
        </a>
        <a
          href={`mailto:${settings.email || "pallabisahakari@gmail.com"}`}
          title="Email"
        >
          ✉
        </a>
        <a
          target="_blank"
          rel="noreferrer"
          href={
            settings.facebook || "https://www.facebook.com/pallabi.sahakari"
          }
          title="Facebook"
        >
          f
        </a>
        <a
          target="_blank"
          rel="noreferrer"
          href={settings.map || "#"}
          title="Map"
        >
          ⌖
        </a>
      </div>
      {selectedNotice && (
        <NoticeDetailLayer
          item={selectedNotice}
          lang={lang}
          close={() => setSelectedNotice(null)}
        />
      )}
      {slug === "home" && popupOpen && currentPopup && (
        <PopupLayer
          item={currentPopup}
          lang={lang}
          count={displayedPopups.length}
          index={popupIndex}
          close={() => setPopupOpen(false)}
          previous={() =>
            setPopupIndex(
              (i) => (i - 1 + displayedPopups.length) % displayedPopups.length,
            )
          }
          next={() => setPopupIndex((i) => (i + 1) % displayedPopups.length)}
        />
      )}
      <a className="admin-fab" href="/admin/">
        ⚙ Admin dashboard
      </a>
    </>
  );
}

function NoticeDetailLayer({ item, lang, close }) {
  return (
    <div
      className="notice-detail-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={L(item.titleNe, item.titleEn, lang)}
      onClick={close}
    >
      <article
        className="notice-detail-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="popup-close" onClick={close} aria-label="Close notice">
          ×
        </button>
        {item.image && (
          <img
            className="notice-detail-image"
            src={item.image}
            alt={L(item.titleNe, item.titleEn, lang)}
          />
        )}
        <div className="notice-detail-copy">
          <div className="eyebrow">
            {lang === "ne" ? "समाचार तथा सूचना" : "NEWS & NOTICE"}
          </div>
          <h2>{L(item.titleNe, item.titleEn, lang)}</h2>
          {item.date && <time>{item.date}</time>}
          {(item.summaryNe || item.summaryEn) && (
            <p>{L(item.summaryNe, item.summaryEn, lang)}</p>
          )}
          <div className="notice-detail-actions">
            {item.pdf && (
              <a className="pill" href={item.pdf} target="_blank" rel="noreferrer">
                {lang === "ne" ? "PDF हेर्नुहोस्" : "View PDF"}
              </a>
            )}
            {(item.detailsUrl || item.url) && (
              <a
                className="pill outline-dark"
                href={item.detailsUrl || item.url}
                target="_blank"
                rel="noreferrer"
              >
                {lang === "ne" ? "थप विवरण" : "More details"}
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

function PopupLayer({ item, lang, count, index, close, previous, next }) {
  const primaryLink = item.pdf || item.detailsUrl;
  return (
    <div
      className="site-popup-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={L(item.titleNe, item.titleEn, lang)}
    >
      <article className="site-popup">
        <button
          className="popup-close"
          onClick={close}
          aria-label="Close popup"
        >
          ×
        </button>
        {item.image && (
          <a
            className="popup-image"
            href={primaryLink || "#"}
            target={primaryLink ? "_blank" : undefined}
            rel="noreferrer"
          >
            <img src={item.image} alt={L(item.titleNe, item.titleEn, lang)} />
          </a>
        )}
        <div className="popup-copy">
          <span className="popup-label">
            {lang === "ne" ? "महत्त्वपूर्ण सूचना" : "IMPORTANT UPDATE"}
          </span>
          <h2>{L(item.titleNe, item.titleEn, lang)}</h2>
          <div className="popup-actions">
            {item.pdf && (
              <a
                className="pill"
                href={item.pdf}
                target="_blank"
                rel="noreferrer"
              >
                {lang === "ne" ? "PDF हेर्नुहोस्" : "View PDF"}
              </a>
            )}
            {item.detailsUrl && (
              <a
                className="popup-details"
                href={item.detailsUrl}
                target="_blank"
                rel="noreferrer"
              >
                {lang === "ne" ? "विस्तृत जानकारी" : "View details"}
              </a>
            )}
          </div>
          {count > 1 && (
            <div className="popup-nav">
              <button onClick={previous} aria-label="Previous popup">
                ‹
              </button>
              <span>
                {index + 1} / {count}
              </span>
              <button onClick={next} aria-label="Next popup">
                ›
              </button>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
