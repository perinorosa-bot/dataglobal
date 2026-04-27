// src/lib/algolia.ts
import algoliasearch from 'algoliasearch'

export const algoliaClient = algoliasearch(
  process.env.ALGOLIA_APP_ID!,
  process.env.ALGOLIA_API_KEY!
)

export const searchClient = algoliasearch(
  process.env.ALGOLIA_APP_ID!,
  process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_KEY!
)

export const infographicsIndex = algoliaClient.initIndex('infographics')

export async function syncInfographicToAlgolia(infographic: any) {
  await infographicsIndex.saveObject({
    objectID:   infographic.id,
    title:      infographic.title,
    subtitle:   infographic.subtitle,
    topic:      infographic.topic.name,
    topicSlug:  infographic.topic.slug,
    topicColor: infographic.topic.color,
    chartType:  infographic.chartType,
    source:     infographic.source,
    publishedAt: infographic.publishedAt,
  })
}

export async function deleteFromAlgolia(id: string) {
  await infographicsIndex.deleteObject(id)
}
