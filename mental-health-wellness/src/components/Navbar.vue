<template>
  <nav class="navbar">
    <div class="logo">🧠 WellnessApp</div>
    <div class="links">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/breathing">Breathing</RouterLink>
      <RouterLink to="/wellness">Wellness</RouterLink>
      <RouterLink to="/ai-support">AI Support</RouterLink>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  padding: 1rem;
  background: #2c3e50;
  color: white;
}
.links a {
  color: white;
  margin-left: 15px;
  text-decoration: none;
}
.links a.router-link-active {
  text-decoration: underline;
  font-weight: bold;
}
</style>