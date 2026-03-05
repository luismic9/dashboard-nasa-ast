<template>
	<nav class="pagination-wrapper" role="navigation" aria-label="Paginación de resultados">
		<span class="pagination-info" aria-live="polite" aria-atomic="true">
			<i class="fas fa-list" aria-hidden="true"></i>
			Mostrando {{ currentItems }} de {{ totalItems }} asteroides
		</span>

		<div class="pagination-controls" role="group" aria-label="Controles de página">
			<button @click="$emit('update:currentPage', currentPage - 1)"
				@keydown.enter.prevent="$emit('update:currentPage', currentPage - 1)" :disabled="currentPage === 1"
				class="page-btn" :aria-label="`Página anterior, página ${currentPage - 1} de ${totalPages}`"
				:aria-disabled="currentPage === 1">
				<i class="fas fa-chevron-left" aria-hidden="true"></i>
				<span class="sr-only">Anterior</span>
			</button>

			<span class="page-info" aria-live="polite" aria-atomic="true"
				:aria-label="`Página ${currentPage} de ${totalPages}`">
				{{ currentPage }} / {{ totalPages }}
			</span>

			<button @click="$emit('update:currentPage', currentPage + 1)"
				@keydown.enter.prevent="$emit('update:currentPage', currentPage + 1)"
				:disabled="currentPage === totalPages" class="page-btn"
				:aria-label="`Página siguiente, página ${currentPage + 1} de ${totalPages}`"
				:aria-disabled="currentPage === totalPages">
				<i class="fas fa-chevron-right" aria-hidden="true"></i>
				<span class="sr-only">Siguiente</span>
			</button>
		</div>
	</nav>
</template>

<script setup>
defineProps({
	currentPage: { type: Number, required: true },
	totalPages: { type: Number, required: true },
	totalItems: { type: Number, required: true },
	currentItems: { type: Number, required: true }
})
defineEmits(['update:currentPage'])
</script>

<style scoped>
.pagination-wrapper {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-top: 0.8rem;
	padding-top: 0.5rem;
	border-top: 1px solid rgba(157, 107, 255, 0.2);
}

.pagination-info {
	display: flex;
	align-items: center;
	gap: 0.4rem;
	font-size: 0.8rem;
	color: rgba(255, 255, 255, 0.7);
	background: rgba(20, 25, 40, 0.4);
	padding: 0.3rem 1rem;
	border-radius: 20px;
	border: 1px solid rgba(157, 107, 255, 0.1);
}

.pagination-info i {
	color: #9d6bff;
	font-size: 0.7rem;
}

.pagination-controls {
	display: flex;
	align-items: center;
	gap: 0.3rem;
	background: rgba(20, 25, 40, 0.6);
	padding: 0.2rem;
	border-radius: 30px;
	border: 1px solid rgba(157, 107, 255, 0.2);
}

.page-btn {
	width: 28px;
	height: 28px;
	display: flex;
	align-items: center;
	justify-content: center;
	background: transparent;
	border: none;
	color: white;
	border-radius: 50%;
	cursor: pointer;
	transition: all 0.2s ease;
	font-size: 0.7rem;
}

.page-btn:hover:not(:disabled) {
	background: linear-gradient(135deg, #9d6bff, #6b9dff);
	transform: translateY(-1px);
	box-shadow: 0 0 15px rgba(157, 107, 255, 0.5);
}

.page-btn:disabled {
	opacity: 0.3;
	cursor: not-allowed;
}

.page-info {
	font-size: 0.75rem;
	padding: 0 0.3rem;
	color: rgba(255, 255, 255, 0.9);
	font-weight: 500;
	min-width: 45px;
	text-align: center;
}

/* Responsive */
@media (max-width: 768px) {
	.pagination-wrapper {
		flex-direction: column;
		gap: 0.8rem;
		align-items: stretch;
	}

	.pagination-info {
		justify-content: center;
	}

	.pagination-controls {
		justify-content: center;
	}
}

.page-btn:focus-visible {
	outline: 2px solid #9d6bff;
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
</style>