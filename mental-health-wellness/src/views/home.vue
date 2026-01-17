<template>
  <div class="home-container">
    <div class="welcome-card">
      <div class="mesh-bg"></div>
      <div class="welcome-content">
        <h2>Welcome back<span class="dot">.</span></h2>
        <p>Your mental health matters today.</p>
      </div>
    </div>

    <div class="action-grid">
      <div class="action-card well-card" @click="$emit('changePage', 'Wellness')">
        <div class="card-icon">📊</div>
        <div class="card-info">
          <h3>Wellness Hub</h3>
          <p>Track your daily vitals</p>
        </div>
        <div class="card-arrow">→</div>
      </div>

      <div class="action-card breath-card" @click="$emit('changePage', 'Breath')">
        <div class="card-icon">🫁</div>
        <div class="card-info">
          <h3>Deep Breath</h3>
          <p>Instant stress relief</p>
        </div>
        <div class="card-arrow">→</div>
      </div>

      <div class="action-card chat-card" @click="$emit('changePage', 'Support')">
        <div class="card-icon">🤖</div>
        <div class="card-info">
          <h3>AI Support</h3>
          <p>Chat with your guide</p>
        </div>
        <div class="card-arrow">→</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-container { animation: fadeIn 0.8s ease; }

/* MESH GRADIENT BOX */
.welcome-card {
  position: relative;
  border-radius: 30px;
  overflow: hidden;
  padding: 40px 25px;
  margin-bottom: 30px;
  background: #1e293b;
  color: white;
}

.mesh-bg {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: radial-gradient(at 0% 0%, #f43f5e 0px, transparent 50%),
              radial-gradient(at 100% 100%, #fb923c 0px, transparent 50%);
  opacity: 0.4;
}

.welcome-content { position: relative; z-index: 1; }
.welcome-content h2 { font-size: 28px; font-weight: 800; margin: 0; }
.welcome-content .dot { color: #fb923c; }
.welcome-content p { font-size: 14px; opacity: 0.8; margin: 8px 0 0; }

/* ACTION CARDS */
.action-grid { display: flex; flex-direction: column; gap: 16px; }

.action-card {
  display: flex;
  align-items: center;
  padding: 20px;
  background: white;
  border-radius: 24px;
  border: 1px solid #f1f5f9;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.action-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(0,0,0,0.05);
}

.card-icon {
  width: 50px; height: 50px;
  border-radius: 16px;
  display: flex; align-items: center; justify-content: center;
  font-size: 24px;
  margin-right: 15px;
}

/* CARD COLORS */
.well-card .card-icon { background: #eef2ff; }
.breath-card .card-icon { background: #f0fdfa; }
.chat-card .card-icon { background: #fff1f2; }

.well-card:hover { border-color: #6366f1; }
.breath-card:hover { border-color: #0d9488; }
.chat-card:hover { border-color: #f43f5e; }

.card-info h3 { margin: 0; font-size: 16px; color: #1e293b; }
.card-info p { margin: 4px 0 0; font-size: 12px; color: #94a3b8; }
.card-arrow { margin-left: auto; color: #cbd5e1; font-weight: 800; }

@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
</style>