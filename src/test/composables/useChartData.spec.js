import { describe, it, expect } from 'vitest'
import { useChartData } from '../../composables/useChartData'
import { ref } from 'vue'

describe('useChartData', () => {
    const mockAsteroids = ref([
        {
            name: 'Asteroide 1',
            estimated_diameter: {
                kilometers: {
                    estimated_diameter_min: 0.05,
                    estimated_diameter_max: 0.08
                }
            },
            close_approach_data: [{
                relative_velocity: { kilometers_per_second: '5.2' }
            }],
            is_potentially_hazardous_asteroid: false
        },
        {
            name: 'Asteroide 2',
            estimated_diameter: {
                kilometers: {
                    estimated_diameter_min: 0.2,
                    estimated_diameter_max: 0.3
                }
            },
            close_approach_data: [{
                relative_velocity: { kilometers_per_second: '15.5' }
            }],
            is_potentially_hazardous_asteroid: true
        },
        {
            name: 'Asteroide 3',
            estimated_diameter: {
                kilometers: {
                    estimated_diameter_min: 0.6,
                    estimated_diameter_max: 0.9
                }
            },
            close_approach_data: [{
                relative_velocity: { kilometers_per_second: '25.7' }
            }],
            is_potentially_hazardous_asteroid: true
        }
    ])

    it('debe generar datos para gráfico de barras correctamente', () => {
        const { sizeChartData } = useChartData(mockAsteroids)

        expect(sizeChartData.value.labels).toEqual([
            '< 0.1 km', '0.1 - 0.5 km', '0.5 - 1 km', '> 1 km'
        ])
        expect(sizeChartData.value.datasets[0].data).toEqual([1, 1, 1, 0])
        expect(sizeChartData.value.datasets[0].backgroundColor).toHaveLength(4)
    })

    it('debe generar datos para gráfico de dispersión correctamente', () => {
        const { scatterChartData } = useChartData(mockAsteroids)

        expect(scatterChartData.value.datasets.length).toBeGreaterThan(0)

        const totalPoints = scatterChartData.value.datasets.reduce(
            (sum, ds) => sum + ds.data.length, 0
        )
        expect(totalPoints).toBe(3)
    })

    it('debe generar datos para gráfico de líneas correctamente', () => {
        const { lineChartData } = useChartData(mockAsteroids)

        expect(lineChartData.value.labels).toHaveLength(3)
        expect(lineChartData.value.datasets).toHaveLength(1)
        expect(lineChartData.value.datasets[0].data).toHaveLength(3)
        expect(lineChartData.value.datasets[0].pointBackgroundColor).toHaveLength(3)
    })
})