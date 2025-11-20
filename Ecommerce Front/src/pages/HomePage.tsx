// HomePage.tsx
import { Brands } from "../components/home/Brands";
import { FeatureGrid } from "../components/home/FeatureGrid";
import { ProductGrid } from "../components/home/ProductGrid";
import { popularBikes, recentBikes } from "../data/initialData";
import { prepareProducts } from "../helpers";

export const HomePage = () => {
  const preparedRecentsProducts = prepareProducts(recentBikes);
  const preparedPopularProducts = prepareProducts(popularBikes);

  return (
    <div>
      <FeatureGrid />
      <ProductGrid
        title="Bicicletas en oferta"
        products={preparedRecentsProducts}
      />
      <ProductGrid
        title="Bicicletas en remate"
        products={preparedPopularProducts}
      />
      <Brands />
    </div>
  );
};
