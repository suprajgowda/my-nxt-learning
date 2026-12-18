import LikeProduct from "./LikeProduct";
import ModalView from "./ModalView";

type ProductSchema = {
  id: number;
  title: string;
  description: string;
  category: string;
  discountPercentage: number;
  price: number;
};

type ProductsResponse = {
  products: ProductSchema[];
};

async function getProducts(): Promise<ProductsResponse> {
  return fetch("https://dummyjson.com/products").then((res) => res.json());
}

export default async function Products() {
  const { products } = await getProducts();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Here are the Products which are there in our Store</h1>
      <div className="flex flex-col items-center justify-center min-h-screen py-2">
        {products.map((product: ProductSchema) => (
          <div
            key={product.id}
            className="border min-w-11/12 border-gray-300 rounded-lg p-4 m-2"
          >
            <p>Title : {product.title}</p>
            <p>Price : ${product.price}</p>
            <div className="flex flex-row items-center justify-between">
              <LikeProduct productId={product.id} />
              <ModalView key={product.id}>
                <div className="border min-w-11/12 border-gray-300 rounded-lg p-4 m-2">
                  <p>Title : {product.title}</p>
                  <p>Description : {product.description}</p>
                  <p>Category : {product.category}</p>
                  <p>Discount Percentage : {product.discountPercentage}%</p>
                  <p>Price : ${product.price}</p>
                </div>
              </ModalView>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
