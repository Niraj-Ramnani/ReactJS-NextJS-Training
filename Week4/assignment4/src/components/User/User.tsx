import { useParams } from 'react-router-dom'
const User = () => {
    const params = useParams()
  return (
    <div>User Page for {params.username}</div>
  )
}

export default User