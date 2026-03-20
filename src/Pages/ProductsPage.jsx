import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { addToCart } from "../features/cart/cartSlice";

const ProductsPage = () => {

  const dispatch = useDispatch();
  const { products, isLoading } = useSelector((state) => state.products);

  const [sortType, setSortType] = useState(null);

  if (isLoading) return <h2>Loading...</h2>;

  const filteredProducts = products.slice(0, 8);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortType === "asc") return a.price - b.price;
    if (sortType === "desc") return b.price - a.price;
    return 0;
  });

  return (
    <section className="cart-sec">
      <div className="container">

        <div className="text-center text-primary cart-head">
          <h2>Easy to Customize</h2>
          <h5 className="context mt-3">
            The Visual Composer drag-and-drop page builder is packed with all Elated Themes.
          </h5>
        </div>

        <div className="d-flex justify-content-end mb-3 gap-2 mt-4">
          <button className="btn btn-outline-success" onClick={() => setSortType("asc")}>
            Sort by Price ↑
          </button>
          <button className="btn btn-outline-danger" onClick={() => setSortType("desc")}>
            Sort by Price ↓
          </button>
        </div>

        <div className="row gy-4">

          {sortedProducts.map((product) => (

            <div className="col-xl-3 col-md-4 col-sm-6" key={product.id}>

              <div>

                <div className="position-relative cart-img">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="img-fluid"
                  />
                  <div className="cart-btn position-absolute">
                    <button onClick={() => dispatch(addToCart(product))}>
                      Add to cart
                    </button>
                  </div>
                </div>
                <div className="card-content text-center">

                  <h4 className="tea-name text-primary">
                    {product.title.slice(0, 20)}
                  </h4>
                  <div className="text-warning">
                    ⭐⭐⭐⭐⭐
                  </div>

                  <div className="tea-price">
                    ${product.price}
                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default ProductsPage;