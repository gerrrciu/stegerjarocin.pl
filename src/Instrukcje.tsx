import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Download, FileText, Search } from "lucide-react";
import logo from "@/imports/steger_logo_bia_e_bez_podpisu.png";

type InstructionFile = { name: string; url: string };

export default function Instrukcje() {
  const [files, setFiles] = useState<InstructionFile[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/instrukcje-list.json", { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("Nie udało się pobrać listy instrukcji.");
        return response.json();
      })
      .then((data: InstructionFile[]) => setFiles(Array.isArray(data) ? data : []))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("pl");
    return [...files]
      .filter((file) => file.name.toLocaleLowerCase("pl").includes(normalized))
      .sort((a, b) => a.name.localeCompare(b.name, "pl", { sensitivity: "base" }));
  }, [files, query]);

  return (
    <main className="min-h-screen bg-[#090909] text-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <header className="border-b border-white/10 bg-black">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5 sm:px-8">
          <a href="/" aria-label="Steger — strona główna">
            <img src={logo} alt="Steger" className="h-9 w-auto object-contain" />
          </a>
          <a href="/" className="inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-white">
            <ArrowLeft size={16} /> Strona główna
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#d10000]">STEGER / Wsparcie</p>
        <h1 className="mb-3 text-4xl font-bold uppercase tracking-wide sm:text-5xl" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
          Instrukcje i bezpieczeństwo
        </h1>
        <p className="mb-8 max-w-2xl text-sm leading-6 text-white/60 sm:text-base">
          Znajdź instrukcję obsługi i informacje dotyczące bezpieczeństwa produktu Steger.
          Lista jest uporządkowana alfabetycznie.
        </p>

        <label className="mb-6 flex items-center gap-3 border border-white/15 bg-white/[0.04] px-4 py-3 focus-within:border-[#d10000]/70">
          <Search size={19} className="shrink-0 text-white/45" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Wyszukaj produkt lub model…"
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
            type="search"
          />
        </label>

        <div className="mb-3 flex items-center justify-between text-xs text-white/45">
          <span>{loading ? "Wczytywanie…" : error ? "Błąd ładowania" : `${filtered.length} ${filtered.length === 1 ? "dokument" : "dokumentów"}`}</span>
          <span>PDF</span>
        </div>

        <div className="overflow-hidden border border-white/10">
          {loading ? (
            <p className="p-6 text-sm text-white/55">Wczytuję listę dokumentów…</p>
          ) : error ? (
            <p className="p-6 text-sm text-red-300">Nie udało się wczytać listy. Spróbuj ponownie później.</p>
          ) : filtered.length === 0 ? (
            <p className="p-6 text-sm text-white/55">{files.length ? "Nie znaleziono pasujących produktów." : "Instrukcje pojawią się tutaj po dodaniu plików PDF."}</p>
          ) : (
            filtered.map((file) => (
              <a
                key={file.url}
                href={file.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 border-b border-white/10 px-4 py-4 last:border-b-0 transition hover:bg-white/[0.05] sm:px-5"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <FileText size={20} className="shrink-0 text-[#d10000]" />
                  <span className="truncate text-sm sm:text-base">{file.name}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2 text-xs text-white/45 transition group-hover:text-white">
                  <span className="hidden sm:inline">Otwórz PDF</span>
                  <Download size={16} />
                </span>
              </a>
            ))
          )}
        </div>

        <p className="mt-8 border-l-2 border-[#d10000] pl-4 text-xs leading-5 text-white/45">
          W razie pytań dotyczących produktu skontaktuj się z producentem: 3dsteger@gmail.com.
        </p>
      </section>

      <footer className="border-t border-white/10 px-5 py-6 text-center text-xs text-white/35">
        © {new Date().getFullYear()} Steger. Wszelkie prawa zastrzeżone.
      </footer>
    </main>
  );
}
