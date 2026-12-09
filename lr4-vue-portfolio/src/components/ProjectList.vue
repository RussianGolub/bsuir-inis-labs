<script>
import ProjectCard from './ProjectCard.vue';

export default {
  components: { ProjectCard },
  props: { projects: { type: Array, required: true } }
};
</script>

<template>
  <ul v-if="projects.length">
    <li v-for="project in projects" :key="project.id"><ProjectCard :project="project" /></li>
  </ul>
  <p v-else role="status">Проекты по этому запросу не найдены.</p>
</template>

<style scoped>
ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 265px), 1fr)); gap: 1rem; padding: 0; margin-top: 1.5rem; list-style: none; }
</style>
