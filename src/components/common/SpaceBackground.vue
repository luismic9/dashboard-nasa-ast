<template>
    <div class="space-background">
        <div class="stars-layer"></div>
        <div v-if="apodUrl" 
            class="apod-layer" 
            :style="{ backgroundImage: `url(${apodUrl})` }">
        </div>
        <div class="nebula-layer"></div>
    </div>
</template>

<script setup>
defineProps({
    apodUrl: { type: String, default: null }
})
</script>

<style scoped>
.space-background {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -2;
    background: #03050a;
}

.stars-layer {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: 
        radial-gradient(2px 2px at 20px 30px, #fff, rgba(0,0,0,0)),
        radial-gradient(2px 2px at 40px 70px, #9d6bff, rgba(0,0,0,0)),
        radial-gradient(3px 3px at 90px 40px, #6b9dff, rgba(0,0,0,0)),
        radial-gradient(2px 2px at 130px 90px, #fff, rgba(0,0,0,0)),
        radial-gradient(3px 3px at 170px 140px, #ff6b9d, rgba(0,0,0,0)),
        radial-gradient(2px 2px at 220px 50px, #fff, rgba(0,0,0,0)),
        radial-gradient(3px 3px at 280px 180px, #6bff9d, rgba(0,0,0,0));
    background-size: 300px 300px;
    opacity: 0.6;
    animation: twinkle 4s ease-in-out infinite;
}

.apod-layer {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    opacity: 0.15;
    filter: blur(8px) brightness(0.6);
    mix-blend-mode: overlay;
}

.nebula-layer {
    position: absolute;
    top: -10%;
    left: -10%;
    width: 120%;
    height: 120%;
    background: 
        radial-gradient(circle at 30% 40%, rgba(157, 107, 255, 0.1) 0%, transparent 40%),
        radial-gradient(circle at 70% 60%, rgba(107, 157, 255, 0.1) 0%, transparent 40%),
        radial-gradient(circle at 50% 50%, rgba(255, 107, 157, 0.05) 0%, transparent 50%);
    filter: blur(50px);
    opacity: 0.4;
    animation: nebulaFloat 30s infinite alternate;
}

@keyframes twinkle {
    0%, 100% { opacity: 0.6; }
    50% { opacity: 0.8; }
}

@keyframes nebulaFloat {
    from { transform: translate(0, 0) rotate(0deg); }
    to { transform: translate(-2%, -2%) rotate(5deg); }
}
</style>