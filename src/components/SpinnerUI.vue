<template>
  <div class="spinner"></div>
  <p>Loading...</p>
</template>

<script>
export default {};
</script>

<style>
.spinner {
  width: 60px;
  height: 60px;
  border: 6px solid #f3f3f3;
  border-radius: 50%;
  margin: 30px auto;
  border-top: 4px solid #3498db;
  animation: spin 0.8s infinite linear;
}
@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>