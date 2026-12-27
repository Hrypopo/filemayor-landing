import { EmailCapture } from './EmailCapture';
import { HeroDemo } from './HeroDemo';

export function Hero() {
  return (
    <section className="grid-bg relative isolate overflow-hidden" aria-labelledby="home-title">
      <div className="container-prose relative z-[1] grid items-center gap-12 py-12 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:py-28">
        <div>
          <h1
            id="home-title"
            className="h-display text-[clamp(40px,11vw,76px)] lg:text-[clamp(56px,6.2vw,82px)]"
          >
            See where your
            <br />
            <em className="text-accent-gradient">files will go.</em>
          </h1>
          <p className="mt-6 max-w-[28rem] text-[17px] leading-relaxed text-text-2 sm:text-lg">
            FileMayor helps you sort a messy folder, spot duplicates and review proposed moves on Mac, Windows
            and Linux.
          </p>
          <div className="mt-8">
            <EmailCapture />
          </div>
        </div>
        <HeroDemo />
      </div>
    </section>
  );
}
