<template>
	<div class="table-container" role="region" aria-label="Tabla de asteroides">
		<div class="table-header">
			<i class="fas fa-list-ul" aria-hidden="true"></i>
			<h2 id="table-title" tabindex="-1">Lista de Asteroides</h2>
			<span class="table-count" aria-live="polite" aria-atomic="true">
				{{ totalResults }} resultados
			</span>
		</div>

		<div class="table-responsive" role="group" aria-labelledby="table-title" tabindex="0">
			<table aria-label="Datos de asteroides">
				<caption class="sr-only">
					Tabla con información detallada de asteroides: nombre, tamaño, velocidad, peligrosidad y fecha de
					aproximación
				</caption>
				<thead>
					<tr>
						<th scope="col" id="col-name">
							<i class="fas fa-hashtag" aria-hidden="true"></i>
							<span>Nombre</span>
						</th>
						<th scope="col" id="col-size">
							<i class="fas fa-ruler" aria-hidden="true"></i>
							<span>Tamaño (km)</span>
						</th>
						<th scope="col" id="col-speed">
							<i class="fas fa-tachometer-alt" aria-hidden="true"></i>
							<span>Velocidad (km/s)</span>
						</th>
						<th scope="col" id="col-hazard">
							<i class="fas fa-exclamation-triangle" aria-hidden="true"></i>
							<span>Peligroso</span>
						</th>
						<th scope="col" id="col-date">
							<i class="fas fa-calendar-day" aria-hidden="true"></i>
							<span>Fecha</span>
						</th>
					</tr>
				</thead>
				<tbody>
					<tr v-for="(ast, index) in asteroids" :key="ast.id" class="asteroid-row" :aria-rowindex="index + 1"
						:aria-label="`Asteroide ${formatName(ast.name)}`" tabindex="0"
						@keydown.enter="$event.target.focus()" @keydown.escape="$event.target.blur()">
						<td headers="col-name" class="asteroid-name">
							<i class="fas fa-meteor ast-icon" aria-hidden="true"></i>
							<span>{{ formatName(ast.name) }}</span>
						</td>
						<td headers="col-size">
							<span class="size-badge" :title="sizeTooltip(ast)"
								:aria-label="`Tamaño: ${getSize(ast).toFixed(3)} kilómetros. ${sizeTooltip(ast)}`"
								tabindex="-1">
								{{ getSize(ast).toFixed(3) }}
							</span>
						</td>
						<td headers="col-speed">
							<span class="speed-badge" :title="speedTooltip(ast)"
								:aria-label="`Velocidad: ${getSpeed(ast)} kilómetros por segundo. ${speedTooltip(ast)}`"
								tabindex="-1">
								{{ getSpeed(ast) }}
							</span>
						</td>
						<td headers="col-hazard">
							<span :class="['hazard-badge', ast.is_potentially_hazardous_asteroid ? 'danger' : 'safe']"
								:title="ast.is_potentially_hazardous_asteroid ? 'Este asteroide podría ser peligroso para la Tierra' : 'Asteroide sin riesgo de impacto'"
								:aria-label="ast.is_potentially_hazardous_asteroid ? 'Potencialmente peligroso' : 'Sin riesgo'"
								tabindex="-1">
								<i :class="ast.is_potentially_hazardous_asteroid ? 'fas fa-exclamation-circle' : 'fas fa-check-circle'"
									aria-hidden="true"></i>
								{{ ast.is_potentially_hazardous_asteroid ? 'Sí' : 'No' }}
							</span>
						</td>
						<td headers="col-date">
							<i class="far fa-calendar-alt" aria-hidden="true"></i>
							<span :aria-label="`Fecha de aproximación: ${formatDate(getCloseApproachDate(ast))}`">
								{{ formatDate(getCloseApproachDate(ast)) }}
							</span>
						</td>
					</tr>
					<tr v-if="asteroids.length === 0">
						<td colspan="5" class="no-results" role="status" aria-live="polite">
							No se encontraron asteroides con los filtros actuales
						</td>
					</tr>
				</tbody>
			</table>
		</div>
		<slot name="pagination"></slot>
	</div>
</template>

<script setup>
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

defineProps({
	asteroids: { type: Array, required: true },
	totalResults: { type: Number, required: true }
})

const getSize = (ast) => {
	return (ast.estimated_diameter.kilometers.estimated_diameter_max +
		ast.estimated_diameter.kilometers.estimated_diameter_min) / 2
}

const getSpeed = (ast) => {
	return parseFloat(ast.close_approach_data[0]?.relative_velocity.kilometers_per_second || 0).toFixed(2)
}

const getCloseApproachDate = (ast) => {
	return ast.close_approach_data[0]?.close_approach_date || ''
}

const formatName = (name) => {
	return name.replace(/[()]/g, '')
}

const formatDate = (date) => {
	if (!date) return 'N/A'
	return format(new Date(date), 'dd/MM/yyyy', { locale: es })
}

const sizeTooltip = (ast) => {
	return `Diámetro mínimo: ${ast.estimated_diameter.kilometers.estimated_diameter_min.toFixed(3)} km\nDiámetro máximo: ${ast.estimated_diameter.kilometers.estimated_diameter_max.toFixed(3)} km`
}

