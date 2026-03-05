import { ref, computed, watch } from 'vue'

export function useAsteroidFilters(asteroids) {
    const searchText = ref('')
    const onlyHazardous = ref(false)
    const sortBy = ref('name')
    const currentPage = ref(1)
    const itemsPerPage = 10

    const filteredAsteroids = computed(() => {
        let result = [...asteroids.value]

        if (searchText.value) {
        const search = searchText.value.toLowerCase()
        result = result.filter(a => a.name.toLowerCase().includes(search))
        }

        if (onlyHazardous.value) {
        result = result.filter(a => a.is_potentially_hazardous_asteroid)
        }

        result.sort((a, b) => {
        switch (sortBy.value) {
            case 'size': {
            const getSize = (ast) => (ast.estimated_diameter.kilometers.estimated_diameter_max + ast.estimated_diameter.kilometers.estimated_diameter_min) / 2
            return getSize(b) - getSize(a)
            }
            case 'speed': {
            const getSpeed = (ast) => parseFloat(ast.close_approach_data[0]?.relative_velocity.kilometers_per_second || 0)
            return getSpeed(b) - getSpeed(a)
            }
            default:
            return a.name.localeCompare(b.name)
        }
        })

        return result
    })

    const paginatedAsteroids = computed(() => {
        const start = (currentPage.value - 1) * itemsPerPage
        const end = start + itemsPerPage
        return filteredAsteroids.value.slice(start, end)
    })

    const totalPages = computed(() =>
        Math.ceil(filteredAsteroids.value.length / itemsPerPage)
    )

    watch([searchText, onlyHazardous, sortBy], () => {
        currentPage.value = 1
    })

    return {
        searchText,
        onlyHazardous,
        sortBy,
        currentPage,
        itemsPerPage,
        filteredAsteroids,
        paginatedAsteroids,
        totalPages
    }
}