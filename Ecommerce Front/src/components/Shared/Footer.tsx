import { BiChevronRight } from "react-icons/bi"
import { Link } from "react-router-dom"
import { socialLinks } from "../../constants/links"

export const Footer = () => {
    return (
        <footer className="py-16 bg-gray-950 px-12 flex justify-between gap-10 text-slate-200 text-sm flex-wrap md:flex-nowrap mt-10">
            <Link to='/' className={`text-2xl font-bold tracking-tighter transition-all text-white flex-1`}>
                <p>Monster
                    <span className="text-cyan-600">Bikes</span>
                </p>
            </Link>
            <div className="flex flex-col gap-4 flex-1">
                <p className="font-bold font-montserrat uppercase  tracking-tighter">
                    Suscribete
                </p>
                <p className="text-xs font-medium font-openSans">
                    Recibe promociones exclusivas
                </p>
                <div className="border border-gray-800 flex items-center gap-2 px-3 py-2 rounded-full">
                    <input type="email" placeholder="ejemplo@gmail.com" className="pl-2 bg-gray-950 text-slate-200 w-full focus:outline-none" />
                    <button className="text-slate-200">
                        <BiChevronRight size={20} />
                    </button>
                </div>
            </div>
            <div className="flex flex-col gap-4 flex-1">
                <p className="font-bold font-montserrat uppercase tracking-tighter">
                    Politicas
                </p>
                <nav className="flex flex-col gap-2 text-xs font-medium font-openSans">
                    <Link to='/bicicletas'>Productos</Link>
                    <Link to='/servicios'>Nuestros Servicios</Link>
                    <Link to='/nosotros'>Quienes Somos</Link>
                    <Link to='#' className="text-slate-200 hover:text-white">Politicas de privacidad</Link>
                </nav>
            </div>
            <div className="flex-flex-col gap-4 flex-1">
                <p className="font-bold font-montserrat uppercase tracking-tighter">
                    Siguenos
                </p>
                <p className="text-xs leading-6 font-openSans">
                    No te pierdas la oportunidad de tus sueños
                </p>
                <div className="flex">
                    {socialLinks.map(link => (
                        <a
                            key={link.id}
                            href={link.href}
                            target="_blank"
                            rel="noreferer"
                            className="text-slate-300 border border-gray-800 w-full h-full py-3.5 flex items-center justify-center transition-all hover:bg-white hover:text-gray-950"
                        > {link.icon}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    )
}

