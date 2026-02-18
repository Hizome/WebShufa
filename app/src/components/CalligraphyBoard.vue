<script setup>
import { ref, computed } from 'vue';
import { getStroke } from 'perfect-freehand';
import { getSvgPathFromStroke } from '../utils/stroke';
import BackgroundGrid from './BackgroundGrid.vue';
import CopybookLayer from './CopybookLayer.vue';
import SealTool from './SealTool.vue';
import html2canvas from 'html2canvas';

const props = defineProps({
  text: {
    type: String,
    default: '永'
  },
  brushSize: {
    type: Number,
    default: 16
  },
  brushColor: {
    type: String,
    default: '#333'
  },
  gridType: {
    type: String,
    default: 'mizige'
  },
  sealText: {
    type: String,
    default: '印'
  },
  showSeal: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['update:canUndo']);

const strokes = ref([]); // Array of { points: [], color: string }
const currentStroke = ref(null);
const wrapperRef = ref(null);

// Options computed based on props
const options = computed(() => ({
  size: props.brushSize,
  thinning: 0.7,
  smoothing: 0.5,
  streamline: 0.6,
  easing: (t) => t,
  start: {
    taper: 0,
    easing: (t) => t,
  },
  end: {
    taper: 10,
    easing: (t) => t,
  },
}));

const handlePointerDown = (e) => {
  e.target.setPointerCapture(e.pointerId);
  // Vue 3 reactive update
  currentStroke.value = {
    points: [[e.offsetX, e.offsetY, e.pressure]],
    color: props.brushColor
  };
};

const handlePointerMove = (e) => {
  if (!currentStroke.value) return;
  const point = [e.offsetX, e.offsetY, e.pressure];
  currentStroke.value.points = [...currentStroke.value.points, point];
};

const handlePointerUp = (e) => {
  if (!currentStroke.value) return;
  // Save current options with the stroke so historical strokes don't change style
  const strokeData = {
    points: currentStroke.value.points,
    color: currentStroke.value.color,
    options: { ...options.value }
  };
  strokes.value = [...strokes.value, strokeData];
  currentStroke.value = null;
  emit('update:canUndo', true);
};

// Expose methods for parent component to call
const clear = () => {
  strokes.value = [];
  emit('update:canUndo', false);
};

const undo = () => {
  if (strokes.value.length > 0) {
    strokes.value.pop();
    emit('update:canUndo', strokes.value.length > 0);
  }
};

const exportImage = async () => {
  if (!wrapperRef.value) return;
  try {
    const canvas = await html2canvas(wrapperRef.value, {
      backgroundColor: null, // Transparent, or use white? Wrapper has backgroundGrid? BackgroundGrid has rice paper.
      scale: 2 // High resolution
    });
    
    // Create download link
    const link = document.createElement('a');
    link.download = `shufa-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch (err) {
    console.error('Export failed:', err);
    alert('导出失败: ' + err.message);
  }
};

defineExpose({
  clear,
  undo,
  exportImage
});
</script>

<template>
  <div class="board-container">
    <div class="canvas-wrapper" ref="wrapperRef">
      <BackgroundGrid :width="800" :height="600" :gridType="gridType" />
      <CopybookLayer :width="800" :height="600" :text="text" />
      <SealTool v-if="showSeal" :text="sealText" :initialX="680" :initialY="500" />
      <svg
        class="calligraphy-canvas"
        width="800"
        height="600"
        @pointerdown="handlePointerDown"
        @pointermove="handlePointerMove"
        @pointerup="handlePointerUp"
        @pointerleave="handlePointerUp"
      >
        <path
          v-for="(stroke, index) in strokes"
          :key="index"
          :d="getSvgPathFromStroke(getStroke(stroke.points, stroke.options))"
          :fill="stroke.color"
        />
        <path
          v-if="currentStroke"
          :d="getSvgPathFromStroke(getStroke(currentStroke.points, options))"
          :fill="brushColor"
        />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.board-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
}

.canvas-wrapper {
  position: relative;
  width: 800px;
  height: 600px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.calligraphy-canvas {
  position: relative;
  z-index: 10; /* Ink layer on top */
  background: transparent;
  cursor: crosshair;
}
</style>
