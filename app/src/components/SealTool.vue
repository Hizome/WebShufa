<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  text: {
    type: String,
    default: '印'
  },
  initialX: {
    type: Number,
    default: 50
  },
  initialY: {
    type: Number,
    default: 50
  }
});

const x = ref(props.initialX);
const y = ref(props.initialY);
const isDragging = ref(false);
const dragOffset = ref({ x: 0, y: 0 });

const startDrag = (e) => {
  isDragging.value = true;
  dragOffset.value = {
    x: e.clientX - x.value,
    y: e.clientY - y.value
  };
  window.addEventListener('pointermove', onDrag);
  window.addEventListener('pointerup', stopDrag);
};

const onDrag = (e) => {
  if (!isDragging.value) return;
  // Simple boundary check could be added here
  x.value = e.clientX - dragOffset.value.x;
  y.value = e.clientY - dragOffset.value.y;
};

const stopDrag = () => {
  isDragging.value = false;
  window.removeEventListener('pointermove', onDrag);
  window.removeEventListener('pointerup', stopDrag);
};
</script>

<template>
  <div 
    class="seal" 
    :style="{ transform: `translate(${x}px, ${y}px)` }"
    @pointerdown="startDrag"
  >
    <div class="seal-inner">
      {{ text }}
    </div>
  </div>
</template>

<style scoped>
.seal {
  position: absolute;
  top: 0;
  left: 0;
  width: 60px;
  height: 60px;
  cursor: grab;
  z-index: 100;
  user-select: none;
  touch-action: none;
}

.seal:active {
  cursor: grabbing;
}

.seal-inner {
  width: 100%;
  height: 100%;
  background-color: #8b0000; /* Cinnabar Red */
  color: white;
  border: 4px double #ffcccc; /* Double border for seal look */
  border-radius: 4px; /* Slight rounded corners -> actually seals are often sharp or slightly worn */
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Ma Shan Zheng', 'Courier New', serif; /* Use the calligraphy font */
  font-size: 24px;
  writing-mode: vertical-rl; /* Traditional vertical layout */
  text-orientation: upright;
  box-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  opacity: 0.9; /* Slight transparency like ink */
}
</style>
