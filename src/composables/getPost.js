const { ref } = require('vue')

let getPost = id => {
  let post = ref(null)
  let error = ref(null)

  let load = async id => {
    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          resolve()
        }, 2000)
      })
      const response = await fetch(`http://localhost:3000/posts/${id}`)
      console.log(response)
      if (response.status != 200) {
        throw new Error('Unable to fetch data')
      }
      let data = await response.json()
      post.value = data
    } catch (err) {
      error.value = err.message
    }
  }
  return { post, error, load }
}
export default getPost
