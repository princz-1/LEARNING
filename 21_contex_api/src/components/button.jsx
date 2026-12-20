import { useContext } from "react"
import { ThemeDataContext } from "../context/ThemeContext"

const button = () => {
const [theme,setTheme] = useContext(ThemeDataContext)

const changeTheme= ()=>{
    setTheme('dark')
}
  return (
    <div>
        <button onClick={changeTheme}>Chnage Theme</button>
    </div>
  )
}

export default button