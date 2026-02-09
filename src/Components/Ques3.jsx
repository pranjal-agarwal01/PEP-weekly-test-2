import { useState } from "react";
import { Link } from "react-router-dom";

function Ques3() {
  const products = [
    { id: 1, name: "Mobile", price: 15000 },
    { id: 2, name: "Fridge", price: 10000 },
    { id: 3, name: "AC", price: 30000 },
  ];

  const [cart, setCart] = useState(new Set());
  const [total, setTotal] = useState(0);

  const handleToggle = (product) => {
    const newCart = new Set(cart);
    if (newCart.has(product.id)) {
      newCart.delete(product.id);
      setTotal(total - product.price);
    } else {
      newCart.add(product.id);
      setTotal(total + product.price);
    }
    setCart(newCart);
  };

  return (
    <div className="min-h-screen px-4 py-12 bg-gradient-to-b from-slate-50 to-slate-100">
      <Link
        to="/"
        className="absolute top-6 left-6 text-slate-500 hover:text-violet-600 font-medium text-sm transition-colors"
      >
        ← Back to Navigator
      </Link>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-2 text-center">
          Product Dashboard
        </h1>
        <p className="text-slate-500 text-center mb-8 text-sm">
          Add or remove items to see the total
        </p>

        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/60 border border-slate-200/80 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-800 text-white">
                <th className="px-6 py-4 text-left font-semibold">Product Name</th>
                <th className="px-6 py-4 text-left font-semibold">Price</th>
                <th className="px-6 py-4 text-left font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50/80 transition-colors"
                >
                  <td className="px-6 py-4 font-medium text-slate-800">
                    {product.name}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    ₹{product.price.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleToggle(product)}
                      className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-[0.98] ${
                        cart.has(product.id)
                          ? "bg-red-500 text-white hover:bg-red-600 shadow-sm"
                          : "bg-emerald-500 text-white hover:bg-emerald-600 shadow-sm"
                      }`}
                    >
                      {cart.has(product.id) ? "Remove from Cart" : "Add to Cart"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex items-center justify-between bg-white rounded-2xl shadow-lg shadow-slate-200/60 border border-slate-200/80 px-6 py-5">
          <span className="text-slate-600 font-medium">Total</span>
          <span className="text-2xl font-bold text-violet-600">
            ₹{total.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Ques3;
