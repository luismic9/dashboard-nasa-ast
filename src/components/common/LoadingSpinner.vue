<template>
    <div 
        class="loading-state" 
        role="status" 
        aria-live="polite" 
        aria-busy="true"
        aria-label="Cargando datos del cosmos, por favor espera"
    >
        <div class="spinner" aria-hidden="true"></div>
        <p>Cargando datos del cosmos...</p>
    </div>
</template>

<style scoped>
.loading-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 400px;
    gap: 1.5rem;
}

.loading-state p {
    color: rgba(255, 255, 255, 0.8);
    font-size: 1.1rem;
    letter-spacing: 1px;
}

.spinner {
    width: 60px;
    height: 60px;
    border: 3px solid rgba(157, 107, 255, 0.2);
    border-radius: 50%;
    border-top-color: #9d6bff;
    border-right-color: #6b9dff;
    animation: spin 1s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite;
    box-shadow: 0 0 20px rgba(157, 107, 255, 0.3);
}

@keyframes spin {
    to { transform: rotate(360deg); }
}
</style>