"use client"

import Link from "next/link"
import { registerUser } from "../../actions/users"
import { useActionState } from "react"

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, { error: "", values: { username: "", password: "", confirmPassword: "" } })
  return (
    <div>
      <h2>Register</h2>
      <form action={formAction}>
        {state.error && <p style={{ color: "red" }}>{state.error}</p>}
        <div>
          <label>
            Username
            <input type="text" name="username" required defaultValue={state.values?.username} />
          </label>
        </div>
        <div>
          <label>
            Password
            <input type="password" name="password" required defaultValue={state.values?.password} />
          </label>
        </div>
        <div>
          <label>
            Confirm Password
            <input type="password" name="confirmPassword" required defaultValue={state.values?.confirmPassword} />
          </label>
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  )
}