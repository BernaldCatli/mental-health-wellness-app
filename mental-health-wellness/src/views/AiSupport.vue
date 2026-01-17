<script setup>
import { ref, nextTick } from 'vue'
import { getAiMessage } from '../services/aiService.js'
import { fallbackMessages } from '../services/fallbackMessages.js'

// --- State Management ---
const mood = ref("")
const loading = ref(false)
const chatWindow = ref(null)
const isOnlineMode = ref(true)
const lastError = ref(false)

const history = ref([
  {
    role: 'bot',
    text: "Kumusta? Ako ang iyong Wellness Guide. Nandito ako para makinig. Ano ang nararamdaman mo ngayon?",
    reactions: []
  }
])

const categories = [
  { label: 'Stressed', emoji: '😫', prompt: 'Sobrang stressed ako at pagod na.' },
  { label: 'Anxious', emoji: '😰', prompt: 'Kinakabahan ako at hindi ako mapakali.' },
  { label: 'Malungkot', emoji: '😢', prompt: 'Medyo malungkot ako ngayon.' },
  { label: 'Pagod', emoji: '😴', prompt: 'Wala akong energy at sobrang pagod.' }
]

// --- Logic ---
const scrollToBottom = async () => {
  await nextTick()
  if (chatWindow.value) {
    chatWindow.value.scrollTo({
      top: chatWindow.value.scrollHeight,
      behavior: 'smooth'
    })
  }
}

const addReaction = (index, emoji) => {
  if (!history.value[index].reactions) history.value[index].reactions = []
  if (!history.value[index].reactions.includes(emoji)) {
    history.value[index].reactions.push(emoji)
  }
}

const askAI = async (retryText = null) => {
  const textToSend = retryText || mood.value.trim()
  if (textToSend.length < 2) return

  if (!retryText) {
    history.value.push({ role: 'user', text: textToSend })
    mood.value = ""
  }
 
  loading.value = true
  lastError.value = false
  await scrollToBottom()

  let response;
  if (isOnlineMode.value) {
    try {
      const tagalogPrompt = `User feels: "${textToSend}". Respond in Tagalog. Be supportive, concise, and calm.`
      response = await getAiMessage(tagalogPrompt)
    } catch (e) {
      lastError.value = true
      response = "Pasensya na, tila may problema sa koneksyon. Maaari mong subukan ulit o lumipat sa Offline Mode."
    }
  } else {
    response = fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)]
  }

  history.value.push({ role: 'bot', text: response, reactions: [] })
  loading.value = false
  await scrollToBottom()
}
</script>

<template>
  <div class="ai-page">
    <div class="chat-card shadow-gray">
      <header class="header">
        <div class="header-main">
          <div class="bot-profile">
            <div class="bot-avatar">🤖</div>
            <div class="bot-status">
              <h2>Wellness Guide</h2>
              <span :class="['status-badge', { 'offline': !isOnlineMode }]">
                {{ isOnlineMode ? 'Online Support' : 'Offline Mode' }}
              </span>
            </div>
          </div>
          <div class="mode-toggle">
            <span class="toggle-label">AI</span>
            <label class="switch">
              <input type="checkbox" v-model="isOnlineMode">
              <span class="slider"></span>
            </label>
          </div>
        </div>
      </header>

      <div class="chat-window" ref="chatWindow">
        <div v-for="(msg, index) in history" :key="index" :class="['msg-wrapper', msg.role]">
          <div class="bubble">
            {{ msg.text }}
            <div v-if="msg.reactions && msg.reactions.length" class="reaction-row">
              <span v-for="r in msg.reactions" :key="r" class="reaction-tag">{{ r }}</span>
            </div>
          </div>
          
          <div v-if="msg.role === 'bot' && index > 0" class="bot-actions">
            <button @click="addReaction(index, '❤️')">❤️</button>
            <button @click="addReaction(index, '👍')">👍</button>
            <button @click="addReaction(index, '🙏')">🙏</button>
          </div>
        </div>

        <div v-if="loading" class="msg-wrapper bot">
          <div class="bubble typing">
            <span class="dot"></span><span class="dot"></span><span class="dot"></span>
          </div>
        </div>

        <button v-if="lastError" @click="askAI(history[history.length-2].text)" class="retry-btn">
          🔄 Subukan Ulit
        </button>
      </div>

      <footer class="footer">
        <div class="chips-scroll">
          <button v-for="c in categories" :key="c.label" @click="mood = c.prompt" class="mood-chip">
            {{ c.emoji }} {{ c.label }}
          </button>
        </div>
        
        <form @submit.prevent="askAI()" class="input-container">
          <input 
            v-model="mood" 
            placeholder="Kumusta ka..." 
            :disabled="loading"
          />
          <button type="submit" class="send-btn" :disabled="loading || mood.length < 2">
            <svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M2,21L23,12L2,3V10L17,12L2,14V21Z" /></svg>
          </button>
        </form>
      </footer>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');

