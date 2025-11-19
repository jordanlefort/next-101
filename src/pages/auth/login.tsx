import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import axios from "axios"
import { useRouter } from "next/router"
import { useState } from "react"

export default function Login() {
  const router = useRouter()
  const [error, setError] = useState("")

  async function Connexion(e) {
    e.preventDefault()

    const form = new FormData(e.target)
    const input = {
      username: form.get("username"),
      password: form.get("password"),
    }

    const result = await axios.post("/api/auth/login", input)
    console.log(result.data)
    if (result.data.success === true) {
      router.push("/admin")
    } else {
      setError("Credential error")
    }
  }

  return (
    <div className="w-full max-w-md">
      <h1>Connectez-vous !</h1>
      {error && <p className="text-red-500">{error}</p>}
      <form onSubmit={Connexion}>
        <FieldSet>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="username">E-mail</FieldLabel>
              <Input name="username" type="email" placeholder="e-mail" />
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Mot de passe</FieldLabel>
              <Input name="password" type="password" placeholder="••••••••" />
            </Field>
            <Button>Connexion</Button>
          </FieldGroup>
        </FieldSet>
      </form>
    </div>
  )
}
