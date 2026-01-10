<template>
  <div id="app">
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/breathing">Breathing</router-link> |
      <router-link to="/wellness">Wellness</router-link> |
      <router-link to="/ai-support">AI Support</router-link>
    </nav>

    <hr />

    <router-view></router-view>
  </div>
</template>

<style>
nav {
  padding: 20px;
  background-color: #f4f4f4;
}
nav a {
  margin-right: 15px;
  text-decoration: none;
  color: #42b983;
  font-weight: bold;
}
nav a.router-link-exact-active {
  color: #35495e;
}
</style>