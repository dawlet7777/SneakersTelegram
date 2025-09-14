
import { Header } from '../ui/Header/header'
import { Outlet } from 'react-router-dom'

export const Layout = () => {
  return (
   <>
   <Header />
   <Outlet />
   </>
  )
}
