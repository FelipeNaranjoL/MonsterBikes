import { createBrowserRouter } from "react-router-dom";
import { RootLayoyt } from "../layouts/RootLayout";
import { AboutPage, BikesPage, HomePage } from "../pages";
import { Services } from "../pages/ServicesPage";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayoyt />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: 'Bicicletas',
                element: <BikesPage />
            },
            {
                path: 'Servicios',
                element: <Services />
            },
            {
                path: 'Nosotros',
                element: <AboutPage />
            },
        ]
    }
])