import LoginForm from '../components/Auth/LoginForm'

const LoginPage = () => {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>WanderLog</h1>
        <p>Your Travel Bucket List</p>

        <LoginForm />
      </div>
    </div>
  )
}

export default LoginPage