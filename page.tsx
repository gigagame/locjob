"use client";

import { useEffect, useMemo, useState } from "react";

type Job = {
  id: string;
  title: string;
  company: string;
  city: string;
  category: string;
  contract_type: string;
  description: string;
  apply_url: string;
  source_name: string;
  published_at: string;
  deadline: string | null;
  featured: boolean;
};

const demoJobs: Job[] = [
  { id:"demo-1", title:"Technicien de suivi des travaux VRD", company:"Entreprise de construction", city:"Agadir", category:"BTP / Génie civil", contract_type:"CDI", description:"Suivi de chantier, contrôle de l'avancement et coordination des travaux VRD.", apply_url:"#", source_name:"Exemple LOCJOB", published_at:"2026-11-25", deadline:null, featured:true },
  { id:"demo-2", title:"Assistant administratif", company:"Société de services", city:"Casablanca", category:"Administration", contract_type:"CDD", description:"Gestion administrative, classement et suivi des dossiers.", apply_url:"#", source_name:"Exemple LOCJOB", published_at:"2026-11-24", deadline:null, featured:false },
  { id:"demo-3", title:"Développeur web junior", company:"Agence digitale", city:"Rabat", category:"Informatique", contract_type:"Stage / Premier emploi", description:"Participation au développement et à la maintenance d'applications web.", apply_url:"#", source_name:"Exemple LOCJOB", published_at:"2026-11-23", deadline:null, featured:false },
  { id:"demo-4", title:"Commercial terrain", company:"Distribution", city:"Marrakech", category:"Commerce", contract_type:"CDI", description:"Prospection, suivi des clients et développement commercial.", apply_url:"#", source_name:"Exemple LOCJOB", published_at:"2026-11-22", deadline:null, featured:false }
];

const copy = {
  fr: {
    nav:"Accueil", jobs:"Offres d'emploi", employers:"Recruteurs", login:"Espace recruteur",
    eyebrow:"L'emploi au Maroc, plus accessible", headline:"Le prochain chapitre de votre carrière commence ici.",
    sub:"Découvrez des opportunités au Maroc, recherchez par métier ou par ville et postulez directement auprès des recruteurs.",
    search:"Métier, compétence ou entreprise", city:"Toutes les villes", searchBtn:"Rechercher",
    latest:"Dernières opportunités", results:"offres affichées", all:"Toutes les offres",
    category:"Catégorie", contract:"Contrat", any:"Tous", empty:"Aucune offre ne correspond à votre recherche.",
    apply:"Voir l'offre et postuler", source:"Source", published:"Publication", deadline:"Date limite",
    why:"Une recherche d'emploi plus simple", whySub:"LOCJOB rassemble les opportunités et vous redirige vers la source officielle pour candidater.",
    benefit1:"Recherche rapide", benefit1s:"Filtrez par métier, ville et domaine.",
    benefit2:"Sources identifiées", benefit2s:"Chaque annonce conserve son lien d'origine.",
    benefit3:"Français & العربية", benefit3s:"Une expérience pensée pour les candidats au Maroc.",
    employersTitle:"Vous recrutez ?", employersSub:"Présentez vos opportunités aux candidats marocains. Les annonces sponsorisées seront proposées dans une prochaine version.",
    contact:"Nous contacter", footer:"© 2026 LOCJOB. Les annonces restent la propriété de leurs sources respectives.",
    demo:"Données de démonstration", demoSub:"Ces annonces illustrent l'interface. Elles ne sont pas des offres réelles."
  },
  ar: {
    nav:"الرئيسية", jobs:"عروض العمل", employers:"أصحاب العمل", login:"فضاء المشغّلين",
    eyebrow:"فرص العمل في المغرب أصبحت أقرب", headline:"خطوتك المهنية القادمة تبدأ من هنا.",
    sub:"اكتشف فرص العمل في المغرب، وابحث حسب المهنة أو المدينة، ثم انتقل مباشرة إلى مصدر الإعلان للتقديم.",
    search:"المهنة أو المهارة أو الشركة", city:"جميع المدن", searchBtn:"بحث",
    latest:"أحدث فرص العمل", results:"إعلانات معروضة", all:"جميع العروض",
    category:"المجال", contract:"نوع العقد", any:"الكل", empty:"لا توجد عروض تطابق بحثك.",
    apply:"عرض الإعلان والتقديم", source:"المصدر", published:"تاريخ النشر", deadline:"آخر أجل",
    why:"بحث عن عمل بطريقة أسهل", whySub:"يجمع LOCJOB فرص العمل ويوجهك إلى المصدر الأصلي للتقديم.",
    benefit1:"بحث سريع", benefit1s:"ابحث حسب المهنة والمدينة والمجال.",
    benefit2:"مصادر واضحة", benefit2s:"يحتفظ كل إعلان برابطه الأصلي.",
    benefit3:"الفرنسية والعربية", benefit3s:"تجربة موجهة للباحثين عن عمل في المغرب.",
    employersTitle:"هل تبحث عن موظفين؟", employersSub:"اعرض فرصك على المرشحين في المغرب. ستتوفر الإعلانات المميزة في إصدار لاحق.",
    contact:"اتصل بنا", footer:"© 2026 LOCJOB. الإعلانات ملك لمصادرها الأصلية.",
    demo:"بيانات تجريبية", demoSub:"هذه الإعلانات لتوضيح شكل الموقع وليست عروض عمل حقيقية."
  }
};

