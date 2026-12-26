import { ExperienceCard } from './ExperienceCard';
import { LocationCard } from './LocationCard';
import { ToolkitCard } from './ToolkitCard';

export function Overview() {
    return (
        <section
            aria-label="Professional overview"
            className="portfolio-container portfolio-grid pb-20"
        >
            <ExperienceCard />
            <LocationCard />
            <ToolkitCard />
        </section>
    );
}
