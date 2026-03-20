import { useSelector, useDispatch } from "react-redux";
import {
  removeProduct,
  updateQuantity,
} from "../features/cart/cartSlice";
import emptyCart from "../assets/images/empty-cart.png";

const CartPage = () => {

  const cart = useSelector((state) => state.cart.cart);
  const dispatch = useDispatch();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <section className="add-cart-sec">

      <div className="container">
        <div className="cart-header">
          <h2>Cart</h2>
        </div>

        {cart.length === 0 ? (

          <div className="d-flex justify-content-center align-items-center">
            <img
              src={emptyCart}
              alt="Empty Cart"
              style={{ maxWidth: "300px" }}
            />
          </div>

        ) : (

          <>
            <div className="checkout table-responsive">

              <table className="table align-middle text-center">

                <thead>
                  <tr>
                    <th>PRODUCT</th>
                    <th>PRICE</th>
                    <th>QUANTITY</th>
                    <th>SUBTOTAL</th>
                    <th>TOTAL</th>
                    <th>DELETE</th>
                  </tr>
                </thead>

                <tbody>

                  {cart.map((item, idx) => {

                    const subtotal = item.price * item.qty;

                    return (
                      <tr key={item.id}>

                        <td>
                          <div className="text-center py-3">

                            <img
                              src={item.image} 
                              alt={item.title}   
                              className="product-img img-fluid mb-2"
                              style={{
                                width: "80px",
                                height: "80px",
                                objectFit: "contain"
                              }}
                            />

                            <p className="mb-0 fw-semibold">
                              {item.title.slice(0, 25)}  
                            </p>

                          </div>
                        </td>
                        <td>${item.price}</td>
                        <td>
                          <div className="d-flex justify-content-center align-items-center">

                            <button
                              className="btn btn-outline-primary btn-sm"
                              onClick={() =>
                                dispatch(updateQuantity({ idx, value: -1 }))
                              }
                            >
                              -
                            </button>

                            <span className="px-3">
                              {item.qty}  
                            </span>

                            <button
                              className="btn btn-outline-primary btn-sm"
                              onClick={() =>
                                dispatch(updateQuantity({ idx, value: 1 }))
                              }
                            >
                              +
                            </button>

                          </div>
                        </td>

                        <td>${item.price}</td>

                        <td className="text-danger fw-semibold">
                          ${subtotal.toFixed(2)}
                        </td>

                        <td>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              dispatch(removeProduct(item.id))
                            }>🗑
                          </button>
                        </td>

                      </tr>
                    );
                  })}

                </tbody>

              </table>
            </div>

            <div className="container mb-5">

              <div className="cart-totals mt-5">

                <h5 className="fw-bold mb-4">
                  CART TOTALS
                </h5>

                <hr />

                <div className="d-flex align-items-center mb-3">

                  <span className="fw-semibold pe-5">
                    Total
                  </span>

                  <span className="fs-5">
                    ${total.toFixed(2)}
                  </span>

                </div>

                <hr />

              </div>

            </div>

          </>
        )}

      </div>

    </section>
  );
};

export default CartPage;