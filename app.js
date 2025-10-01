import React, { useEffect, useMemo, useState } from "react";

/** --- Simple i18n (EN/FR) --- */
const M = {
en: {
brand: "Future Stars",
tagline: "We learn, we grow, we shine",
nav_offer: "What we offer",
nav_apply: "Apply",
nav_choose: "Choose a tutor",
nav_assist: "Assist",
hero_cta_apply: "Open application",
hero_cta_choose: "Choose a tutor",
section_offer_title: "What we offer",
section_offer_points: [
"1:1 online lessons for ages 3–18",
"English • French • Spanish • Chinese",
"Safe, parent-approved tutors",
"Flexible schedules & fair pricing"
],
section_apply_title: "Apply",
apply_teacher: "Teacher",
apply_parent: "Parent / Student",
modal_close: "Close",
teacher_form_title: "Teacher Application",
teacher_name: "Full name",
teacher_email: "Email",
teacher_phone: "Phone/WhatsApp",
teacher_langs: "Languages you teach",
teacher_subjects: "Subjects",
teacher_rate: "Hourly rate (CFA)",
teacher_upload_cert: "Certificate (PDF/JPG/PNG)",
teacher_upload_video: "Intro video (link)",
teacher_agree: "I accept the contract terms.",
submit: "Submit",
parent_form_title: "Parent/Student Application",
learner_name: "Learner name",
learner_age: "Age",
goal_label: "Goals",
choose_title: "Choose a tutor",
search_placeholder: "Search subject, language, name…",
language: "Language",
subject: "Subject",
all: "All",
book: "Book",
pay_now: "Pay (PayDunya)",
availability: "Availability",
rating: "Rating",
rate: "Rate",
cfa_hour: "CFA / hour",
ages_note: "Ages 3–18 • English • French • Spanish • Chinese",
assist_title: "Assist",
assist_text:
"Questions? Need help booking, refunds, or placement tests? Chat with us on WhatsApp.",
open_application: "Open application",
admin_hint:
"Admin: accepted teachers will appear here automatically with their photo and profile."
},
fr: {
brand: "Future Stars",
tagline: "On apprend, on grandit, on brille",
nav_offer: "Notre offre",
nav_apply: "Candidater",
nav_choose: "Choisir un tuteur",
nav_assist: "Assistance",
hero_cta_apply: "Ouvrir la candidature",
hero_cta_choose: "Choisir un tuteur",
section_offer_title: "Notre offre",
section_offer_points: [
"Cours en ligne 1:1 pour 3–18 ans",
"Anglais • Français • Espagnol • Chinois",
"Tuteurs sûrs et approuvés par les parents",
"Horaires flexibles & tarifs équitables"
],
section_apply_title: "Candidater",
apply_teacher: "Enseignant",
apply_parent: "Parent / Élève",
modal_close: "Fermer",
teacher_form_title: "Candidature Enseignant",
teacher_name: "Nom complet",
teacher_email: "E-mail",
teacher_phone: "Téléphone/WhatsApp",
teacher_langs: "Langues enseignées",
teacher_subjects: "Matières",
teacher_rate: "Tarif horaire (CFA)",
teacher_upload_cert: "Certificat (PDF/JPG/PNG)",
teacher_upload_video: "Vidéo de présentation (lien)",
teacher_agree: "J’accepte les conditions du contrat.",
submit: "Envoyer",
parent_form_title: "Candidature Parent/Élève",
learner_name: "Nom de l’élève",
learner_age: "Âge",
goal_label: "Objectifs",
choose_title: "Choisir un tuteur",
search_placeholder: "Rechercher matière, langue, nom…",
language: "Langue",
subject: "Matière",
all: "Tous",
book: "Réserver",
pay_now: "Payer (PayDunya)",
availability: "Disponibilités",
rating: "Note",
rate: "Tarif",
cfa_hour: "CFA / heure",
ages_note: "3–18 ans • Anglais • Français • Espagnol • Chinois",
assist_title: "Assistance",
assist_text:
"Des questions ? Besoin d’aide pour réserver, rembourser, ou un test de niveau ? Écrivez-nous sur WhatsApp.",
open_application: "Ouvrir la candidature",
admin_hint:
"Admin : les enseignants acceptés s’afficheront ici automatiquement avec leur photo et profil."
}
};

