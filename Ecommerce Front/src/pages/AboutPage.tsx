export const AboutPage = () => {
  return (
    <div className="space-y-5">
      <h1 className="text-center text-4xl font-montserrat font-semibold tracking-tight mb-5">
        Nuestra tienda de bicicletas
      </h1>

      {/* Imagen de la tienda / taller de bicicletas */}
      <img 
        src="../../public/img/AboutUs/Taller.png" 
        alt="Taller y tienda de bicicletas" 
        className="h-[500px] w-full object-cover rounded-xl"
      />

      <div className="flex font-openSans flex-col gap-4 tracking-tight leading-7 text-sm font-medium text-slate-800">
        <p>
          Somos una tienda especializada en bicicletas urbanas, de montaña y ruta, 
          dedicada a ofrecer productos de calidad y asesoría personalizada para que 
          cada persona encuentre la bicicleta que mejor se adapta a sus necesidades.
        </p>
        <p>
          Nuestro equipo está compuesto por ciclistas y mecánicos con experiencia, 
          que acompañan a las y los clientes en todo el proceso: desde la elección 
          del modelo, hasta el ajuste y mantenimiento posterior.
        </p>

        <h2 className="text-3xl font-montserrat font-semibold tracking-tight mt-8 mb-4">
          Nuestra misión
        </h2>

        <p>
          Promover la movilidad sostenible y el ciclismo como una forma de 
          transporte, recreación y deporte accesible, ofreciendo bicicletas, 
          equipamiento y servicio técnico de alto estándar.
        </p>

        <a
          href="mailto:contacto@bikesstore.cl"
          className="text-blue-600 hover:underline"
        >
          contacto@bikesstore.cl
        </a>
        <a
          href="tel:+56932132131"
          className="text-blue-600 hover:underline"
        >
          Fono: +56 9 3213 2131
        </a>
      </div>
    </div>
  );
};
