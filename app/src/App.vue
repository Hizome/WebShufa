<script setup>
import { ref } from 'vue';
import CalligraphyBoard from './components/CalligraphyBoard.vue';
import Toolbar from './components/Toolbar.vue';

const inputText = ref('永');
const brushSize = ref(16);
const brushColor = ref('#1a1a1a');
const gridType = ref('mizige');
const canUndo = ref(false);
const sealText = ref('李白');
const showSeal = ref(false);

const boardRef = ref(null);

const handleClear = () => {
  boardRef.value?.clear();
};

const handleUndo = () => {
  boardRef.value?.undo();
};

const handleExport = () => {
  boardRef.value?.exportImage();
};
</script>

<template>
  <div class="app-container">
    <Toolbar 
      v-model:brushSize="brushSize"
      v-model:brushColor="brushColor"
      v-model:gridType="gridType"
      v-model:sealText="sealText"
      v-model:showSeal="showSeal"
      :canUndo="canUndo"
      @clear="handleClear"
      @undo="handleUndo"
      @export="handleExport"
    />

    <h1>云墨 (WebCalligraphy)</h1>
    
    <div class="controls">
      <label>临摹文字：</label>
      <input v-model="inputText" type="text" maxlength="4" placeholder="请输入文字" />
    </div>

    <CalligraphyBoard 
      ref="boardRef"
      :text="inputText"
      :brushSize="brushSize"
      :brushColor="brushColor"
      :gridType="gridType"
      :sealText="sealText"
      :showSeal="showSeal"
      @update:canUndo="canUndo = $event"
    />
  </div>
</template>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  width: 100%;
}

h1 {
  margin-bottom: 20px;
  font-family: 'Courier New', Courier, monospace;
  color: #333;
}

.controls {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
  align-items: center;
}

input {
  padding: 8px;
  font-size: 1.2em;
  border: 1px solid #ccc;
  border-radius: 4px;
}
</style>
