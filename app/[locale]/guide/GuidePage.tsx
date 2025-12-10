"use client";

import Link from "next/link";
import { type ReactNode, useState } from "react";
import {
  HiOutlineAdjustments,
  HiOutlineBookmark,
  HiOutlineBookOpen,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineChip,
  HiOutlineClipboard,
  HiOutlineClipboardCheck,
  HiOutlineCode,
  HiOutlineCog,
  HiOutlineCollection,
  HiOutlineCube,
  HiOutlineDatabase,
  HiOutlineLightBulb,
  HiOutlineMenu,
  HiOutlinePhotograph,
  HiOutlineRefresh,
  HiOutlineServer,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineX,
} from "react-icons/hi";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import type { Locale } from "@/i18n.config";
import type { Dictionary } from "../dictionaries";
import { LanguageSwitcher } from "../components/LanguageSwitcher";

// Pre block component with copy button
function PreBlock({
  children,
  copyLabel,
  copiedLabel,
}: {
  children: ReactNode;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const getTextContent = (node: ReactNode): string => {
    if (typeof node === "string") return node;
    if (Array.isArray(node)) return node.map(getTextContent).join("");
    if (node && typeof node === "object" && "props" in node) {
      const element = node as { props: { children?: ReactNode } };
      return getTextContent(element.props.children);
    }
    return "";
  };

  const code = getTextContent(children).replace(/\n$/, "");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block-container">
      <button
        type="button"
        onClick={handleCopy}
        className={`copy-btn ${copied ? "copied" : ""}`}
        aria-label={copied ? copiedLabel : copyLabel}
      >
        {copied ? (
          <>
            <HiOutlineClipboardCheck className="w-4 h-4" />
            <span>{copiedLabel}</span>
          </>
        ) : (
          <>
            <HiOutlineClipboard className="w-4 h-4" />
            <span>{copyLabel}</span>
          </>
        )}
      </button>
      <pre>{children}</pre>
    </div>
  );
}

type DifficultyLevel = 1 | 2 | 3 | 4;

const chapterIcons: Record<string, React.ElementType> = {
  "00-introduction": HiOutlineBookOpen,
  "01-basics": HiOutlineLightBulb,
  "02-applications": HiOutlineCode,
  "03-intermediate": HiOutlineCube,
  "04-advanced": HiOutlineSparkles,
  "05-reliability": HiOutlineShieldCheck,
  "06-prompt-hacking": HiOutlineShieldCheck,
  "07-image-prompting": HiOutlinePhotograph,
  "08-new-techniques": HiOutlineSparkles,
  "09-models": HiOutlineServer,
  "10-rag": HiOutlineDatabase,
  "11-agents": HiOutlineChip,
  "12-prompt-tuning": HiOutlineAdjustments,
  "13-language-model-inversion": HiOutlineRefresh,
  "14-tooling": HiOutlineCog,
  "15-miscellaneous": HiOutlineCollection,
  "16-resources": HiOutlineBookmark,
};

const chapterDifficulty: Record<string, DifficultyLevel> = {
  "00-introduction": 1,
  "01-basics": 1,
  "02-applications": 1,
  "03-intermediate": 3,
  "04-advanced": 4,
  "05-reliability": 3,
  "06-prompt-hacking": 3,
  "07-image-prompting": 2,
  "08-new-techniques": 4,
  "09-models": 2,
  "10-rag": 3,
  "11-agents": 3,
  "12-prompt-tuning": 4,
  "13-language-model-inversion": 4,
  "14-tooling": 2,
  "15-miscellaneous": 2,
  "16-resources": 1,
};

const chapterIds = [
  "00-introduction",
  "01-basics",
  "02-applications",
  "03-intermediate",
  "04-advanced",
  "05-reliability",
  "06-prompt-hacking",
  "07-image-prompting",
  "08-new-techniques",
  "09-models",
  "10-rag",
  "11-agents",
  "12-prompt-tuning",
  "13-language-model-inversion",
  "14-tooling",
  "15-miscellaneous",
  "16-resources",
];

