import { socialLinks, type ResearchProfileLink } from '@/data/social-links'
import { urarinaResearch } from '@/data/urarina-research'

export type { ResearchProfileLink } from '@/data/social-links'

export const proposedDoctoralResearch =
  'My proposed doctoral research focuses on reliable AI that checks its conclusions against evidence, beginning with languages that have limited digital resources.'

export interface AcceptedConferencePaper {
  id: string
  title: string
  href?: string
  authors: string
  venue: string
  status: 'Accepted Conference Paper'
  presentation?: string
  year: string
  areas: string[]
}

// Publisher-verified authored works only. Instrument or background references need
// a separate model so their DOIs cannot enter David Braun's publication inventory.
export const verifiedAuthoredWorkIdentities = {
  'https://doi.org/10.1029/2018JA025505': {
    bylineName: 'D. J. Braun',
    affiliation:
      'Department of Physics, Augsburg University, Minneapolis, MN, USA',
  },
} as const

export type VerifiedAuthoredDoiUrl = keyof typeof verifiedAuthoredWorkIdentities

export type VerifiedAuthoredWorkIdentity =
  (typeof verifiedAuthoredWorkIdentities)[VerifiedAuthoredDoiUrl]

export interface PeerReviewedPublication {
  id: string
  title: string
  authors: string
  journal: string
  volumeAndPages?: string
  year: string
  doiUrl: VerifiedAuthoredDoiUrl
  publishedPdf?: {
    href: string
    details: string
    copyright: string
  }
  verifiedIdentity: VerifiedAuthoredWorkIdentity
  studyContext: string
  webOfScienceId: string
}

export interface ConferencePoster {
  id: string
  title: string
  venue: string
  location: string
  abstractUrl?: string
  date: string
  contributors: string
}

export interface ProfessionalAffiliation {
  id: string
  organization: string
  role: string
  url: string
  location?: string
  startDate?: string
  endDate?: string
}

export const researchAreas = [
  'Artificial Intelligence',
  'Machine Learning',
  'Information Retrieval',
  'Natural Language Processing',
  'Low-Resource Languages',
  'Multimodal AI',
  'Retrieval-Augmented Generation (RAG)',
  'Computational Linguistics',
  'Magnetospheric Physics',
  "Earth's Radiation Belts",
  'Magnetometer Data Analysis',
  'Electromagnetic Ion Cyclotron (EMIC) Waves',
  'Space Weather',
]

export const researchProfileLinks = socialLinks.filter(
  (link): link is ResearchProfileLink => link.group === 'research'
)

export const acceptedConferencePapers: AcceptedConferencePaper[] = [
  {
    id: 'urarina-hybrid-retrieval',
    title: urarinaResearch.title,
    href: urarinaResearch.path,
    authors: 'David Braun and Michael Dorin',
    venue: 'IEEE LA-CCI 2026',
    status: 'Accepted Conference Paper',
    presentation: 'Presented by coauthor Michael Dorin at IEEE LA-CCI 2026.',
    year: '2026',
    areas: [
      'Information Retrieval',
      'Low-Resource Languages',
      'Multimodal AI',
      'RAG / Retrieval',
      'Computational Linguistics',
    ],
  },
]

export const peerReviewedPublications: PeerReviewedPublication[] = [
  {
    id: 'emic-wave-events',
    title: 'EMIC Wave Events During the Four GEM QARBM Challenge Intervals',
    authors:
      'M. J. Engebretson, J. L. Posch, D. J. Braun, W. Li, Q. Ma, A. C. Kellerman, C.-L. Huang, S. G. Kanekal, C. A. Kletzing, J. R. Wygant, et al.',
    journal: 'Journal of Geophysical Research: Space Physics',
    volumeAndPages: '123, 6394–6423',
    year: '2018',
    doiUrl: 'https://doi.org/10.1029/2018JA025505',
    publishedPdf: {
      href: '/papers/Engebretson-et-al-2018-EMIC.pdf',
      details: '30 pages · 11.3 MB',
      copyright: '© 2018 American Geophysical Union. All rights reserved.',
    },
    verifiedIdentity:
      verifiedAuthoredWorkIdentities['https://doi.org/10.1029/2018JA025505'],
    studyContext:
      "The collaborative study incorporated radiation-belt electron observations from REPT and MagEIS aboard NASA's Van Allen Probes, together with EMIC-wave observations and other data sources. This is instrumentation and data context for the study, not a claim of instrument development.",
    webOfScienceId: 'WOS:000445731300021',
  },
]

