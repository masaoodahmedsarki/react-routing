import {Route  ,Routes } from "react-router"
import HomePage from "../components/Home"
import AboutPage from "../components/About"
import NotFoundPage from "../components/NotFound"
import Contact from "../components/Contact"
import Users from "../components/Users"
import { UserDetails } from "../components/UserDetails"
const Navigation = () => {
    return (
      <>
      <Routes>
        
        <Route path="/" element={<HomePage/>}>
        </Route>
        <Route path="/about" element={<AboutPage/>}>
        </Route>
        <Route path="*" element={<NotFoundPage/>}>
        </Route>

        <Route path="/contact" element={<Contact/>}></Route>
        <Route path="/user" element={ <Users/>  }></Route>
        <Route path="/user/:id" element={ <UserDetails/> }></Route>
      
      </Routes>
      </>
    )
}

export default Navigation