import Navbar from "./components/navbar"
import Footer from "./components/footer"
import Home from "./page/Home"
import { Route , Routes} from "react-router-dom"
import About from "./page/About"
import Product from "./page/Product"
import NotFound from "./page/NotFound"
import Men from "./page/Men"
import Women from "./page/Women"
import Kids from "./page/Kids"
import Courses from "./page/Courses"
import CoursesDetails from "./page/CoursesDetails"
import Navbar2 from "./components/Navbar2"


const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <Navbar/>
      <Navbar2/>

      <Routes>

        <Route path = '/' element={<Home/>} />
        <Route path = '/About' element={<About/>} />
        <Route path = '/Courses' element={<Courses/>} />
        <Route path = '/Courses/:courseId' element={<CoursesDetails/>} />


        <Route path = '/Product' element={<Product/>} >
        <Route path = 'Men' element={<Men/>}/> 
        <Route path = 'Women' element={<Women/>} />
        <Route path = 'Kids' element={<Kids/>} />
        </Route>

        <Route path = '/*' element={<NotFound/>}/>

      </Routes>

      <Footer/>
    </div>
  )
}

export default App