/** --- Tiny UI helpers --- */
const Star = () => (
<span aria-hidden="true" style={{ marginRight: 8 }}>⭐</span>
);

const Pill = ({ children }) => (
<span
style={{
display: "inline-block",
padding: "4px 10px",
borderRadius: 999,
background: "#ffe6f0",
border: "1px solid #ffd1e1",
fontSize: 12,
marginRight: 6,
marginBottom: 6
}}
>
{children}
</span>
);

/** --- Modal component --- */
const Modal = ({ open, onClose, title, children }) => {
if (!open) return null;
return (
<div
role="dialog"
aria-modal="true"
style={{
position: "fixed",
inset: 0,
background: "rgba(0,0,0,0.35)",
display: "grid",
placeItems: "center",
zIndex: 1000
}}
onClick={onClose}
>
<div
style={{
background: "#fff",
width: "min(720px, 92vw)",
borderRadius: 16,
boxShadow: "0 20px 60px rgba(0,0,0,.2)",
overflow: "hidden"
}}
onClick={(e) => e.stopPropagation()}
>
<div style={{ padding: 20, borderBottom: "1px solid #eee" }}>
<h3 style={{ margin: 0 }}>{title}</h3>
</div>
<div style={{ padding: 20 }}>{children}</div>
<div
style={{
padding: 16,
borderTop: "1px solid #eee",
textAlign: "right"
}}
>
<button
onClick={onClose}
style={{
padding: "10px 16px",
borderRadius: 10,
background: "#ffd7e6",
border: "1px solid #ffb3cf",
cursor: "pointer"
}}
>
✖
</button>
</div>
</div>
</div>
);
};

/** --- Fallback tutors (in case tutors.json isn't reachable on CodePen) --- */
const FALLBACK_TUTORS = [
{
id: "fallback-1",
name: "Sample Tutor",
avatar: "https://i.pravatar.cc/120?img=8",
languages: ["English", "French"],
subjects: ["English"],
rate_cfa: 5000,
rating: 4.7,
bio: "Demo tutor (remove when your tutors.json loads).",
availability: ["Tue 14:00", "Thu 16:30"],
video: ""
}
];

