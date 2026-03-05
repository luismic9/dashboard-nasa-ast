<template>
    <Scatter :data="data" :options="options" />
</template>

<script setup>
import { Scatter } from 'vue-chartjs'
import {
    Chart as ChartJS,
    Title,
    Tooltip,
    Legend,
    PointElement,
    LinearScale
} from 'chart.js'

ChartJS.register(
    Title,
    Tooltip,
    Legend,
    PointElement,
    LinearScale
)

defineProps({
    data: { type: Object, required: true },
    options: { type: Object, required: true }
})
</script>