export const conferencePosters: ConferencePoster[] = [
  {
    id: 'emic-wave-events-agu-2017',
    title: 'EMIC wave events during the four QARBM challenge intervals',
    venue: '2017 AGU Fall Meeting',
    location: 'New Orleans, LA',
    abstractUrl: 'https://agu.confex.com/agu/fm17/meetingapp.cgi/Paper/221538',
    date: 'December 15, 2017',
    contributors: 'Mark J. Engebretson, Jennifer L. Posch, David Braun, et al.',
  },
  {
    id: 'magnetic-impulse-events-agu-2017',
    title: 'Nightside High Latitude Magnetic Impulse Events',
    venue: '2017 AGU Fall Meeting',
    location: 'New Orleans, LA',
    abstractUrl: 'https://agu.confex.com/agu/fm17/meetingapp.cgi/Paper/283832',
    date: 'December 13, 2017',
    contributors: 'Martin G. Connors, David Braun, Mark J. Engebretson, Jennifer L. Posch, et al.',
  },
  {
    id: 'evening-magnetic-impulse-events-gem-2017',
    title: 'High Latitude Magnetic Impulse Events in the Evening Sector in Eastern North America',
    venue: '2017 GEM Workshop',
    location: 'Portsmouth, VA',
    date: 'June 22, 2017',
    contributors: 'M. J. Engebretson, M. Connors, J. L. Posch, and D. J. Braun',
  },
]

export const studentPresentation = {
  id: 'zyzzogeton-2017',
  path: '/research/zyzzogeton-2017',
  pdf: '/posters/Braun-Engebretson-Zyzzogeton-2017.pdf',
  preview: '/posters/zyzzogeton-2017/poster.webp',
  title: 'The Study of Long-Period Plasma Waves in Earth’s Space Environment',
  presenter: 'David Braun',
  mentor: 'Professor Mark Engebretson',
  event: 'Zyzzogeton Symposium',
  location: 'Hoversten Chapel, Augsburg College, Minneapolis, MN',
  date: 'April 12, 2017',
  summary:
    'I used a Fourier spectrogram from NASA’s Van Allen Probes and proton measurements from NOAA’s POES program to explain how electromagnetic ion cyclotron waves affect charged particles.',
} as const

// The authors thank David for data analysis. This is separate from his byline records.
export const researchAcknowledgment = {
  id: 'proton-spectra',
  title: 'Energetic Proton Spectra Measured by the Van Allen Probes',
  authors: 'D. Summers, R. Shi, M. J. Engebretson, K. Oksavik, J. W. Manweiler, and D. G. Mitchell',
  journal: 'Journal of Geophysical Research: Space Physics',
  year: '2017',
  doiUrl: 'https://doi.org/10.1002/2017JA024484',
  contribution:
    'The authors acknowledged my help identifying precipitating proton events in POES satellite data.',
} as const

export const professionalAffiliations: ProfessionalAffiliation[] = [
  {
    id: 'ieee',
    organization: 'Institute of Electrical and Electronics Engineers',
    role: 'Student Member',
    url: 'https://www.ieee.org/',
  },
  {
    id: 'acm',
    organization: 'Association for Computing Machinery',
    role: 'Student Member',
    url: 'https://www.acm.org/',
  },
  {
    id: 'toastmasters',
    organization: 'Toastmasters International',
    role: 'Member',
    location: 'White Bear Lake, Minnesota',
    startDate: 'June 2026',
    endDate: 'Present',
    url: 'https://www.toastmasters.org/',
  },
]
