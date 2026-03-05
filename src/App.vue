<template>
	<div class="dashboard" @keydown.escape="handleEscape">
		<SpaceBackground :apod-url="apod?.url" />

		<DashboardHeader :apod-url="apod?.url" :total-asteroids="asteroids.length" :loading="loading" />

		<LoadingSpinner v-if="loading" />
		<ErrorMessage v-else-if="error" :message="error" @retry="refetch" />

		<div v-else class="content">
			<StatsCards :asteroids="asteroids" />

			<DashboardFilters v-model:search="searchText" v-model:hazardous="onlyHazardous" v-model:sort="sortBy" />

			<div class="main-grid">
				<div class="charts-grid">
					<div class="chart-card">
						<div class="chart-header">
							<i class="fas fa-chart-bar"></i>
							<h3>Distribución de Tamaños</h3>
							<span class="chart-badge">km</span>
						</div>
						<div class="chart-container">
							<BarChart :data="sizeChartData" :options="barChartOptions" />
						</div>
					</div>

					<div class="chart-card">
						<div class="chart-header">
							<i class="fa-brands fa-sith"></i>
							<h3>Velocidad vs Tamaño</h3>
							<span class="chart-badge">km/s</span>
						</div>
						<div class="chart-container">
							<ScatterChart :data="scatterChartData" :options="scatterChartOptions" />
						</div>
					</div>
				</div>

				<div class="right-column">
					<div class="chart-card small-chart">
						<div class="chart-header">
							<i class="fa-brands fa-think-peaks"></i>
							<h3>Tendencia de Velocidad</h3>
							<span class="chart-badge">km/s</span>
						</div>
						<div class="chart-container compact">
							<LineChart :data="lineChartData" :options="lineChartOptions" />
						</div>
					</div>

					<AsteroidsTable :asteroids="paginatedAsteroids" :total-results="filteredAsteroids.length">
						<template #pagination>
							<TablePagination v-model:current-page="currentPage" :total-pages="totalPages"
								:total-items="filteredAsteroids.length" :current-items="paginatedAsteroids.length" />
						</template>
					</AsteroidsTable>
				</div>
			</div>
		</div>

		<AppFooter />
		
		<!-- Accesibilidad -->
		<div 
			id="screen-reader-announcer" 
			class="sr-only" 
			role="status" 
			aria-live="polite" 
			aria-atomic="true"
		></div>
	</div>
</template>

<script setup>
import { watch } from 'vue'

// Import Composables
import { useNasaData } from './composables/useNasaData'
import { useAsteroidFilters } from './composables/useAsteroidFilters'
import { useChartData } from './composables/useChartData'

// Import Componentes
import SpaceBackground from './components/common/SpaceBackground.vue'
import LoadingSpinner from './components/common/LoadingSpinner.vue'
import ErrorMessage from './components/common/ErrorMessage.vue'
import DashboardHeader from './components/dashboard/DashboardHeader.vue'
import StatsCards from './components/dashboard/StatsCards.vue'
import DashboardFilters from './components/dashboard/DashboardFilters.vue'
import BarChart from './components/charts/BarChart.vue'
import ScatterChart from './components/charts/ScatterChart.vue'
import LineChart from './components/charts/LineChart.vue'
import AsteroidsTable from './components/table/AsteroidsTable.vue'
import TablePagination from './components/table/TablePagination.vue'
import AppFooter from './components/layout/AppFooter.vue'

// 1. Obtener datos de la NASA
const { asteroids, apod, loading, error, refetch } = useNasaData()

// 2. Configurar filtros
const {
	searchText, onlyHazardous, sortBy, currentPage,
	filteredAsteroids, paginatedAsteroids, totalPages
} = useAsteroidFilters(asteroids)

// 3. Preparar datos para gráficos
const { sizeChartData, scatterChartData, lineChartData } = useChartData(filteredAsteroids)

// 4. Opciones de Chart.js - Opciones separadas para cada gráfica

// Opciones para Gráfica de Barras (Tamaños)
const barChartOptions = {
	responsive: true,
	maintainAspectRatio: false,
	plugins: {
		legend: {
			display: true,
			position: 'top',
			align: 'center',
			labels: {
				color: '#FFFFFF',
				font: { 
					family: "'Inter', sans-serif",
					size: 11,
					weight: '400'
				},
				usePointStyle: true,
				pointStyle: 'circle',
				padding: 15,
				boxWidth: 8,
				boxHeight: 8,
				generateLabels: (chart) => {
					const dataset = chart.data.datasets[0]
					if (dataset && dataset.categories) {
						return dataset.categories.map((category, i) => ({
							text: `${category.description} (${category.label})`,
							fillStyle: category.color,
							strokeStyle: category.color,
							hidden: false,
							index: i,
							pointStyle: 'circle',
							fontColor: '#FFFFFF',
						}))
					}
					return []
				}
			},
			title: {
				display: false
			}
		},
		tooltip: {
			backgroundColor: 'rgba(20, 25, 40, 0.95)',
			titleColor: '#fff',
			titleFont: { size: 12, weight: '500', family: "'Inter', sans-serif" },
			bodyColor: 'rgba(255, 255, 255, 0.9)',
			bodyFont: { size: 11, family: "'Inter', sans-serif" },
			borderColor: '#9d6bff',
			borderWidth: 2,
			padding: 10,
			cornerRadius: 6,
			displayColors: true,
			usePointStyle: true,
			callbacks: {
				label: (context) => {
					const label = context.dataset.label || ''
					const value = context.raw
					const total = context.dataset.data.reduce((a, b) => a + b, 0)
					const percentage = ((value / total) * 100).toFixed(1)
					return `${label}: ${value} (${percentage}%)`
				}
			}
		}
	},
	scales: {
		x: {
			grid: { display: false },
			ticks: { 
				color: '#FFFFFF',
				font: { family: "'Inter', sans-serif", size: 10 }
			}
		},
		y: {
			grid: { color: 'rgba(255, 255, 255, 0.1)' },
			ticks: { 
				color: '#FFFFFF',
				font: { family: "'Inter', sans-serif", size: 10 },
				stepSize: 1
			}
		}
	}
}

