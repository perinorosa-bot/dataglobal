// src/lib/sanity.ts
import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset:   process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  apiVersion: '2024-01-01',
  useCdn:    process.env.NODE_ENV === 'production',
  token:     process.env.SANITY_API_TOKEN,
})

const builder = imageUrlBuilder(sanityClient)
export const urlFor = (source: any) => builder.image(source)

// ─── Queries ─────────────────────────────────────────────────────────────

export const INFOGRAPHICS_QUERY = `
  *[_type == "infographic"] | order(publishedAt desc) {
    _id, title, subtitle, chartType, data, source, sourceUrl, featured, publishedAt,
    topic->{ _id, slug, name, color }
  }
`

export const FEATURED_QUERY = `
  *[_type == "infographic" && featured == true] | order(publishedAt desc)[0..3] {
    _id, title, subtitle, chartType, data, source, sourceUrl, publishedAt,
    topic->{ _id, slug, name, color }
  }
`

export const TOPIC_INFOGRAPHICS_QUERY = `
  *[_type == "infographic" && topic->slug.current == $slug] | order(publishedAt desc) {
    _id, title, subtitle, chartType, data, source, sourceUrl, publishedAt,
    topic->{ _id, slug, name, color }
  }
`

export const SINGLE_INFOGRAPHIC_QUERY = `
  *[_type == "infographic" && _id == $id][0] {
    _id, title, subtitle, chartType, data, source, sourceUrl, featured, publishedAt,
    topic->{ _id, slug, name, color, description }
  }
`

export const TOPICS_QUERY = `
  *[_type == "topic"] | order(order asc) {
    _id, name, "slug": slug.current, color, description,
    "count": count(*[_type == "infographic" && references(^._id)])
  }
`
