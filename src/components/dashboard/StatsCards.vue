<template>
    <div class="stats-grid" role="region" aria-label="Estadísticas de asteroides">
        <div v-for="(stat, index) in stats" :key="index" class="stat-card" :title="stat.title"
            :aria-label="stat.ariaLabel" tabindex="0" @keydown.enter="$event.target.focus()" role="article">
            <div :class="['stat-icon', stat.iconClass]" aria-hidden="true">
                <i :class="stat.icon"></i>
            </div>
            <div class="stat-info">
                <span class="stat-label" id="stat-label-{{ index }}">{{ stat.label }}</span>
                <span class="stat-value" :aria-labelledby="'stat-label-' + index">{{ stat.value }}</span>
            </div>
            <div v-if="stat.trend" class="stat-trend" aria-hidden="true">{{ stat.trend }}</div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    asteroids: { type: Array, required: true }
})

const stats = computed(() => {
    const total = props.asteroids.length
    const hazardous = props.asteroids.filter(a => a.is_potentially_hazardous_asteroid).length
    const hazardousPercentage = total ? ((hazardous / total) * 100).toFixed(1) : '0'

    // Calcular tamaño promedio
    const avgSize = total ? (
        props.asteroids.reduce((sum, a) => {
            const size = (a.estimated_diameter.kilometers.estimated_diameter_max +
                a.estimated_diameter.kilometers.estimated_diameter_min) / 2
            return sum + size
        }, 0) / total
    ).toFixed(3) : '0'

    // Calcular velocidad máxima
    const maxSpd = total ? props.asteroids.reduce((max, a) => {
        const speed = parseFloat(a.close_approach_data[0]?.relative_velocity.kilometers_per_second || 0)
        return speed > max ? speed : max
    }, 0).toFixed(2) : '0'

    return [
        {
            icon: 'fas fa-meteor',
            iconClass: 'purple',
            label: 'Total Asteroides',
            value: total,
            title: 'Total de asteroides detectados en los últimos 7 días',
            ariaLabel: `${total} asteroides detectados en total`
        },
        {
            icon: 'fas fa-exclamation-triangle',
            iconClass: 'pink',
            label: 'Potencialmente Peligrosos',
            value: hazardous,
            trend: `${hazardousPercentage}%`,
            title: 'Asteroides clasificados como potencialmente peligrosos',
            ariaLabel: `${hazardous} asteroides potencialmente peligrosos, representan el ${hazardousPercentage} por ciento del total`
        },
        {
            icon: 'fas fa-ruler',
            iconClass: 'blue',
            label: 'Diámetro Promedio',
            value: avgSize + ' km',
            title: 'Diámetro promedio de todos los asteroides',
            ariaLabel: `Diámetro promedio de ${avgSize} kilómetros`
        },
        {
            icon: 'fas fa-rocket',
            iconClass: 'green',
            label: 'Velocidad Máxima',
            value: maxSpd + ' km/s',
            title: 'Velocidad máxima registrada entre todos los asteroides',
            ariaLabel: `Velocidad máxima de ${maxSpd} kilómetros por segundo`
        }
    ]
})
</script>

<style scoped>
.stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.8rem;
    margin-bottom: 1rem;
}

.stat-card {
    background: rgba(20, 25, 40, 0.7);
    border: 1px solid rgba(157, 107, 255, 0.2);
    border-radius: 12px;
    padding: 0.6rem 0.8rem;
    display: flex;
    align-items: center;
    gap: 0.6rem;
    transition: all 0.25s ease;
    animation: fadeSlideUp 0.5s ease forwards;
    backdrop-filter: blur(10px);
}

.stat-card:hover {
    transform: translateY(-4px);
    border-color: rgba(157, 107, 255, 0.6);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4), 0 0 25px rgba(157, 107, 255, 0.25);
    background: rgba(30, 35, 55, 0.9);
}

.stat-icon {
    width: 34px;
    height: 34px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
}

.stat-icon.purple {
    background: linear-gradient(135deg, #9d6bff30, #9d6bff60);
    color: #c4b5ff;
    box-shadow: 0 0 15px rgba(157, 107, 255, 0.5);
}

.stat-icon.pink {
    background: linear-gradient(135deg, #ff6b9d30, #ff6b9d60);
    color: #ff9db7;
    box-shadow: 0 0 15px rgba(255, 107, 157, 0.4);
}

.stat-icon.blue {
    background: linear-gradient(135deg, #6b9dff30, #6b9dff60);
    color: #9db7ff;
    box-shadow: 0 0 15px rgba(107, 157, 255, 0.4);
}

.stat-icon.green {
    background: linear-gradient(135deg, #6bff9d30, #6bff9d60);
    color: #9dffb7;
    box-shadow: 0 0 15px rgba(107, 255, 157, 0.4);
}

.stat-info {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.stat-label {
    font-size: 0.7rem;
    opacity: 0.7;
    color: rgba(255, 255, 255, 0.7);
}

.stat-value {
    font-size: 1.1rem;
    font-weight: 600;
    color: white;
}

.stat-trend {
    font-size: 0.7rem;
    color: #9d6bff;
    background: rgba(157, 107, 255, 0.2);
    padding: 0.2rem 0.4rem;
    border-radius: 12px;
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

/* Responsive */
@media (max-width: 992px) {
    .stats-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 480px) {
    .stats-grid {
        grid-template-columns: 1fr;
    }
}
</style>