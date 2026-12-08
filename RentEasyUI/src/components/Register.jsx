import { useState } from "react"
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/AuthService'

export default function Register() {

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const navigate = useNavigate();

  async function handleRegister() {

    const registerCredentials = {
      fullName: fullName,
      email: email,
      password: password,
      role: "Landlord"
    }

    try {

      const response = await AuthService.Register(registerCredentials)

      if (!response.ok) {

        const text = await response.text()
        setError(text)

        return
      }
      else if (response.ok) {

        navigate('/login')

      }


    }
    catch (err) {
      console.error("Failed to register:", err)
      setError("Unable to connect to the server. Please try again later.")
    }

  }

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");

    if (!fullName || !email || !password || !confirmPassword) {
      setError("Please fill out all fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }


    setIsLoading(true);

    await handleRegister();

    setIsLoading(false);

  }

  return (
    <>
      <h1>Register Page</h1>

      {error ? <p>{error}</p> : null}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Full name"
        />
        
        <br/>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
        />

        <br/>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Create a password"
        />

        <br />

        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Re-enter your password"
        />

        <br />
        <br/>

        {/* 4. The submit button that automatically triggers the form's onSubmit */}
        <button type="submit" disabled={isLoading}>{isLoading ? "Signing Up..." : "Sign Up"}</button>

      </form>
      <br />

    </>
  )
}
