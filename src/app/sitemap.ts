import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/mdx'
import { allSystems } from '@/data/systems'
import { studentPresentation } from '@/data/research'
import { urarinaResearch } from '@/data/urarina-research'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://dbraun.io'
  const posts = getAllPosts()
  const latestPostDate =
    posts.length > 0
      ? new Date(Math.max(...posts.map((post) => new Date(post.updated ?? post.date).getTime())))
      : new Date('2026-03-24')

  const coreRoutes = [
    {
      url: baseUrl,
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/services`,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/case-studies`,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/research`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}${urarinaResearch.path}`,
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    },
    {
      url: `${baseUrl}${studentPresentation.path}`,
      changeFrequency: 'yearly' as const,
      priority: 0.65,
    },
    {
      url: `${baseUrl}/experience`,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/experience/career-story`,
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    },
    {
      url: `${baseUrl}/resumes`,
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    },
    {
      url: `${baseUrl}/approach/evidence`,
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    },
    {
      url: `${baseUrl}/writing`,
      lastModified: latestPostDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
  ]

  const projectRoutes = allSystems.map((system) => ({
    url: `${baseUrl}/case-studies/${system.id}`,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }))

  const writingRoutes = posts.map((post) => ({
    url: `${baseUrl}/writing/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...coreRoutes, ...projectRoutes, ...writingRoutes]
}
