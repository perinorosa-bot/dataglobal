// sanity/schemas/topic.ts
export const topicSchema = {
  name: 'topic',
  title: 'Tema',
  type: 'document',
  fields: [
    { name: 'name',        title: 'Nome',        type: 'string',  validation: (R: any) => R.required() },
    { name: 'slug',        title: 'Slug',        type: 'slug',    options: { source: 'name' }, validation: (R: any) => R.required() },
    { name: 'color',       title: 'Cor (hex)',   type: 'string',  validation: (R: any) => R.required() },
    { name: 'description', title: 'Descrição',   type: 'text',    rows: 3 },
    { name: 'order',       title: 'Ordem',       type: 'number',  initialValue: 0 },
  ],
  preview: {
    select: { title: 'name', subtitle: 'slug.current' },
  },
}

// sanity/schemas/infographic.ts
export const infographicSchema = {
  name: 'infographic',
  title: 'Infográfico',
  type: 'document',
  fields: [
    { name: 'title',    title: 'Título editorial',  type: 'string', validation: (R: any) => R.required().max(120) },
    { name: 'subtitle', title: 'Subtítulo',          type: 'string', validation: (R: any) => R.max(200) },
    {
      name: 'topic',
      title: 'Tema',
      type: 'reference',
      to: [{ type: 'topic' }],
      validation: (R: any) => R.required(),
    },
    {
      name: 'chartType',
      title: 'Tipo de gráfico',
      type: 'string',
      options: {
        list: [
          { title: 'Barras horizontais',    value: 'HORIZONTAL_BAR' },
          { title: 'Área / timeline',       value: 'AREA_TIMELINE' },
          { title: 'Donut / pizza',         value: 'DONUT' },
          { title: 'Treemap',               value: 'TREEMAP' },
          { title: 'Mapa coroplético',      value: 'CHOROPLETH' },
          { title: 'Bubble / scatter',      value: 'BUBBLE' },
          { title: 'Barras empilhadas',     value: 'STACKED_BAR' },
          { title: 'Waffle chart',          value: 'WAFFLE' },
          { title: 'Slope (antes/depois)',  value: 'SLOPE' },
          { title: 'Big Number',            value: 'BIG_NUMBER' },
        ],
        layout: 'dropdown',
      },
      validation: (R: any) => R.required(),
    },
    {
      name: 'data',
      title: 'Dados (JSON)',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', title: 'Rótulo', type: 'string' },
          { name: 'value', title: 'Valor',  type: 'number' },
          { name: 'flag',  title: 'Bandeira (emoji)', type: 'string' },
          { name: 'unit',  title: 'Unidade', type: 'string' },
          { name: 'color', title: 'Cor (hex)', type: 'string' },
          { name: 'year',  title: 'Ano', type: 'number' },
        ],
        preview: { select: { title: 'label', subtitle: 'value' } },
      }],
    },
    { name: 'source',    title: 'Fonte',      type: 'string', validation: (R: any) => R.required() },
    { name: 'sourceUrl', title: 'URL da fonte', type: 'url' },
    { name: 'featured',  title: 'Destaque?',  type: 'boolean', initialValue: false },
    { name: 'publishedAt', title: 'Data de publicação', type: 'datetime', options: { dateFormat: 'DD/MM/YYYY' } },
  ],
  orderings: [
    { title: 'Mais recentes', name: 'publishedAtDesc', by: [{ field: 'publishedAt', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'topic.name', media: 'chartType' },
  },
}

// sanity/sanity.config.ts
export const sanityConfig = {
  name: 'default',
  title: 'DataGlobal CMS',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: 'production',
  plugins: [],
  schema: {
    types: [topicSchema, infographicSchema],
  },
}
