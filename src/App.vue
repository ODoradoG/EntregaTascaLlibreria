<script setup>
import './assets/main.css'
</script>

<template>
  <main id="app">
    <MyNavbar title="Exercici Final SD3_2">Component de prova</MyNavbar>

    <section style="margin-top: 1rem">
      <MyAlert message="Component de prova — comprovant components" type="info" />
      <div style="margin-top: 0.6rem">
        <MyBadge text="Prova" color="green" />
      </div>
    </section>
  </main>
</template>

<style>
#app {
  max-width: 900px;
  margin: 2rem auto;
  padding: 0 1rem;
}
</style>
