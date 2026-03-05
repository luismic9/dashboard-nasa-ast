import { computed } from 'vue'
import { Chart } from 'chart.js'

Chart.defaults.color = '#FFFFFF'

export function useChartData(asteroids) {
    // Gráfica de Tamaños (Barras)
    const sizeChartData = computed(() => {
        const categories = [
            { min: 0, max: 0.1, label: '< 0.1 km', description: 'Micro asteroides', color: 'rgba(107, 157, 255, 0.8)' },
            { min: 0.1, max: 0.5, label: '0.1 - 0.5 km', description: 'Pequeños', color: 'rgba(157, 107, 255, 0.8)' },
            { min: 0.5, max: 1, label: '0.5 - 1 km', description: 'Medianos', color: 'rgba(255, 107, 157, 0.8)' },
            { min: 1, max: Infinity, label: '> 1 km', description: 'Grandes', color: 'rgba(255, 199, 107, 0.8)' }
        ]

        const counts = categories.map(cat => {
            return asteroids.value.filter(a => {
                const size = (a.estimated_diameter.kilometers.estimated_diameter_max +
                    a.estimated_diameter.kilometers.estimated_diameter_min) / 2
                return size >= cat.min && size < cat.max
            }).length
        })

        const total = counts.reduce((a, b) => a + b, 0)
        const percentages = counts.map(c => ((c / total) * 100).toFixed(1))

        return {
            labels: categories.map(c => `${c.label}`),
            datasets: [{
                label: 'Cantidad de asteroides',
                data: counts,
                backgroundColor: categories.map(c => c.color),
                borderColor: categories.map(c => c.color.replace('0.8', '1')),
                borderWidth: 2,
                percentages: percentages,
                descriptions: categories.map(c => c.description),
                hoverBackgroundColor: categories.map(c => c.color.replace('0.8', '1')),
                categories: categories.map(c => ({
                    label: c.label,
                    description: c.description,
                    color: c.color
                }))
            }]
        }
    })

    // Gráfica de Dispersión (Scatter)
    const scatterChartData = computed(() => {
        const points = asteroids.value.slice(0, 50).map(a => ({
            x: (a.estimated_diameter.kilometers.estimated_diameter_max +
                a.estimated_diameter.kilometers.estimated_diameter_min) / 2,
            y: parseFloat(a.close_approach_data[0]?.relative_velocity.kilometers_per_second || 0),
            name: a.name,
            isHazardous: a.is_potentially_hazardous_asteroid
        }))

        // Separar puntos por categoría
        const hazardousPoints = points.filter(p => p.isHazardous)
        const safePoints = points.filter(p => !p.isHazardous)

        return {
            datasets: [
                {
                    label: 'Peligrosos',
                    data: hazardousPoints,
                    backgroundColor: 'rgba(255, 107, 107, 0.8)',
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    borderWidth: 1,
                    pointRadius: 6,
                    pointHoverRadius: 10
                },
                {
                    label: 'Seguros',
                    data: safePoints,
                    backgroundColor: 'rgba(107, 157, 255, 0.8)',
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    borderWidth: 1,
                    pointRadius: 6,
                    pointHoverRadius: 10
                }
            ]
        }
    })

    // Gráfica de Líneas
    const lineChartData = computed(() => {
        const data = asteroids.value.slice(0, 15)
        const formatName = (name) => name.replace(/[()]/g, '')

        return {
            labels: data.map(a => {
                const name = formatName(a.name)
                return name.length > 10 ? name.substring(0, 8) + '...' : name
            }),
            datasets: [{
                label: 'Velocidad (km/s)',
                data: data.map(a => 
                    parseFloat(a.close_approach_data[0]?.relative_velocity.kilometers_per_second || 0)
                ),
                borderColor: '#9d6bff',
                backgroundColor: 'rgba(157, 107, 255, 0.1)',
                borderWidth: 3,
                pointBackgroundColor: data.map(a => 
                    a.is_potentially_hazardous_asteroid ? '#ff6b9d' : '#6b9dff'
                ),
                pointBorderColor: 'white',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 8,
                tension: 0.3,
                fill: true
            }]
        }
    })

    return {
        sizeChartData,
        scatterChartData,
        lineChartData
    }
}