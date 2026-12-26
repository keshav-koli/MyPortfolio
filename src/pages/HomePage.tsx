import { Hero } from '@/features/hero/Hero';
import { Overview } from '@/features/overview/Overview';
import { Projects } from '@/features/projects/Projects';

export function HomePage() {
    return (
        <>
            <Hero />
            <Overview />
            <Projects />
        </>
    );
}
