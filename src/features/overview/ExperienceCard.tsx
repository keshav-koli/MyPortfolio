import { personalInfo } from '@/config/personal'

export function ExperienceCard() {
  return (
    <article
      className="surface-card col-span-4 p-7 hover:-translate-y-1"
    >
      <h2 className="text-lg font-semibold">
        Experience
      </h2>
      <p
        className="mt-5 font-heading text-6xl font-bold tracking-tight text-heading"
      >
        {personalInfo.years}+
      </p>
      <p className="mt-2 text-muted">
        Years at {personalInfo.company}
      </p>
    </article>
  )
}