export default function Home() {
  const [lang, setLang] = useState<"fr"|"ar">("fr");
  const [jobs, setJobs] = useState<Job[]>(demoJobs);
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("all");
  const [category, setCategory] = useState("all");
  const [contract, setContract] = useState("all");
  const [live, setLive] = useState(false);
  const t = copy[lang];

  useEffect(() => {
    fetch("/api/jobs").then(r => r.json()).then(data => {
      if (Array.isArray(data.jobs) && data.jobs.length) {
        setJobs(data.jobs);
        setLive(Boolean(data.live));
      }
    }).catch(() => {});
  }, []);

  const cities = useMemo(() => Array.from(new Set(jobs.map(j => j.city).filter(Boolean))).sort(), [jobs]);
  const categories = useMemo(() => Array.from(new Set(jobs.map(j => j.category).filter(Boolean))).sort(), [jobs]);
  const contracts = useMemo(() => Array.from(new Set(jobs.map(j => j.contract_type).filter(Boolean))).sort(), [jobs]);
  const filtered = jobs.filter(j => {
    const q = query.toLowerCase();
    const text = `${j.title} ${j.company} ${j.city} ${j.category} ${j.description}`.toLowerCase();
    return (!q || text.includes(q)) && (city === "all" || j.city === city) &&
      (category === "all" || j.category === category) && (contract === "all" || j.contract_type === contract);
  });

  return (
    <main dir={lang === "ar" ? "rtl" : "ltr"} className={lang === "ar" ? "arabic" : ""}>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">L</span> LOC<span>JOB</span></a>
        <nav><a href="#jobs">{t.jobs}</a><a href="#employers">{t.employers}</a></nav>
        <button className="lang" onClick={() => setLang(lang === "fr" ? "ar" : "fr")}>{lang === "fr" ? "العربية" : "Français"}</button>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <div className="eyebrow"><span className="pulse"/> {t.eyebrow}</div>
          <h1>{t.headline}</h1>
          <p className="hero-copy">{t.sub}</p>
          <form className="search-panel" onSubmit={e => {e.preventDefault(); document.getElementById("jobs")?.scrollIntoView({behavior:"smooth"});}}>
            <label className="search-field"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></label>
            <label className="search-field city-field"><span>⌖</span><select value={city} onChange={e=>setCity(e.target.value)}><option value="all">{t.city}</option>{cities.map(c=><option key={c}>{c}</option>)}</select></label>
            <button className="primary-btn" type="submit">{t.searchBtn} <span>→</span></button>
          </form>
          <div className="hero-note">🇲🇦 &nbsp; Maroc <span>•</span> Français <span>•</span> العربية</div>
        </div>
        <div className="hero-decoration"><div className="decor-card decor-one">✓ <b>Votre prochaine opportunité</b></div><div className="decor-card decor-two"><span className="mini-dot"/> Recherche simplifiée</div></div>
      </section>

      <section className="jobs-section" id="jobs">
        <div className="section-heading">
          <div><div className="section-kicker">LOCJOB / OPPORTUNITÉS</div><h2>{t.latest}</h2><p>{filtered.length} {t.results}</p></div>
          <span className="live-pill"><i/> {live ? "Base connectée" : t.demo}</span>
        </div>
        {!live && <div className="demo-notice"><b>{t.demo} :</b> {t.demoSub}</div>}
        <div className="filters">
          <label><span>{t.category}</span><select value={category} onChange={e=>setCategory(e.target.value)}><option value="all">{t.any}</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
          <label><span>{t.contract}</span><select value={contract} onChange={e=>setContract(e.target.value)}><option value="all">{t.any}</option>{contracts.map(c=><option key={c}>{c}</option>)}</select></label>
          <button className="clear-btn" onClick={()=>{setQuery("");setCity("all");setCategory("all");setContract("all");}}>{t.all}</button>
        </div>
        <div className="job-grid">
          {filtered.map(job=><article className="job-card" key={job.id}>
            <div className="job-top"><span className="company-icon">{(job.company || "E").slice(0,1).toUpperCase()}</span>{job.featured && <span className="featured">À LA UNE</span>}</div>
            <div className="job-category">{job.category}</div><h3>{job.title}</h3><p className="company">{job.company}</p>
            <div className="job-meta"><span>⌖ {job.city}</span><span>◷ {job.contract_type}</span></div>
            <p className="job-description">{job.description}</p>
            <div className="job-bottom"><small>{t.published} : {job.published_at ? new Date(job.published_at).toLocaleDateString(lang==="fr"?"fr-MA":"ar-MA") : "—"}</small>
              {job.apply_url && job.apply_url !== "#" ? <a className="apply-btn" href={job.apply_url} target="_blank" rel="noopener noreferrer">{t.apply} ↗</a> : <span className="sample-label">Exemple</span>}
            </div>
          </article>)}
        </div>
        {filtered.length===0 && <div className="empty">{t.empty}</div>}
      </section>

      <section className="why-section">
        <div className="section-kicker">POURQUOI LOCJOB</div><h2>{t.why}</h2><p className="why-sub">{t.whySub}</p>
        <div className="benefits">
          <div><span className="benefit-icon">⌕</span><h3>{t.benefit1}</h3><p>{t.benefit1s}</p></div>
          <div><span className="benefit-icon">↗</span><h3>{t.benefit2}</h3><p>{t.benefit2s}</p></div>
          <div><span className="benefit-icon">文</span><h3>{t.benefit3}</h3><p>{t.benefit3s}</p></div>
        </div>
      </section>

      <section className="employer-section" id="employers"><div><div className="section-kicker">ESPACE ENTREPRISES</div><h2>{t.employersTitle}</h2><p>{t.employersSub}</p></div><a href="mailto:contact@locjob.ma" className="employer-btn">{t.contact} ↗</a></section>
      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">L</span> LOC<span>JOB</span></a><p>{t.footer}</p><div><a href="mailto:contact@locjob.ma">Contact</a><a href="#">Confidentialité</a></div></footer>
    </main>
  );
}
