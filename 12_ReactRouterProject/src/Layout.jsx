import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import { Outlet } from 'react-router-dom'

function Layout() {

  return (
    <>
      <Header /> 
      <Outlet /> // This is where the matched child route will be rendered
      <Footer />
    </>
  )
}

export default Layout
