import { MetadataRoute } from 'next'
import { posts } from './data/posts'
import portfolioJson from './data/portfolio.json'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = portfolioJson.meta.siteUrl || 'https://melove-gupta.vercel.app'

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 1,
        },
        // Every post is picked up automatically from app/data/posts.ts
        ...posts.map((post) => ({
            url: `${baseUrl}/${post.slug}`,
            lastModified: new Date(post.date),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        })),
    ]
}
