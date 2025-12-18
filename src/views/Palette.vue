<script setup>
import { ref, onMounted } from "vue";

const savedPalettes = ref([]);
const showExportOptions = ref(false);

const loadfromlocalstorage = () => {
  const saved = localStorage.getItem("colorPalettes");

  if (!saved) {
    savedPalettes.value = [];
    return;
  }

  try {
    const parsed = JSON.parse(saved);

    if (Array.isArray(parsed)) {
      savedPalettes.value = parsed;
    } else {
      savedPalettes.value = [];
    }
  } catch (e) {
    console.error("Ошибка чтения localStorage:", e);
    savedPalettes.value = [];
  }
};

// загружаем при монтировании компонента
onMounted(() => {
  loadfromlocalstorage();
});
</script>


<template>
  <div
      class="color-card"
      v-if="savedPalettes.length > 0"
  >
    <div
        style="
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
    "
    >
      <h3 style="margin: 0">
        Сохраненные палитры
      </h3>

      <button
          @click="showExportOptions = !showExportOptions"
          class="export-options-btn"
      >
        Экспорт
      </button>
    </div>

    <div
        v-if="showExportOptions"
        class="export-options"
    >
      <button
          @click="exportAllPalettes"
          class="export-btn"
      >
        Экспорт всех
      </button>

      <label class="import-btn">
        Скачать
        <input
            type="file"
            @change="importPalettes"
            accept=".json"
            hidden
        >
      </label>

      <button
          @click="copyAllPalettes"
          class="copy-btn"
      >
        Копировать все
      </button>
    </div>

    <div class="saved-palettes">
      <div
          v-for="(palette, index) in savedPalettes"
          :key="index"
          class="palette-item"
          @click="loadPalette(palette)"
      >
        <div class="palette-colors">
          <div
              v-for="(color, colorIndex) in palette.colors"
              :key="colorIndex"
              class="palette-color"
              :style="{ backgroundColor: color }"
              :title="color"
          ></div>
        </div>

        <div class="palette-info">
          <span>{{ palette.name }}</span>

          <div class="palette-actions-small">
            <button
                @click.stop="copyPaletteColors(palette)"
                class="copy-palette-btn"
                title="Копировать цвета"
            >
              🗒️
            </button>

            <button
                @click.stop="deletePalette(index)"
                class="delete-btn"
                title="Удалить"
            >
              ×
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.grid {
  padding-top: 8px;
  display: grid;
  gap: 5px;
  grid-template-columns: repeat(3, 1fr);
  justify-items: center;
}

body {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  background-color: #171717;
  color: #fff;
  line-height: 1.6;
  padding: 50px;
}

#app {
  display: flex;
  flex-direction: column;
  position: relative;
}

.notifications-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 350px;
  transition: all 0.3s ease;
}

.notification {
  background: #262626;
  border-radius: 10px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  animation: slideIn 0.3s ease;
  border-left: 4px solid #4CAF50;
  position: relative;
}

.notification.success {
  border-left-color: #4CAF50;
}

.notification.error {
  border-left-color: #f44336;
}

.notification.info {
  border-left-color: #2196F3;
}

.notification-content {
  display: flex;
  align-items: flex-start;
  padding: 15px;
  gap: 12px;
}

.notification-icon {
  font-size: 20px;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
}

.notification.success .notification-icon {
  color: #4CAF50;
}

.notification.error .notification-icon {
  color: #f44336;
}

.notification.info .notification-icon {
  color: #2196F3;
}

.notification-text {
  flex: 1;
  min-width: 0;
}

.notification-title {
  font-weight: 600;
  font-size: 0.95em;
  margin-bottom: 3px;
  color: #fff;
}

.notification-message {
  font-size: 0.85em;
  color: #aaa;
  line-height: 1.4;
}

.notification-close {
  background: none;
  border: none;
  color: #888;
  font-size: 20px;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.2s;
  flex-shrink: 0;
}

.notification-close:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.notification-progress {
  height: 3px;
  background: rgba(76, 175, 80, 0.7);
  transition: width 0.05s linear;
}

.notification.error .notification-progress {
  background: rgba(244, 67, 54, 0.7);
}

