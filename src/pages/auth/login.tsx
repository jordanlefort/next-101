import { Label } from '../../components/ui/label'
import { Input } from '../../components/ui/input'
import { Button } from '../../components/ui/button'
import axios from "axios"
import { useState } from 'react'
import { useRouter } from 'next/router'

export default function LoginPage() {
  const router = useRouter()

  const [loginErrorMessage, setLoginErrorMessage] = useState("")

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    const form = new FormData(e.target)
    const email = form.get('email')
    const password = form.get('password')
    const res = await axios.post('/api/auth/login', { email, password })
    if (!res.data.success) setLoginErrorMessage('Credential error')
    else router.push('/admin')
  }
  
  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/3">
        <h1 className="text-2xl">Connexion</h1>
        <form onSubmit={handleSubmit}>
          {loginErrorMessage && <p className='text-red-700 m-4'>{loginErrorMessage}</p>}
          <div className='m-2'>
            <Label htmlFor="email">Email</Label>
            <Input id='email' name='email' required type='email'></Input>  
          </div>
          <div className='m-2'>
            <Label htmlFor="password">Mot de passe</Label>
            <Input id='password' name='password' required type='password'></Input>  
          </div>
          <Button type='submit' aria-label='Connexion' className='m-2'>Se connecter</Button>
        </form>
      </div>
    </div>
  );
}
