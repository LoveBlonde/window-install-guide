import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Requirements from './pages/Requirements.jsx'
import CreateUsb from './pages/CreateUsb.jsx'
import BiosSetup from './pages/BiosSetup.jsx'
import Install from './pages/Install.jsx'
import PostInstall from './pages/PostInstall.jsx'
import Troubleshoot from './pages/Troubleshoot.jsx'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/requirements" element={<Requirements />} />
          <Route path="/create-usb" element={<CreateUsb />} />
          <Route path="/bios" element={<BiosSetup />} />
          <Route path="/install" element={<Install />} />
          <Route path="/post-install" element={<PostInstall />} />
          <Route path="/troubleshoot" element={<Troubleshoot />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
