import { Outlet } from "react-router"
import Navbar from "./shared/components/Navbar"
import SideBar from "./shared/Sidebar"

const Layout = () => {
    return (
        <>
            <Navbar />
            <main className="flex h-full">
                <SideBar />
                <Outlet />
            </main>
        </>
    )
}
export default Layout;
