// src/types/infographic.ts

export type ChartType =
  | 'HORIZONTAL_BAR'
  | 'AREA_TIMELINE'
  | 'DONUT'
  | 'TREEMAP'
  | 'CHOROPLETH'
  | 'BUBBLE'
  | 'STACKED_BAR'
  | 'WAFFLE'
  | 'SLOPE'
  | 'BIG_NUMBER'

export type TopicSlug =
  | 'energia-clima'
  | 'terra-alimentacao'
  | 'futuros-publicos'
  | 'comercio-investimento'
  | 'poder-corporativo'
  | 'guerra-pacificacao'
  | 'drogas-democracia'
  | 'economia-poder'

export interface Topic {
  id: string
  slug: TopicSlug
  name: string
  color: string
  description: string
  count?: number
}

export interface Infographic {
  id: string
  title: string
  subtitle?: string
  topic: Topic
  chartType: ChartType
  data: ChartData
  source: string
  sourceUrl?: string
  publishedAt: string
  views: number
  featured: boolean
}

// ─── Chart data types ─────────────────────────────────────────────────────

export interface HBarItem {
  label: string
  value: number
  flag?: string
  unit?: string
  color?: string
}

export interface TimelinePoint {
  year: number | string
  value: number
  label?: string
}

export interface DonutItem {
  name: string
  value: number
  color: string
  flag?: string
}

export interface TreemapItem {
  name: string
  value: number
  color?: string
  children?: TreemapItem[]
}

export interface BubbleItem {
  name: string
  x: number
  y: number
  z: number
  color?: string
  flag?: string
}

export interface SlopeItem {
  name: string
  flag?: string
  before: number
  after: number
  unit?: string
}

export interface WaffleData {
  total: number
  segments: { label: string; value: number; color: string }[]
}

export interface BigNumberData {
  value: string
  unit?: string
  context: string
}

export interface ChoroplethData {
  field: string
  unit: string
  values: { iso: string; value: number }[]
}

export interface StackedBarItem {
  label: string
  [key: string]: string | number
}

export type ChartData =
  | HBarItem[]
  | TimelinePoint[]
  | DonutItem[]
  | TreemapItem[]
  | BubbleItem[]
  | SlopeItem[]
  | WaffleData
  | BigNumberData
  | ChoroplethData
  | StackedBarItem[]
