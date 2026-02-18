<script setup>
defineProps({
  brushSize: Number,
  brushColor: String,
  gridType: String,
  canUndo: Boolean,
  sealText: String,
  showSeal: Boolean
});

defineEmits([
  'update:brushSize',
  'update:brushColor',
  'update:gridType',
  'update:sealText',
  'update:showSeal',
  'clear',
  'undo',
  'export'
]);

const colors = ['#1a1a1a', '#8b0000', '#1e3a8a', '#065f46']; // Black, Red, Blue, Green
</script>

<template>
  <div class="toolbar">
    <div class="tool-group">
      <label>笔刷大小</label>
      <input 
        type="range" 
        :value="brushSize" 
        @input="$emit('update:brushSize', +$event.target.value)" 
        min="5" 
        max="100" 
      />
      <span>{{ brushSize }}</span>
    </div>

    <div class="tool-group">
      <label>墨色</label>
      <div class="color-picker">
        <button
          v-for="color in colors"
          :key="color"
          class="color-btn"
          :style="{ backgroundColor: color }"
          :class="{ active: brushColor === color }"
          @click="$emit('update:brushColor', color)"
        ></button>
      </div>
    </div>

    <div class="tool-group">
      <label>格线</label>
      <select :value="gridType" @change="$emit('update:gridType', $event.target.value)">
        <option value="none">无</option>
        <option value="mizige">米字格</option>
        <option value="tianzige">田字格</option>
      </select>
    </div>

    <div class="tool-group">
      <label>印章</label>
      <div class="seal-controls">
        <input 
          type="text" 
          :value="sealText"
          @input="$emit('update:sealText', $event.target.value)"
          maxlength="4"
          placeholder="姓名"
          class="seal-input"
        />
        <button 
          @click="$emit('update:showSeal', !showSeal)"
          :class="{ active: showSeal }"
        >
          {{ showSeal ? '隐藏' : '显示' }}
        </button>
      </div>
    </div>

    <div class="tool-group actions">
      <button @click="$emit('undo')" :disabled="!canUndo">撤销</button>
      <button @click="$emit('clear')">清空</button>
      <button @click="$emit('export')" class="primary">保存作品</button>
    </div>
  </div>
</template>

<style scoped>
.toolbar {
  position: fixed;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  gap: 20px;
  z-index: 100;
  width: 200px;
}

.tool-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

label {
  font-size: 0.9em;
  color: #666;
  font-weight: bold;
}

.color-picker {
  display: flex;
  gap: 8px;
}

.color-btn {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
  padding: 0;
}

.color-btn.active {
  border-color: #666;
  transform: scale(1.1);
}

.actions {
  margin-top: 10px;
  border-top: 1px solid #eee;
  padding-top: 20px;
}

button {
  padding: 8px 16px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

button:hover:not(:disabled) {
  background: #f5f5f5;
  border-color: #ccc;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

button.primary {
  background: #8b0000;
  color: white;
  border-color: #8b0000;
}

button.primary:hover {
  background: #a00000;
}

select {
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ddd;
}

.seal-controls {
  display: flex;
  gap: 8px;
}

.seal-input {
  width: 60px;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 6px;
  text-align: center;
}

.seal-controls button.active {
  background: #ffecec;
  border-color: #8b0000;
  color: #8b0000;
}
</style>
