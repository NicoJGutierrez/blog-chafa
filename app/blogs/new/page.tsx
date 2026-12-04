"use client"

import { useActionState } from "react"
import { createBlog } from "../../actions/blogs"

const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, { error: "", values: { title: "", content: "", url: "" } })

  return (
    <div>
      <h2>Create a new blog</h2>
      <form action={formAction}>
        {state.error && <p style={{ color: "red" }}>{state.error}</p>}
        <div>
        <label>Título: <input type="text" name="title" required defaultValue={state.values?.title}/></label>
        </div>
        <div> 
        <label>Contenido:</label>
        </div>
        <div>
        <textarea name="content" required rows={5} defaultValue={state.values?.content} />
        </div>
        <div>
          <label>URL (opcional): <input type="url" name="url" defaultValue={state.values?.url}/></label>
        </div>
        <button type="submit">Create</button>
      </form>
    </div>
  )
}

export default NewBlog