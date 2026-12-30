import { Link } from "react-router-dom"

const navbar = () => {
  return (
    <div className="flex items-center px-4 py-8 bg-cyan-900 justify-between">
        <h2 className="text-2xl font-bold">Prince</h2>
        <div className="flex gap-10">

          <Link className = 'text-lg font-medium' to = '/'>Home</Link>
          <Link className = 'text-lg font-medium' to = '/About'>About</Link>
          <Link className = 'text-lg font-medium' to = '/Product'>Product</Link>
          <Link className = 'text-lg font-medium' to = '/Courses'>Courses</Link>
          
        </div>
    </div>
  )
}

export default navbar
