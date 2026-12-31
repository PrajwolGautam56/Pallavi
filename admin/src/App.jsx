import React, { useEffect, useMemo, useState } from "react";

const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const api = (path) => `${API_BASE}${path}`;

const defaultContent = {
  homepage: {
    headlineNe: "",
    headlineEn: "",
    tickerNe: "",
    tickerEn: "",
    aboutNe: "",
    aboutEn: "",
    chairMessageNe: "",
    chairMessageEn: "",
    bannerImage: "",
  },
  vision: { titleNe: "", titleEn: "", bodyNe: "", bodyEn: "", bannerImage: "" },
  mission: {
    titleNe: "",
    titleEn: "",
    bodyNe: "",
    bodyEn: "",
    bannerImage: "",
  },
  settings: {
    phone: "",
    mobile: "",
    email: "",
    facebook: "",
    map: "",
    officeHoursNe: "",
    officeHoursEn: "",
  },
  services: [],
  branches: [],
  board: [],
  management: [],
  committees: [],
  notices: [],
  publications: [],
  downloads: [],
  gallery: [],
  careers: [],
  banners: [],
  popups: [],
  bannerMode: "single",
  popupMode: "multiple",
  csr: [],
  pages: [],
};
const areas = [
  {
    key: "homepage",
    label: "Homepage",
    icon: "⌂",
    single: true,
    fields: [
      ["headlineNe", "मुख्य शीर्षक · नेपाली", "textarea"],
      ["headlineEn", "Homepage headline · English", "textarea"],
      ["tickerNe", "ताजा सूचना · नेपाली", "textarea"],
      ["tickerEn", "Latest update · English", "textarea"],
      ["aboutNe", "हाम्रो परिचय · नेपाली", "textarea"],
      ["aboutEn", "About summary · English", "textarea"],
      ["chairMessageNe", "अध्यक्षको सन्देश · नेपाली", "textarea"],
      ["chairMessageEn", "Chairperson’s message · English", "textarea"],
      ["chairPhoto", "President photo (uses board photo if empty)", "image"],
    ],
  },
  {
    key: "vision",
    label: "Our Vision",
    icon: "◉",
    single: true,
    fields: [
      ["titleNe", "दृष्टि शीर्षक · नेपाली"],
      ["titleEn", "Vision title · English"],
      ["bodyNe", "दृष्टि विवरण · नेपाली", "textarea"],
      ["bodyEn", "Vision details · English", "textarea"],
      ["bannerImage", "Vision page banner", "image"],
    ],
  },
  {
    key: "mission",
    label: "Our Mission",
    icon: "◎",
    single: true,
    fields: [
      ["titleNe", "ध्येय शीर्षक · नेपाली"],
      ["titleEn", "Mission title · English"],
      ["bodyNe", "ध्येय विवरण · नेपाली", "textarea"],
      ["bodyEn", "Mission details · English", "textarea"],
      ["bannerImage", "Mission page banner", "image"],
    ],
  },
  {
    key: "settings",
    label: "Contact & office hours",
    icon: "⚙",
    single: true,
    fields: [
      ["phone", "Office phone"],
      ["mobile", "Mobile number"],
      ["email", "Public email"],
      ["facebook", "Facebook page URL"],
      ["map", "Head office map URL"],
      ["officeHoursNe", "कार्यालय समय · नेपाली", "textarea"],
      ["officeHoursEn", "Office hours · English", "textarea"],
    ],
  },
  {
    key: "notices",
    label: "News & notices",
    icon: "◷",
    fields: [
      ["titleNe", "शीर्षक · नेपाली"],
      ["titleEn", "Title · English"],
      ["date", "Date (YYYY-MM-DD)"],
      ["summaryNe", "विवरण · नेपाली", "textarea"],
      ["summaryEn", "Summary · English", "textarea"],
      ["image", "Notice image", "image"],
      ["pdf", "PDF attachment", "pdf"],
      ["detailsUrl", "Details page link"],
    ],
  },
  {
    key: "services",
    label: "Services & schemes",
    icon: "◈",
    fields: [
      ["titleNe", "नाम · नेपाली"],
      ["titleEn", "Name · English"],
      ["descriptionNe", "विवरण · नेपाली", "textarea"],
      ["descriptionEn", "Description · English", "textarea"],
      ["icon", "Icon / symbol"],
      ["group", "Service category", "service-group"],
      ["logo", "Service logo", "image"],
      ["image", "Service cover photo", "image"],
    ],
  },
  {
    key: "branches",
    label: "Branches & service centres",
    icon: "⌖",
    fields: [
      ["nameNe", "शाखाको नाम · नेपाली"],
      ["nameEn", "Branch name · English"],
      ["type", "Type"],
      ["addressNe", "ठेगाना · नेपाली", "textarea"],
      ["addressEn", "Address · English", "textarea"],
      ["phone", "Office phone"],
      ["mobile", "Mobile"],
      ["inchargeNe", "शाखा / सेवा केन्द्र इन्चार्जको नाम · नेपाली"],
      ["inchargeEn", "Branch / service centre in-charge name · English"],
      ["inchargePhone", "Branch / service centre in-charge phone"],
      ["map", "Map URL"],
    ],
  },
  {
    key: "board",
    label: "Board of directors",
    icon: "♙",
    fields: [
      ["nameNe", "नाम · नेपाली"],
      ["nameEn", "Name · English"],
      ["roleNe", "पद · नेपाली"],
      ["roleEn", "Role · English"],
      ["photo", "Portrait image", "image"],
    ],
  },
  {
    key: "management",
    label: "Management team",
    icon: "♧",
    fields: [
      ["nameNe", "नाम · नेपाली"],
      ["nameEn", "Name · English"],
      ["roleNe", "पद · नेपाली"],
      ["roleEn", "Role · English"],
      ["branch", "Branch / department"],
      ["photo", "Portrait image", "image"],
    ],
  },
  {
    key: "committees",
    label: "Committees",
    icon: "☷",
    fields: [
      ["nameNe", "समितिको नाम · नेपाली"],
      ["nameEn", "Committee name · English"],
      ["membersNe", "सदस्यहरू · नेपाली", "textarea"],
      ["membersEn", "Members · English", "textarea"],
    ],
  },
  {
    key: "publications",
    label: "Financial reports",
    icon: "▤",
    fields: [
      ["titleNe", "शीर्षक · नेपाली"],
      ["titleEn", "Title · English"],
      ["period", "Reporting period"],
      ["date", "Publish date"],
      ["url", "Upload PDF report", "pdf"],
    ],
  },
  {
    key: "downloads",
    label: "Downloads",
    icon: "↓",
    fields: [
      ["titleNe", "शीर्षक · नेपाली"],
      ["titleEn", "Title · English"],
      ["descriptionNe", "विवरण · नेपाली", "textarea"],
      ["descriptionEn", "Description · English", "textarea"],
      ["fileName", "Download file name (optional)"],
      ["url", "Download material", "file"],
    ],
  },
  {
    key: "gallery",
    label: "Gallery",
    icon: "▧",
    fields: [
      ["titleNe", "शीर्षक · नेपाली"],
      ["titleEn", "Title · English"],
      ["image", "Image", "image"],
      ["date", "Date"],
    ],
  },
  {
    key: "careers",
    label: "Careers",
    icon: "＋",
    fields: [
      ["titleNe", "विज्ञापन शीर्षक · नेपाली"],
      ["titleEn", "Vacancy title · English"],
      ["deadline", "Application deadline"],
      ["detailsNe", "विवरण · नेपाली", "textarea"],
      ["detailsEn", "Details · English", "textarea"],
      ["requirementsNe", "कागजात / योग्यता · नेपाली", "textarea"],
      ["requirementsEn", "Requirements · English", "textarea"],
      ["image", "Vacancy image", "image"],
      ["pdf", "Vacancy PDF", "pdf"],
      ["applyUrl", "Application form URL"],
    ],
  },
  {
    key: "popups",
    label: "Homepage popups",
    icon: "▱",
    fields: [
      ["titleNe", "Popup title · नेपाली"],
      ["titleEn", "Popup title · English"],
      ["image", "Popup image", "image"],
      ["pdf", "PDF attachment", "pdf"],
      ["detailsUrl", "Details link"],
      ["priority", "Priority (higher appears first)", "number"],
      ["active", "Popup status", "toggle"],
    ],
  },
  {
    key: "csr",
    label: "CSR & community",
    icon: "♡",
    fields: [
      ["titleNe", "कार्यक्रम · नेपाली"],
      ["titleEn", "Activity · English"],
      ["date", "Date"],
      ["detailsNe", "विवरण · नेपाली", "textarea"],
      ["detailsEn", "Details · English", "textarea"],
      ["image", "Photo", "image"],
    ],
  },
  {
    key: "pages",
    label: "Inner pages",
    icon: "▣",
    fields: [
      ["slug", "Page URL slug"],
      ["titleNe", "पेज शीर्षक · नेपाली"],
      ["titleEn", "Page title · English"],
      ["bodyNe", "पेज सामग्री · नेपाली", "textarea"],
      ["bodyEn", "Page content · English", "textarea"],
      ["image", "Cover image", "image"],
    ],
  },
];
const serviceItemFields = [
  ["titleNe", "Item name · नेपाली"],
  ["titleEn", "Item name · English"],
  ["descriptionNe", "Description · नेपाली", "textarea"],
  ["descriptionEn", "Description · English", "textarea"],
  ["logo", "Provider / product logo", "image"],
  ["image", "Product photo", "image"],
];
const prepareContent = (data) => {
  const content = { ...defaultContent, ...data };
  return {
    ...content,
    services: (content.services || []).map((item, index) => ({
      ...item,
      id: item.id || `service-${index + 1}`,
      items: Array.isArray(item.items) ? item.items : [],
    })),
  };
};
const newServiceId = () =>
  globalThis.crypto?.randomUUID?.() || `service-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
async function uploadImageBatch(files) {
  const results = new Array(files.length);
  let next = 0;
  async function worker() {
    while (next < files.length) {
      const index = next++;
      const file = files[index];
      try {
        const form = new FormData();
        form.append("image", file);
        const response = await fetch(api("/api/admin/media"), {
          method: "POST", credentials: "include", body: form,
        });
        const data = await response.json();
        if (!response.ok || !data.url) throw Error(data.error || `Could not upload ${file.name}`);
        results[index] = { url: data.url, name: file.name };
      } catch (error) {
        results[index] = { error };
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(3, files.length) }, worker));
  return results;
}
const bannerArea = {
  key: "banners",
  label: "Hero banner slides",
  icon: "▰",
  fields: [
    ["titleNe", "Banner heading · नेपाली"],
    ["titleEn", "Banner heading · English"],
    ["descriptionNe", "Banner description · नेपाली", "textarea"],
    ["descriptionEn", "Banner description · English", "textarea"],
    ["image", "Banner image", "image"],
    ["priority", "Display order (higher appears first)", "number"],
    ["active", "Banner status", "toggle"],
  ],
};
const emptyItem = (area) =>
  Object.fromEntries(
    area.fields.map(([key, , type]) => [
      key,
      type === "toggle" ? false : type === "number" ? 0 : "",
    ]),
  );

export default function App() {
  const [content, setContent] = useState(defaultContent),
    [logged, setLogged] = useState(false),
    [user, setUser] = useState(""),
    [pass, setPass] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [active, setActive] = useState("homepage"),
    [toast, setToast] = useState(""),
    [filter, setFilter] = useState(""),
    [role, setRole] = useState("editor"),
    [dbOnline, setDbOnline] = useState(false);
  const current =
    active === "adminUsers"
      ? { key: "adminUsers", label: "Admin accounts", icon: "♙" }
      : areas.find((a) => a.key === active) || areas[0];
  useEffect(() => {
    const check = () =>
      fetch(api("/api/health"), { credentials: "include" })
        .then((r) => r.json())
        .then((d) => setDbOnline(Boolean(d.database)))
        .catch(() => setDbOnline(false));
    check();
    const timer = setInterval(check, 15000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    fetch(api("/api/admin/session"), { credentials: "include" })
      .then((r) => {
        if (r.ok)
          return r.json().then((session) => {
            setLogged(true);
            setRole(session.role || "editor");
            return fetch(api("/api/content"), { credentials: "include" })
              .then((x) => x.json())
              .then((d) => setContent(prepareContent(d)));
          });
      })
      .catch(() => {});
  }, []);
  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };
  async function login(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const r = await fetch(api("/api/admin/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username: user, password: pass }),
      });
      const d = await r.json();
      if (!r.ok) throw Error(d.error || "Could not sign in");
      const cr = await fetch(api("/api/content"), { credentials: "include" });
      setContent(prepareContent(await cr.json()));
      setRole(d.role || "editor");
      setLogged(true);
      setPass("");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function save() {
    setBusy(true);
    setError("");
    try {
      const r = await fetch(api("/api/admin/content"), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(content),
      });
      const d = await r.json();
      if (!r.ok) throw Error(d.error || "Save failed");
      flash("Changes published to the website.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function logout() {
    await fetch(api("/api/admin/logout"), {
      method: "POST",
      credentials: "include",
    });
    setLogged(false);
    setContent(defaultContent);
  }
  function changeSingle(section, key, value) {
    setContent((c) => ({
      ...c,
      [section]: { ...(c[section] || {}), [key]: value },
    }));
  }
  function changeItem(index, key, value, section = active) {
    setContent((c) => ({
      ...c,
      [section]: (c[section] || []).map((item, i) =>
        i === index ? { ...item, [key]: value } : item,
      ),
    }));
  }
  function addItem(section = active) {
    const area = section === "banners" ? bannerArea : areas.find((a) => a.key === section);
    if (!area) return;
    const item = emptyItem(area);
    if (section === "services") Object.assign(item, { id: newServiceId(), items: [] });
    setContent((c) => ({
      ...c,
      [section]: [...(c[section] || []), item],
    }));
    setFilter("");
  }
  function removeItem(index, section = active) {
    if (busy) return;
    if (!confirm("Remove this item from the website?")) return;
    setContent((c) => ({
      ...c,
      [section]: (c[section] || []).filter((_, i) => i !== index),
    }));
  }
  function updateServiceItems(index, update) {
    setContent((c) => ({
      ...c,
      services: (c.services || []).map((service, i) =>
        i === index ? { ...service, items: update(service.items || []) } : service,
      ),
    }));
  }
  function changeServiceItem(index, itemIndex, key, value) {
    updateServiceItems(index, (items) =>
      items.map((item, i) => i === itemIndex ? { ...item, [key]: value } : item),
    );
  }
  function addServiceItem(index) {
    updateServiceItems(index, (items) => [...items, emptyItem({ fields: serviceItemFields })]);
  }
  function removeServiceItem(index, itemIndex) {
    if (busy) return;
    if (!confirm("Remove this service item?")) return;
    updateServiceItems(index, (items) => items.filter((_, i) => i !== itemIndex));
  }
  async function upload(file, onUrl) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const form = new FormData();
      form.append("image", file);
      const r = await fetch(api("/api/admin/media"), {
        method: "POST",
        credentials: "include",
        body: form,
      });
      const d = await r.json();
      if (!r.ok) throw Error(d.error || "Upload failed");
      onUrl(d.url);
      flash("Uploaded to Cloudinary.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function uploadBannerImages(files) {
    if (!files.length) return;
    setBusy(true);
    setError("");
    try {
      const results = await uploadImageBatch(files);
      const urls = results
        .filter((result) => result.url)
        .map((result) => result.url);
      const failures = results.filter((result) => result.error);
      if (!urls.length) throw failures[0]?.error || Error("Upload failed.");
      setContent((current) => {
        const existing = current.banners || [];
        const highestPriority = Math.max(
          0,
          ...existing.map((item) => Number(item.priority) || 0),
        );
        const slides = urls.map((image, index) => ({
          titleNe: "",
          titleEn: "",
          descriptionNe: "",
          descriptionEn: "",
          image,
          priority: highestPriority + urls.length - index,
          active: true,
        }));
        return { ...current, banners: [...existing, ...slides] };
      });
      if (failures.length) {
        setError(
          `${failures.length} image(s) could not be uploaded. The successful images have been added as slides.`,
        );
      } else {
        flash(`${urls.length} slide image(s) added. Publish changes to show them.`);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function uploadGalleryPhotos(files, albumIndex = null) {
    if (!files.length) return;
    setBusy(true);
    setError("");
    try {
      const results = await uploadImageBatch(files);
      const uploaded = results.filter((result) => result.url);
      const failed = results.filter((result) => result.error);
      if (!uploaded.length) throw failed[0]?.error || Error("Photo upload failed.");
      setContent((c) => ({
        ...c,
        gallery: albumIndex === null
          ? [...(c.gallery || []), ...uploaded.map(({ url, name }) => ({
              titleNe: "", titleEn: name.replace(/\.[^.]+$/, ""), image: url, images: [], date: "",
            }))]
          : (c.gallery || []).map((album, index) => index === albumIndex
              ? { ...album, images: [...(album.images || []), ...uploaded.map((photo) => photo.url)] }
              : album),
      }));
      if (failed.length) setError(`${failed.length} photo(s) failed to upload. Successful photos were added.`);
      else flash(`${uploaded.length} photo(s) added. Publish changes to show them.`);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  if (!logged)
    return (
      <div className="login-shell">
        <div className="login-card">
          <div className="monogram">P</div>
          <div className="overline">PALLABI COOPERATIVE</div>
          <h1>Content Studio</h1>
          <p>Sign in to manage the cooperative website.</p>
          <form onSubmit={login}>
            <label>
              Email
              <input
                type="email"
                autoComplete="username"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                required
              />
            </label>
            <label>
              Password
              <input
                autoComplete="current-password"
                type="password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                required
              />
            </label>
            {error && <div className="error">{error}</div>}
            <button disabled={busy}>
              {busy ? "Signing in…" : "Sign in securely"} <span>→</span>
            </button>
          </form>
          <a href="/" className="back">
            ← Return to website
          </a>
        </div>
      </div>
    );
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">P</div>
          <div>
            <b>Pallabi</b>
            <small>CONTENT STUDIO</small>
          </div>
        </div>
        <div className="side-label">WEBSITE CONTENT</div>
        <nav>
          {areas.map((a) => (
            <button
              key={a.key}
              title={a.label}
              className={active === a.key ? "selected" : ""}
              onClick={() => {
                setActive(a.key);
                setFilter("");
              }}
            >
              <i>{a.icon}</i>
              {a.label}
              {!a.single && <small>{content[a.key]?.length || 0}</small>}
            </button>
          ))}
          {role === "admin" && (
            <button
              className={active === "adminUsers" ? "selected" : ""}
              onClick={() => setActive("adminUsers")}
            >
              <i>♙</i>Admin accounts
            </button>
          )}
        </nav>
        <div className="sidebottom">
          <span
            className={`status-dot ${dbOnline ? "online" : "offline"}`}
          ></span>
          {dbOnline ? "Connected to MongoDB" : "Database offline · retrying"}
          <button onClick={logout}>↪ Sign out</button>
        </div>
      </aside>
      <main className="workspace">
        <header className="topbar">
          <div>
            <span>Website management</span>
            <b> / {current.label}</b>
          </div>
          <div className="top-actions">
            <a href="/" target="_blank">
              View website ↗
            </a>
            {active !== "adminUsers" && (
              <button onClick={save} disabled={busy}>
                {busy ? "Saving…" : "Publish changes"}
              </button>
            )}
          </div>
        </header>
        <section className="content-area">
          <div className="page-heading">
            <div>
              <div className="overline">CONTENT MANAGEMENT</div>
              <h1>{current.label}</h1>
              <p>
                {active === "homepage"
                  ? "Edit homepage content and choose a single hero image or a rotating slideshow here."
                  : active === "popups"
                    ? "Choose whether visitors see one popup or can move between multiple active popups."
                    : active === "settings"
                      ? "Update public contact details and seasonal office hours."
                      : "Manage content shown on the public website."}
              </p>
            </div>
            {active === "gallery" ? (
              <div className="media-actions">
                <label className="add bulk-upload">
                  {busy ? "Uploading…" : "＋ Add multiple photos"}
                  <input type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={busy}
                    onChange={(event) => {
                      const files = [...(event.target.files || [])];
                      event.target.value = "";
                      uploadGalleryPhotos(files);
                    }} />
                </label>
                <button className="add" onClick={() => addItem()}>＋ Add album</button>
              </div>
            ) : !current.single && active !== "adminUsers" && (
              <button className="add" onClick={() => addItem()}>
                ＋ Add {current.label.slice(0, -1)}
              </button>
            )}
          </div>
          {error && <div className="error banner-error">{error}</div>}
          {active === "adminUsers" ? (
            <AccountManagement />
          ) : current.single ? (
            <>
              <div className="form-grid">
                {current.fields.map(([key, label, type]) => (
                  <Field
                    disabled={busy}
                    key={key}
                    field={key}
                    label={label}
                    type={type}
                    value={content[active]?.[key] ?? ""}
                    onChange={(v) => changeSingle(active, key, v)}
                    upload={upload}
                    wide={
                      type === "textarea" || type === "image" || type === "pdf"
                    }
                  />
                ))}
              </div>
              {active === "homepage" && (
                <section className="media-manager">
                  <div className="manager-heading">
                    <div>
                      <h2>Hero banner</h2>
                      <p>Single image replaces the hero. Slideshow lets you add several images in one upload.</p>
                    </div>
                    <div className="mode-switch" role="radiogroup" aria-label="Hero banner display mode">
                      {["single", "multiple"].map((mode) => (
                        <label
                          className={(content.bannerMode || "single") === mode ? "selected" : ""}
                          key={mode}
                        >
                          <input
                            type="radio"
                            name="banner-mode"
                            value={mode}
                            checked={(content.bannerMode || "single") === mode}
                            onChange={() => setContent((c) => ({ ...c, bannerMode: mode }))}
                          />
                          {mode === "single" ? "Single image" : "Slideshow"}
                        </label>
                      ))}
                    </div>
                  </div>
                  {(content.bannerMode || "single") === "single" ? (
                    <Field
                      disabled={busy}
                      field="bannerImage"
                      label="Single hero banner image"
                      type="image"
                      value={
                        content.homepage?.bannerImage ||
                        (content.banners || [])
                          .filter(
                            (item) =>
                              item.image &&
                              (item.active === true || item.active === "true"),
                          )
                          .sort(
                            (a, b) =>
                              Number(b.priority || 0) - Number(a.priority || 0),
                          )[0]?.image ||
                        ""
                      }
                      onChange={(value) => changeSingle("homepage", "bannerImage", value)}
                      upload={upload}
                      wide
                    />
                  ) : (
                    <>
                      <p className="manager-help">Added images become active slides. Set their order or pause a slide below, then publish.</p>
                      <label className="add bulk-upload">
                        {busy ? "Uploading…" : "＋ Add multiple images"}
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          multiple
                          disabled={busy}
                          onChange={(event) => {
                            const files = [...(event.target.files || [])];
                            event.target.value = "";
                            uploadBannerImages(files);
                          }}
                        />
                      </label>
                      <div className="banner-slide-list">
                        {(content.banners || []).map((item, index) => (
                          <article className="record" key={index}>
                            <div className="record-header">
                              <span>
                                {String(index + 1).padStart(2, "0")} <b>{item.titleNe || item.titleEn || `Slide ${index + 1}`}</b>
                                <em className={`record-status ${item.active ? "is-active" : "is-inactive"}`}>
                                  {item.active ? "Active" : "Inactive"}
                                </em>
                              </span>
                              <button className="remove" disabled={busy} onClick={() => removeItem(index, "banners")}>Remove</button>
                            </div>
                            <div className="form-grid">
                              {bannerArea.fields.map(([key, label, type]) => (
                                <Field
                                  disabled={busy}
                                  key={key}
                                  field={key}
                                  label={label}
                                  type={type}
                                  value={item[key] ?? ""}
                                  onChange={(value) => changeItem(index, key, value, "banners")}
                                  upload={upload}
                                  wide={type === "textarea" || type === "image" || type === "pdf"}
                                />
                              ))}
                            </div>
                          </article>
                        ))}
                        {!(content.banners || []).length && (
                          <div className="empty-slide">No slides yet. Add multiple images above to start the slideshow.</div>
                        )}
                      </div>
                    </>
                  )}
                </section>
              )}
            </>
          ) : (
            <>
              {active === "popups" && (
                <section className="media-manager popup-manager">
                  <div className="manager-heading">
                    <div>
                      <h2>Popup display</h2>
                      <p>
                        {(content.popupMode || "multiple") === "single"
                          ? "Only the highest-priority active popup will appear."
                          : "Each active popup can be browsed using the previous and next controls."}
                      </p>
                    </div>
                    <div className="mode-switch" role="radiogroup" aria-label="Popup display mode">
                      {["single", "multiple"].map((mode) => (
                        <label
                          className={(content.popupMode || "multiple") === mode ? "selected" : ""}
                          key={mode}
                        >
                          <input
                            type="radio"
                            name="popup-mode"
                            value={mode}
                            checked={(content.popupMode || "multiple") === mode}
                            onChange={() => setContent((c) => ({ ...c, popupMode: mode }))}
                          />
                          {mode === "single" ? "Single popup" : "Multiple popups"}
                        </label>
                      ))}
                    </div>
                  </div>
                </section>
              )}
              <div className="records">
              {(content[active] || []).length === 0 && (
                <div className="empty">
                  <span>{current.icon}</span>
                  <h2>No {current.label.toLowerCase()} yet</h2>
                  <p>Add an item to publish it on the website.</p>
                  <button className="add" onClick={() => addItem()}>
                    ＋ Add first item
                  </button>
                </div>
              )}
              {(content[active] || []).map((item, index) => (
                <article className="record" key={index}>
                  <div className="record-header">
                    <span>
                      {String(index + 1).padStart(2, "0")}{" "}
                      <b>
                        {item.titleEn ||
                          item.nameEn ||
                          item.titleNe ||
                          item.nameNe ||
                          current.label.slice(0, -1)}
                      </b>
                      {active === "popups" && (
                        <em
                          className={`record-status ${item.active ? "is-active" : "is-inactive"}`}
                        >
                          {item.active ? "Active" : "Inactive"}
                        </em>
                      )}
                    </span>
                    <button
                      className="remove"
                      disabled={busy}
                      onClick={() => removeItem(index)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="form-grid">
                    {current.fields.map(([key, label, type]) => (
                      <Field
                        disabled={busy}
                        key={key}
                        field={key}
                        label={label}
                        type={type}
                        value={item[key] ?? ""}
                        onChange={(v) => changeItem(index, key, v)}
                        onFileName={active === "downloads" && key === "url"
                          ? (name) => changeItem(index, "fileName", name) : undefined}
                        upload={upload}
                        wide={
                          type === "textarea" ||
                          type === "image" ||
                          type === "pdf" || type === "file"
                        }
                      />
                    ))}
                  </div>
                  {active === "gallery" && (
                    <div className="record-extra">
                      <div className="manager-heading">
                        <div><h2>More album photos</h2><p>Keep the cover and add more photos to this album.</p></div>
                        <label className="add bulk-upload">
                          ＋ Add photos
                          <input type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={busy}
                            onChange={(event) => {
                              const files = [...(event.target.files || [])];
                              event.target.value = "";
                              uploadGalleryPhotos(files, index);
                            }} />
                        </label>
                      </div>
                      <div className="extra-photo-grid">
                        {(item.images || []).map((image, photoIndex) => (
                          <div key={`${image}-${photoIndex}`}>
                            <img src={image} alt={`Album photo ${photoIndex + 1}`} />
                            <button className="remove" disabled={busy} onClick={() => changeItem(index, "images", item.images.filter((_, i) => i !== photoIndex))}>Remove</button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {active === "services" && (
                    <div className="record-extra">
                      <div className="manager-heading">
                        <div><h2>Services within this category</h2><p>Add products, loan schemes or remittance providers with photos and logos.</p></div>
                        <button className="add" onClick={() => addServiceItem(index)}>＋ Add item</button>
                      </div>
                      <div className="nested-records">
                        {(item.items || []).map((child, childIndex) => (
                          <article className="record" key={childIndex}>
                            <div className="record-header">
                              <b>{child.titleEn || child.titleNe || `Item ${childIndex + 1}`}</b>
                              <button className="remove" disabled={busy} onClick={() => removeServiceItem(index, childIndex)}>Remove</button>
                            </div>
                            <div className="form-grid">
                              {serviceItemFields.map(([key, label, type]) => (
                                <Field disabled={busy} key={key} field={key} label={label} type={type} value={child[key] ?? ""}
                                  onChange={(value) => changeServiceItem(index, childIndex, key, value)}
                                  upload={upload} wide={type === "textarea" || type === "image"} />
                              ))}
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              ))}
              </div>
            </>
          )}
          {active !== "adminUsers" && (
            <div className="bottom-save">
              <span>Changes are saved in MongoDB when you publish.</span>
              <button onClick={save} disabled={busy}>
                {busy ? "Saving…" : "Publish changes"}
              </button>
            </div>
          )}
        </section>
      </main>
      {toast && <div className="toast">✓ {toast}</div>}
    </div>
  );
}

function AccountManagement() {
  const [users, setUsers] = useState([]),
    [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [accountRole, setAccountRole] = useState("admin"),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  async function load() {
    try {
      const r = await fetch(api("/api/admin/users"), {
        credentials: "include",
      });
      const d = await r.json();
      if (!r.ok) throw Error(d.error || "Could not load accounts");
      setUsers(d);
      setError("");
    } catch (e) {
      setError(e.message);
    }
  }
  useEffect(() => {
    load();
  }, []);
  async function add(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const r = await fetch(api("/api/admin/users"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password, role: accountRole }),
      });
      const d = await r.json();
      if (!r.ok) throw Error(d.error || "Could not create account");
      setEmail("");
      setPassword("");
      setMessage("Account added.");
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  async function remove(user) {
    if (!confirm(`Remove admin account ${user.email}?`)) return;
    setError("");
    setMessage("");
    try {
      const r = await fetch(api(`/api/admin/users/${user.id}`), {
        method: "DELETE",
        credentials: "include",
      });
      const d = await r.json();
      if (!r.ok) throw Error(d.error || "Could not remove account");
      setUsers((list) => list.filter((x) => x.id !== user.id));
      setMessage("Account removed.");
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <div className="account-management">
      <div className="account-intro">
        <h2>Administrator access</h2>
        <p>
          Add separate sign-in accounts for administrators or content editors.
          Passwords are stored as secure hashes.
        </p>
      </div>
      {error && <div className="error banner-error">{error}</div>}
      {message && <div className="account-success">✓ {message}</div>}
      <div className="account-layout">
        <form className="account-form" onSubmit={add}>
          <h3>Add an account</h3>
          <label className="field">
            <span>Email address</span>
            <input
              type="email"
              autoComplete="off"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="field">
            <span>Temporary password (10+ characters)</span>
            <input
              type="password"
              minLength="10"
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <label className="field">
            <span>Access level</span>
            <select
              value={accountRole}
              onChange={(e) => setAccountRole(e.target.value)}
            >
              <option value="admin">
                Administrator · manage accounts and content
              </option>
              <option value="editor">
                Content editor · manage website content
              </option>
            </select>
          </label>
          <button disabled={busy}>{busy ? "Adding…" : "Add account"}</button>
        </form>
        <div className="account-list">
          <h3>
            Current accounts <span>{users.length}</span>
          </h3>
          {users.map((u) => (
            <div className="account-row" key={u.id}>
              <div>
                <b>{u.email}</b>
                <small>
                  {u.role === "admin" ? "Administrator" : "Content editor"} ·
                  added{" "}
                  {u.createdAt
                    ? new Date(u.createdAt).toLocaleDateString()
                    : ""}
                </small>
              </div>
              <button onClick={() => remove(u)}>Remove</button>
            </div>
          ))}
          {!users.length && !error && <p>No admin accounts found.</p>}
        </div>
      </div>
      <p className="account-footnote">
        At least one administrator is required. An administrator cannot remove
        their own account.
      </p>
    </div>
  );
}

function Field({ field, label, type, value, onChange, onFileName, upload, wide, disabled }) {
  if (type === "service-group")
    return (
      <label className={`field ${wide ? "wide" : ""}`}>
        <span>{label}</span>
        <select value={value || ""} onChange={(e) => onChange(e.target.value)}>
          <option value="">Automatic from name</option>
          <option value="general">General service</option>
          <option value="savings">Savings</option>
          <option value="loans">Loan schemes</option>
          <option value="remittance">Remittance</option>
          <option value="insurance">Insurance</option>
        </select>
      </label>
    );
  if (type === "toggle")
    return (
      <div className={`field ${wide ? "wide" : ""}`}>
        <span>{label}</span>
        <label className="toggle-control">
          <input
            type="checkbox"
            checked={Boolean(value)}
            onChange={(e) => onChange(e.target.checked)}
          />
          <i></i>
          <b>
            {value
              ? "Active · visible on website"
              : "Inactive · saved but hidden"}
          </b>
        </label>
      </div>
    );
  if (type === "image" || type === "pdf" || type === "file")
    return (
      <div className={`field ${wide ? "wide" : ""}`}>
        <span>{label}</span>
        <div className={`upload-control ${value ? "has-file" : ""}`}>
          {value && type === "image" && (
            <img src={value} alt="Uploaded preview" />
          )}
          {value && type === "pdf" && (
            <div className="pdf-preview">
              <strong>PDF</strong>
              <a href={value} target="_blank" rel="noreferrer">
                Open uploaded document
              </a>
            </div>
          )}
          {value && type === "file" && (
            <a href={value} target="_blank" rel="noreferrer">Open uploaded material ↗</a>
          )}
          <input
            className="url-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Uploaded file URL appears here"
          />
          <div className="file-row">
            <div>
              <b>
                {type === "pdf" ? "Choose a PDF file" : type === "file" ? "Choose a document" : "Choose an image file"}
              </b>
              <small>
                {type === "file" ? "PDF, Office, ZIP or TXT · maximum 20 MB" : type === "pdf"
                  ? "PDF · maximum 20 MB"
                  : "JPG, PNG or WebP · maximum 20 MB"}
              </small>
            </div>
            <label className="file-picker">
              <input
                type="file"
                disabled={disabled}
                accept={
                  type === "file" ? ".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip,.txt" : type === "pdf"
                    ? "application/pdf"
                    : "image/jpeg,image/png,image/webp"
                }
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) upload(file, (url) => { onChange(url); onFileName?.(file.name); });
                  e.target.value = "";
                }}
              />
              <span>{value ? "Replace file" : "Choose file"}</span>
            </label>
          </div>
        </div>
      </div>
    );
  return (
    <label className={`field ${wide ? "wide" : ""}`}>
      <span>{label}</span>
      {type === "textarea" ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
        />
      ) : (
        <input
          type={type === "number" ? "number" : "text"}
          value={value}
          onChange={(e) =>
            onChange(
              type === "number" ? Number(e.target.value) : e.target.value,
            )
          }
          placeholder={label}
        />
      )}
    </label>
  );
}
