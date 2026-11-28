import { NavLink } from "react-router"

const NotFoundPage = () => {
    return (
        <>
        <h1>404 - Page Not Found</h1>
        <img width={500} height={500} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcGtpCuM5psXb1J0KUaCx31E44AfQCpVuXAMHt-RVvhaAsIak0Bd3F3oyH&s=10" alt="404 Not Found" />
          <NavLink to={"/"}>home</NavLink>
        </>
    )
}

export default NotFoundPage       