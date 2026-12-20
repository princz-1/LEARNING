import { useContext } from 'react'
import Nav2 from './nav2'
import  { ThemeDataContext } from '../context/ThemeContext'


const navbar = () => {
const [theme] = useContext(ThemeDataContext)   
    return (
    <div className={theme}>
        <h1>Prince</h1>
        <Nav2/>
        
    </div>
  )
}

export default navbar