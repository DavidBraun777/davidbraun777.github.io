// @vitest-environment happy-dom

import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, test } from 'vitest'
import ResearchPage from '@/app/research/page'
import ZyzzogetonPage, { metadata } from '@/app/research/zyzzogeton-2017/page'
import sitemap from '@/app/sitemap'
import { studentPresentation as poster } from '@/data/research'

describe('Zyzzogeton undergraduate poster', () => {
  test('preserves the existing search destination and links to a shareable page', () => {
    const page = new DOMParser().parseFromString(renderToStaticMarkup(<ResearchPage />), 'text/html')
    const section = page.querySelector('#research-zyzzogeton-2017')
    expect(section?.querySelector(`a[href="${poster.path}"] img`)).toBeTruthy()
    expect(section?.querySelector('a[download]')?.getAttribute('href')).toBe(poster.pdf)
    expect(metadata.alternates?.canonical).toBe(poster.path)
    expect(metadata.openGraph?.images).toEqual([{ url: poster.preview, alt: poster.title }])
    expect(sitemap().filter(({ url }) => url === `https://dbraun.io${poster.path}`)).toHaveLength(1)
  })

  test('shows the original byline, support, separate observations and related article', () => {
    const page = new DOMParser().parseFromString(renderToStaticMarkup(<ZyzzogetonPage />), 'text/html')
    expect(page.querySelector('h1')?.textContent).toBe(poster.title)
    expect(page.body.textContent).toContain('David Braun and Mark Engebretson, PhD')
    expect(page.body.textContent).toContain('AGS-1264146 and PLR-1341493')
    expect(page.querySelectorAll('figure figcaption')).toHaveLength(2)
    expect(page.querySelector(`a[href="${poster.pdf}"] img`)?.getAttribute('src')).toBe(poster.preview)
    expect(page.querySelector('a[download]')?.getAttribute('href')).toBe(poster.pdf)
    expect(page.querySelector('a[href="/research#research-emic-wave-events"]')).toBeTruthy()
    expect(page.querySelector('a[href$=".pptx"]')).toBeNull()
  })
})
