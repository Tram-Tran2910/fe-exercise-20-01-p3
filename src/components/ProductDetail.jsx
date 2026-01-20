import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import "./ProductDetail.css";

function ProductDetail() {
  const { id } = useParams();
  let matchProduct;

  products.forEach((product) => {
    if (product.id === Number(id)) {
      matchProduct = product;
    }
  });

  if (!matchProduct) return <h2>Cannot find product with id = {id}</h2>;

  return (
    <div className="productDetail">
      <img className="productDetailImage" src={matchProduct.image} />
      <div>
        <p>Id: {matchProduct.id}</p>
        <p>ProductName: {matchProduct.name}</p>
        <p>Price: {matchProduct.price}</p>
        <Link to="/list-product">
          <button className="returnBtn">Return</button>
        </Link>
      </div>
    </div>
  );
}

export default ProductDetail;
