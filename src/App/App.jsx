import { BrowserRouter, Route, Routes } from 'react-router'

import './App.css'
import 'react-bootstrap'
import NotFound from '../NotFound'
import Home from '../Home'
import Calc from '../Calc'
import Info from '../Info'


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calc" element={<Calc />} />
        <Route path="/info" element={<Info />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
