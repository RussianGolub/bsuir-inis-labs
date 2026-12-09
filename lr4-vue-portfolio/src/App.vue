<script>
import FilterInput from './components/FilterInput.vue';
import ProjectList from './components/ProjectList.vue';
import projects from './data/projects.js';
import logo from './assets/logo.svg';

export default {
  components: { FilterInput, ProjectList },
  data() {
    return { query: '', projects, logo };
  },
  computed: {
    visibleProjects() {
      const query = this.query.trim().toLowerCase();
      return this.projects.filter(({ title, description, tags }) =>
        [title, description, ...tags].some(text => text.toLowerCase().includes(query)));
    }
  }
};
</script>

<template>
  <main>
    <header><img :src="logo" alt="" width="42" height="42"> andrei.dev</header>
    <h1>Портфолио проектов</h1>
    <p>Практика DevOps, автоматизация и инфраструктура.</p>
    <FilterInput v-model="query" />
    <ProjectList :projects="visibleProjects" />
  </main>
</template>

<style>
body { margin: 0; background: #101524; color: #eef2ff; font: 16px system-ui, sans-serif; }
</style>
<style scoped>
main { max-width: 1080px; margin: auto; padding: 2rem 1rem; }
header { display: flex; gap: .75rem; align-items: center; font-weight: bold; }
h1 { margin-top: 2rem; }
</style>
