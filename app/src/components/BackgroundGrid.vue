<script setup>
import { computed } from 'vue';

const props = defineProps({
  width: {
    type: Number,
    default: 800
  },
  height: {
    type: Number,
    default: 600
  },
  gridType: {
    type: String,
    default: 'mizige', // 'mizige' | 'tianzige' | 'none'
  }
});

const gridSize = computed(() => Math.min(props.width, props.height) * 0.9); // Keep square aspect ratio for the main grid
const offsetX = computed(() => (props.width - gridSize.value) / 2);
const offsetY = computed(() => (props.height - gridSize.value) / 2);

</script>

<template>
  <div class="background-layer" :style="{ width: width + 'px', height: height + 'px' }">
    <svg :width="width" :height="height" class="grid-svg">
      <!-- Rice Paper Texture Effect (Simple Noise Filter) -->
      <filter id="paper-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.94  0 0 0 0 0.90  0 0 0 1 0" />
      </filter>
      <rect :width="width" :height="height" fill="#f4f1e5" />
      <rect :width="width" :height="height" filter="url(#paper-noise)" opacity="0.1" />

      <!-- Grid Group -->
      <g v-if="gridType !== 'none'" :transform="`translate(${offsetX}, ${offsetY})`" stroke="#e04040" stroke-width="1.5" fill="none">
        <!-- Outer Border -->
        <rect x="0" y="0" :width="gridSize" :height="gridSize" stroke-width="3" />

        <!-- Vertical & Horizontal Center Lines (Solid) -->
        <line :x1="gridSize/2" y1="0" :x2="gridSize/2" :y2="gridSize" />
        <line x1="0" :y1="gridSize/2" :x2="gridSize" :y2="gridSize/2" />

        <!-- Diagonal Lines (Dashed for Mi Zi Ge) -->
        <g v-if="gridType === 'mizige'" stroke-dasharray="8,8" opacity="0.6">
          <line x1="0" y1="0" :x2="gridSize" :y2="gridSize" />
          <line :x1="gridSize" y1="0" x2="0" :y2="gridSize" />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.background-layer {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  pointer-events: none; /* Let clicks pass through to the canvas */
}
</style>
