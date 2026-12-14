import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AppLogo from '../components/AppLogo.vue'

describe('AppLogo', () => {
  it('renders SVG MockEase emblem properly with default props', () => {
    const wrapper = mount(AppLogo)
    expect(wrapper.find('svg').exists()).toBe(true)
    expect(wrapper.find('rect').exists()).toBe(true)
    expect(wrapper.find('path').exists()).toBe(true)

    const root = wrapper.find('.brand-logo')
    expect(root.attributes('style')).toContain('width: 28px')
    expect(root.attributes('style')).toContain('height: 28px')
    expect(root.attributes('style')).toContain('border-radius: 8px')
  })

  it('renders with custom size and non-rounded prop', () => {
    const wrapper = mount(AppLogo, {
      props: {
        size: 48,
        rounded: false,
      },
    })
    const root = wrapper.find('.brand-logo')
    expect(root.attributes('style')).toContain('width: 48px')
    expect(root.attributes('style')).toContain('height: 48px')
    expect(root.attributes('style')).toContain('border-radius: 4px')
  })

  it('binds dynamic theme CSS custom properties for gradient and plate fill', () => {
    const wrapper = mount(AppLogo, {
      props: { size: 32 },
    })

    const linearGrad = wrapper.find('linearGradient')
    expect(linearGrad.exists()).toBe(true)
    const gradId = linearGrad.attributes('id')
    expect(gradId).toMatch(/^logoGrad-/)

    const stops = wrapper.findAll('linearGradient stop')
    expect(stops.length).toBe(2)
    expect(stops[0]?.attributes('stop-color')).toContain('var(--primary')
    expect(stops[1]?.attributes('stop-color')).toContain('var(--accent-indigo')

    const plate = wrapper.find('.logo-plate')
    expect(plate.exists()).toBe(true)
    expect(plate.attributes('fill')).toContain('var(--bg-surface-elevated')

    const borderRect = wrapper.findAll('rect')[1]
    expect(borderRect?.attributes('stroke')).toBe(`url(#${gradId})`)
  })

  it('generates unique gradient IDs across multiple component instances', () => {
    const first = mount(AppLogo)
    const second = mount(AppLogo)

    const firstGradId = first.find('linearGradient').attributes('id')
    const secondGradId = second.find('linearGradient').attributes('id')

    expect(firstGradId).toBeTruthy()
    expect(secondGradId).toBeTruthy()
    expect(first.findAll('rect')[1]?.attributes('stroke')).toBe(`url(#${firstGradId})`)
    expect(second.findAll('rect')[1]?.attributes('stroke')).toBe(`url(#${secondGradId})`)
  })
})
