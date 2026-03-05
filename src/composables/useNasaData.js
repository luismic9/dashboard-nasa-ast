import { ref, onMounted } from 'vue'
import axios from 'axios'
import { format } from 'date-fns'

export function useNasaData() {
    const asteroids = ref([])
    const apod = ref(null)
    const loading = ref(true)
    const error = ref(null)

    const fetchData = async () => {
        loading.value = true
        error.value = null

        try {
            const today = new Date()
            const sevenDaysAgo = new Date(today)
            sevenDaysAgo.setDate(today.getDate() - 7)

            const startDate = format(sevenDaysAgo, 'yyyy-MM-dd')
            const endDate = format(today, 'yyyy-MM-dd')
            const API_KEY = '857QQf9mK9QJaWeOeaPzDTauSqxDHu9Pozlsp8eb'

            const [asteroidsRes, apodRes] = await Promise.all([
                axios.get('https://api.nasa.gov/neo/rest/v1/feed', {
                    params: { api_key: API_KEY, start_date: startDate, end_date: endDate }
                }),
                axios.get('https://api.nasa.gov/planetary/apod', {
                    params: { api_key: API_KEY }
                })
            ])

            // Verificar que asteroidsRes.data existe
            if (asteroidsRes?.data?.near_earth_objects) {
                const allAsteroids = []
                Object.values(asteroidsRes.data.near_earth_objects).forEach(dayAsteroids => {
                    allAsteroids.push(...dayAsteroids)
                })
                asteroids.value = allAsteroids
            }

            apod.value = apodRes?.data || null

        } catch (err) {
            error.value = 'Error al conectar con la NASA. Por favor, intenta de nuevo.'
            console.error(err)
        } finally {
            loading.value = false
        }
    }

    onMounted(fetchData)

    return {
        asteroids,
        apod,
        loading,
        error,
        refetch: fetchData
    }
}