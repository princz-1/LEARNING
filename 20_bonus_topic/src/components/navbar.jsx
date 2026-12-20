const navbar = (props) => {


  return (
    <div>
        <button onClick={()=>{
            props.setTheme("Dark")
        }}>Change Theme</button>
    </div>
  )
}

export default navbar
