import { AppLogo, APP_NAME } from "../components/AppLogo";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  CheckIcon,
  ImageIcon,
  MessageCircleIcon,
  PaletteIcon,
  RadioIcon,
  SparklesIcon,
} from "lucide-react";
import { Link } from "react-router";
import { useClerk } from "@clerk/react";

const conversations = [
  {
    initials: "AM",
    name: "Alex Morgan",
    preview: "That sounds like a plan!",
    time: "2:42 PM",
    selected: true,
  },
  {
    initials: "JR",
    name: "Jamie Rivera",
    preview: "Sent you a photo",
    time: "1:18 PM",
  },
  {
    initials: "SK",
    name: "Sam Kim",
    preview: "See you this weekend",
    time: "Yesterday",
  },
];

const features = [
  {
    icon: RadioIcon,
    title: "There, in the moment",
    description:
      "See who's around and let conversations flow in real time, without losing the little details.",
    tone: "text-sky-300 bg-sky-300/10",
  },
  {
    icon: ImageIcon,
    title: "More than words",
    description:
      "Share photos and videos right in the conversation, with previews that feel at home.",
    tone: "text-violet-300 bg-violet-300/10",
  },
  {
    icon: PaletteIcon,
    title: "Make it yours",
    description:
      "Set the mood with thoughtful color themes, light and dark mode, and a backdrop you love.",
    tone: "text-emerald-300 bg-emerald-300/10",
  },
];

function AuthModalLink({ action = "signIn", className, children }) {
  const clerk = useClerk();

  function openAuth(event) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    const redirectOptions = {
      fallbackRedirectUrl: "/",
      forceRedirectUrl: "/",
    };

    if (action === "signUp") clerk.openSignUp(redirectOptions);
    else clerk.openSignIn(redirectOptions);
  }

  return (
    <Link to="/auth" className={className} onClick={openAuth}>
      {children}
    </Link>
  );
}

