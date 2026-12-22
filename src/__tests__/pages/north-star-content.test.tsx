import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, test } from 'vitest'
import EvidenceStandardsPage from '@/app/approach/evidence/page'
import CareerStoryPage from '@/app/experience/career-story/page'
import ExperiencePage from '@/app/experience/page'
import Home from '@/app/page'
import ResearchPage from '@/app/research/page'
import { peerReviewedPublications, verifiedAuthoredWorkIdentities } from '@/data/research'
import { getSystemById } from '@/data/systems'

describe('north-star page content', () => {
  test('introduces the engineering practice with career and research evidence', () => {
    const markup = renderToStaticMarkup(<Home />)

    expect(markup).toContain('AI Systems &amp; Platform Engineer')
    expect(markup).toContain('6+ years')
    expect(markup).toContain('Approximately 40%')
    expect(markup).toContain('50+ repositories')
    expect(markup).toContain('published 2018 JGR article')
    expect(markup).toContain('accepted for IEEE LA-CCI 2026')
    expect(markup).toContain('Engineering &amp; Evidence Standards')
    expect(markup).not.toContain('href="/case-studies/')
  })

  test('keeps Experience concise while preserving current role and credentials', () => {
    const markup = renderToStaticMarkup(<ExperiencePage />)

    expect(markup).toContain('Career highlights')
    expect(markup).toContain('Current University of St. Thomas role')
    expect(markup).toContain('Graduate Certificate in Big Data')
    expect(markup).toContain(
      'The university is transitioning this program to the Data Engineering name.'
    )
    expect(markup).toContain('October 2022 to March 2024')
    expect(markup).toContain('St. Paul, MN (Hybrid)')
    expect(markup).toContain('New Brighton, MN')
    expect(markup).not.toContain('New Brighton, MN (')
    expect(markup).toContain('2014 to 2020')
    expect(markup).toContain('awarded in April 2018')
    expect(markup).toContain('Majors: Mathematics and Computer Science; minor: Physics.')
    expect(markup).toContain('additional Computer Science major was completed in 2020')
    expect(markup).toContain('Discuss a Role')
    expect(markup).toContain('Read the full career through-line')
  })

  test('shows two full-time summer terms for the Augsburg research appointment', () => {
    const experience = renderToStaticMarkup(<ExperiencePage />)
    const research = renderToStaticMarkup(<ResearchPage />)

    expect(experience).toContain('Undergraduate Research Assistant in Space Physics')
    expect(experience).toContain('Summer 2016 and Summer 2017')
    expect(experience).toContain('Department of Physics')
    expect(experience).toContain('Worked full-time with Professor Mark Engebretson')
    expect(research).toContain('full-time in the summers of 2016 and 2017')
  })

  test('presents three separate 2017 poster credits and links both AGU abstracts by title', () => {
    const research = renderToStaticMarkup(<ResearchPage />)
    const posters = research.split('id="conference-posters"')[1]?.split('</section>')[0] ?? ''
    const experience = renderToStaticMarkup(<ExperiencePage />)
    const story = renderToStaticMarkup(<CareerStoryPage />)

    expect(experience).toContain('href="/research#conference-posters"')
    expect(experience).toContain('cataloged magnetic impulse events')
    expect(story).toContain('one at GEM and two at AGU')
    expect(posters.match(/Poster coauthor/g)).toHaveLength(3)
    expect(posters).toContain('High Latitude Magnetic Impulse Events in the Evening Sector in Eastern North America')
    expect(posters).toContain('M. J. Engebretson, M. Connors, J. L. Posch, and D. J. Braun')
    expect(posters).toContain('2017 GEM Workshop · Portsmouth, VA')
    expect(posters).toContain('June 22, 2017')
    expect(posters).toContain('Martin G. Connors, David Braun, Mark J. Engebretson, Jennifer L. Posch')
    expect(posters).toMatch(/Paper\/283832"[^>]*>Nightside High Latitude Magnetic Impulse Events/)
    expect(posters).toMatch(/Paper\/221538"[^>]*>EMIC wave events during the four QARBM challenge intervals/)
    expect(posters).not.toMatch(/SM[35]1B-\d+/)
  })

  test('credits the campus poster presentation separately from the three conference posters', () => {
    const research = renderToStaticMarkup(<ResearchPage />)
    const presentation = research.split('id="research-zyzzogeton-2017"')[1]?.split('</section>')[0]
    const posters = research.split('id="conference-posters"')[1]?.split('</section>')[0]

    expect(posters).not.toContain('Zyzzogeton')
    expect(presentation).toContain('Undergraduate Research Presentation')
    expect(presentation).toContain('The Study of Long-Period Plasma Waves in Earth’s Space Environment')
    expect(presentation).toContain('David Braun (presenter) · Professor Mark Engebretson (faculty mentor)')
    expect(presentation).toContain('Zyzzogeton Symposium · Hoversten Chapel, Augsburg College, Minneapolis, MN · April 12, 2017')
    expect(presentation).toContain('Fourier spectrogram from NASA’s Van Allen Probes')
    expect(presentation).toContain('proton measurements from NOAA’s POES program')
  })

  test('separates the proton study acknowledgment from the authored work inventory', () => {
    const experience = renderToStaticMarkup(<ExperiencePage />)
    const research = renderToStaticMarkup(<ResearchPage />)
    const doi = 'https://doi.org/10.1002/2017JA024484'
    const section = research.split('id="research-proton-spectra"')[1]?.split('</section>')[0]

    expect(experience).toContain('href="/research#research-proton-spectra"')
    expect(section).toContain('Acknowledged Research Contributions')
    expect(section).toContain('Energetic Proton Spectra Measured by the Van Allen Probes')
    expect(section).toContain('D. Summers')
    expect(section).toContain('precipitating proton events in POES satellite data')
    expect(section).toContain(`href="${doi}"`)
    expect(section).not.toContain('D. J. Braun')
    expect(peerReviewedPublications.map(article => article.doiUrl)).not.toContain(doi)
    expect(Object.keys(verifiedAuthoredWorkIdentities)).not.toContain(doi)
  })

  test('preserves all five career chapters on the deeper route', () => {
    const markup = renderToStaticMarkup(<CareerStoryPage />)

    expect(markup).toContain('Scientific and computational foundation')
    expect(markup).toContain('Enterprise software systems')
    expect(markup).toContain('Security and platform engineering')
    expect(markup).toContain('End-to-end production ownership')
    expect(markup).toContain('AI and data specialization')
    expect(markup).toContain('AI Systems &amp; Platform Engineer')
    expect(markup).toContain('Engineering roles')
    expect(markup).toContain('Consulting engagements')
  })

  test('moves evidence policy to the dedicated deep-dive page', () => {
    const markup = renderToStaticMarkup(<EvidenceStandardsPage />)

    expect(markup).toContain('Engineering &amp; Evidence Standards')
    expect(markup).toContain('Production')
    expect(markup).toContain('Pilot')
    expect(markup).toContain('R&amp;D / Prototype')
    expect(markup).toContain('AI-assisted engineering and human review')
    expect(markup).toContain('Published research')
    expect(markup).toContain('Accepted research')
    expect(markup).toContain('Security')
    expect(markup).toContain('Accessibility')
    expect(markup).toContain('Testing')
    expect(markup).toContain('Reliability')
  })

  test('links the SCALE assistantship to the simulation study in both directions', () => {
    const experience = renderToStaticMarkup(<ExperiencePage />)
    const research = renderToStaticMarkup(<ResearchPage />)

    expect(experience).toContain('id="experience-ust-scale"')
    expect(experience).toContain('Graduate Research Assistant · SCALE')
    expect(experience).toContain('href="/research#research-scale"')
    expect(experience).toContain('id="experience-ust-support"')
    expect(research).toContain('id="research-scale"')
    expect(research).toContain('href="/experience#experience-ust-scale"')
    expect(research).toContain('430 held-out')
    expect(research).toContain('limited to simulation')
  })

  test('offers the published PDF only with its EMIC citation, DOI and copyright', () => {
    const research = renderToStaticMarkup(<ResearchPage />)
    const article = research.split('id="research-emic-wave-events"')[1]?.split('</article>')[0]
    const pdf = 'href="/papers/Engebretson-et-al-2018-EMIC.pdf"'

    expect(research.split(pdf)).toHaveLength(2)
    expect(article).toContain(pdf)
    expect(article).toContain('download=""')
    expect(article).toContain('href="https://doi.org/10.1029/2018JA025505"')
    expect(article).toContain('© 2018 American Geophysical Union. All rights reserved.')
  })

  test('keeps legitimate REPT context without exposing the identity collision', () => {
    const markup = renderToStaticMarkup(<ResearchPage />)

    expect(markup).toContain('not presented as full machine translation')
    expect(markup).toContain('From December 2025 through August 2026')
    expect(markup).toContain('presented it in November 2026')
    expect(markup).toContain('I continue to study how to search the archive')
    expect(markup).toContain('Accepted Conference Paper')
    expect(markup).toContain('Presented by coauthor Michael Dorin at IEEE LA-CCI 2026.')
    expect(markup).toContain('My proposed doctoral research focuses on reliable AI that checks its conclusions against evidence, beginning with languages that have limited digital resources.')
    expect(markup).toContain('Peer-Reviewed Journal Article')
    expect(markup).toContain('REPT and MagEIS')
    expect(markup).toContain('How I label and verify technical work')
    expect(markup).not.toContain('Author identity clarification')
    expect(markup).not.toContain('Laboratory for Atmospheric and Space Physics')
    expect(markup).not.toContain('University of Colorado Boulder')
    expect(markup).not.toContain('different researcher')
  })

  test("preserves WeatherForge's collaborative origin and established implementation scope", () => {
    const weatherForge = getSystemById('weatherforge')
    const stormIQ = getSystemById('stormiq')

    expect(weatherForge).toBeDefined()
    expect(weatherForge?.positioning).toContain(
      'WeatherForge originated as a collaborative University of St. Thomas SEIS 745 project with Odin Lee and Jannah ElNemr.'
    )
    expect(weatherForge?.positioning).toContain(
      'David Braun served as the lead developer and primary implementer, writing more than 90% of the application code, while the project as a whole was completed collaboratively by the three-person team.'
    )
    expect(weatherForge?.myRole).toBe('Lead developer and primary implementer')
    expect(weatherForge?.solutionTitle).toBe('Solution / Implementation')
    expect(weatherForge?.system).toContain(
      'I wrote more than 90% of the WeatherForge application code across its data pipeline, analytics, and dashboard layers.'
    )
    expect(weatherForge?.system).toContain(
      'My implementation work included filtering, cleaning, transforming, and packaging NOAA Storm Events and GHCN-Daily data'
    )
    expect(JSON.stringify(weatherForge)).not.toMatch(/sole builder/i)
    expect(JSON.stringify(weatherForge)).not.toMatch(
      /more than 90% of (?:the )?(?:project|overall project|academic project|work)/i
    )
    expect(JSON.stringify(stormIQ)).toContain('collaborative WeatherForge academic project')
    expect(JSON.stringify(stormIQ)).not.toMatch(
      /WeatherForge is being built|WeatherForge feeds|systems under active development/i
    )
  })

  test('adds ResearchGate through the shared research-profile data path', () => {
    const markup = renderToStaticMarkup(<ResearchPage />)

    expect(markup).toContain('Research Profiles')
    expect(markup).toContain('Academic profile')
    expect(markup).toContain('https://www.researchgate.net/profile/David-Braun-5')
  })
})
