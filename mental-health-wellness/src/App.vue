<template>
  <div class="app-shell">
    <header class="top-bar">
      <div class="header-container">
        <div class="header-top">
          <div class="brand">
            <h1 class="logo">Vitality<span class="accent">.</span></h1>
            <p class="tagline">Mindful living</p>
          </div>
          
          <div class="profile-section">
            <div class="avatar-ring">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
            </div>
            <div class="status-dot"></div>
          </div>
        </div>

        <nav class="pill-nav">
          <div class="nav-track">
            <button 
              v-for="tab in tabs" 
              :key="tab.name"
              @click="setTab(tab.name)"
              :class="['nav-item', { active: currentTab === tab.name }, tab.colorClass]"
            >
              <span class="nav-emoji">{{ tab.icon }}</span>
              <span class="nav-label">{{ tab.name }}</span>
            </button>
          </div>
        </nav>
      </div>
    </header>

    <main class="page-body">
      <transition name="view-slide" mode="out-in">
        <component :is="activeComponent" @changePage="setTab" />
      </transition>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Import paths pointing to your 'views' folder
import Home from './views/home.vue'       
import Wellness from './views/Wellness.vue'
import Breath from './views/Breathing.vue'
import Support from './views/AiSupport.vue' 

const currentTab = ref('Home')

const tabs = [
  { name: 'Home', icon: '🏠', colorClass: 'home-pill' },
  { name: 'Wellness', icon: '📊', colorClass: 'well-pill' },
  { name: 'Breath', icon: '🫁', colorClass: 'breath-pill' },
  { name: 'Support', icon: '🤖', colorClass: 'chat-pill' }
]

const activeComponent = computed(() => {
  if (currentTab.value === 'Home') return Home
  if (currentTab.value === 'Wellness') return Wellness
  if (currentTab.value === 'Breath') return Breath
  if (currentTab.value === 'Support') return Support
  return Home
})

const setTab = (tabName) => {
  currentTab.value = tabName
}
</script>

<style scoped>
/* GLOBAL ALIGNMENT */
.app-shell {
  min-height: 100vh;
  background: #fdfdfd;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: 'Plus Jakarta Sans', sans-serif;
}

/* HEADER & TOP BAR */
.top-bar {
  position: fixed;
  top: 0; left: 0; right: 0;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(25px);
  z-index: 2000;
  padding: 12px 0 16px 0;
  border-bottom: 1px solid rgba(241, 245, 249, 1);
  display: flex;
  justify-content: center;
}

.header-container {
  width: 100%;
  max-width: 480px; /* Aligns to standard mobile width */
  padding: 0 20px;
}

.header-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 18px;
}

.logo { font-size: 26px; font-weight: 800; color: #1e293b; margin: 0; letter-spacing: -1.2px; line-height: 1; }
.logo .accent { color: #f43f5e; }
.tagline { font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin: 4px 0 0 0; letter-spacing: 1px; }

/* PILL NAVIGATION */
.nav-track {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  scrollbar-width: none;
  padding: 2px 0;
}
.nav-track::-webkit-scrollbar { display: none; }

.nav-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 50px;
  border: none;
  background: #f1f5f9;
  color: #64748b;
  font-weight: 700;
  font-size: 13px;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.nav-item.active {
  color: white;
  transform: translateY(-2px);
}

/* Lively Colors */
.home-pill.active { background: #1e293b; box-shadow: 0 8px 15px rgba(30, 41, 59, 0.2); }
.well-pill.active { background: #6366f1; box-shadow: 0 8px 15px rgba(99, 102, 241, 0.2); }
.breath-pill.active { background: #0d9488; box-shadow: 0 8px 15px rgba(13, 148, 136, 0.2); }
.chat-pill.active { background: #f43f5e; box-shadow: 0 8px 15px rgba(244, 63, 94, 0.2); }

/* MAIN CONTENT OFFSET */
.page-body {
  margin-top: 170px; /* Offset to clear the fixed header */
  width: 100%;
  max-width: 480px;
  padding: 0 20px 40px;
  box-sizing: border-box;
}

/* PROFILE DESIGN */
.profile-section { position: relative; }
.avatar-ring {
  width: 42px; height: 42px;
  padding: 2px;
  background: linear-gradient(135deg, #f43f5e, #fb923c);
  border-radius: 14px;
}
.avatar-ring img { width: 100%; height: 100%; border-radius: 12px; background: #fff; }
.status-dot {
  position: absolute; bottom: -2px; right: -2px;
  width: 11px; height: 11px;
  background: #10b981; border: 2px solid white; border-radius: 50%;
}

/* TRANSITIONS */
.view-slide-enter-active, .view-slide-leave-active { transition: all 0.3s ease; }
.view-slide-enter-from { opacity: 0; transform: translateY(10px); }
.view-slide-leave-to { opacity: 0; transform: translateY(-10px); }
</style>