/* Main Background - Clean Neutral Gray */
.ai-page {
  font-family: 'Inter', sans-serif;
  min-height: 100vh;
  background: radial-gradient(circle at top left, #f1f5f9, #cbd5e1);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

/* Chat Container - Glassmorphism Slate */
.chat-card {
  width: 100%;
  max-width: 450px;
  height: 85vh;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(203, 213, 225, 0.5);
  border-radius: 28px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0,0,0,0.06);
}

/* Header - Solid White Gray */
.header {
  padding: 20px;
  background: white;
  border-bottom: 1px solid #e2e8f0;
}

.header-main {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.bot-profile {
  display: flex;
  align-items: center;
  gap: 12px;
}

.bot-avatar {
  width: 44px;
  height: 44px;
  background: #f8fafc;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  border: 1px solid #e2e8f0;
}

.bot-status h2 {
  font-size: 15px;
  font-weight: 600;
  margin: 0;
  color: #1e293b;
}

/* Status Badges - Neutral Slate */
.status-badge {
  font-size: 11px;
  color: #64748b;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 4px;
}

.status-badge::before {
  content: '';
  width: 6px;
  height: 6px;
  background: #94a3b8;
  border-radius: 50%;
}

/* Chat Window */
.chat-window {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: rgba(248, 250, 252, 0.5);
}

.msg-wrapper {
  display: flex;
  flex-direction: column;
  max-width: 85%;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.msg-wrapper.user { align-self: flex-end; }
.msg-wrapper.bot { align-self: flex-start; }

.bubble {
  padding: 12px 16px;
  font-size: 14px;
  line-height: 1.5;
  border-radius: 18px;
}

/* User Bubble - Deep Charcoal */
.user .bubble {
  background: #334155;
  color: white;
  border-bottom-right-radius: 4px;
  box-shadow: 0 4px 10px rgba(51, 65, 85, 0.2);
}

/* Bot Bubble - Pure White/Gray Border */
.bot .bubble {
  background: white;
  color: #334155;
  border-bottom-left-radius: 4px;
  border: 1px solid #e2e8f0;
}

.bot-actions {
  display: flex;
  gap: 6px;
  margin-top: 6px;
}

.bot-actions button {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 2px 8px;
  font-size: 12px;
  cursor: pointer;
}

/* Gray Footer & Input */
.footer {
  background: white;
  padding: 16px 20px 25px 20px;
  border-top: 1px solid #e2e8f0;
}

.mood-chip {
  white-space: nowrap;
  padding: 8px 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 500;
  color: #475569;
  cursor: pointer;
  transition: all 0.2s;
}

.mood-chip:hover { background: #f1f5f9; border-color: #cbd5e1; }

.input-container {
  display: flex;
  gap: 10px;
  background: #f1f5f9;
  padding: 6px;
  border-radius: 18px;
  border: 1px solid #e2e8f0;
}

input {
  flex: 1;
  background: transparent;
  border: none;
  padding: 8px 12px;
  font-size: 14px;
  outline: none;
  color: #1e293b;
}

/* Send Button - Slate Gray */
.send-btn {
  background: #475569;
  color: white;
  border: none;
  width: 38px;
  height: 38px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.3s;
}

.send-btn:hover:not(:disabled) { background: #1e293b; }
.send-btn:disabled { opacity: 0.5; }

/* Typing Dots Gray */
.typing { display: flex; gap: 4px; padding: 15px 20px !important; }
.dot { width: 6px; height: 6px; background: #94a3b8; border-radius: 50%; animation: blink 1.4s infinite; }

@keyframes blink { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }

/* Switch Toggle - Gray */
input:checked + .slider { background-color: #64748b; }
</style>