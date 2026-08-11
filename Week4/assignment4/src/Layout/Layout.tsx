import { Outlet } from 'react-router-dom'
import Navbarr from '../components/Navbar/Navbar'
const Layout = () => {
  return (
    <>
    <Navbarr/>
    <Outlet/>
    </>
  )
}

export default Layout