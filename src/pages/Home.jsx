import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

function Home({ cart, addToCart }) {
  const totalHarga = cart.reduce(
    (total, item) => total + item.harga * (item.qty || 1),
    0,
  );
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-cyan-400">7arzzStore</h1>

        <Link
          to="/cart"
          className="bg-cyan-500 px-4 py-2 rounded-xl font-semibold"
        >
          Cart ({cart.length})
        </Link>
      </div>

      <p className="mb-6 text-cyan-400">Total: Rp {totalHarga}</p>

      <div className="grid md:grid-cols-3 gap-6">
        {products.map((item) => (
          <ProductCard key={item.id} item={item} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default Home;
