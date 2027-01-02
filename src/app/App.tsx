import image_steger_logo_bia_e_bez_podpisu from '@/imports/steger_logo_bia_e_bez_podpisu.png'
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, ArrowUpRight, MapPin, Phone, Mail, Clock3 } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logoBaner from "@/imports/logo_baner.jpg";
import { Galeria } from "@/Galeria";
import { PelnaGaleria } from "@/gallery";

import { initialLanguage, translator, type Translate } from "@/language";

function Steger3DLink({ t }: { t: Translate }) {
  return (
    <li className="border-t border-border pt-4 xl:border-t-0 xl:border-l xl:pt-0 xl:pl-5">
      <a href="https://3dsteger.pl/" target="_blank" rel="noopener noreferrer"
        className="flex flex-col whitespace-nowrap text-sm font-bold text-white transition-colors hover:text-red-500 focus-visible:text-red-500">
        <span>3D STEGER <ArrowUpRight aria-hidden="true" size={14} className="inline" /></span>
        <span className="text-xs font-normal text-gray-300">
          {t("Nasza druga miłość")} <span aria-hidden="true" className="text-red-500">♥</span>
        </span>
        <span className="sr-only">{t("(nowa karta)")}</span>
      </a>
    </li>
  );
}

export default function App() {
  const [lang, setLang] = useState(initialLanguage);
  const t = translator(lang);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translator(lang)("Przyciemnianie szyb, oklejanie aut i PPF Jarocin | STEGER");
    try { localStorage.setItem("steger-language", lang); } catch {}
  }, [lang]);
  const whatsapp = () => "https://wa.me/48665183331?text=" + encodeURIComponent(t("Dzień dobry. Proszę o wycenę."));
  const note = lang !== "pl" && (
    <small className="block text-center text-xs text-gray-200 mt-1">
      {lang === "uk" ? "Можете писати нам рідною мовою." : lang === "es" ? "Puedes escribirnos en tu idioma." : "Feel free to write to us in your own language."}
    </small>
  );

  const NAV_LINKS = [
    { label: t("O nas"), id: "o-nas" },
    { label: t("Usługi"), id: "uslugi" },
    { label: t("Realizacje"), id: "realizacje" },
    { label: t("Kontakt"), id: "kontakt" },
  ];

  const SERVICES = [
    {
      slug: "przyciemnianie-szyb",
      title: t("Przyciemnianie szyb"),
      desc: t("Profesjonalne przyciemnianie szyb samochodowych folią o najwyższej jakości. Ochrona przed UV, prywatność i estetyczny wygląd pojazdu."),
      details: [t("Folia przeciwsłoneczna"), t("Ochrona UV do 99%"), t("Różne stopnie zaciemnienia"), t("Szyby boczne i tylna")],
    },
    {
      slug: "zmiana-koloru-auta",
      title: t("Oklejanie auta — zmiana koloru"),
      desc: t("Kompleksowa zmiana koloru pojazdu przy użyciu folii winylowej. Matowe, satynowe, połyskujące i specjalne wykończenia."),
      details: [t("Folia matowa i błyszcząca"), t("Satyna i chrom"), t("Pełna zmiana koloru"), t("Oklejanie częściowe")],
    },
    {
      slug: "folia-ppf",
      title: t("Folia PPF — ochrona lakieru"),
      desc: t("Zabezpieczenie lakieru przezroczystą folią PPF (Paint Protection Film). Niewidoczna ochrona przed kamieniami, zarysowaniami i insektami."),
      details: [t("Folia samoregenerująca"), t("Ochrona przed odpryskami"), t("Połysk lub mat"), t("Przód lub całe auto")],
    },
    {
      slug: "dechroming",
      title: t("Dechroming"),
      desc: t("Zmiana wyglądu samochodu poprzez oklejenie chromowanych elementów wysokiej jakości folią. To szybki sposób na uzyskanie nowoczesnego i bardziej sportowego charakteru pojazdu bez trwałych modyfikacji."),
      details: [t("Listwy okienne"), t("Grill i emblematy"), t("Lusterka i detale"), t("Folia odporna na warunki atmosferyczne")],
    },
  ];


  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentYear, setCurrentYear] = useState<string>("2026");
  const [showCookies, setShowCookies] = useState(false);

  // 🌐 Inicjalizacja stanu na podstawie aktualnego adresu URL (zapobiega błędom przy F5)
  const [view, setView] = useState<'home' | 'gallery'>(() => {
    return typeof window !== 'undefined' && window.location.hash === '#galeria' ? 'gallery' : 'home';
  });
  
  const [savedScrollY, setSavedScrollY] = useState(0);

  // === FORMULARZ ===
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    car: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  useEffect(() => {
    try {
      setShowCookies(!localStorage.getItem("cookiesAccepted"));
    } catch { setShowCookies(true); }
    setCurrentYear(new Date().getFullYear().toString());
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 🌐 Globalne nasłuchiwanie zmian w pasku URL (Obsługa przycisków Wstecz/Dalej w przeglądarce)
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#galeria') {
        setView('gallery');
      } else {
        setView('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const scrollTo = (id: string) => {
    if (window.location.hash === '#galeria') {
      window.location.hash = ''; // Zmiana URL automatycznie przestawi stan na 'home'
    } else {
      setView('home');
    }
    
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 150);
    setMenuOpen(false);
  };

  const chooseAnalytics = (allow: boolean) => {
    try { localStorage.setItem("cookiesAccepted", String(allow)); } catch {}
    setShowCookies(false);
    if (allow) window.dispatchEvent(new Event("steger:accept"));
    else if ((window as any).gtag) {
      (window as any)["ga-disable-G-MCHPWMP98G"] = true;
      try { if (localStorage.getItem("cookiesAccepted") === "false") location.reload(); } catch {}
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    const data = {
      access_key: "4833192e-6a67-496d-82a2-85b4b9f170f8",
      name: formData.name,
      phone: formData.phone,
      car: formData.car,
      service: formData.service,
      message: formData.message,
      from: "Strona Steger - Formularz kontaktowy",
      subject: `Nowe zapytanie od ${formData.name}`,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus("success");
        window.dispatchEvent(new Event("steger:sent"));
        setFormData({ name: "", phone: "", car: "", service: "", message: "" });
        const checkbox = document.getElementById("rodo-checkbox") as HTMLInputElement;
        if (checkbox) checkbox.checked = false;
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* NAV */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#000000]/95 backdrop-blur border-b border-border"
            : "bg-[#000000]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between bg-[#000000]">
          <button 
            onClick={() => { 
              window.location.hash = ''; 
              window.scrollTo({ top: 0, behavior: "smooth" }); 
            }} 
            className="h-8 flex items-center"
          >
            <ImageWithFallback
              src={image_steger_logo_bia_e_bez_podpisu}
              alt={t("Steger — oklejanie i przyciemnianie szyb")}
              className="h-auto w-[32vw] sm:w-[38vw] max-w-[190px] object-contain rounded-[2px] mx-[0px] mt-[7px] mb-[1px]"
            />
          </button>

          <ul className="hidden xl:flex items-center gap-3">
            {NAV_LINKS.map(({ label, id }) => (
              <li key={id}>
                <button
                  onClick={() => scrollTo(id)}
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-200 tracking-wide"
                >
                  {label}
                </button>
              </li>
            ))}

            {/* Jedyny przycisk galerii na komputerach */}
            <li>
              <button
                onClick={() => {
                  setSavedScrollY(window.scrollY);
                  window.location.hash = 'galeria';
                  window.scrollTo({ top: 0 });
                }}
                className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-200 tracking-wide"
              >
                {t("Galeria")}
              </button>
            </li>

            <li>
              <a href={whatsapp()} data-source="menu" target="_blank" rel="noopener noreferrer"
                className="block text-center bg-green-700 text-white px-5 py-2 text-sm hover:bg-green-800 rounded-sm">
                {t("Wycena na WhatsApp")}
              </a>
              {note}
            </li>
            <Steger3DLink t={t} />
          </ul>

          <div role="group" aria-label={t("Język")} className="flex items-center">
            {(["pl", "en", "es", "uk"] as const).map(code => (
              <button key={code} type="button" lang={code} aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={`text-xs font-bold uppercase w-8 h-9 ${lang === code ? "bg-[#d10000] text-white" : "text-gray-300 hover:text-white"}`}>
                {code === "uk" ? "UA" : code}
              </button>
            ))}
          </div>
          <button className="xl:hidden text-foreground p-1" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <div className={`xl:hidden overflow-y-auto transition-all duration-300 bg-background border-b border-border ${menuOpen ? "max-h-[calc(100dvh-4rem)]" : "max-h-0 invisible"}`}>
          <ul className="px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map(({ label, id }) => (
              <li key={id}>
                <button 
                  onClick={() => scrollTo(id)} 
                  className="text-foreground text-base w-full text-left py-1"
                >
                  {label}
                </button>
              </li>
            ))}

            {/* Odnośnik mobilny do galerii */}
            <li>
              <button 
                onClick={() => {
                  setSavedScrollY(window.scrollY);
                  window.location.hash = 'galeria';
                  setMenuOpen(false);
                  window.scrollTo({ top: 0 });
                }} 
                className="text-foreground text-base w-full text-left py-1 font-medium text-accent"
              >
                {t("Galeria")}
              </button>
            </li>
            <Steger3DLink t={t} />
          </ul>
        </div>
      </nav>

      {/* RENDEROWANIE ZALEŻNE OD WIDOKU */}
      {view === 'home' ? (
        <>
          {/* HERO */}
          <section className="relative min-h-screen flex items-center overflow-hidden pt-28">
            <img
              src="https://images.unsplash.com/photo-1589362086311-47e158ed1a85?w=1900&h=1200&fit=crop&auto=format"
              alt={t("Czerwone Ferrari — oklejanie i ochrona lakieru")}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-transparent to-transparent" />

            <div className="relative z-10 max-w-6xl mx-auto px-6 py-10 md:py-16 w-full">
              <h1
                className="text-foreground break-words leading-[1.05] mb-6"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "clamp(2.6rem, 7vw, 5.8rem)",
                  fontWeight: 700,
                }}
              >
                {t("Twój samochód.")}<br />
                <span style={{ color: "#d10000", fontWeight: 800 }}>
                  {t("Twój pomysł.")}
                </span>
                <br />
                {t("Nasze wykonanie.")}
              </h1>
              <p className="text-gray-200 max-w-lg text-base md:text-lg leading-relaxed mb-10" style={{ fontWeight: 300 }}>
                {t("W Jarocinie przyciemniamy szyby samochodowe, zmieniamy kolor aut folią, wykonujemy dechroming i chronimy lakier folią PPF.")}
              </p>
              <div className="flex flex-wrap items-start gap-4">
                <button
                  onClick={() => scrollTo("uslugi")}
                  className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-7 py-3.5 text-sm tracking-wide hover:opacity-90 transition-opacity group"
                  style={{ borderRadius: "2px" }}
                >
                  {t("Nasze usługi")}
                  <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <div className="order-first flex flex-col">
                  <a href={whatsapp()} data-source="hero" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-green-700 hover:bg-green-800 text-white px-5 py-3.5 text-sm font-semibold rounded-sm">
                  {t("Bezpłatna wycena na WhatsApp")}
                  </a>
                  {note}
                </div>
              </div>
            </div>
          </section>

          {/* O NAS */}
          <section id="o-nas" className="py-24 md:py-36">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 md:gap-24 items-center">
              <div>
                <h2
                  className="text-foreground mb-6 leading-[1.15]"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(1.9rem, 3.8vw, 3rem)", fontWeight: 700 }}
                >
                  {t("Pasja do motoryzacji od lat")}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-5" style={{ fontWeight: 300 }}>
                  {t("W firmie STEGER zajmujemy się profesjonalnym oklejaniem pojazdów i przyciemnianiem szyb w autach. Każde zlecenie traktujemy indywidualnie — dbamy o każdy detal, od przygotowania powierzchni po finalne wykończenie.")}
                </p>
                <p className="text-muted-foreground leading-relaxed" style={{ fontWeight: 300 }}>
                  {t("Używamy wyłącznie sprawdzonych, wysokiej jakości folii renomowanych producentów. Dzięki prawie 20-letniemu doświadczeniu w branży, naszym celem jest Twoja satysfakcja i efekt, który przekracza oczekiwania.")}
                </p>
              </div>

              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1508974576580-36a2f92ad3bc?w=900&h=1100&fit=crop&auto=format"
                  alt={t("Czerwone auto — przykład realizacji Steger")}
                  className="w-full object-cover bg-secondary"
                  style={{ aspectRatio: "4/5", borderRadius: "3px" }}
                />
                <div
                  className="absolute top-0 left-0 w-1 h-full bg-accent"
                  style={{ transform: "translateX(-1.5rem)", borderRadius: "1px" }}
                />
              </div>
            </div>
          </section>

          {/* USŁUGI */}
          <section id="uslugi" className="py-24 md:py-36 bg-secondary">
            <div className="max-w-6xl mx-auto px-6">
              <div className="mb-16">
                <h2
                  className="text-foreground text-center leading-[1.15]"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", fontWeight: 700, letterSpacing: "0.02em", textTransform: "uppercase" }}
                >
                  {t("CO ROBIMY")}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {SERVICES.map((service, index) => (
                  <div
                    key={index}
                    className="relative isolate bg-card border border-border p-8 flex flex-col group hover:border-accent/50 transition-all duration-300"
                    style={{ borderRadius: "3px" }}
                  >
                    <h3
                      className="text-foreground text-xl mb-3 group-hover:text-accent transition-colors duration-200"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700 }}
                    >
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6" style={{ fontWeight: 300 }}>
                      {service.desc}
                    </p>
                    <ul className="flex flex-col gap-2">
                      {service.details.map((d) => (
                        <li key={d} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="w-1.5 h-1.5 bg-accent flex-shrink-0" style={{ borderRadius: "50%" }} />
                          {d}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-6 flex flex-col gap-3 text-sm">
                      <a href={`/${service.slug}/#wycena`} data-source={service.slug}
                         className="relative z-10 rounded-sm bg-green-700 text-white hover:bg-green-800 px-3 py-3 text-center font-semibold">
                        {t("Wycena na WhatsApp")}
                      </a>
                      {note}
                      <a href={`/${service.slug}/`} className="rounded-sm bg-[#d10000] text-white hover:bg-[#ac0000] px-3 py-3 text-center font-semibold after:absolute after:inset-0 after:content-['']" aria-label={`${t("Szczegóły usługi")} – ${service.title}`}>{t("Szczegóły usługi")}</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* REALIZACJE */}
          <section id="realizacje" className="py-24 md:py-36">
            <div className="max-w-6xl mx-auto px-6">
              <h2
                className="text-foreground text-center mb-14 leading-[1.15]"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", fontWeight: 700 }}
              >
                {t("PRZYKŁADOWE REALIZACJE")}
              </h2>

              <Galeria t={t} />

              <div className="text-center mt-12">
                <button
                  onClick={() => { 
                    setSavedScrollY(window.scrollY);
                    window.location.hash = 'galeria';
                    window.scrollTo({ top: 0 }); 
                  }}
                  className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-7 py-3.5 text-sm tracking-wide hover:opacity-90 transition-opacity group"
                  style={{ borderRadius: "2px" }}
                >
                  {t("ZOBACZ PEŁNĄ GALERIĘ")}
                  <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </section>

          {/* KONTAKT */}
          <section id="kontakt" className="py-24 md:py-36 bg-secondary">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 md:gap-24">
              <div>
                <h2
                  className="text-foreground mb-6 leading-[1.15]"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(1.9rem, 3.8vw, 3rem)", fontWeight: 700 }}
                >
                  {t("Zapytaj o bezpłatną wycenę")}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-12" style={{ fontWeight: 300 }}>
                  {t("Najłatwiej uzyskasz wycenę na WhatsApp. Podaj markę, model i rocznik auta oraz interesującą Cię usługę. Możesz dołączyć zdjęcia.")}
                </p>

                <ul className="flex flex-col gap-6">
                  {[
                    { icon: MapPin, label: "ul. Wrocławska 79b, 63-200 Jarocin" },
                    { icon: Phone, label: "+48 665 183 331" },
                    { icon: Mail, label: "steger.jarocin@gmail.com" },
                    { icon: Clock3, label: t("Godziny otwarcia: Poniedziałek – Piątek 8:00–16:00") },
                  ].map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-4">
                      <span className="w-10 h-10 flex items-center justify-center border border-border flex-shrink-0" style={{ borderRadius: "2px" }}>
                        <Icon size={16} className="text-accent" />
                      </span>
                      <span className="text-muted-foreground text-sm">{label}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-col gap-4">
                  <a
                    href={whatsapp()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 bg-green-700 text-white px-7 py-3.5 text-sm tracking-wide hover:bg-green-800 transition-colors"
                    style={{ borderRadius: "2px" }}
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.704 1.456h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    {t("Napisz na WhatsApp")}
                  </a>
                  {note}
                  <a
                    href="tel:+48665183331"
                    className="inline-flex items-center justify-center gap-3 border border-border text-muted-foreground px-7 py-3.5 text-sm tracking-wide hover:opacity-90 transition-opacity"
                    style={{ borderRadius: "2px" }}
                  >
                    <Phone size={15} />
                    {t("Zadzwoń")}
                  </a>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {[
                  { id: "name" as const, label: t("Imię / Nick"), type: "text", placeholder: t("Jan Kowalski") },
                  { id: "phone" as const, label: t("Telefon lub email"), type: "text", placeholder: "+48 600 000 000 / example@email.com" },
                  { id: "car" as const, label: t("Pojazd"), type: "text", placeholder: t("np. BMW E90, Opel Astra Kombi") },
                ].map(({ id, label, type, placeholder }) => (
                  <div key={id} className="flex flex-col gap-2">
                    <label htmlFor={id} className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                      {label}
                    </label>
                    <input
                      id={id}
                      type={type}
                      placeholder={placeholder}
                      value={formData[id]}
                      onChange={(e) => setFormData(prev => ({ ...prev, [id]: e.target.value }))}
                      className="bg-background border border-border text-foreground placeholder:text-muted-foreground px-4 py-3 text-sm focus:outline-none focus:border-accent/60 transition-colors"
                      style={{ borderRadius: "2px" }}
                      required
                    />
                  </div>
                ))}

                <div className="flex flex-col gap-2">
                  <label htmlFor="service" className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                    {t("Usługa")}
                  </label>
                  <select
                    id="service"
                    value={formData.service}
                    onChange={(e) => setFormData(prev => ({ ...prev, service: e.target.value }))}
                    className="bg-background border border-border text-foreground px-4 py-3 text-sm focus:outline-none focus:border-accent/60 transition-colors appearance-none cursor-pointer"
                    style={{ borderRadius: "2px" }}
                    required
                  >
                    <option value="">{t("Wybierz usługę...")}</option>
                    <option value="Przyciemnianie szyb">{t("Przyciemnianie szyb")}</option>
                    <option value="Oklejanie — zmiana koloru">{t("Oklejanie — zmiana koloru")}</option>
                    <option value="Folia PPF — ochrona lakieru">{t("Folia PPF — ochrona lakieru")}</option>
                    <option value="Dechroming">{t("Dechroming")}</option>
                    <option value="Kilka usług">{t("Kilka usług")}</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                    {t("Dodatkowe informacje")}
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder={t("Opisz czego potrzebujesz...")}
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    className="bg-background border border-border text-foreground placeholder:text-muted-foreground px-4 py-3 text-sm focus:outline-none focus:border-accent/60 transition-colors resize-none"
                    style={{ borderRadius: "2px" }}
                  />
                </div>

                <div className="flex items-start gap-3 mt-4 mb-2">
                  <input
                    id="rodo-checkbox"
                    type="checkbox"
                    className="mt-1 cursor-pointer accent-accent"
                    required
                  />
                  <label htmlFor="rodo-checkbox" className="text-[11px] text-muted-foreground leading-tight cursor-pointer select-none">
                    {t("Wyrażam zgodę na przetwarzanie moich danych osobowych przez firmę Steger w celu obsługi przesłanego zapytania. Wiem, że mogę wycofać tę zgodę w dowolnym momencie. Szczegóły znajdziesz w dokumencie:")}{" "}
                    <a 
                      href="/polityka-prywatnosci.html" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-accent underline underline-offset-2 hover:opacity-80 transition-opacity"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {t("Polityka Prywatności")}
                    </a>.
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 bg-accent text-accent-foreground py-3.5 text-sm tracking-wide hover:opacity-90 transition-opacity flex items-center justify-center gap-2 group disabled:opacity-70 w-full"
                  style={{ borderRadius: "2px" }}
                >
                  {isSubmitting ? t("Wysyłam...") : t("Wyślij zapytanie")}
                  {!isSubmitting && <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />}
                </button>

                {submitStatus === "success" && (
                  <p className="text-green-500 text-sm mt-2">{t("✅ Wiadomość wysłana! Odezwiemy się szybko.")}</p>
                )}
                {submitStatus === "error" && (
                  <p className="text-red-500 text-sm mt-2">{t("Coś poszło nie tak. Spróbuj ponownie lub zadzwoń.")}</p>
                )}
              </form>
            </div>
          </section>
        </>
      ) : (
        /* PODSTRONA PEŁNEJ GALERII */
        <div className="pt-24 max-w-6xl mx-auto px-6 pb-12 relative">
          {/* 1. Najpierw cała galeria ze zdjęciami */}
          <PelnaGaleria t={t} />
          
          {/* 2. Przycisk umieszczony na samym dole — poprawnie ostylowany i domknięty */}
          <div className="sticky bottom-6 z-40 mt-12 pointer-events-none flex justify-center">
            <button 
              onClick={() => {
                window.location.hash = ''; // Zmiana hasha wywoła 'hashchange' i przełączy stan na 'home'
                setTimeout(() => {
                  window.scrollTo({ top: savedScrollY, behavior: 'smooth' });
                }, 100);
              }} 
              className="pointer-events-auto bg-[#d10000]/80 backdrop-blur border border-[#d10000]/30 text-white hover:bg-[#d10000]/95 px-4 py-2.5 text-xs tracking-wider uppercase inline-flex items-center gap-2 transition-all duration-200 shadow-xl"
              style={{ borderRadius: "2px" }}
            >
              {t("← Wróć do strony głównej")}
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-border py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <ImageWithFallback
            src={logoBaner}
            alt="Steger"
            className="h-7 w-auto object-contain opacity-80"
          />
          <p className="text-muted-foreground text-xs text-center leading-relaxed">
            © {currentYear} Steger. {t("Wszelkie prawa zastrzeżone.")}<br />
            <span className="text-[10px] text-muted-foreground/60 block mt-1">
              {t("Kopiowanie, rozpowszechnianie zdjęć oraz treści bez zgody autora jest zabronione.")}
            </span>
          </p>

          <div className="flex flex-col items-center md:items-end gap-2">
            <p className="text-muted-foreground text-xs">ul. Wrocławska 79b, Jarocin</p>

            <img 
              src="https://www.hitwebcounter.com/counter/counter.php?page=21506939&style=0038&nbdigits=5&type=ip" 
              alt={t("Licznik odwiedzin")} 
              className="opacity-70 h-5"
              style={{ border: 0 }}
            />

            <a 
              href="/polityka-prywatnosci.html" 
              className="text-[10px] text-muted-foreground/60 hover:text-accent transition-colors underline underline-offset-2"
            >
              {t("Polityka Prywatności")}
            </a>
          </div>
        </div>
        <button className="block mx-auto mt-4 text-xs underline" onClick={() => setShowCookies(true)}>{t("Ustawienia statystyk")}</button>
      </footer>

      {/* BANER COOKIES */}
      {showCookies && (
        <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur border-t border-border z-50 py-4 px-6 transition-all duration-300">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-xs sm:text-sm text-center sm:text-left max-w-3xl leading-relaxed">
              {t("Czy zgadzasz się na statystyki Google Analytics? Mierzymy odwiedziny, kliknięcia WhatsApp i telefonu oraz wysłanie formularza. Decyzję możesz zmienić w stopce.")}
            </p>
            <button
              onClick={() => chooseAnalytics(false)} className="border border-border px-5 py-2 text-xs flex-shrink-0">{t("Odrzucam")}</button>
            <button onClick={() => chooseAnalytics(true)}
              className="bg-accent text-accent-foreground px-5 py-2 text-xs tracking-wide hover:opacity-90 transition-opacity flex-shrink-0"
              style={{ borderRadius: "2px" }}
            >
              {t("Akceptuję")}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}