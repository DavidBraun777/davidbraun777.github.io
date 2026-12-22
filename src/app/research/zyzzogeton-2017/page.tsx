import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, Download } from 'lucide-react'
import { studentPresentation as poster } from '@/data/research'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: poster.title,
  description:
    'Explore David Braun and Mark Engebretson’s 2017 Augsburg poster on plasma waves, with original Van Allen Probe A and MetOp1 observations.',
  path: poster.path,
  image: poster.preview,
  imageAlt: poster.title,
})

const observations = [
  {
    instrument: 'Van Allen Probe A',
    date: 'February 23, 2014',
    heading: 'Which signals came from the spacecraft?',
    src: '/posters/zyzzogeton-2017/van-allen-probe-a.gif',
    width: 800,
    height: 600,
    alt: 'Three spectrograms from 04:00 to 08:00 UT. A bright burst rises across the upper two panels shortly after 07:00.',
    description:
      'Read the plot from left to right through four hours of measurements. Height shows frequency and warmer colors indicate stronger waves. Near 07:07 UT, a burst rises in frequency as the magnetic field strengthens. The steady lines at 1.4 and 4.2 hertz come from the spacecraft wobbling as it spins.',
  },
  {
    instrument: 'MetOp1 · POES',
    date: 'March 19, 2013',
    heading: 'Which particles showed a spike?',
    src: '/posters/zyzzogeton-2017/metop1.png',
    width: 1053,
    height: 1116,
    alt: 'Two sharp peaks in the black traces of both proton channels, with no corresponding peaks in the lower electron channel.',
    description:
      'The upper panels track protons at two different energies. The black traces show protons moving into the atmosphere, while the red traces show trapped particles. During two roughly 15-second intervals, the precipitating proton counts rose by a factor of about 10,000. The electron counts in the bottom panel showed no matching peaks.',
  },
] as const

export default function ZyzzogetonPage() {
  return (
    <article className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
      <Link
        href={`/research#research-${poster.id}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-link-primary hover:text-link-primary-hover"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        All research
      </Link>

      <div className="mt-6 grid items-center gap-6 rounded-[2rem] border border-border-subtle bg-background-elevated p-5 shadow-sm sm:p-8 lg:grid-cols-[1fr_1.24fr] lg:gap-x-10 lg:gap-y-5">
        <div className="lg:self-end">
          <p className="font-mono text-xs uppercase leading-5 tracking-[0.16em] text-link-primary">
            {poster.event} · <span className="whitespace-nowrap">{poster.date}</span>
          </p>
          <h1 className="mt-4 text-balance hyphens-none text-3xl font-semibold leading-tight tracking-tight text-text-primary sm:text-4xl xl:text-[2.65rem]">
            {poster.title}
          </h1>
          <p className="mt-5 text-pretty font-medium text-text-primary">
            {poster.presenter} and Mark Engebretson, PhD
          </p>
          <p className="mt-1 text-sm leading-6 text-text-secondary">{poster.location}</p>
        </div>
        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <a
            href={poster.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-xl border border-border-subtle bg-background-subtle shadow-sm hover:border-link-primary"
          >
            <Image
              src={poster.preview}
              alt="2017 plasma wave poster with orbital diagrams, wave spectrograms and particle measurements"
              width={1536}
              height={1152}
              loading="eager"
              unoptimized
              className="h-auto w-full"
            />
            <span className="flex items-center justify-center gap-2 px-3 py-3 text-sm font-semibold text-link-primary group-hover:text-link-primary-hover">
              Open full-size poster (PDF)
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <a
              href={poster.pdf}
              download
              className="inline-flex items-center gap-2 py-2 text-sm font-medium text-link-primary hover:text-link-primary-hover"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              Download poster
            </a>
            <span className="text-sm text-text-secondary">PDF · 1 page · 1.2 MB</span>
          </div>
        </div>
        <p className="leading-7 text-text-secondary lg:col-start-1 lg:row-start-2 lg:self-start">
          How can we tell when waves in space send particles toward Earth? As an
          undergraduate at Augsburg, I worked with Professor Mark Engebretson
          to catalog satellite observations. I presented this poster to show how we could spot
          electromagnetic ion cyclotron (EMIC) waves and trace their effects on charged
          particles.
        </p>
      </div>

      <section aria-labelledby="observations" className="mt-12">
        <h2 id="observations" className="text-3xl font-semibold tracking-tight text-text-primary">
          Reading the satellite data
        </h2>
        <div className="bg-theme-gradient-primary mt-4 h-1 w-[4.5rem] rounded-full" />
        <p className="mt-5 max-w-3xl leading-7 text-text-secondary">
          The poster shows two observations from different dates. One spacecraft measured
          changes in the magnetic field. The other counted particles as it passed over
          the Southern Hemisphere.
        </p>
        {observations.map((plot) => (
          <figure
            key={plot.src}
            className="mt-8 grid items-center gap-5 border-t border-border-subtle pt-8 md:grid-cols-[1fr_1.24fr] md:gap-10"
          >
            <figcaption>
              <p className="font-mono text-xs uppercase leading-5 tracking-[0.12em] text-link-primary">
                {plot.instrument} · {plot.date}
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary">
                {plot.heading}
              </h3>
              <p className="mt-4 leading-7 text-text-secondary">{plot.description}</p>
            </figcaption>
            <a
              href={plot.src}
              target="_blank"
              rel="noopener noreferrer"
              className="group block min-w-0 rounded-xl border border-border-subtle bg-background-elevated p-3 hover:border-link-primary"
            >
              <Image
                src={plot.src}
                width={plot.width}
                height={plot.height}
                alt={plot.alt}
                unoptimized
                className="mx-auto h-auto max-h-[30rem] w-full object-contain"
              />
              <span className="mt-3 flex items-center justify-center gap-1 text-sm font-medium text-link-primary group-hover:text-link-primary-hover">
                Enlarge plot
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </figure>
        ))}
      </section>

      <div className="mt-10 space-y-4 border-t border-border-subtle pt-6">
        <p className="text-sm leading-6 text-text-secondary">
          The National Science Foundation supported this research through grants
          AGS-1264146 and PLR-1341493 to Augsburg College.
        </p>
        <Link
          href="/research#research-emic-wave-events"
          className="inline-flex items-center gap-2 font-medium text-link-primary hover:text-link-primary-hover"
        >
          Read our related 2018 journal article on EMIC waves
          <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
        </Link>
      </div>
    </article>
  )
}
