<template>
    <footer class="space-footer" role="contentinfo" aria-label="Pie de página con información del desarrollador">
        <div class="footer-content">
            <div class="footer-left">
                <div class="footer-logo" aria-hidden="true">
                    <i class="fas fa-code-branch"></i>
                    <span>Desarrollado por</span>
                </div>
                <div class="footer-author">
                    <strong tabindex="0">I.S.C Luis Miguel Conde</strong>
                    <span class="footer-title">Front-end Developer</span>
                </div>
            </div>

            <div class="footer-center">
                <div class="footer-badge" aria-label="Prueba técnica de dashboard NASA">
                    <i class="fas fa-rocket" aria-hidden="true"></i>
                    <span>Prueba Técnica</span>
                </div>
                <div class="footer-description" aria-hidden="true">
                    Dashboard NASA - Explorando asteroides cercanos a la Tierra
                </div>
            </div>

            <div class="footer-right">
                <div class="footer-stars" aria-hidden="true">
                    <i class="fas fa-meteor"></i>
                    <i class="fas fa-moon"></i>
                    <i class="fas fa-star"></i>
                </div>
                <div class="footer-date">
                    <i class="far fa-calendar-alt" aria-hidden="true"></i>
                    <span :aria-label="`Año ${new Date().getFullYear()}`">{{ new Date().getFullYear() }}</span>
                </div>
            </div>
        </div>

        <div class="footer-divider" aria-hidden="true">
            <span class="divider-star">✦</span>
            <span class="divider-line"></span>
            <span class="divider-star">✦</span>
            <span class="divider-line"></span>
            <span class="divider-star">✦</span>
        </div>
    </footer>
</template>

<style scoped>
.space-footer {
    margin-top: auto;
    padding: 1rem 2rem 0.5rem;
    position: relative;
    z-index: 10;
}

.footer-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
    max-width: 1800px;
    margin: 0 auto;
    padding: 0.8rem 1.5rem;
    background: rgba(10, 15, 25, 0.6);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(157, 107, 255, 0.2);
    border-radius: 50px;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3), 0 0 30px rgba(157, 107, 255, 0.2);
}

.footer-left,
.footer-center,
.footer-right {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.footer-logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #9d6bff;
    font-size: 0.85rem;
}

.footer-logo i {
    font-size: 1.1rem;
    animation: floatIcon 3s ease-in-out infinite;
}

.footer-author {
    display: flex;
    flex-direction: column;
    border-left: 2px solid rgba(157, 107, 255, 0.3);
    padding-left: 1rem;
}

.footer-author strong {
    color: white;
    font-size: 0.95rem;
    font-weight: 600;
    letter-spacing: 0.5px;
}

.footer-title {
    color: #9d6bff;
    font-size: 0.7rem;
    opacity: 0.9;
}

.footer-badge {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.3rem 1rem;
    background: linear-gradient(135deg, rgba(157, 107, 255, 0.15), rgba(107, 157, 255, 0.15));
    border: 1px solid rgba(157, 107, 255, 0.3);
    border-radius: 30px;
    font-size: 0.75rem;
    color: #c4b5ff;
}

.footer-badge i {
    color: #ffd700;
    animation: rocketShake 2s ease-in-out infinite;
}

.footer-description {
    font-size: 0.75rem;
    opacity: 0.7;
    max-width: 300px;
    color: rgba(255, 255, 255, 0.7);
}

.footer-stars {
    display: flex;
    gap: 0.3rem;
    color: #ffd700;
    font-size: 0.7rem;
}

.footer-stars i {
    animation: twinkle 1.5s ease-in-out infinite;
}

.footer-stars i:nth-child(2) {
    animation-delay: 0.3s;
}

.footer-stars i:nth-child(3) {
    animation-delay: 0.6s;
}

.footer-date {
    font-size: 0.7rem;
    opacity: 0.6;
    display: flex;
    align-items: center;
    gap: 0.3rem;
    color: rgba(255, 255, 255, 0.6);
}

.footer-divider {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    margin-top: 0.5rem;
    opacity: 0.5;
}

.divider-star {
    color: #9d6bff;
    font-size: 0.6rem;
    animation: rotate 3s linear infinite;
}

.divider-line {
    width: 50px;
    height: 1px;
    background: linear-gradient(90deg, transparent, #9d6bff, transparent);
}

@keyframes floatIcon {

    0%,
    100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-3px);
    }
}

@keyframes rocketShake {

    0%,
    100% {
        transform: rotate(0deg);
    }

    25% {
        transform: rotate(10deg);
    }

    75% {
        transform: rotate(-10deg);
    }
}

@keyframes rotate {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}

@keyframes twinkle {

    0%,
    100% {
        opacity: 1;
    }

    50% {
        opacity: 0.5;
    }
}

/* Responsive */
@media (max-width: 992px) {
    .footer-content {
        flex-direction: column;
        text-align: center;
        border-radius: 20px;
        padding: 1rem;
    }

    .footer-left,
    .footer-center,
    .footer-right {
        width: 100%;
        justify-content: center;
    }

    .footer-author {
        border-left: none;
        border-top: 2px solid rgba(157, 107, 255, 0.3);
        padding-left: 0;
        padding-top: 0.5rem;
    }
}

@media (max-width: 768px) {
    .space-footer {
        padding: 0.5rem 1rem;
    }

    .footer-description {
        max-width: 100%;
    }
}
</style>