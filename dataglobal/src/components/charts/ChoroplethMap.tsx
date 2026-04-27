// src/components/charts/ChoroplethMap.tsx
'use client'
import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import * as topojson from 'topojson-client'
import type { ChoroplethData } from '@/types/infographic'

interface Props {
  data: ChoroplethData
  color?: string
  height?: number
}

export function ChoroplethMap({ data, color = '#C8102E', height = 340 }: Props) {
  const svgRef = useRef<SVGSVGElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const width = svgRef.current.clientWidth || 800

    const projection = d3.geoNaturalEarth1()
      .scale(width / 6.5)
      .translate([width / 2, height / 2])

    const path = d3.geoPath().projection(projection)

    // Value map
    const valueMap = new Map(data.values.map(d => [d.iso, d.value]))
    const allValues = data.values.map(d => d.value)
    const [minVal, maxVal] = d3.extent(allValues) as [number, number]

    const colorScale = d3.scaleSequential()
      .domain([minVal, maxVal])
      .interpolator(d3.interpolateRgb('#F5F5F5', color))

    d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then((world: any) => {
      const countries = topojson.feature(world, world.objects.countries) as any

      // Graticule
      svg.append('path')
        .datum(d3.geoGraticule()())
        .attr('d', path as any)
        .attr('fill', 'none')
        .attr('stroke', '#E8E8E8')
        .attr('stroke-width', 0.3)

      // Countries
      svg.selectAll('.country')
        .data(countries.features)
        .join('path')
        .attr('class', 'country')
        .attr('d', path as any)
        .attr('fill', (d: any) => {
          const val = valueMap.get(d.id)
          return val !== undefined ? colorScale(val) : '#EEEEEE'
        })
        .attr('stroke', '#fff')
        .attr('stroke-width', 0.4)
        .on('mouseover', function(event, d: any) {
          const val = valueMap.get(d.id)
          if (!val || !tooltipRef.current) return
          d3.select(this).attr('stroke', '#333').attr('stroke-width', 1)
          tooltipRef.current.style.display = 'block'
          tooltipRef.current.style.left = `${event.offsetX + 10}px`
          tooltipRef.current.style.top  = `${event.offsetY - 30}px`
          tooltipRef.current.innerHTML  = `<strong>${d.properties?.name ?? d.id}</strong><br/>${val} ${data.unit}`
        })
        .on('mouseout', function() {
          d3.select(this).attr('stroke', '#fff').attr('stroke-width', 0.4)
          if (tooltipRef.current) tooltipRef.current.style.display = 'none'
        })

      // Borders
      svg.append('path')
        .datum(topojson.mesh(world, world.objects.countries, (a: any, b: any) => a !== b))
        .attr('d', path as any)
        .attr('fill', 'none')
        .attr('stroke', '#fff')
        .attr('stroke-width', 0.5)

      setLoading(false)
    })
  }, [data, color, height])

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {loading && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F5F5F5', fontFamily: 'var(--ff-mono)', fontSize: '11px', color: '#AAAAAA' }}>
          Carregando mapa…
        </div>
      )}
      <svg ref={svgRef} width="100%" height={height} />
      <div
        ref={tooltipRef}
        style={{
          display: 'none', position: 'absolute', background: '#fff',
          border: '1px solid #E2E2E2', padding: '6px 10px',
          fontFamily: 'var(--ff-mono)', fontSize: '11px',
          pointerEvents: 'none', zIndex: 10,
        }}
      />
    </div>
  )
}
