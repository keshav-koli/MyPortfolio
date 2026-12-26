import { personalInfo } from '@/config/personal'

export function LocationCard() {
  return (
    <article
      className="surface-card col-span-4 p-7 hover:-translate-y-1"
    >
      <h2 className="text-lg font-semibold">
        Location
      </h2>
      <p
        className="mt-7 font-heading text-4xl font-bold text-heading"
      >
        {personalInfo.city}
      </p>
      <p className="mt-3 text-muted">
        {personalInfo.country}
      </p>
    </article>
  )
}
