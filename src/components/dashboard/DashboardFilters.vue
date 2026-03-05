<template>
    <div class="filters-card" role="region" aria-label="Filtros y búsqueda de asteroides">
        <div class="filters-header" aria-hidden="true">
            <i class="fas fa-sliders-h"></i>
            <h3>Filtros</h3>
        </div>

        <div class="filters-grid" role="group" aria-label="Opciones de filtrado">
            
            <!-- Buscador -->
            <div class="search-box" role="search">
                <label for="search-asteroid" class="sr-only">Buscar asteroide por nombre</label>
                <i class="fas fa-search search-icon" aria-hidden="true"></i>
                <input id="search-asteroid" type="text" :value="search"
                    @input="$emit('update:search', $event.target.value)" placeholder="Buscar asteroide..."
                    class="search-input" aria-label="Buscar asteroide por nombre" aria-describedby="search-description">
                <span id="search-description" class="sr-only">
                    Escribe el nombre del asteroide para filtrar los resultados
                </span>
            </div>

            <!-- Checkbox Solo peligrosos -->
            <div class="checkbox-wrapper">
                <input type="checkbox" :id="'hazardous-filter'" :checked="hazardous"
                    @change="$emit('update:hazardous', $event.target.checked)" class="hidden-checkbox"
                    aria-describedby="hazardous-description">
                <label :for="'hazardous-filter'" class="checkbox-label"
                    @keydown.space.prevent="$emit('update:hazardous', !hazardous)">
                    <span class="checkbox-custom" :class="{ checked: hazardous }" aria-hidden="true">
                        <i class="fas fa-check" v-if="hazardous"></i>
                    </span>
                    <span>Solo peligrosos</span>
                </label>
                <span id="hazardous-description" class="sr-only">
                    Muestra únicamente asteroides clasificados como potencialmente peligrosos
                </span>
            </div>

            <!-- Select de ordenamiento -->
            <div class="select-wrapper">
                <label for="sort-select" class="sr-only">Ordenar por</label>
                <select id="sort-select" :value="sort" @change="$emit('update:sort', $event.target.value)"
                    class="select-input" aria-label="Ordenar asteroides por">
                    <option value="name">Ordenar por nombre</option>
                    <option value="size">Ordenar por tamaño (mayor a menor)</option>
                    <option value="speed">Ordenar por velocidad (mayor a menor)</option>
                </select>
            </div>
        </div>
    </div>
</template>


<script setup>
defineProps({
    search: { type: String, required: true },
    hazardous: { type: Boolean, required: true },
    sort: { type: String, required: true }
})
defineEmits(['update:search', 'update:hazardous', 'update:sort'])
</script>

<style scoped>
.filters-card {
    padding: 0.6rem 1rem;
    border-radius: 12px;
    background: rgba(20, 25, 40, 0.6);
    border: 1px solid rgba(157, 107, 255, 0.2);
    backdrop-filter: blur(10px);
    margin-bottom: 1rem;
    animation: fadeSlideUp 0.5s ease forwards;
}

.filters-header {
    display: none;
}

.filters-grid {
    display: flex;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
}

.search-box {
    position: relative;
    flex: 1;
    min-width: 200px;
}

.search-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(157, 107, 255, 0.6);
    font-size: 0.8rem;
}

.search-input {
    width: 100%;
    padding: 0.4rem 0.8rem 0.4rem 2rem;
    border-radius: 20px;
    border: 1px solid rgba(157, 107, 255, 0.3);
    background: rgba(10, 15, 25, 0.8);
    color: white;
    font-size: 0.8rem;
    transition: all 0.2s ease;
}

.search-input:focus {
    outline: none;
    border-color: #9d6bff;
    box-shadow: 0 0 0 2px rgba(157, 107, 255, 0.2), 0 0 15px rgba(157, 107, 255, 0.3);
    transform: scale(1.02);
}

.select-input {
    padding: 0.4rem 0.8rem;
    border-radius: 20px;
    border: 1px solid rgba(157, 107, 255, 0.3);
    background: rgba(10, 15, 25, 0.8);
    color: white;
    font-size: 0.8rem;
    cursor: pointer;
    min-width: 180px;
    transition: all 0.2s ease;
}

.select-input:focus {
    outline: none;
    border-color: #9d6bff;
    box-shadow: 0 0 0 2px rgba(157, 107, 255, 0.2), 0 0 15px rgba(157, 107, 255, 0.3);
}

.select-input option {
    background: #1a1f2e;
    color: white;
}

.checkbox-label {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.8);
    cursor: pointer;
    user-select: none;
}

.hidden-checkbox {
    display: none;
}

.checkbox-custom {
    width: 18px;
    height: 18px;
    border: 2px solid rgba(157, 107, 255, 0.3);
    border-radius: 4px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: rgba(10, 15, 25, 0.8);
    transition: all 0.2s ease;
}

.checkbox-custom.checked {
    background: linear-gradient(135deg, #9d6bff, #6b9dff);
    border-color: transparent;
}

.checkbox-custom i {
    font-size: 0.6rem;
    color: white;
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

.search-input:focus-visible,
.select-input:focus-visible,
.checkbox-label:focus-visible {
    outline: 2px solid #9d6bff;
    outline-offset: 2px;
}

.checkbox-label {
    cursor: pointer;
    user-select: none;
    padding: 0.2rem;
}

.checkbox-label:focus-visible {
    outline: 2px solid #9d6bff;
    outline-offset: 2px;
    border-radius: 4px;
}


/* Responsive */
@media (max-width: 768px) {
    .filters-grid {
        flex-direction: column;
        align-items: stretch;
    }

    .search-box {
        width: 100%;
    }

    .checkbox-label {
        justify-content: center;
        padding: 0.3rem;
        background: rgba(157, 107, 255, 0.1);
        border-radius: 8px;
    }

    .select-input {
        width: 100%;
    }
}
</style>