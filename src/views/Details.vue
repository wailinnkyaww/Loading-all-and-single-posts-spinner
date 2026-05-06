<template>
  <div class="details">
    <h1>Details {{ id }}</h1>
    <div v-if="post">
      <strong>Title:</strong> {{ post.title }}<br />
      <strong>Body:</strong> {{ post.body }}
    </div>
    <div v-else-if="error">{{ error }}</div>
    <div v-else>
      <SpinnerUI />
    </div>
  </div>
</template>

<script>
import getPost from "../composables/getPost";
import SpinnerUI from "@/components/SpinnerUI.vue";
export default {
  props: ["id"],
  components: { SpinnerUI },
  setup(props) {
    let { post, error, load } = getPost();
    load(props.id);
    return { post, error };
  },
};
</script>

<style>
</style>  