import { featuredSkills } from '@/config/skills';

export function ToolkitCard() {
    return (
        <article className="surface-card col-span-4 p-7 hover:-translate-y-1 md:col-span-8 lg:col-span-4">
            <h2 className="text-lg font-semibold">My toolkit</h2>
            <div className="mt-6 flex flex-wrap gap-3">
                {featuredSkills.map((skill) => (
                    <span
                        key={skill}
                        className="rounded-pill border border-border px-4 py-2 text-sm text-muted transition-colors hover:border-primary-light hover:text-primary-light"
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </article>
    );
}
