"use client"

import { useActionState } from "react"
import { createBlog } from "../../actions/blogs"

const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, { error: "" })

  return (
    <div>
      <h2>Create a new blog</h2>
      <form action={formAction}>
        <div>
        <label>Título: <input type="text" name="title" required minLength={5} /></label>
        </div>
        <div> 
        <label>Contenido:</label>
        </div>
        <div>
        <textarea name="content" required minLength={5} rows={5} />
        </div>
        <div>
          <label>URL (opcional): <input type="url" name="url"/></label>
        </div>
        <button type="submit">Create</button>
        {state.error && <p style={{ color: "red" }}>{state.error}</p>}
      </form>
    </div>
  )
}

export default NewBlog