const speedTooltip = (ast) => {
	return `Velocidad: ${getSpeed(ast)} km/s\nDistancia: ${(ast.close_approach_data[0]?.miss_distance.kilometers / 1000000).toFixed(2)} millones km`
}
</script>

<style scoped>
.table-container {
	background: rgba(20, 25, 40, 0.7);
	border: 1px solid rgba(157, 107, 255, 0.2);
	border-radius: 12px;
	padding: 1rem;
	display: flex;
	flex-direction: column;
	overflow: hidden;
	backdrop-filter: blur(10px);
	animation: fadeSlideUp 0.5s ease forwards;
	height: 100%;
}

.table-container:hover {
	transform: translateY(-3px);
	border-color: rgba(157, 107, 255, 0.5);
	box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4), 0 0 20px rgba(107, 157, 255, 0.15);
}

.table-header {
	display: flex;
	align-items: center;
	gap: 0.5rem;
	margin-bottom: 0.5rem;
	font-size: 0.9rem;
	color: white;
}

.table-header i {
	color: #9d6bff;
}

.table-count {
	margin-left: auto;
	font-size: 0.8rem;
	color: rgba(255, 255, 255, 0.6);
	background: rgba(157, 107, 255, 0.1);
	padding: 0.2rem 0.8rem;
	border-radius: 20px;
}

.table-responsive {
	flex: 1;
	overflow-y: auto;
	border-radius: 8px;
}

.table-responsive::-webkit-scrollbar {
	width: 6px;
}

.table-responsive::-webkit-scrollbar-track {
	background: rgba(20, 25, 40, 0.5);
}

.table-responsive::-webkit-scrollbar-thumb {
	background: linear-gradient(#9d6bff, #6b9dff);
	border-radius: 10px;
}

.table-responsive::-webkit-scrollbar-thumb:hover {
	background: linear-gradient(#c4b5ff, #9d6bff);
}

table {
	width: 100%;
	border-collapse: collapse;
	font-size: 0.8rem;
}

th,
td {
	padding: 0.5rem;
	border-bottom: 1px solid rgba(157, 107, 255, 0.1);
	text-align: left;
	color: rgba(255, 255, 255, 0.9);
}

th {
	font-size: 0.7rem;
	text-transform: uppercase;
	opacity: 0.6;
	position: sticky;
	top: 0;
	background: rgba(10, 15, 25, 0.95);
	z-index: 5;
	font-weight: 600;
	color: rgba(255, 255, 255, 0.8);
}

th i {
	margin-right: 0.3rem;
	color: #9d6bff;
}

.asteroid-row {
	transition: background 0.2s ease, transform 0.15s ease;
}

.asteroid-row:hover {
	background: rgba(157, 107, 255, 0.08);
	transform: scale(1.01);
}

.asteroid-name {
	display: flex;
	align-items: center;
	gap: 0.3rem;
}

.ast-icon {
	color: #9d6bff;
	font-size: 0.7rem;
}

.size-badge,
.speed-badge,
.hazard-badge {
	display: inline-block;
	padding: 0.2rem 0.5rem;
	border-radius: 12px;
	font-size: 0.7rem;
	font-weight: 500;
	transition: all 0.2s ease;
	max-width: 100%;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.size-badge {
	background: rgba(107, 157, 255, 0.15);
	border: 1px solid rgba(107, 157, 255, 0.3);
}

.size-badge:hover {
	transform: scale(1.08);
	box-shadow: 0 0 12px rgba(107, 157, 255, 0.4);
}

.speed-badge {
	background: rgba(255, 107, 157, 0.15);
	border: 1px solid rgba(255, 107, 157, 0.3);
}

.speed-badge:hover {
	transform: scale(1.08);
	box-shadow: 0 0 12px rgba(255, 107, 157, 0.4);
}

.hazard-badge {
	display: inline-flex;
	align-items: center;
	gap: 0.3rem;
}

.hazard-badge.danger {
	background: rgba(255, 107, 107, 0.15);
	border: 1px solid rgba(255, 107, 107, 0.3);
	color: #ff9d9d;
}

.hazard-badge.safe {
	background: rgba(107, 255, 157, 0.15);
	border: 1px solid rgba(107, 255, 157, 0.3);
	color: #9dffb7;
}

.hazard-badge.danger:hover {
	transform: scale(1.08);
	box-shadow: 0 0 12px rgba(255, 107, 107, 0.4);
}

.hazard-badge.safe:hover {
	transform: scale(1.08);
	box-shadow: 0 0 12px rgba(107, 255, 157, 0.4);
}

@keyframes fadeSlideUp {
	from {
		opacity: 0;
		transform: translateY(10px);
	}

	to {
		opacity: 1;
		transform: translateY(0);
	}
}

.asteroid-row:focus-visible {
	outline: 2px solid #9d6bff;
	outline-offset: -2px;
	background: rgba(157, 107, 255, 0.15);
}

.table-responsive:focus-visible {
	outline: 2px solid #6b9dff;
	outline-offset: 2px;
}

.sr-only {
	position: absolute;
	width: 1px;
	height: 1px;
	padding: 0;
	margin: -1px;
	overflow: hidden;
	clip: rect(0, 0, 0, 0);
	white-space: nowrap;
	border-width: 0;
}

.no-results {
	text-align: center;
	padding: 2rem;
	color: rgba(255, 255, 255, 0.5);
	font-style: italic;
}
</style>