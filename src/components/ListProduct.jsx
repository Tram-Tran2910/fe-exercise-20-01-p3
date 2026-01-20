import { useEffect, useMemo, useState } from "react";
import { products } from "../data/products";
import { Link, useSearchParams } from "react-router-dom";
import "./ListProduct.css";

function ListProduct() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState("");

  const nameInUrl = searchParams.get("name") || "";

  useEffect(() => {
    setKeyword(nameInUrl);
  }, [nameInUrl]);

  const filteredProducts = useMemo(() => {
    const k = nameInUrl.trim().toLowerCase();
    if (!k) return products;
    return products.filter((p) => p.name.toLowerCase().includes(k));
  }, [nameInUrl]);

  const handleSearch = () => {
    const value = keyword.trim();
    if (!value) {
      setSearchParams({});
    } else {
      setSearchParams({ name: value });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="wrapper">
      <h1>List Product</h1>

      <div className="search">
        <input
          placeholder="Search by name"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <div className="productList">
        {filteredProducts.map((product) => (
          <div key={product.id} className="productCard">
            <img className="productImage" src={product.image} alt={product.name} />
            <p>{product.name}</p>
            <p>{product.price}</p>
            <Link to={`/list-product/${product.id}`}>
              <button className="productCard-btn">Xem chi tiết</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListProduct;
