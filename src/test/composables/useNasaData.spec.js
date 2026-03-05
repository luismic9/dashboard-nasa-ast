import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useNasaData } from '../../composables/useNasaData'
import axios from 'axios'

vi.mock('vue', async () => {
    const actual = await vi.importActual('vue')
    return {
        ...actual,
        onMounted: vi.fn()
    }
})

vi.mock('axios')

beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => { })
})

afterEach(() => {
    vi.restoreAllMocks()
})

describe('useNasaData', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('debe tener loading true inicialmente', () => {
        const { loading } = useNasaData()
        expect(loading.value).toBe(true)
    })

    it('debe manejar errores correctamente', async () => {
        axios.get.mockRejectedValueOnce(new Error('Network Error'))

        const { asteroids, error, loading, refetch } = useNasaData()

        await refetch()

        expect(asteroids.value).toHaveLength(0)
        expect(error.value).toBe('Error al conectar con la NASA. Por favor, intenta de nuevo.')
        expect(loading.value).toBe(false)
    })

    it('debe obtener datos exitosamente', async () => {
        const mockAsteroidsResponse = {
            data: {
                near_earth_objects: {
                    '2024-01-01': [
                        { id: 1, name: 'Asteroide 1', estimated_diameter: { kilometers: {} }, close_approach_data: [] },
                        { id: 2, name: 'Asteroide 2', estimated_diameter: { kilometers: {} }, close_approach_data: [] }
                    ]
                }
            }
        }

        const mockApodResponse = {
            data: {
                url: 'https://test.com/image.jpg',
                title: 'Test APOD'
            }
        }

        axios.get.mockResolvedValueOnce(mockAsteroidsResponse)
        axios.get.mockResolvedValueOnce(mockApodResponse)

        const { asteroids, apod, loading, error, refetch } = useNasaData()

        await refetch()

        expect(asteroids.value).toHaveLength(2)
        expect(apod.value.url).toBe('https://test.com/image.jpg')
        expect(loading.value).toBe(false)
        expect(error.value).toBeNull()
    })
})