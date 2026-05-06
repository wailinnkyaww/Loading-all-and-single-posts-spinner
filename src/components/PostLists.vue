<template>
  <h1>Post Lists</h1>
  <h3 v-for="post in posts" :key="post.title">
    <SinglePost :post="post"></SinglePost>
  </h3>
</template>

<script>
import SinglePost from "./SinglePost";

export default {
  components: { SinglePost },
  props: ["posts"],
};
</script>

<style>
</style>