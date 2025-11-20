import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6"
import { RiTwitterXFill } from "react-icons/ri"

export const navbarLinks = [
    {
        id: 1,
        title: 'Inicio',
        href: '/'
    },
    {
        id: 2,
        title: 'Bicicletas',
        href: '/bicicletas'
    },
    {
        id: 3,
        title: 'Servicios',
        href: '/servicios'
    },
    {
        id: 3,
        title: 'Nosotros',
        href: '/nosotros'
    },
]


export const socialLinks = [
    {
        id: 1,
        title: 'Facebook',
        href: 'https://www.facebook.com',
        icon: <FaFacebookF />
    },
    {
        id: 2,
        title: 'X',
        href: 'https://www.x.com',
        icon: <RiTwitterXFill />
    },
    {
        id: 3,
        title: 'Instagram',
        href: 'https://instagram.com',
        icon: <FaInstagram />
    },
    {
        id: 4,
        title: 'Tiktok',
        href: 'https://tiktok.com',
        icon: <FaTiktok />
    },
]