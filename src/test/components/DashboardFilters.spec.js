import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import DashboardFilters from '../../components/dashboard/DashboardFilters.vue'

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

describe('DashboardFilters', () => {
    it('debe renderizar correctamente', () => {
        const wrapper = mount(DashboardFilters, {
            props: {
                search: '',
                hazardous: false,
                sort: 'name'
            }
        })

        expect(wrapper.exists()).toBe(true)
        expect(wrapper.find('.search-input').exists()).toBe(true)
        expect(wrapper.find('.select-input').exists()).toBe(true)
    })

    it('debe emitir eventos cuando cambia la búsqueda', async () => {
        const wrapper = mount(DashboardFilters, {
            props: {
                search: '',
                hazardous: false,
                sort: 'name'
            }
        })

        const searchInput = wrapper.find('.search-input')
        await searchInput.setValue('apollo')

        expect(wrapper.emitted('update:search')).toBeTruthy()
        expect(wrapper.emitted('update:search')[0][0]).toBe('apollo')
    })

    it('debe emitir eventos cuando cambia el checkbox de peligrosos', async () => {
        const wrapper = mount(DashboardFilters, {
            props: {
                search: '',
                hazardous: false,
                sort: 'name'
            }
        })

        const checkbox = wrapper.find('input[type="checkbox"]')
        await checkbox.setValue(true)

        expect(wrapper.emitted('update:hazardous')).toBeTruthy()
        expect(wrapper.emitted('update:hazardous')[0][0]).toBe(true)
    })

    it('debe emitir eventos cuando cambia el ordenamiento', async () => {
        const wrapper = mount(DashboardFilters, {
            props: {
                search: '',
                hazardous: false,
                sort: 'name'
            }
        })

        const select = wrapper.find('.select-input')
        await select.setValue('size')

        expect(wrapper.emitted('update:sort')).toBeTruthy()
        expect(wrapper.emitted('update:sort')[0][0]).toBe('size')
    })

    it('debe reflejar los valores de las props', () => {
        const wrapper = mount(DashboardFilters, {
            props: {
                search: 'test',
                hazardous: true,
                sort: 'speed'
            }
        })

        expect(wrapper.find('.search-input').element.value).toBe('test')
        expect(wrapper.find('input[type="checkbox"]').element.checked).toBe(true)
        expect(wrapper.find('.select-input').element.value).toBe('speed')
    })
})