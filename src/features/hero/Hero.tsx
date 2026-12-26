import { personalInfo } from '@/config/personal';

export function Hero() {
    const { name, city, availableForWork, linkedin } = personalInfo;

    return (
        <section
            id="home"
            className="portfolio-container portfolio-grid min-h-[70vh] items-center py-16"
        >
            {/* Left content */}
            <div className="col-span-4 animate-fade-up md:col-span-8 lg:col-span-7">
                {availableForWork && (
                    <div className="technical-label mb-8 flex items-center gap-4 text-heading">
                        <span className="size-2.5 animate-status rounded-full bg-secondary" />
                        Available for work
                    </div>
                )}
                <h1 className="hero-heading">
                    I build interfaces
                    <br />
                    that <span className="display-text">feel alive.</span>
                </h1>
                <p className="body-text mt-8 max-w-xl">
                    I'm {name}, a frontend engineer based in
                    {city}. I build web apps with Angular, React and TypeScript.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-8">
                    <a
                        href="#projects"
                        className="inline-flex items-center gap-3 rounded-pill bg-primary px-7 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-primary-dark hover:shadow-glow"
                    >
                        Explore my work ↘
                    </a>
                    <a
                        href={linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-heading transition-colors hover:text-primary-light"
                    >
                        LinkedIn ↗
                    </a>
                </div>
            </div>
            {/* Temporary graphic */}
            <div className="relative col-span-4 flex min-h-80 items-center justify-center md:col-span-8 lg:col-span-5">
                <div className="absolute size-60 rounded-full bg-primary/25 blur-[100px]" />
                <div className="relative flex size-52 animate-floating items-center justify-center rounded-project border border-primary-light/40 bg-primary/10 shadow-glow backdrop-blur-xl md:size-72">
                    <span className="font-mono text-6xl font-bold text-primary-light">
                        &lt;/&gt;
                    </span>
                </div>
            </div>
        </section>
    );
}
