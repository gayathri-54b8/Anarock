import {Link, useNavigate} from 'react-router'
import useAuth from '../../hooks/useAuth'

const Navbar = () => {
  const {user, logout} = useAuth()

  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <h2>WanderLog</h2>

      <div className="nav-links">
        <Link to="/explore">Explore</Link>

        <Link to="/bucket-list">Bucket List</Link>

        <span>{user?.email}</span>

        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  )
}

export default Navbar