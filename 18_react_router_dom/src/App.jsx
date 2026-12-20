import {Route, Routes} from 'react-router-dom'
import Home from './page/Home'
import About from './page/About'
import Contact from './page/Contact'
import Product from './page/Product'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>
        <Navbar/>
    
        <Routes>
            <Route path = '/' element={<Home/>} />
            <Route path = '/About' element={<About/>} />
            <Route path = '/Contact' element={<Contact/>}/>
            <Route path = '/Product' element={<Product/>}/>
        </Routes>
    </div>
  )
}

export default App
