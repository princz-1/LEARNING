import { useContext } from "react"
import { ThemeDataContext } from "../context/ThemeContext"


const nav2 = () => {
const [theme,setTheme] =   useContext(ThemeDataContext)
  
  return (
    <div className="nav2">
        <h2>Home</h2>
        <h2>About</h2>
        <h2>Contact</h2>
        <h2>{theme}</h2>


    </div>
  )
}

export default nav2