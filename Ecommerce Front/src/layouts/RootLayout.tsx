import { Outlet, useLocation } from "react-router-dom"
import { Navbar } from "../components/Shared/Navbar"
import { Footer } from "../components/Shared/Footer"
import { Banner } from "../components/home/Banner";
import { Newsletter } from "../components/home/Newsletter";

export const RootLayoyt = () => {
    const { pathname } = useLocation();
    return (
        <div className="h-screen flex flex-col">
            <Navbar />
            {pathname === '/' && 
                <Banner />
            }
            <main className="container my-8 flex-1">
                <Outlet />
            </main>
            {pathname === '/' && <Newsletter />}
            <Footer />
        </div>
    )
}