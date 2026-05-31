import {useState} from 'react'
import {Link, useNavigate} from 'react-router'
import {loginUser} from '../../api/authApi'
import useAuth from '../../hooks/useAuth'

const LoginForm = () => {
  const [email, setEmail] = useState('eve.holt@reqres.in')
  const [password, setPassword] = useState('cityslicka')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const {login} = useAuth()

  const handleSubmit = async e => {
    e.preventDefault()

    try {
      setLoading(true)
      setError('')

      const data = await loginUser(email, password)

      login(data.token, email)

      navigate('/explore')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
      />

      {error && <p className="error">{error}</p>}

      <button type="submit">
        {loading ? 'Logging in...' : 'Login'}
      </button>

      <p>
        Don't have an account? <Link to="/signup">Signup</Link>
      </p>
    </form>
  )
}

export default LoginForm