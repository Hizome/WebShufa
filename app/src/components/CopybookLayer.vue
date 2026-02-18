<script setup>
import { ref, onMounted, watch } from 'vue';
import opentype from 'opentype.js';

const props = defineProps({
  text: {
    type: String,
    default: '永'
  },
  fontUrl: {
    type: String,
    default: '/fonts/MaShanZheng.ttf'
  },
  width: {
    type: Number,
    default: 800
  },
  height: {
    type: Number,
    default: 600
  },
  fontSize: {
    type: Number,
    default: 400
  },
  opacity: {
    type: Number,
    default: 0.3
  }
});

const pathData = ref('');
const loading = ref(true);
const error = ref(null);

let font = null;

const loadFont = () => {
  loading.value = true;
  error.value = null;
  opentype.load(props.fontUrl, (err, loadedFont) => {
    if (err) {
      console.error('Font loading error:', err);
      error.value = 'Could not load font: ' + err;
      loading.value = false;
    } else {
      font = loadedFont;
      renderText();
      loading.value = false;
    }
  });
};

const renderText = () => {
  if (!font) return;
  
  // Calculate center position
  // We need to measure the text width to center it
  const textWidth = font.getAdvanceWidth(props.text, props.fontSize);
  
  // Font metrics are a bit tricky, usually baseline is at y
  // We want to center it vertically roughly. 
  // Ascender/Descender might help.
  const metrics = font.ascender - font.descender; 
  // Approximate centering
  const x = (props.width - textWidth) / 2;
  const y = (props.height + props.fontSize * 0.35) / 2; // Heuristic centering

  const path = font.getPath(props.text, x, y, props.fontSize);
  pathData.value = path.toPathData(2);
};

onMounted(() => {
  loadFont();
});

watch(() => [props.text, props.fontSize, props.width, props.height], () => {
  renderText();
});
</script>

<template>
  <div class="copybook-layer" :style="{ width: width + 'px', height: height + 'px' }">
    <div v-if="loading" class="loading">Loading Font...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <svg v-else :width="width" :height="height" class="copybook-svg">
      <path 
        :d="pathData" 
        fill="none" 
        stroke="#e04040" 
        stroke-width="2" 
        :opacity="opacity"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-dasharray="4 4"
      />
    </svg>
  </div>
</template>

<style scoped>
.copybook-layer {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 5; /* Above background, below ink */
  pointer-events: none;
  display: flex;
  justify-content: center;
  align-items: center;
}

.loading, .error {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #888;
}
</style>