/** --- Main App --- */
export default function App() {
const [lang, setLang] = useState("en");
const T = useMemo(() => M[lang], [lang]);

const [openTeacher, setOpenTeacher] = useState(false);
const [openParent, setOpenParent] = useState(false);

const [tutors, setTutors] = useState(FALLBACK_TUTORS);
const [query, setQuery] = useState("");
const [filterLang, setFilterLang] = useState("All");
const [filterSubj, setFilterSubj] = useState("All");

// Try to load /tutors.json if available; otherwise use window.TUTORS or fallback
useEffect(() => {
let cancelled = false;

async function load() {
try {
if (window && window.TUTORS && Array.isArray(window.TUTORS)) {
if (!cancelled) setTutors(window.TUTORS);
return;
}
} catch (_) {}

try {
const res = await fetch("/tutors.json", { cache: "no-store" });
if (res.ok) {
const data = await res.json();
if (!cancelled && Array.isArray(data)) setTutors(data);
}
} catch (_) {
// keep fallback
}
}
load();
return () => {
cancelled = true;
};
}, []);

const allLanguages = useMemo(() => {
const s = new Set();
tutors.forEach((t) => t.languages.forEach((l) => s.add(l)));
return ["All", ...Array.from(s)];
}, [tutors]);

const allSubjects = useMemo(() => {
const s = new Set();
tutors.forEach((t) => t.subjects.forEach((l) => s.add(l)));
return ["All", ...Array.from(s)];
}, [tutors]);

const filtered = tutors.filter((t) => {
const q = query.trim().toLowerCase();
const matchesQuery =
!q ||
t.name.toLowerCase().includes(q) ||
t.bio.toLowerCase().includes(q) ||
t.languages.join(" ").toLowerCase().includes(q) ||
t.subjects.join(" ").toLowerCase().includes(q);

const matchesLang =
filterLang === "All" || t.languages.includes(filterLang);
const matchesSubj =
filterSubj === "All" || t.subjects.includes(filterSubj);

return matchesQuery && matchesLang && matchesSubj;
});

return (
<div style={{ fontFamily: "Inter, system-ui, Arial, sans-serif", color: "#222" }}>
{/* Header */}
<header
style={{
position: "sticky",
top: 0,
zIndex: 50,
background: "#fff",
borderBottom: "1px solid #f4cddd"
}}
>
<div
style={{
maxWidth: 1100,
margin: "0 auto",
padding: "12px 16px",
display: "flex",
alignItems: "center",
justifyContent: "space-between",
gap: 12
}}
>
<div style={{ display: "flex", alignItems: "center", gap: 8 }}>
<Star />
<strong style={{ fontSize: 18 }}>{T.brand}</strong>
</div>
<nav style={{ display: "flex", gap: 14, fontSize: 14 }}>
<a href="#offer">{T.nav_offer}</a>
<a href="#apply">{T.nav_apply}</a>
<a href="#choose">{T.nav_choose}</a>
<a href="#assist">{T.nav_assist}</a>
</nav>
<div style={{ display: "flex", gap: 8 }}>
<button
onClick={() => setLang((l) => (l === "en" ? "fr" : "en"))}
style={{
padding: "8px 10px",
borderRadius: 10,
background: "#ffe6f0",
border: "1px solid #ffd1e1",
cursor: "pointer"
}}
aria-label="Switch language"
>
{lang === "en" ? "FR" : "EN"}
</button>
<button
onClick={() => setOpenTeacher(true)}
style={{
padding: "8px 10px",
borderRadius: 10,
background: "#ffd7e6",
border: "1px solid #ffb3cf",
cursor: "pointer"
}}
>
{T.apply_teacher}
</button>
<button
onClick={() => setOpenParent(true)}
style={{
padding: "8px 10px",
borderRadius: 10,
background: "#ffd7e6",
border: "1px solid #ffb3cf",
cursor: "pointer"
}}
>
{T.apply_parent}
</button>
</div>
</div>
</header>

{/* Hero */}
<section
style={{
background: "#fff0f6",
borderBottom: "1px solid #f4cddd"
}}
>
<div
style={{
maxWidth: 1100,
margin: "0 auto",
padding: "32px 16px",
display: "grid",
gridTemplateColumns: "1.1fr .9fr",
gap: 24
}}
>
<div>
<h1 style={{ marginTop: 0 }}>{T.tagline}</h1>
<p style={{ color: "#555" }}>{T.ages_note}</p>
<div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
<button
onClick={() => setOpenParent(true)}
style={btnPrimary}
>
{T.hero_cta_apply}
</button>
<a href="#choose" style={{ ...btnGhost }}>
{T.hero_cta_choose}
</a>
</div>
</div>
<div
aria-hidden="true"
style={{
background:
"radial-gradient(90% 80% at 30% 20%, #ffe6f0, transparent), #fff",
border: "1px solid #ffd1e1",
borderRadius: 16,
minHeight: 220
}}
/>
</div>
</section>

{/* Offer */}
<section id="offer">
<div style={{ maxWidth: 1100, margin: "0 auto", padding: "36px 16px" }}>
<h2>{T.section_offer_title}</h2>
<div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
{T.section_offer_points.map((p, i) => (
<Pill key={i}>{p}</Pill>
))}
</div>
</div>
</section>

{/* Apply shortcuts */}
<section
id="apply"
style={{ background: "#fff7fa", borderTop: "1px solid #f4cddd" }}
>
<div style={{ maxWidth: 1100, margin: "0 auto", padding: "36px 16px" }}>
<h2>{T.section_apply_title}</h2>
<div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
<button onClick={() => setOpenTeacher(true)} style={btnPrimary}>
{T.apply_teacher}
</button>
<button onClick={() => setOpenParent(true)} style={btnPrimary}>
{T.apply_parent}
</button>
<span style={{ color: "#777", fontSize: 13 }}>{T.admin_hint}</span>
</div>
</div>
</section>

{/* Choose a tutor */}
<section id="choose">
<div style={{ maxWidth: 1100, margin: "0 auto", padding: "36px 16px" }}>
<h2>{T.choose_title}</h2>

{/* Filters */}
<div
style={{
display: "grid",
gridTemplateColumns: "1fr 180px 180px",
gap: 10,
marginBottom: 16
}}
>
<input
placeholder={T.search_placeholder}
value={query}
onChange={(e) => setQuery(e.target.value)}
style={input}
/>
<select
value={filterLang}
onChange={(e) => setFilterLang(e.target.value)}
style={input}
>
{allLanguages.map((l) => (
<option key={l} value={l}>
{l === "All" ? T.all : l}
</option>
))}
</select>
<select
value={filterSubj}
onChange={(e) => setFilterSubj(e.target.value)}
style={input}
>
{allSubjects.map((s) => (
<option key={s} value={s}>
{s === "All" ? T.all : s}
</option>
))}
</select>
</div>

{/* Cards */}
<div
style={{
display: "grid",
gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
gap: 16
}}
>
{filtered.map((t) => (
<article
key={t.id}
style={{
border: "1px solid #ffd1e1",
background: "#fff",
borderRadius: 16,
padding: 14
}}
>
<div style={{ display: "flex", gap: 12 }}>
<img
src={t.avatar}
alt={t.name}
width={64}
height={64}
style={{ borderRadius: 12, objectFit: "cover" }}
/>
<div>
<strong>{t.name}</strong>
<div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>
{T.rating}: {t.rating.toFixed(1)} • {T.rate}: {t.rate_cfa.toLocaleString()} {T.cfa_hour}
</div>
<div style={{ marginTop: 6 }}>
{t.languages.map((l) => (
<Pill key={l}>{l}</Pill>
))}
{t.subjects.map((s) => (
<Pill key={s}>{s}</Pill>
))}
</div>
</div>
</div>

<p style={{ fontSize: 14, color: "#444" }}>{t.bio}</p>

{t.video ? (
<div style={{ marginBottom: 10 }}>
<div style={{ position: "relative", paddingTop: "56.25%" }}>
<iframe
src={t.video}
title={`${t.name} intro`}
allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
allowFullScreen
style={{
position: "absolute",
inset: 0,
width: "100%",
height: "100%",
border: 0,
borderRadius: 12
}}
/>
</div>
</div>
) : null}

<div style={{ fontSize: 13, color: "#555", marginBottom: 8 }}>
<strong>{T.availability}:</strong>{" "}
{t.availability && t.availability.length
? t.availability.join(" • ")
: "—"}
</div>

<div style={{ display: "flex", gap: 8 }}>
<a
href={`https://paydunya.com/pay/your-link?ref=${t.id}`}
target="_blank"
rel="noreferrer"
style={btnPrimary}
>
{T.pay_now}
</a>
<a
href={`#book-${t.id}`}
style={btnGhost}
onClick={(e) => {
e.preventDefault();
alert(
"Booking demo — replace with your real booking/Zoom logic or teacher portal calendar."
);
}}
>
{T.book}
</a>
</div>
</article>
))}
</div>
</div>
</section>

{/* Assist */}
<section
id="assist"
style={{ background: "#fff7fa", borderTop: "1px solid #f4cddd" }}
>
<div style={{ maxWidth: 1100, margin: "0 auto", padding: "36px 16px" }}>
<h2>{T.assist_title}</h2>
<p style={{ color: "#555" }}>{T.assist_text}</p>
</div>
</section>

{/* Teacher Application Modal */}
<Modal
open={openTeacher}
onClose={() => setOpenTeacher(false)}
title={T.teacher_form_title}
>
<form
onSubmit={(e) => {
e.preventDefault();
alert("Teacher application submitted (demo).");
setOpenTeacher(false);
}}
>
<div style={grid2}>
<label style={label}>
{T.teacher_name}
<input required type="text" style={input} />
</label>
<label style={label}>
{T.teacher_email}
<input required type="email" style={input} />
</label>
<label style={label}>
{T.teacher_phone}
<input required type="tel" style={input} />
</label>
<label style={label}>
{T.teacher_langs}
<input type="text" placeholder="English, French…" style={input} />
</label>
<label style={label}>
{T.teacher_subjects}
<input type="text" placeholder="English / French / …" style={input} />
</label>
<label style={label}>
{T.teacher_rate}
<input type="number" min="0" step="100" style={input} />
</label>
<label style={label}>
{T.teacher_upload_cert}
<input type="file" accept=".pdf,.png,.jpg,.jpeg" style={input} />
</label>
<label style={label}>
{T.teacher_upload_video}
<input type="url" placeholder="https://…" style={input} />
</label>
</div>
<label style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 12 }}>
<input required type="checkbox" /> {T.teacher_agree}
</label>
<div style={{ textAlign: "right", marginTop: 16 }}>
<button type="submit" style={btnPrimary}>{T.submit}</button>
</div>
</form>
</Modal>

