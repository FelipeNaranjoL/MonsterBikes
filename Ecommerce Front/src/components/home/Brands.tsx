const brands = [
  {
    image: '/img/Brands/Bianchi.png',
    alt: 'Bianchi',
  },
  {
    image: '/img/Brands/Shimano.png',
    alt: 'Shimano',
  },
  {
    image: '/img/Brands/Specialized.jpg',
    alt: 'Specialized',
  },
  {
    image: '/img/Brands/Sram.png',
    alt: 'Sram',
  },
  {
    image: '/img/Brands/trek.png',
    alt: 'Trek',
  },
];

export const Brands = () => {
  return (
    <div className="flex flex-col items-center gap-3 pt-16 pb-12">
      <h2 className="font-bold font-montserrat text-2xl">
        Marcas que confían en nosotros
      </h2>

      <p className="w-2/3 text-center text-sm md:text-base">
        Lo mejor de calidad por parte de nuestros auspiciadores
      </p>

      <div className="grid grid-cols-3 gap-6 mt-8 items-center md:grid-cols-5">
        {brands.map((brand, index) => (
          <div key={index}>
            <img
              src={brand.image}
              alt={brand.alt}

            />
          </div>
        ))}
      </div>
    </div>
  );
};