.notification.info .notification-progress {
  background: rgba(33, 150, 243, 0.7);
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes slideOut {
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
}

.color-card {
  width: 450px;
  background: #262626;
  display: block;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  padding: 15px;
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.card-header h3 {
  margin: 0;
  font-size: 1.2em;
}

.palette-actions {
  display: flex;
  gap: 10px;
  align-items: center;
}

.palette-input {
  padding: 8px 12px;
  border: 1px solid #444;
  border-radius: 6px;
  background: #333;
  color: white;
  font-size: 0.9em;
  width: 150px;
  transition: border-color 0.3s;
}

.palette-input:focus {
  outline: none;
  border-color: #666;
}

.save-btn {
  padding: 8px 16px;
  background: #4CAF50;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9em;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 5px;
}

.save-btn:hover {
  background: #45a049;
  transform: translateY(-1px);
}

.generate-btn{
  padding: 8px 16px;
  background: #4cafa3;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9em;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 5px;
}

.export-options-btn {
  padding: 6px 12px;
  background: #2196F3;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85em;
  transition: all 0.3s;
}

.export-options-btn:hover {
  background: #1976D2;
}

.export-options {
  display: flex;
  gap: 8px;
  margin-bottom: 15px;
  padding: 10px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
}

.export-btn, .import-btn, .copy-btn {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85em;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 5px;
}

.export-btn {
  background: #4CAF50;
  color: white;
}

.import-btn {
  background: #FF9800;
  color: white;
  cursor: pointer;
}

.copy-btn {
  background: #9C27B0;
  color: white;
}

.export-btn:hover, .import-btn:hover, .copy-btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.card-color-bg {
  display: flex;
  width: 100%;
  height: 150px;
  box-sizing: border-box;
  border-radius: 15px;
  align-content: center;
  align-items: center;
  justify-content: center;
}

.card-label {
  width: 60%;
  background: rgba(38, 38, 38, 0.9);
  display: flex;
  gap: 30px;
  padding: 10px;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(5px);
}

.card-label p {
  margin: 0;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.color-picker {
  border-radius: 50%;
  background: transparent;
  border: none;
  cursor: pointer;
  height: 40px;
  width: 40px;
  padding: 0;
  vertical-align: middle;
  transition: transform 0.3s;
}

.color-picker:hover {
  transform: scale(1.1);
}

.shades {
  margin-top: 15px;
  display: flex;
  gap: 5px;
  justify-content: center;
  flex-wrap: wrap;
}

/* Стили для сохраненных палитр */
.saved-palettes {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 300px;
  overflow-y: auto;
  padding-right: 5px;
}


.saved-palettes::-webkit-scrollbar {
  width: 5px;
}

.saved-palettes::-webkit-scrollbar-track {
  background: #333;
  border-radius: 3px;
}

.saved-palettes::-webkit-scrollbar-thumb {
  background: #666;
  border-radius: 3px;
}

.palette-item {
  background: #333;
  border-radius: 8px;
  padding: 12px;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid transparent;
}

.palette-item:hover {
  background: #3a3a3a;
  border-color: #444;
  transform: translateY(-2px);
}

.palette-colors {
  display: flex;
  gap: 3px;
  margin-bottom: 10px;
  height: 25px;
}

.palette-color {
  flex: 1;
  border-radius: 3px;
  min-width: 0;
  transition: transform 0.2s;
}

.palette-color:hover {
  transform: scale(1.05);
  z-index: 1;
  position: relative;
}

.palette-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9em;
}

.palette-actions-small {
  display: flex;
  gap: 5px;
}

.copy-palette-btn {
  background: #2196F3;
  color: white;
  border: none;
  border-radius: 4px;
  width: 24px;
  height: 24px;
  cursor: pointer;
  font-size: 0.9em;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s;
}

.copy-palette-btn:hover {
  background: #1976D2;
}

.delete-btn {
  background: #ff4444;
  color: white;
  border: none;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  cursor: pointer;
  font-size: 1.2em;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s;
}

.delete-btn:hover {
  background: #ff0000;
}

@media (max-width: 768px) {
  .main-content {
    grid-template-columns: 1fr;
  }

  .color-card {
    width: 100%;
  }

  .palette-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .palette-input {
    width: 100%;
  }

  .notifications-container {
    left: 20px;
    right: 20px;
    max-width: none;
  }
}
</style>