{/* Parent/Student Application Modal */}
<Modal
open={openParent}
onClose={() => setOpenParent(false)}
title={T.parent_form_title}
>
<form
onSubmit={(e) => {
e.preventDefault();
alert("Parent/Student application submitted (demo).");
setOpenParent(false);
}}
>
<div style={grid2}>
<label style={label}>
{T.learner_name}
<input required type="text" style={input} />
</label>
<label style={label}>
{T.learner_age}
<input required type="number" min="3" max="18" style={input} />
</label>
<label style={label}>
{T.language}
<input type="text" placeholder="English / French / …" style={input} />
</label>
<label style={label}>
{T.subject}
<input type="text" placeholder="English / Spanish / Chinese…" style={input} />
</label>
<label style={{ ...label, gridColumn: "1 / -1" }}>
{T.goal_label}
<textarea rows={4} style={input} placeholder="e.g., Phonics, Speaking confidence, DELF A1…" />
</label>
</div>
<div style={{ textAlign: "right", marginTop: 16 }}>
<button type="submit" style={btnPrimary}>{T.submit}</button>
</div>
</form>
</Modal>

{/* Footer */}
<footer
style={{
borderTop: "1px solid #f4cddd",
background: "#fff",
marginTop: 24
}}
>
<div style={{ maxWidth: 1100, margin: "0 auto", padding: "18px 16px", fontSize: 13, color: "#666" }}>
© {new Date().getFullYear()} Future Stars
</div>
</footer>
</div>
);
}

/** --- Styles --- */
const btnPrimary = {
display: "inline-block",
background: "#ff4081",
color: "#fff",
border: "1px solid #e73370",
padding: "10px 14px",
borderRadius: 12,
textDecoration: "none",
cursor: "pointer"
};

const btnGhost = {
display: "inline-block",
background: "#fff",
color: "#ff4081",
border: "1px solid #ffb3cf",
padding: "10px 14px",
borderRadius: 12,
textDecoration: "none",
cursor: "pointer"
};

const input = {
width: "100%",
padding: "10px 12px",
borderRadius: 10,
border: "1px solid #ffd1e1",
outline: "none"
};

const label = {
display: "grid",
gap: 6,
fontSize: 13
};

const grid2 = {
display: "grid",
gridTemplateColumns: "1fr 1fr",
gap: 12
};