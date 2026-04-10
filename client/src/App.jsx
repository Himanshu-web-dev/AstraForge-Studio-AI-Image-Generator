import { BrowserRouter, Route, Routes } from 'react-router-dom'
import RootLayout from './layouts/RootLayout.jsx'
import Generate from './pages/Generate.jsx'
import UploadGenerate from './pages/UploadGenerate.jsx'
import Templates from './pages/Templates.jsx'
import Pricing from './pages/Pricing.jsx'
import Showcase from './pages/Showcase.jsx'
import About from './pages/About.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<Generate />} />
          <Route path="/upload" element={<UploadGenerate />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/showcase" element={<Showcase />} />
          <Route path="/about" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
