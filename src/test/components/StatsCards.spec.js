import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import StatsCards from '../../components/dashboard/StatsCards.vue'

vi.mock('axios', () => ({
    default: {
        get: vi.fn()
    }
}))

vi.mock('vue-chartjs', () => ({
    Bar: { render: () => { } },
    Scatter: { render: () => { } },
    Line: { render: () => { } }
}))

describe('StatsCards', () => {
    const mockAsteroids = [
        {
            id: 1,
            name: 'Asteroide 1',
            is_potentially_hazardous_asteroid: true,
            estimated_diameter: {
                kilometers: {
                    estimated_diameter_min: 0.5,
                    estimated_diameter_max: 1.5
                }
            },
            close_approach_data: [{
                relative_velocity: { kilometers_per_second: '15.5' }
            }]
        },
        {
            id: 2,
            name: 'Asteroide 2',
            is_potentially_hazardous_asteroid: false,
            estimated_diameter: {
                kilometers: {
                    estimated_diameter_min: 0.1,
                    estimated_diameter_max: 0.3
                }
            },
            close_approach_data: [{
                relative_velocity: { kilometers_per_second: '5.2' }
            }]
        }
    ]

    it('debe renderizar correctamente', () => {
        const wrapper = mount(StatsCards, {
            props: { asteroids: mockAsteroids }
        })

        expect(wrapper.exists()).toBe(true)
        expect(wrapper.findAll('.stat-card')).toHaveLength(4)
    })

    it('debe mostrar el total de asteroides', () => {
        const wrapper = mount(StatsCards, {
            props: { asteroids: mockAsteroids }
        })

        const statValues = wrapper.findAll('.stat-value')
        expect(statValues[0].text()).toBe('2')
    })

    it('debe mostrar el número de asteroides peligrosos', () => {
        const wrapper = mount(StatsCards, {
            props: { asteroids: mockAsteroids }
        })

        const statValues = wrapper.findAll('.stat-value')
        expect(statValues[1].text()).toBe('1')
    })
})