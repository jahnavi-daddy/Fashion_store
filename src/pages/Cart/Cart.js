
import { useCart } from "../../context/CartContext";

const Cart = () => {

  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container py-5">

      <h2 className="mb-4">
        Shopping Cart
      </h2>

      {cart.length === 0 ? (
        <h4>Your cart is empty.</h4>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="card mb-3 p-3"
            >
              <div className="row align-items-center">

                <div className="col-md-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="img-fluid"
                  />
                </div>

                <div className="col-md-3">
                  <h5>{item.title}</h5>
                  <p>{item.category}</p>
                </div>

                <div className="col-md-2">
                  ₹{item.price}
                </div>

                <div className="col-md-3 d-flex align-items-center">

                  <button
                    className="btn btn-outline-secondary"
                    onClick={() =>
                      decreaseQuantity(item.id)
                    }
                  >
                    -
                  </button>

                  <span className="mx-3">
                    {item.quantity}
                  </span>

                  <button
                    className="btn btn-outline-secondary"
                    onClick={() =>
                      increaseQuantity(item.id)
                    }
                  >
                    +
                  </button>

                </div>

                <div className="col-md-2">

                  <button
                    className="btn btn-danger"
                    onClick={() =>
                      removeFromCart(item.id)
                    }
                  >
                    Remove
                  </button>

                </div>

              </div>
            </div>
          ))}

          <h3 className="text-end mt-4">
            Total : ₹{total}
          </h3>
        </>
      )}

    </div>
  );
};

export default Cart;