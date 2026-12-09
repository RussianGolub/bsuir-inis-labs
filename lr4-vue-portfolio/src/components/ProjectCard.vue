<script>
export default {
  props: { project: { type: Object, required: true } }
};
</script>

<template>
  <article>
    <img :src="project.imageUrl" alt="">
    <div><h2>{{ project.title }}</h2><p>{{ project.description }}</p></div>
  </article>
</template>

<style scoped>
article { height: 100%; overflow: hidden; background: #202940; border-radius: .75rem; }
img { display: block; width: 100%; height: 145px; object-fit: cover; }
div { padding: 1rem; }
h2 { margin: 0; font-size: 1.2rem; }
</style>
