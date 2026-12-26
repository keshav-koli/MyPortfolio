import { personalInfo } from '@/config/personal';

export function Navbar() {
    return (
        <header className="portfolio-container flex items-center justify-between py-7">
            <div className="flex items-center gap-3 font-heading text-3xl font-bold tracking-tight text-heading">
                <span className="text-primary-light">{personalInfo.name[0]}</span>
                {personalInfo.name}.
            </div>
            <a
                href={personalInfo.resume}
                download
                className="rounded-pill border border-white/60 px-5 py-3 text-sm font-medium text-heading transition-colors duration-300 hover:bg-heading hover:text-background"
            >
                Download CV ↓
            </a>
        </header>
    );
}
