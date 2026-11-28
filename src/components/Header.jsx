import { NavLink } from "react-router"
const Header = () => {
    return (
       <>
       <nav>
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/about"}>About</NavLink>
         <NavLink to={"/contact"}>Contact</NavLink>
         <NavLink to={"/user"}>User page</NavLink>
    
       
       </nav>
       </>
    )
}

export default Header