// Content is kept in Swedish for now - full translation would require separate content files
// This demonstrates the UI translation capability
const chapterContent: Record<string, string> = {
  "00-introduction": `# Prompt Engineering Guide - Introduktion

**Lästid:** 6 minuter

## Välkommen till Kodagents guide för generativ AI och prompt engineering!

Generativ AI är världens hetaste buzzword, och vi har sammanställt en omfattande guide för hur man använder den effektivt. Denna guide är anpassad för både nybörjare och erfarna användare, vilket gör den till den perfekta startpunkten oavsett din bakgrund inom generativ AI och prompt engineering.

## Varför prompt engineering?

Att behärska prompt engineering är skillnaden mellan att få medelmåttiga resultat och att verkligen utnyttja AI:s fulla potential. Med rätt tekniker kan du:
- Spara timmar varje vecka på repetitiva uppgifter
- Få mer precisa och användbara svar
- Undvika vanliga fallgropar och begränsningar

Har du frågor eller feedback? Kontakta oss på kontakt@kodagent.se`,

  "01-basics": `# Grundguide - Generativ AI och Prompt Engineering

Denna guide introducerar **prompt engineering**, en grundläggande färdighet för att arbeta med generativa AI-modeller.

## Vad är generativ AI?

AI är teknik där maskiner utför uppgifter som kräver mänsklig intelligens.

### Vad är prompt engineering?

Processen att skapa och förfina prompter för att förbättra prestandan hos generativa AI-modeller.`,

  "02-applications": `# Tillämpningar - Praktiska användningar

Detta avsnitt visar hur man effektivt kan utnyttja LLM:er i det dagliga arbetsflödet.

## Skriva e-post

AI kan utforma olika typer av e-post och sammanfatta långa meddelanden.

## Kodassistans

- Kodgenerering
- Kommentering och omformatering
- Felsökning
- Optimera kod`,

  "03-intermediate": `# Mellanliggande Prompt-tekniker

## Chain-of-Thought Prompting

Chain-of-Thought (CoT) Prompting förbättrar resonemangsförmågan genom att inkorporera logiska steg i prompten.

## Self-Consistency

Self-consistency ställer samma prompt till en modell flera gånger och tar majoritetsresultatet.`,

  "04-advanced": `# Avancerade Prompt-tekniker

## Zero-Shot-tekniker

### Kontrastiv Prompting

Använder både positiva och negativa exempel för att vägleda modellen.

## Tree-of-Thought (ToT)

Utforskar flera resonemangsvägar samtidigt innan ett slutligt svar väljs.`,

  "05-reliability": `# Tillförlitlighet - Förbättra LLM-noggrannhet

## Kalibrering av LLM:er

Kalibrering säkerställer att modellens konfidensgrad matchar dess faktiska precision.

## Prompt-avbiasering

Tekniker för att minska bias i AI-svar.`,

  "06-prompt-hacking": `# Prompt-hackning - Säkerhet och försvar

## Prompt-injektion

En attack där användaren manipulerar AI:n att ignorera sina ursprungliga instruktioner.

## Defensiva tekniker

- Instruction Defense
- Sandwich Defense
- XML-tagging`,

  "07-image-prompting": `# Bildprompter - Text-till-bild-generering

## Grundläggande bildprompter

En bra bildprompt innehåller:
1. Ämne
2. Stil
3. Detaljer
4. Belysning
5. Komposition`,

  "08-new-techniques": `# Nya tekniker - Banbrytande metoder

## Code Prompting

Använder kod som ett mellanlager för resonemang.

## Logic-of-Thought

En teknik som använder formell logik för resonemang.`,

  "09-models": `# Modeller - Översikt av stora språkmodeller

## OpenAI-modeller

- GPT-4o
- o1 (Reasoning Model)

## Anthropic Claude

- Claude 3.5 Sonnet
- Claude 3 Opus`,

  "10-rag": `# RAG - Retrieval-Augmented Generation

## Vad är RAG?

RAG kombinerar två komponenter:
1. Retriever: Hämtar relevant information
2. Generator: LLM som genererar svar`,

  "11-agents": `# Agenter - LLM:er som verktygsanvändare

## Vad är AI-agenter?

AI-agenter är system där LLM:er tar emot uppgifter, planerar handlingar, använder verktyg och itererar.

## ReAct

ReAct kombinerar Reasoning och Acting i en loop.`,

  "12-prompt-tuning": `# Prompt-tuning - Gradientbaserad optimering

## Vad är Prompt-tuning?

Prompt-tuning tränar "mjuka" prompter (vektorer) istället för att skriva textprompter.`,

  "13-language-model-inversion": `# Språkmodell-inversion

## Vad är Språkmodell-inversion?

Processen att ta reda på vilken prompt som genererade ett visst utdata.`,

  "14-tooling": `# Verktyg - Prompt engineering-verktyg och IDE:er

## LangChain

Ett ramverk för att bygga applikationer med LLM:er.

## Dust

En plattform för att bygga och distribuera LLM-applikationer.`,

  "15-miscellaneous": `# Övrigt - Ytterligare ämnen

## Detektera AI-genererad text

Tekniker för att identifiera AI-genererat innehåll.

## Musikgenerering

Verktyg för text-till-musik.`,

  "16-resources": `# Resurser - Bibliografi och verktyg

## Akademiska artiklar

- Chain-of-Thought Prompting
- Self-Consistency
- ReAct
- Tree-of-Thought

## Kontakta oss

Har du frågor? Kontakta oss på kontakt@kodagent.se`,
};

