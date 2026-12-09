<script>
export default {
  props: { modelValue: { type: String, required: true } },
  emits: ['update:modelValue'],
  computed: {
    query: {
      get() { return this.modelValue; },
      set(value) { this.$emit('update:modelValue', value); }
    }
  }
};
</script>

<template>
  <label for="project-search">Поиск проектов</label>
  <input id="project-search" v-model="query" type="search" placeholder="Например, Kubernetes">
</template>

<style scoped>
label { display: block; margin-top: 2rem; margin-bottom: .5rem; }
input { box-sizing: border-box; width: min(100%, 28rem); padding: .8rem 1rem; color: inherit; background: #202940; border: 1px solid #8794b3; border-radius: .5rem; font: inherit; }
</style>
