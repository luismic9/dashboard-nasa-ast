<template>
    <header 
        class="header" 
        :style="{ backgroundImage: `url(${apodUrl})` }"
        role="banner"
        aria-label="Encabezado del dashboard con imagen astronómica"
    >
        <div class="header-overlay">
        <div class="header-content">
            <h1 class="title" tabindex="-1">
            <i class="fas fa-satellite title-icon" aria-hidden="true"></i>
            NASA Space Dashboard
            </h1>
            <p class="subtitle" aria-hidden="true">
            <i class="fas fa-chart-line" aria-hidden="true"></i>
            Explorando asteroides cercanos a la Tierra
            </p>
            <div 
            v-if="!loading" 
            class="stats-badge"
            role="status"
            aria-live="polite"
            >
            <i class="fas fa-calendar-alt" aria-hidden="true"></i>
            {{ totalAsteroids }} asteroides detectados
            </div>
        </div>
        </div>
    </header>
</template>

<script setup>
defineProps({
    apodUrl: { type: String, default: null },
    totalAsteroids: { type: Number, default: 0 },
    loading: { type: Boolean, default: true }
})
</script>

<style scoped>
.header {
    min-height: 100px;
    background-size: cover;
    background-position: center;
    border-bottom: 1px solid rgba(157, 107, 255, 0.3);
    position: relative;
    z-index: 10;
}

.header-overlay {
    background: linear-gradient(180deg,
        rgba(3,5,10,0.6),
        rgba(3,5,10,0.9));
    height: 100%;
    display: flex;
    align-items: center;
}

.header-content {
    width: 100%;
    max-width: 1600px;
    margin: 0 auto;
    padding: 0.8rem 2rem;
}

.title {
    font-size: 1.6rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 0.6rem;
    color: white;
    text-shadow: 0 0 20px rgba(157, 107, 255, 0.5);
}

.title-icon {
    color: #9d6bff;
    animation: spin 10s linear infinite;
}

.subtitle {
    font-size: 0.8rem;
    opacity: 0.7;
    color: rgba(255, 255, 255, 0.8);
}

.stats-badge {
    display: inline-block;
    margin-top: 0.5rem;
    font-size: 0.75rem;
    padding: 0.25rem 1rem;
    border-radius: 20px;
    background: rgba(157, 107, 255, 0.2);
    border: 1px solid rgba(157, 107, 255, 0.4);
    backdrop-filter: blur(5px);
    width: auto;
    white-space: nowrap;
    color: white;
}

@keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
}
</style>