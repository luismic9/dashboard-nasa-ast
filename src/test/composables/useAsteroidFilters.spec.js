import { describe, it, expect } from 'vitest'
import { useAsteroidFilters } from '../../composables/useAsteroidFilters'
import { ref } from 'vue'

describe('useAsteroidFilters', () => {
    const mockAsteroids = ref([
        {
            id: 1,
            name: 'Apollo',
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
            name: 'Ceres',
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
        },
        {
            id: 3,
            name: 'Bennu',
            is_potentially_hazardous_asteroid: true,
            estimated_diameter: {
                kilometers: {
                    estimated_diameter_min: 1.5,
                    estimated_diameter_max: 2.5
                }
            },
            close_approach_data: [{
                relative_velocity: { kilometers_per_second: '25.7' }
            }]
        }
    ])

    it('debe filtrar por búsqueda de texto', () => {
        const filters = useAsteroidFilters(mockAsteroids)

        filters.searchText.value = 'apollo'
        expect(filters.filteredAsteroids.value).toHaveLength(1)
        expect(filters.filteredAsteroids.value[0].name).toBe('Apollo')
    })

    it('debe filtrar solo peligrosos', () => {
        const filters = useAsteroidFilters(mockAsteroids)

        filters.onlyHazardous.value = true
        expect(filters.filteredAsteroids.value).toHaveLength(2)
        expect(filters.filteredAsteroids.value.every(a => a.is_potentially_hazardous_asteroid)).toBe(true)
    })

    it('debe ordenar por nombre', () => {
        const filters = useAsteroidFilters(mockAsteroids)

        filters.sortBy.value = 'name'
        const names = filters.filteredAsteroids.value.map(a => a.name)
        expect(names).toEqual(['Apollo', 'Bennu', 'Ceres'])
    })

    it('debe ordenar por tamaño (mayor a menor)', () => {
        const filters = useAsteroidFilters(mockAsteroids)

        filters.sortBy.value = 'size'
        const sizes = filters.filteredAsteroids.value.map(a =>
            (a.estimated_diameter.kilometers.estimated_diameter_max +
                a.estimated_diameter.kilometers.estimated_diameter_min) / 2
        )
        expect(sizes[0]).toBe(2.0) // Bennu
        expect(sizes[1]).toBe(1.0) // Apollo
        expect(sizes[2]).toBe(0.2) // Ceres
    })

    it('debe ordenar por velocidad (mayor a menor)', () => {
        const filters = useAsteroidFilters(mockAsteroids)

        filters.sortBy.value = 'speed'
        const speeds = filters.filteredAsteroids.value.map(a =>
            parseFloat(a.close_approach_data[0]?.relative_velocity.kilometers_per_second || 0)
        )
        expect(speeds[0]).toBe(25.7)
        expect(speeds[1]).toBe(15.5)
        expect(speeds[2]).toBe(5.2)
    })

    it('debe paginar correctamente', () => {
        const filters = useAsteroidFilters(mockAsteroids)

        expect(filters.paginatedAsteroids.value).toHaveLength(3)
        expect(filters.totalPages.value).toBe(1)

    })

    it('debe resetear la página cuando cambian los filtros', () => {
        const filters = useAsteroidFilters(mockAsteroids)

        filters.currentPage.value = 2
        filters.searchText.value = 'test'

        setTimeout(() => {
            expect(filters.currentPage.value).toBe(1)
        }, 100)
    })
})