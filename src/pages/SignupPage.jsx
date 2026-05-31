import SignupForm from '../components/Auth/SignupForm'

const SignupPage = () => {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>WanderLog</h1>
        <p>Create Your Account</p>

        <SignupForm />
      </div>
    </div>
  )
}

export default SignupPage