// Opciones para Gráfica de Dispersión
const scatterChartOptions = {
	responsive: true,
	maintainAspectRatio: false,
	plugins: {
		legend: {
			labels: {
				color: '#FFFFFF',
				font: { 
					family: "'Inter', sans-serif",
					size: 11
				},
				usePointStyle: true,
				pointStyle: 'circle',
				padding: 15,
				boxWidth: 8,
				boxHeight: 8
			},
			position: 'top'
		},
		tooltip: {
			backgroundColor: 'rgba(20, 25, 40, 0.95)',
			titleColor: '#fff',
			bodyColor: 'rgba(255, 255, 255, 0.8)',
			borderColor: '#9d6bff',
			borderWidth: 2,
			callbacks: {
				label: (context) => {
					const point = context.raw
					const hazardous = point.isHazardous ? 'Peligroso' : 'Seguro'
					return [
						`${point.name || 'Desconocido'}`,
						`Tamaño: ${point.x?.toFixed(3) || 0} km`,
						`Velocidad: ${point.y?.toFixed(2) || 0} km/s`,
						hazardous
					]
				}
			}
		}
	},
	scales: {
		x: {
			type: 'linear',
			position: 'bottom',
			grid: { color: 'rgba(255, 255, 255, 0.1)' },
			ticks: { 
				color: '#FFFFFF',
				font: { size: 10 },
				callback: (value) => value + ' km'
			}
		},
		y: {
			grid: { color: 'rgba(255, 255, 255, 0.1)' },
			ticks: { 
				color: '#FFFFFF',
				font: { size: 10 },
				callback: (value) => value + ' km/s'
			}
		}
	}
}

// Opciones para Gráfica de Líneas
const lineChartOptions = {
	responsive: true,
	maintainAspectRatio: false,
	plugins: {
		legend: {
			display: false
		},
		tooltip: {
			backgroundColor: 'rgba(20, 25, 40, 0.95)',
			titleColor: '#fff',
			bodyColor: 'rgba(255, 255, 255, 0.8)',
			borderColor: '#9d6bff',
			borderWidth: 2,
			callbacks: {
				label: (context) => {
					const value = context.raw
					return [
						`Velocidad: ${value?.toFixed(2) || 0} km/s`
					]
				}
			}
		}
	},
	scales: {
		x: {
			grid: { display: false },
			ticks: { 
				color: '#FFFFFF',
				font: { size: 9 }
			}
		},
		y: {
			grid: { color: 'rgba(255, 255, 255, 0.1)' },
			ticks: { 
				color: '#FFFFFF',
				font: { size: 9 },
				callback: (value) => value + ' km/s'
			}
		}
	}
}

// Cerrar tooltips
const handleEscape = (event) => {
	if (document.activeElement && document.activeElement instanceof HTMLElement) {
		document.activeElement.blur()
	}
}

// Anunciar cambios importantes para lectores de pantalla
const announceForScreenReaders = (message) => {
	const announcer = document.getElementById('screen-reader-announcer')
	if (announcer) {
		announcer.textContent = message
		setTimeout(() => {
			announcer.textContent = ''
		}, 3000)
	}
}

// Observar cambios en filtros para anunciarlos
watch([searchText, onlyHazardous, sortBy], () => {
	const filterDescription = []
	if (searchText.value) filterDescription.push(`búsqueda: ${searchText.value}`)
	if (onlyHazardous.value) filterDescription.push('solo peligrosos')
	if (sortBy.value !== 'name') {
		const sortText = {
			size: 'tamaño',
			speed: 'velocidad'
		}[sortBy.value]
		filterDescription.push(`ordenado por ${sortText}`)
	}

	const message = filterDescription.length
		? `Filtros aplicados: ${filterDescription.join(', ')}. ${filteredAsteroids.value.length} resultados.`
		: `${filteredAsteroids.value.length} asteroides mostrados.`

	announceForScreenReaders(message)
}, { debounce: 500 })
</script>

<style src="./assets/global.css"></style>
<style scoped src="./assets/main.css"></style>