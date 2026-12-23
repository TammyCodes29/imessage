import { AuthHeroPattern } from "./AuthHeroPattern";

const heroPanelClassName = [
  "relative flex min-h-[min(320px,42vh)] shrink-0 flex-col overflow-hidden",
  "bg-[#E8E8ED] dark:bg-black",
  "md:w-[44%] md:max-w-xl md:border-r md:border-black/10 dark:md:border-white/10",
  "lg:w-[42%] lg:max-w-none",
].join(" ");

const heroImageClassName = [
  "h-auto max-h-[min(44vh,380px)] w-[min(92%,19rem)]",
  "animate-[auth-float-y_4.5s_ease-in-out_infinite]",
  "object-contain object-center select-none motion-reduce:animate-none",
  "sm:w-[min(88%,21rem)] md:max-h-[min(52vh,440px)] md:w-[min(90%,22rem)]",
].join(" ");

export function AuthHeroPanel() {
  return (
    <section className={heroPanelClassName}>
      <AuthHeroPattern />

      <div className="relative z-1 flex flex-1 flex-col px-6 pb-6 pt-8 md:px-8 md:pb-8 md:pt-10">
        <div className="text-center md:text-left">
          <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-[#98989D]">
            A little closer, every day
          </p>
          <h2 className="text-balance text-2xl font-semibold leading-tight tracking-[-0.04em] text-zinc-950 dark:text-white sm:text-3xl">
            Good conversations start here.
          </h2>
          <p className="mx-auto mt-3 max-w-[24rem] text-pretty text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA] md:mx-0 md:max-w-none">
            A thoughtful space for the people, photos, and little moments you want to keep close.
          </p>
        </div>

        <div className="flex flex-1 items-center justify-center py-6 md:py-4">
          <img
            src="/auth.png"
            alt=""
            width={640}
            height={640}
            className={heroImageClassName}
            draggable={false}
            decoding="async"
          />
        </div>

        <p className="text-center text-xs font-medium text-zinc-500 dark:text-[#98989D] md:text-left">
          Sign in securely with Clerk
        </p>
      </div>
    </section>
  );
}