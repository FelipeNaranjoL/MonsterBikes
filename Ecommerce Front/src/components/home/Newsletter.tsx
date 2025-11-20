export const Newsletter = () => {
    return (
        <div className="relative bg-gray-500 min-h-[65vh] text-white py-20">
            {/* IMAGEN DE FONDO */}
            <div
                className="absolute bg-cover inset-0 opacity-70 h-full"
                style={{
                    backgroundImage: 'url(/img/Newsletter/Newsletter.jpg)',
                }}
            />
            <div className="container z-10 relative p-5 md:p-0">
                <div className="w-full text-black bg-white p-12 space-y-5 md:w-[50%] lg:w-[40%]">
                    <p className="text-xs font-semibold uppercase font-openSans">¿Problemas con tu bicicleta?</p>
                    <p className="text-xs font-medium w-[80%] leading-5">Mandanos tu correo para cotizar un servicio para ti</p>
                    <form className="flex flex-col gap-5 xl:flex-row">
                        <input type="email"
                        className="border border-slate-200 focus:outline-none rounded-full py-3 px-5 w-full text-xs font-medium"
                        placeholder="ejemplo@gmail.com"/>
                        <button className="bg-black text-white font-semibold rounded-full uppercase tracking-wider py-3 text-xs xl:px-5">
                            Enviar
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}
