import { MetadataRoute } from 'next'
import portfolioJson from './data/portfolio.json'

export default function robots(): MetadataRoute.Robots {
    const baseUrl = portfolioJson.meta.siteUrl || 'https://melovegupta.tech'
    return {
        rules: {
            userAgent: '*',
            allow: '/',
        },
        sitemap: `${baseUrl}/sitemap.xml`,
    }
}