function ProductPreview() {
  return (
    <div
      aria-label="Sample iMessage conversation preview"
      className="relative mx-auto w-full max-w-[650px]"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[3rem] bg-blue-500/15 blur-3xl"
      />
      <div className="relative overflow-hidden rounded-[1.65rem] border border-white/10 bg-[#0B0D13] shadow-[0_38px_120px_-30px_rgba(0,0,0,0.8)]">
        <div className="flex h-12 items-center gap-2 border-b border-white/[0.07] bg-white/[0.025] px-4">
          <span className="size-2.5 rounded-full bg-[#FF6259]" />
          <span className="size-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="size-2.5 rounded-full bg-[#28C840]" />
          <span className="ml-auto rounded-full border border-white/[0.08] px-2.5 py-1 text-[10px] font-medium text-white/45">
            A little preview
          </span>
        </div>

        <div className="grid min-h-[360px] sm:min-h-[398px] sm:grid-cols-[210px_1fr]">
          <aside className="hidden border-r border-white/[0.07] bg-white/[0.015] sm:block">
            <div className="flex items-center gap-2.5 border-b border-white/[0.07] px-4 py-4">
              <AppLogo size={28} className="rounded-lg" alt="" />
              <span className="text-sm font-semibold text-white/90">{APP_NAME}</span>
            </div>
            <div className="space-y-1 px-2 py-3">
              {conversations.map((conversation) => (
                <div
                  key={conversation.initials}
                  className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 ${
                    conversation.selected ? "bg-blue-500/15" : ""
                  }`}
                >
                  <span className="relative grid size-8 shrink-0 place-items-center rounded-full bg-white/[0.09] text-[10px] font-semibold text-white/75">
                    {conversation.initials}
                    <span className="absolute bottom-0 right-0 size-2 rounded-full border border-[#11131A] bg-emerald-400" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[11px] font-medium text-white/85">
                      {conversation.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[10px] text-white/40">
                      {conversation.preview}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </aside>

          <div className="flex min-w-0 flex-col">
            <div className="flex items-center gap-2.5 border-b border-white/[0.07] px-4 py-3.5">
              <span className="relative grid size-8 shrink-0 place-items-center rounded-full bg-blue-400/15 text-[10px] font-semibold text-blue-100">
                AM
                <span className="absolute bottom-0 right-0 size-2 rounded-full border border-[#11131A] bg-emerald-400" />
              </span>
              <span>
                <span className="block text-xs font-semibold text-white/90">Alex Morgan</span>
                <span className="mt-0.5 flex items-center gap-1 text-[10px] text-emerald-300/80">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Online now
                </span>
              </span>
              <SparklesIcon className="ml-auto size-4 text-white/35" aria-hidden="true" />
            </div>

            <div className="flex flex-1 flex-col justify-end gap-3 px-4 py-5 sm:px-5">
              <p className="mb-1 text-center text-[9px] font-medium uppercase tracking-[0.18em] text-white/30">
                Today · 2:40 PM
              </p>
              <div className="max-w-[84%] self-start rounded-2xl rounded-bl-md border border-white/[0.06] bg-white/[0.055] px-3.5 py-2.5 text-[11px] leading-relaxed text-white/80">
                I found a spot by the water we should try this weekend.
              </div>
              <div className="max-w-[82%] self-end rounded-2xl rounded-br-md bg-blue-500 px-3.5 py-2.5 text-[11px] leading-relaxed text-white shadow-lg shadow-blue-950/25">
                That sounds like a plan! Send me the address 😊
              </div>
              <div className="max-w-[80%] self-start rounded-2xl rounded-bl-md border border-white/[0.06] bg-white/[0.055] px-3.5 py-2.5 text-[11px] leading-relaxed text-white/80">
                Just sent it — can't wait!
              </div>
            </div>

            <div className="px-3 pb-3.5 sm:px-4">
              <div className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] py-2 pl-3.5 pr-2">
                <ImageIcon className="size-3.5 text-blue-300/80" aria-hidden="true" />
                <span className="flex-1 text-[10px] text-white/30">Write a message…</span>
                <span className="grid size-6 place-items-center rounded-full bg-blue-500">
                  <ArrowRightIcon className="size-3 text-white" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-xl border border-white/10 bg-[#151821]/90 px-3 py-2 shadow-xl backdrop-blur-md sm:flex">
        <span className="grid size-6 place-items-center rounded-full bg-emerald-400/10">
          <CheckIcon className="size-3.5 text-emerald-300" aria-hidden="true" />
        </span>
        <span className="text-[10px] font-medium text-white/70">A calmer place to catch up</span>
      </div>
    </div>
  );
}

function LandingPage() {
  return (
    <main className="min-h-dvh overflow-hidden bg-[#080A11] text-white">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-48 top-24 size-[34rem] rounded-full bg-blue-600/[0.12] blur-[120px]" />
        <div className="absolute -right-52 top-[28rem] size-[34rem] rounded-full bg-indigo-500/[0.08] blur-[130px]" />
      </div>

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Link to="/" className="flex items-center gap-2.5" aria-label="iMessage home">
          <AppLogo size={34} className="rounded-[10px]" alt="" />
          <span className="text-base font-semibold tracking-tight">{APP_NAME}</span>
        </Link>
        <nav className="flex items-center gap-3 sm:gap-6" aria-label="Main navigation">
          <a
            href="#features"
            className="hidden text-sm text-white/55 transition-colors hover:text-white sm:inline"
          >
            Features
          </a>
          <AuthModalLink
            className="rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            Sign in
          </AuthModalLink>
          <AuthModalLink
            action="signUp"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#10131C] transition hover:bg-blue-50 focus-visible:outline-white"
          >
            Get started
            <ArrowRightIcon className="size-3.5" aria-hidden="true" />
          </AuthModalLink>
        </nav>
      </header>

      <section className="relative z-1 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-20 pt-10 sm:px-8 sm:pt-14 md:pb-24 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:px-12 lg:pt-16">
        <div className="mx-auto w-full max-w-xl text-center lg:mx-0 lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/15 bg-blue-300/[0.06] px-3 py-1.5 text-xs font-medium text-blue-100/80">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-35 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Your people, a little closer
          </div>
          <h1 className="text-balance text-[2.8rem] font-semibold leading-[1.04] tracking-[-0.06em] sm:text-6xl lg:text-[4.25rem]">
            Make room for
            <span className="block bg-gradient-to-r from-blue-200 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
              good conversations.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-pretty text-base leading-7 text-white/55 sm:text-lg sm:leading-8 lg:mx-0">
            A thoughtful space to catch up, share what matters, and keep the little moments close.
            Simple to use, and easy to make your own.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <AuthModalLink
              action="signUp"
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-blue-500 px-6 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition hover:-translate-y-0.5 hover:bg-blue-400 focus-visible:outline-blue-200"
            >
              <MessageCircleIcon className="size-4" aria-hidden="true" />
              Start a conversation
              <ArrowRightIcon
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </AuthModalLink>
            <a
              href="#preview"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-5 text-sm font-medium text-white/75 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
            >
              Take a look around
              <ArrowDownIcon className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-white/40 lg:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <CheckIcon className="size-3.5 text-emerald-300/80" aria-hidden="true" />
              Real-time messages
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckIcon className="size-3.5 text-emerald-300/80" aria-hidden="true" />
              Your choice of theme
            </span>
          </div>
        </div>

        <div id="preview" className="scroll-mt-8 pt-2 lg:pt-0">
          <ProductPreview />
        </div>
      </section>

      <section
        id="features"
        className="relative z-1 border-t border-white/[0.07] bg-white/[0.015] px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200/70">
              The good stuff
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Everything you need to feel connected.
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/45 sm:text-base">
              All the essentials, with the details that make it feel like yours.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description, tone }) => (
              <article
                key={title}
                className="rounded-2xl border border-white/[0.075] bg-white/[0.025] p-5 transition-colors hover:border-white/[0.13] hover:bg-white/[0.04] sm:p-6"
              >
                <span className={`grid size-10 place-items-center rounded-xl ${tone}`}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/45">{description}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-blue-300/10 bg-gradient-to-r from-blue-500/[0.09] via-indigo-400/[0.07] to-transparent p-6 text-center sm:flex-row sm:p-8 sm:text-left">
            <div>
              <p className="text-lg font-semibold tracking-tight">A good conversation is one click away.</p>
              <p className="mt-1 text-sm text-white/45">Sign in and pick up right where you left off.</p>
            </div>
            <AuthModalLink
              action="signUp"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#10131C] transition hover:bg-blue-50"
            >
              Get started
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </AuthModalLink>
          </div>
        </div>
      </section>

      <footer className="relative z-1 mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-white/35 sm:flex-row sm:px-8 lg:px-12">
        <span className="inline-flex items-center gap-2">
          <AppLogo size={20} className="rounded-md" alt="" />
          {APP_NAME}
        </span>
        <span>Made for the people you keep close.</span>
      </footer>
    </main>
  );
}

export default LandingPage;
