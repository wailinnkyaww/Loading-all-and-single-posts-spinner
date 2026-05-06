<template>
  <div class="home">
    <router-link :to="'/posts/' + post.id">
      {{ post.title }} <br />      
    </router-link>
    {{ shortBody }}
  </div>
</template>

<script>
import { computed } from "vue";
export default {
  props: ["post"],
  setup(props) {
    let shortBody = computed(() => {
      return props.post.body.substring(0, 10) + "...";
    });
    return { shortBody };
  },
};
</script>

<style>
</style>