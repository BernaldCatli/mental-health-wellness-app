<template>
  <div class="breath-page">
    <div class="header-section">
      <button class="close-btn" @click="$emit('changePage', 'home')">✕</button>
      <h2 class="mode-title">Deep Calm</h2>
    </div>

    <div class="visualizer-container">
      <div class="halo-ring ring-1" :class="{ 'inhale': isActive }"></div>
      <div class="halo-ring ring-2" :class="{ 'inhale': isActive }"></div>
      
      <div class="breathing-orb" :class="{ 'inhale': isActive }">
        <div class="orb-content">
          <span class="instruction-text">
            {{ isActive ? (isExhaling ? 'Exhale' : 'Inhale') : 'Ready?' }}
          </span>
        </div>
      </div>
    </div>

    <div class="control-panel">
      <div class="timer-card">
        <span class="timer-value">04:00</span>
        <p class="timer-label">Session Duration</p>
      </div>

      <button @click="toggleBreathing" :class="['action-btn', { 'active': isActive }]">
        {{ isActive ? 'End Session' : 'Begin Breathing' }}
      </button>
      
      <p class="helper-text">Focus on the center and follow the rhythm.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const isActive = ref(false)
const isExhaling = ref(false)
let breathInterval = null

const toggleBreathing = () => {
  isActive.value = !isActive.value
  if (isActive.value) {
    startRhythm()
  } else {
    clearInterval(breathInterval)
  }
}

const startRhythm = () => {
  isExhaling.value = false
  breathInterval = setInterval(() => {
    isExhaling.value = !isExhaling.value
  }, 4000) // Changes every 4 seconds
}
</script>

<style scoped>
/* Background Gradient Mesh */
.breath-page {
  min-height: 85vh;
  background: radial-gradient(circle at 0% 0%, #fdf2f8 0%, #f8fafc 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  overflow: hidden;
}

.header-section { width: 100%; display: flex; align-items: center; justify-content: center; position: relative; margin-bottom: 40px; }
.close-btn { position: absolute; left: 0; background: #f1f5f9; border: none; width: 40px; height: 40px; border-radius: 50%; cursor: pointer; color: #64748b; }
.mode-title { font-size: 18px; font-weight: 700; color: #1e293b; }

/* The Visualizer */
.visualizer-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 100%;
}

.breathing-orb {
  width: 140px;
  height: 140px;
  background: linear-gradient(135deg, #334155 0%, #1e293b 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 20px 40px rgba(30, 41, 59, 0.3);
  z-index: 5;
  transition: transform 4s ease-in-out;
}

.orb-content { color: white; font-weight: 700; font-size: 18px; letter-spacing: 1px; }

/* Halo Effects */
.halo-ring {
  position: absolute;
  border-radius: 50%;
  transition: transform 4s ease-in-out, opacity 4s ease-in-out;
  opacity: 0;
}

.ring-1 { width: 160px; height: 160px; background: rgba(20, 184, 166, 0.15); border: 1px solid rgba(20, 184, 166, 0.2); }
.ring-2 { width: 180px; height: 180px; background: rgba(14, 165, 233, 0.1); border: 1px solid rgba(14, 165, 233, 0.2); }

/* Animation States */
.breathing-orb.inhale { transform: scale(1.8); }
.halo-ring.inhale { opacity: 1; transform: scale(2.2); }

/* Bottom Control Panel */
.control-panel {
  width: 100%;
  max-width: 400px;
  background: white;
  padding: 30px;
  border-radius: 40px;
  box-shadow: 0 -10px 40px rgba(0,0,0,0.02);
  text-align: center;
}

.timer-card { margin-bottom: 25px; }
.timer-value { font-size: 32px; font-weight: 800; color: #1e293b; }
.timer-label { font-size: 13px; color: #94a3b8; margin: 0; }

.action-btn {
  width: 100%;
  padding: 20px;
  border: none;
  border-radius: 20px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  background: #f1f5f9;
  color: #1e293b;
}

.action-btn.active {
  background: #f43f5e;
  color: white;
  box-shadow: 0 10px 25px rgba(244, 63, 94, 0.3);
}

.helper-text { margin-top: 20px; font-size: 13px; color: #cbd5e1; }
</style>