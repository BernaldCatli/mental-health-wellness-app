<template>
  <div class="wellness-page">
    <header class="wellness-header">
      <h1 class="gradient-text">Wellness Hub</h1>
      <p class="subtitle">Track your physical and mental vitals</p>
    </header>

    <div class="vitals-grid">
      <div class="vital-card purple-glow">
        <div class="vital-header">
          <span class="icon-circle purple">💧</span>
          <span class="vital-title">Hydration</span>
        </div>
        <div class="vital-value">1.8 <span class="unit">Liters</span></div>
        <div class="progress-bar"><div class="fill purple" style="width: 70%"></div></div>
      </div>

      <div class="vital-card orange-glow">
        <div class="vital-header">
          <span class="icon-circle orange">⚡</span>
          <span class="vital-title">Energy</span>
        </div>
        <div class="vital-value">85<span class="unit">%</span></div>
        <div class="progress-bar"><div class="fill orange" style="width: 85%"></div></div>
      </div>
    </div>

    <div class="mood-section">
      <h3>Daily Mood Check</h3>
      <div class="mood-selector">
        <button v-for="m in moods" :key="m.label" 
          @click="selectedMood = m.label"
          :class="['mood-btn', { active: selectedMood === m.label }]">
          <span class="emoji">{{ m.emoji }}</span>
          <span class="label">{{ m.label }}</span>
        </button>
      </div>
    </div>

    <div class="goals-card shadow-premium">
      <div class="goals-header">
        <h3>Today's Goals</h3>
        <span class="badge">2 of 3 Done</span>
      </div>
      
      <div class="goal-item done">
        <div class="check">✓</div>
        <div class="goal-info">
          <h4>10-minute Meditation</h4>
          <p>Completed at 8:00 AM</p>
        </div>
      </div>

      <div class="goal-item">
        <div class="check circle"></div>
        <div class="goal-info">
          <h4>No Screen Time Before Bed</h4>
          <p>Upcoming task</p>
        </div>
      </div>
    </div>

    <button class="add-metric-btn">
      <span class="plus">+</span> Log New Data
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const selectedMood = ref('Happy')
const moods = [
  { label: 'Great', emoji: '🤩' },
  { label: 'Happy', emoji: '😊' },
  { label: 'Neutral', emoji: '😐' },
  { label: 'Tired', emoji: '🥱' },
  { label: 'Sad', emoji: '😔' }
]
</script>

<style scoped>
.wellness-page { padding: 25px; animation: fadeIn 0.5s ease; background: #fff; }

.gradient-text { 
  font-size: 32px; font-weight: 800; 
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
}
.subtitle { color: #94a3b8; font-size: 14px; margin-bottom: 30px; }

/* Vitals Grid */
.vitals-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 30px; }
.vital-card { 
  background: white; border: 1px solid #f1f5f9; padding: 20px; border-radius: 28px;
  transition: transform 0.3s ease;
}
.vital-card:hover { transform: translateY(-5px); }

.purple-glow { box-shadow: 0 10px 20px rgba(99, 102, 241, 0.08); }
.orange-glow { box-shadow: 0 10px 20px rgba(245, 158, 11, 0.08); }

.icon-circle { width: 36px; height: 36px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 18px; }
.purple { background: #eef2ff; color: #6366f1; }
.orange { background: #fff7ed; color: #f59e0b; }

.vital-title { font-size: 13px; font-weight: 700; color: #64748b; margin-left: 10px; }
.vital-value { font-size: 24px; font-weight: 800; color: #1e293b; margin: 15px 0 10px 0; }
.unit { font-size: 12px; color: #94a3b8; font-weight: 400; }

.progress-bar { height: 6px; background: #f1f5f9; border-radius: 10px; overflow: hidden; }
.fill { height: 100%; border-radius: 10px; }
.fill.purple { background: #6366f1; }
.fill.orange { background: #f59e0b; }

/* Mood Selector */
.mood-section h3 { font-size: 18px; color: #1e293b; margin-bottom: 15px; }
.mood-selector { display: flex; justify-content: space-between; background: #f8fafc; padding: 15px; border-radius: 24px; margin-bottom: 30px; }
.mood-btn { background: transparent; border: none; display: flex; flex-direction: column; align-items: center; cursor: pointer; transition: 0.3s; }
.mood-btn .emoji { font-size: 24px; margin-bottom: 5px; filter: grayscale(100%); opacity: 0.5; }
.mood-btn.active .emoji { filter: grayscale(0); opacity: 1; transform: scale(1.2); }
.mood-btn .label { font-size: 10px; font-weight: 700; color: #94a3b8; }
.mood-btn.active .label { color: #6366f1; }

/* Goals Card */
.goals-card { background: white; border-radius: 30px; padding: 25px; border: 1px solid #f1f5f9; margin-bottom: 30px; }
.goals-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.badge { background: #dcfce7; color: #166534; font-size: 11px; font-weight: 700; padding: 5px 12px; border-radius: 20px; }

.goal-item { display: flex; align-items: center; gap: 15px; padding: 12px 0; border-bottom: 1px solid #f8fafc; }
.goal-item.done .check { background: #22c55e; color: white; border: none; }
.check { width: 22px; height: 22px; border: 2px solid #e2e8f0; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; }
.goal-info h4 { font-size: 14px; margin: 0; color: #334155; }
.goal-info p { font-size: 11px; margin: 2px 0 0 0; color: #94a3b8; }

/* Add Metric Button */
.add-metric-btn {
  width: 100%; padding: 18px; border-radius: 20px; border: none;
  background: #334155; color: white; font-weight: 700; font-size: 15px;
  box-shadow: 0 10px 25px rgba(51, 65, 85, 0.2); cursor: pointer;
  display: flex; align-items: center; justify-content: center; gap: 10px;
}

@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
</style>