function DifficultyBadge({
  level,
  label,
}: {
  level: DifficultyLevel;
  label: string;
}) {
  const colors: Record<DifficultyLevel, string> = {
    1: "bg-green-100 text-green-700 border-green-200",
    2: "bg-blue-100 text-blue-700 border-blue-200",
    3: "bg-amber-100 text-amber-700 border-amber-200",
    4: "bg-red-100 text-red-700 border-red-200",
  };

  const markers: Record<DifficultyLevel, string> = {
    1: "I",
    2: "II",
    3: "III",
    4: "IV",
  };

  return (
    <span
      className={`inline-flex items-center justify-center w-5 h-5 text-[10px] font-bold border rounded ${colors[level]}`}
      role="img"
      aria-label={label}
    >
      {markers[level]}
    </span>
  );
}

function RedPen({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`font-hand text-[#D02121] text-xl -rotate-2 inline-block ${className}`}
    >
      {children}
    </span>
  );
}

export default function GuidePage({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const [activeChapter, setActiveChapter] = useState("00-introduction");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const currentChapterIndex = chapterIds.indexOf(activeChapter);
  const prevChapterId =
    currentChapterIndex > 0 ? chapterIds[currentChapterIndex - 1] : null;
  const nextChapterId =
    currentChapterIndex < chapterIds.length - 1
      ? chapterIds[currentChapterIndex + 1]
      : null;

  const getChapterTitle = (id: string) => {
    const chapterKey = id as keyof typeof dict.guide.chapters;
    return dict.guide.chapters[chapterKey]?.title || id;
  };

  const getChapterDescription = (id: string) => {
    const chapterKey = id as keyof typeof dict.guide.chapters;
    return dict.guide.chapters[chapterKey]?.description || "";
  };

  const getDifficultyLabel = (level: DifficultyLevel) => {
    return dict.guide.difficulty[
      level.toString() as keyof typeof dict.guide.difficulty
    ];
  };

  const markdownComponents: Components = {
    pre: ({ children }) => (
      <PreBlock copyLabel="Kopiera" copiedLabel="Kopierad!">
        {children}
      </PreBlock>
    ),
    h1: ({ children }) => <h2 className="guide-heading-1">{children}</h2>,
    th: ({ children }) => <th scope="col">{children}</th>,
  };

  return (
    <div className="bg-[#F7F7F5] min-h-screen text-[#111111] selection:bg-[#D02121] selection:text-white">
      {/* Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#111] focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:outline-none focus:ring-2 focus:ring-[#D02121]"
      >
        {dict.nav.skipToContent}
      </a>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#F7F7F5]/90 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between h-14 sm:h-16">
          <div className="pl-4 sm:pl-6 md:pl-8 flex items-center h-full">
            <Link
              href={`/${locale}`}
              className="font-swiss font-bold tracking-tighter text-lg sm:text-xl"
            >
              KODAGENT<span className="text-[#D02121]">.</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center justify-center gap-8 lg:gap-12 font-swiss text-xs font-medium tracking-widest uppercase">
            <Link
              href={`/${locale}#problem`}
              className="hover:text-[#D02121] transition-colors"
            >
              {dict.nav.theTrap}
            </Link>
            <Link
              href={`/${locale}#solution`}
              className="hover:text-[#D02121] transition-colors"
            >
              {dict.nav.theSolution}
            </Link>
            <Link href={`/${locale}/guide`} className="text-[#D02121]">
              {dict.nav.guide}
            </Link>
            <Link
              href={`/${locale}#pricing`}
              className="hover:text-[#D02121] transition-colors"
            >
              {dict.nav.pricing}
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4 pr-6 md:pr-8">
            <LanguageSwitcher locale={locale} dict={dict} />
            <button
              type="button"
              className="bg-[#111] text-white px-4 lg:px-5 py-2 text-xs font-bold uppercase tracking-widest hover:bg-[#D02121] transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D02121] focus:ring-offset-2"
            >
              {dict.nav.getAccess}
            </button>
          </div>

          <button
            type="button"
            className="md:hidden pr-4 sm:pr-6 h-full flex items-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D02121] focus:ring-inset"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            aria-label={isSidebarOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            aria-expanded={isSidebarOpen}
          >
            {isSidebarOpen ? (
              <HiOutlineX className="w-6 h-6" aria-hidden="true" />
            ) : (
              <HiOutlineMenu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <div className="max-w-[1440px] mx-auto flex">
        {/* Sidebar */}
        <aside
          className={`
            fixed md:sticky top-14 sm:top-16 left-0 z-40 
            w-[280px] h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)]
            bg-white border-r border-gray-200
            transform transition-transform duration-300 ease-in-out
            md:transform-none overflow-y-auto
            ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          `}
        >
          <div className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <HiOutlineBookOpen className="w-5 h-5 text-[#D02121]" />
              <h2 className="font-swiss font-bold text-sm uppercase tracking-widest">
                {dict.guide.title}
              </h2>
            </div>

            <nav className="space-y-1" aria-label="Kapitelnavigering">
              {chapterIds.map((chapterId) => {
                const Icon = chapterIcons[chapterId];
                const isActive = activeChapter === chapterId;
                const difficulty = chapterDifficulty[chapterId];
                return (
                  <button
                    key={chapterId}
                    type="button"
                    onClick={() => {
                      setActiveChapter(chapterId);
                      setIsSidebarOpen(false);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`
                      w-full text-left px-3 py-3 rounded-sm min-h-[44px]
                      flex items-center gap-2 transition-all cursor-pointer
                      focus:outline-none focus:ring-2 focus:ring-[#D02121] focus:ring-inset
                      ${
                        isActive
                          ? "bg-[#F7F7F5] border-l-2 border-[#D02121] text-[#111]"
                          : "hover:bg-[#FAFAFA] text-gray-600 hover:text-[#111]"
                      }
                    `}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${isActive ? "text-[#D02121]" : ""}`}
                      aria-hidden="true"
                    />
                    <span className="font-swiss text-sm truncate flex-1">
                      {getChapterTitle(chapterId)}
                    </span>
                    <DifficultyBadge
                      level={difficulty}
                      label={getDifficultyLabel(difficulty)}
                    />
                  </button>
                );
              })}
            </nav>

            <div className="mt-8 p-4 bg-[#F7F7F5] rounded-sm border border-gray-100">
              <RedPen className="text-base">{dict.guide.tip}</RedPen>
              <p className="font-serif text-xs text-gray-600 mt-2 leading-relaxed">
                {dict.guide.tipText}
              </p>
            </div>
          </div>
        </aside>

        {/* Mobile overlay */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/20 z-30 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
            onKeyDown={(e) => e.key === "Escape" && setIsSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Main Content */}
        <main id="main-content" className="flex-1 min-w-0">
          {/* Chapter Header */}
          <div className="border-b border-gray-200 bg-white">
            <div className="px-6 sm:px-8 md:px-12 py-8 sm:py-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-bold font-swiss border border-black px-1.5 py-0.5">
                  {String(currentChapterIndex).padStart(2, "0")}
                </span>
                <span className="text-xs uppercase tracking-widest text-gray-500 font-swiss">
                  {getChapterDescription(activeChapter)}
                </span>
              </div>
              <h1 className="font-swiss font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight">
                {getChapterTitle(activeChapter)}
              </h1>
            </div>
          </div>

          {/* Content */}
          <article className="px-6 sm:px-8 md:px-12 lg:px-16 py-8 sm:py-12 bg-white">
            <div className="guide-content max-w-4xl">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={markdownComponents}
              >
                {chapterContent[activeChapter] || "Content not found."}
              </ReactMarkdown>
            </div>
          </article>

          {/* Navigation */}
          <div className="border-t border-gray-200 bg-white">
            <div className="px-6 sm:px-8 md:px-12 py-6 sm:py-8">
              <div className="flex flex-col sm:flex-row justify-between gap-4">
                {prevChapterId ? (
                  <button
                    type="button"
                    onClick={() => setActiveChapter(prevChapterId)}
                    className="flex items-center gap-3 px-4 py-3 border border-gray-200 hover:border-[#111] transition-colors cursor-pointer group focus:outline-none focus:ring-2 focus:ring-[#D02121] focus:ring-offset-2"
                  >
                    <HiOutlineChevronLeft
                      className="w-5 h-5 text-gray-400 group-hover:text-[#111]"
                      aria-hidden="true"
                    />
                    <div className="text-left">
                      <div className="text-[10px] uppercase tracking-widest text-gray-400 font-swiss">
                        {dict.guide.previous}
                      </div>
                      <div className="font-swiss font-medium text-sm">
                        {getChapterTitle(prevChapterId)}
                      </div>
                    </div>
                  </button>
                ) : (
                  <div />
                )}

                {nextChapterId ? (
                  <button
                    type="button"
                    onClick={() => setActiveChapter(nextChapterId)}
                    className="flex items-center gap-3 px-4 py-3 border border-gray-200 hover:border-[#111] transition-colors cursor-pointer group focus:outline-none focus:ring-2 focus:ring-[#D02121] focus:ring-offset-2"
                  >
                    <div className="text-right">
                      <div className="text-[10px] uppercase tracking-widest text-gray-400 font-swiss">
                        {dict.guide.next}
                      </div>
                      <div className="font-swiss font-medium text-sm">
                        {getChapterTitle(nextChapterId)}
                      </div>
                    </div>
                    <HiOutlineChevronRight
                      className="w-5 h-5 text-gray-400 group-hover:text-[#111]"
                      aria-hidden="true"
                    />
                  </button>
                ) : (
                  <div />
                )}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-[#111] text-white py-12 sm:py-16 border-t border-gray-800">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div>
              <span className="font-swiss font-bold tracking-tighter text-xl block mb-2">
                KODAGENT<span className="text-[#D02121]">.</span>
              </span>
              <p className="font-serif text-gray-500 text-sm">
                {dict.guide.footerTagline}
              </p>
            </div>
            <div className="font-swiss text-[10px] uppercase tracking-widest text-gray-600">
              {dict.footer.copyright}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
