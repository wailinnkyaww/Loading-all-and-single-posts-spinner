import { ref } from 'vue'
let getPosts = () => {
  let posts = ref([])
  let error = ref('')

  let load = async () => {
    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          resolve()
        }, 2000)
      })
      let res = await fetch('http://localhost:3000/posts')
      if (res.status === 404) {
        throw new Error('Posts not found')
      }
      posts.value = await res.json()
    } catch (error) {
      error.value = error.message
    }
  }
  return { posts, error, load }
}

export default getPosts
