import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react'
import { PageIntro } from '@/components/site/page-intro'
import { Badge } from '@/components/ui/badge'
import { ExternalLinkAction } from '@/components/ui/external-link-action'
import { SectionHeader } from '@/components/ui/section-header'
import {
  acceptedConferencePapers,
  conferencePosters,
  peerReviewedPublications,
  professionalAffiliations,
  proposedDoctoralResearch,
  researchAcknowledgment,
  researchAreas,
  researchProfileLinks,
  studentPresentation,
} from '@/data/research'
import { researchCv } from '@/data/resumes'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Research',
  description:
    'Artificial intelligence and systems research by David Braun, including low-resource language retrieval, simulated drone fault diagnosis and space physics.',
  path: '/research',
})

export default function ResearchPage() {
  return (
    <div className="min-h-screen pb-12 pt-8 md:pt-10">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <PageIntro
          eyebrow="Research"
          title="Research across artificial intelligence, language, and physical systems."
          description={`${proposedDoctoralResearch} My work at the University of St. Thomas covers archival search for Urarina–Spanish records and software fault diagnosis in simulated drone flights.`}
          actions={[
            { label: 'Discuss Research', href: '/contact?type=research' },
            {
              label: researchCv.href ? 'AI Research CV' : 'AI Research CV (available upon request)',
              href: researchCv.href ?? researchCv.requestHref,
              external: Boolean(researchCv.href),
              variant: 'secondary',
            },
          ]}
        />

        <section className="grid gap-5 lg:grid-cols-2">
          <div className="lg:col-span-2">
            <SectionHeader
              align="left"
              title="Research context"
              subtitle="Across language archives, drone simulations and space physics, I study what the available evidence can tell us and where it falls short."
            />
          </div>
          <article className="rounded-[1.75rem] border border-border-subtle bg-background-elevated p-6 shadow-sm">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-link-primary">
              Current AI research
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary">
              Retrieval for low-resource-language archives
            </h3>
            <p className="mt-4 text-sm leading-7 text-text-secondary">
              From December 2025 through August 2026, I designed, built and evaluated
              a hybrid search system for historical Urarina–Spanish records. I wrote
              the manuscript for this initial study. IEEE LA-CCI accepted our paper,
              and my coauthor, Professor Michael Dorin, presented it in November 2026.
              I continue to study how to search the archive. The system supports
              retrieval and alignment research. It is not presented as full machine translation.
            </p>
          </article>
          <article
            id="research-scale"
            tabIndex={-1}
            className="scroll-mt-28 rounded-[1.75rem] border border-border-subtle bg-background-elevated p-6 shadow-sm"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-link-primary">
              SCALE · University of St. Thomas
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary">
              Diagnosing software faults in simulated drone flights
            </h3>
            <p className="mt-4 text-sm leading-7 text-text-secondary">
              When telemetry goes quiet, how can we tell whether the monitoring software
              is still running? I compared two random forest classifiers on 430 held-out
              simulations using PX4 and Gazebo. Adding a heartbeat signal from the monitor
              helped distinguish fault types. Both models still missed some faults.
              These findings are limited to simulation.
            </p>
            <Link
              href="/experience#experience-ust-scale"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-link-primary hover:text-link-primary-hover"
            >
              My role in SCALE
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </article>
          <article className="rounded-[1.75rem] border border-border-subtle bg-background-elevated p-6 shadow-sm lg:col-span-2">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-link-primary">
              Earlier scientific research
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary">
              Magnetospheric physics and space weather
            </h3>
            <p className="mt-4 text-sm leading-7 text-text-secondary">
              I worked full-time in the summers of 2016 and 2017 as an undergraduate
              research assistant in space physics at Augsburg University. With Professor
              Mark Engebretson, I studied electromagnetic ion cyclotron (EMIC) waves
              and magnetic impulse events. I adapted IDL code to convert magnetometer
              records and used IDL and Python to plot satellite and ground-based data.
              I coauthored three conference posters in 2017 and a 2018 article in the
              Journal of Geophysical Research: Space Physics. Our study combined EMIC-wave
              observations with radiation-belt measurements from REPT and MagEIS aboard
              NASA&apos;s Van Allen Probes to examine relativistic and ultrarelativistic
              electron flux behavior. Work with large-scale scientific data led through
              systems engineering to current AI and information-retrieval research.
            </p>
            <Link
              href={studentPresentation.path}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-link-primary hover:text-link-primary-hover"
            >
              Explore my 2017 plasma wave poster
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </article>
        </section>

        <section id="research-areas" tabIndex={-1} className="scroll-mt-28">
          <SectionHeader
            align="left"
            title="Research Areas"
            subtitle="Areas represented across two distinct eras: current graduate AI research and earlier space-physics work."
          />
          <div className="flex flex-wrap gap-2">
            {researchAreas.map((area) => (
              <Badge key={area} variant="outline">
                {area}
              </Badge>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader
            align="left"
            title="Accepted Conference Paper"
            subtitle="Accepted research is listed separately from work that already has a formal publication record."
          />
          <div className="grid gap-5">
            {acceptedConferencePapers.map((paper) => (
              <article
                key={paper.id}
                id={`research-${paper.id}`}
                tabIndex={-1}
                className="scroll-mt-28 rounded-[1.75rem] border border-primary-300/70 bg-background-elevated p-6 shadow-sm dark:border-primary-900"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="primary">{paper.status}</Badge>
                  <Badge variant="outline">{paper.year}</Badge>
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-text-primary">
                  {paper.title}
                </h3>
                <p className="mt-3 text-sm font-medium text-text-primary">{paper.authors}</p>
                <p className="mt-2 text-sm leading-7 text-text-secondary">
                  {paper.venue} · {paper.status}
                </p>
                {paper.presentation ? (
                  <p className="mt-2 text-sm leading-7 text-text-secondary">
                    {paper.presentation}
                  </p>
                ) : null}
                <div className="mt-5 flex flex-wrap gap-2">
                  {paper.areas.map((area) => (
                    <Badge key={area} variant="secondary">
                      {area}
                    </Badge>
                  ))}
                </div>
                {paper.href ? (
                  <Link
                    href={paper.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-link-primary hover:text-link-primary-hover"
                  >
                    Research status and project context
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section id="publications" tabIndex={-1} className="scroll-mt-28">
          <SectionHeader
            align="left"
            title="Peer-Reviewed Journal Article"
            subtitle="Published journal research with a DOI, byline, and affiliation verified against the publisher record."
          />
          <div className="grid gap-5">
            {peerReviewedPublications.map((publication) => (
              <article
                key={publication.id}
                id={`research-${publication.id}`}
                tabIndex={-1}
                className="scroll-mt-28 rounded-[1.75rem] border border-border-subtle bg-background-elevated p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">Peer-reviewed journal article</Badge>
                  <Badge variant="outline">{publication.year}</Badge>
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-text-primary">
                  {publication.title}
                </h3>
                <p className="mt-3 text-sm font-medium text-text-primary">
                  {publication.authors}
                </p>
                <p className="mt-2 text-sm leading-7 text-text-secondary">
                  <cite>{publication.journal}</cite>
                  {publication.volumeAndPages && `, ${publication.volumeAndPages}`}
                </p>
                <p className="mt-1 font-mono text-xs text-text-muted">
                  Web of Science: {publication.webOfScienceId}
                </p>
                <div className="mt-5 rounded-2xl border border-border-subtle bg-background-subtle p-4">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-link-primary">
                    Author record
                  </p>
                  <p className="mt-2 text-sm font-semibold text-text-primary">
                    {publication.verifiedIdentity.bylineName}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-text-secondary">
                    {publication.verifiedIdentity.affiliation}
                  </p>
                </div>
                <p className="mt-5 text-sm leading-7 text-text-secondary">
                  {publication.studyContext}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                  {publication.publishedPdf && (
                    <a
                      href={publication.publishedPdf.href}
                      download
                      className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-background-subtle px-4 py-2 text-sm font-medium text-link-primary transition-colors hover:border-border-strong hover:text-link-primary-hover"
                    >
                      <Download aria-hidden="true" className="h-4 w-4 shrink-0" />
                      Download published paper (PDF)
                    </a>
                  )}
                  <ExternalLinkAction href={publication.doiUrl}>
                    View DOI record
                  </ExternalLinkAction>
                </div>
                {publication.publishedPdf && (
                  <p className="mt-3 text-sm leading-6 text-text-secondary">
                    {publication.publishedPdf.details} · {publication.publishedPdf.copyright}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="conference-posters" tabIndex={-1} className="scroll-mt-28">
          <SectionHeader
            align="left"
            title="Conference Posters"
            subtitle="I coauthored one poster for the GEM Workshop and two for the AGU Fall Meeting. The AGU titles link to the meeting abstracts."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {conferencePosters.map((poster) => (
              <article
                key={poster.id}
                id={`research-${poster.id}`}
                tabIndex={-1}
                className="scroll-mt-28 rounded-[1.75rem] border border-border-subtle bg-background-elevated p-6 shadow-sm"
              >
                <Badge variant="outline">Poster coauthor</Badge>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-text-primary">
                  {poster.abstractUrl ? (
                    <a
                      href={poster.abstractUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link-primary underline decoration-1 underline-offset-4 hover:text-link-primary-hover"
                    >
                      {poster.title}
                      <ArrowUpRight aria-hidden="true" className="ml-1 inline h-4 w-4" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : poster.title}
                </h3>
                <p className="mt-3 text-sm font-medium text-text-primary">
                  {poster.contributors}
                </p>
                <p className="mt-3 text-sm leading-7 text-text-secondary">
                  {poster.venue} · {poster.location}
                </p>
                <p className="mt-1 text-sm text-text-muted">{poster.date}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id={`research-${studentPresentation.id}`}
          tabIndex={-1}
          className="scroll-mt-28"
        >
          <SectionHeader align="left" title="Undergraduate Research Presentation" />
          <article className="grid items-center gap-6 rounded-[1.75rem] border border-border-subtle bg-background-elevated p-5 shadow-sm sm:p-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-9">
            <Link
              href={studentPresentation.path}
              className="block overflow-hidden rounded-xl border border-border-subtle shadow-sm hover:border-link-primary"
            >
              <Image
                src={studentPresentation.preview}
                width={1536}
                height={1152}
                sizes="(min-width: 1280px) 488px, (min-width: 1024px) 40vw, 92vw"
                alt="Explore the 2017 Zyzzogeton poster and its satellite plots"
                className="h-auto w-full"
              />
            </Link>
            <div>
              <Badge variant="outline">Student poster</Badge>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-text-primary">
                {studentPresentation.title}
              </h3>
              <p className="mt-3 text-sm font-medium text-text-primary">
                {studentPresentation.presenter} (presenter) · {studentPresentation.mentor} (faculty mentor)
              </p>
              <p className="mt-2 text-sm leading-6 text-text-secondary">
                {studentPresentation.event} · {studentPresentation.location} · {studentPresentation.date}
              </p>
              <p className="mt-4 text-sm leading-7 text-text-secondary">
                {studentPresentation.summary}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href={studentPresentation.path}
                  className="inline-flex items-center gap-2 rounded-full bg-primary-700 px-5 py-3 text-sm font-medium text-white hover:bg-primary-800"
                >
                  Explore the poster
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <a
                  href={studentPresentation.pdf}
                  download
                  className="inline-flex items-center gap-2 py-2 text-sm font-medium text-link-primary hover:text-link-primary-hover"
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                  Download poster (PDF)
                </a>
              </div>
            </div>
          </article>
        </section>

        <section
          id={`research-${researchAcknowledgment.id}`}
          tabIndex={-1}
          className="scroll-mt-28"
        >
          <SectionHeader align="left" title="Acknowledged Research Contributions" />
          <article className="rounded-[1.75rem] border border-border-subtle bg-background-elevated p-6 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Acknowledgment</Badge>
              <Badge variant="outline">{researchAcknowledgment.year}</Badge>
            </div>
            <h3 className="mt-4 text-xl font-semibold tracking-tight text-text-primary">
              {researchAcknowledgment.title}
            </h3>
            <p className="mt-3 text-sm font-medium text-text-primary">
              {researchAcknowledgment.authors}
            </p>
            <p className="mt-2 text-sm leading-7 text-text-secondary">
              <cite>{researchAcknowledgment.journal}</cite>
            </p>
            <p className="mt-4 text-sm leading-7 text-text-secondary">
              {researchAcknowledgment.contribution}
            </p>
            <ExternalLinkAction href={researchAcknowledgment.doiUrl} className="mt-5">
              Read the article and acknowledgments
            </ExternalLinkAction>
          </article>
        </section>

        <section>
          <SectionHeader
            align="left"
            title="Professional Affiliations"
            subtitle="Memberships and professional activities, shown as secondary context for the research record."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {professionalAffiliations.map((affiliation) => (
              <article
                key={affiliation.id}
                id={`research-${affiliation.id}`}
                tabIndex={-1}
                className="scroll-mt-28 rounded-[1.5rem] border border-border-subtle bg-background-elevated p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="min-w-0 flex-1 text-base font-semibold text-text-primary">
                    {affiliation.organization}
                  </h3>
                  <ExternalLinkAction
                    href={affiliation.url}
                    className="shrink-0"
                    iconOnly
                    ariaLabel={'Visit ' + affiliation.organization}
                  />
                </div>
                <p className="mt-2 text-sm text-text-secondary">{affiliation.role}</p>
                {affiliation.location ? (
                  <p className="mt-1 text-sm text-text-muted">{affiliation.location}</p>
                ) : null}
                {affiliation.startDate ? (
                  <p className="mt-1 text-sm text-text-muted">
                    {affiliation.startDate} to {affiliation.endDate}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[1.75rem] border border-border-subtle bg-background-elevated p-6 shadow-sm">
          <h2 className="text-2xl font-semibold tracking-tight text-text-primary">
            Research and evidence standards
          </h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-text-secondary">
            Research status, reproducibility, system maturity, and technical limitations are
            labeled according to the evidence available for each claim.
          </p>
          <Link href="/approach/evidence" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-link-primary hover:text-link-primary-hover">
            How I label and verify technical work
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>

        <section
          id="research-profiles"
          aria-labelledby="research-profiles-heading"
          tabIndex={-1}
          className="scroll-mt-28"
        >
          <h2
            id="research-profiles-heading"
            className="text-xl font-semibold tracking-tight text-text-primary"
          >
            Research Profiles
          </h2>
          <p className="mt-2 text-sm leading-7 text-text-secondary">
            Persistent identifiers, citation indexes, and academic profiles associated with my research record.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {researchProfileLinks.map((profile) => {
              const Icon = profile.icon

              return (
                <li key={profile.url}>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full rounded-2xl border border-border-subtle bg-background-elevated p-4 transition-colors hover:border-border-strong hover:bg-background-subtle"
                  >
                    <span className="flex items-center gap-3">
                      <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-link-primary" />
                      <span className="flex-1 text-sm font-semibold text-text-primary">
                        {profile.name}
                      </span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-text-muted" />
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-text-secondary">
                      {profile.description}
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </div>
  )
}
