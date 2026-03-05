<template>
    <div 
        class="error-state" 
        role="alert" 
        aria-live="assertive"
        aria-label="Error al cargar los datos"
    >
        <i class="fas fa-exclamation-triangle error-icon" aria-hidden="true"></i>
        <h3 tabindex="-1">Error de conexión</h3>
        <p>{{ message }}</p>
        <button 
        @click="$emit('retry')" 
        class="retry-btn"
        @keydown.enter.prevent="$emit('retry')"
        @keydown.space.prevent="$emit('retry')"
        aria-label="Reintentar conexión"
        >
        <i class="fas fa-sync-alt" aria-hidden="true"></i> Reintentar
        </button>
    </div>
</template>

<script setup>
defineProps({
    message: { type: String, required: true }
})
defineEmits(['retry'])
</script>

<style scoped>
.error-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 400px;
    gap: 1rem;
    background: rgba(255, 107, 107, 0.1);
    border: 1px solid rgba(255, 107, 107, 0.3);
    border-radius: 20px;
    margin: 2rem;
    padding: 2rem;
    backdrop-filter: blur(10px);
}

.error-icon {
    font-size: 3rem;
    color: #ff6b6b;
    animation: pulse 2s ease-in-out infinite;
}

.error-state h3 {
    color: #ff6b6b;
    font-size: 1.5rem;
}

.error-state p {
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: 1rem;
}

.retry-btn {
    padding: 0.8rem 2rem;
    background: linear-gradient(135deg, #9d6bff, #6b9dff);
    border: none;
    border-radius: 30px;
    color: white;
    font-size: 1rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: all 0.3s ease;
}

.retry-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 30px rgba(157, 107, 255, 0.5);
}

@keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.7; transform: scale(1.1); }
}
</style>