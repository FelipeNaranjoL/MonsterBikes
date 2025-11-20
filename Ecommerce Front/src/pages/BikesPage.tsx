// BikesPage.tsx
import { CardProducts } from "../components/Products/CardProducts";
import { ContainerFilter } from "../components/Products/ContainerFilter";
import { allBikes } from "../data/initialData";
import { prepareProducts } from "../helpers";

export const BikesPage = () => {
  const preparedProducts = prepareProducts(allBikes);

  return (
    <>
      <h1 className="text-5xl font-semibold font-montserrat text-center mb-12">
        Bicicletas
      </h1>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <ContainerFilter />
        <div className="col-span-2 lg:col-span-2 xl:col-span-4 flex flex-col gap-12">
          <div className="grid grid-cols-2 gap-3 gap-y-10 xl:grid-cols-4">
            {preparedProducts.map(product => (
              <CardProducts
                key={product.id}
                name={product.name}
                price={product.price}
                colors={product.colors}
                img={product.images[0]}
                slug={product.slug}
                variants={product.variants}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
