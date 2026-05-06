<template>
  <div class="home">
    <div v-if="error">{{ error }} <br /></div>
    <div v-if="posts.length > 0">
      <PostLists :posts="posts"></PostLists>
    </div>
    <div v-else>
      <SpinnerUI />
    </div>
  </div>
</template>

<script>
import getPosts from "../composables/getPosts";
import PostLists from "../components/PostLists";
import SpinnerUI from "@/components/SpinnerUI.vue";
export default {
  components: { PostLists, SpinnerUI },
  setup(props) {
    let { posts, error, load } = getPosts();
    load();
    return { posts, error };
  },
};
</script> 
