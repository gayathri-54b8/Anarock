import {Navigate} from 'react-router'
import useAuth from '../../hooks/useAuth'

const PrivateRoute = ({children}) => {
  const {token} = useAuth()

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default PrivateRoute