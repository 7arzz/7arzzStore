function ProductCard({ item, addToCart }) {
  return (
    <div className="bg-zinc-900 text-white rounded-2xl p-4 shadow-lg hover:scale-105 transition">
      <img src={item.gambar} className="rounded-xl mb-3" />

      <h2 className="text-lg font-bold">{item.nama}</h2>
      <p className="text-cyan-400 mb-3">
        Rp {item.harga.toLocaleString("id-ID")}
      </p>

      <button
        onClick={() => addToCart(item)}
        className="w-full bg-cyan-500 hover:bg-cyan-600 py-2 rounded-xl font-semibold"
      >
        Tambah ke Cart
      </button>
    </div>
  );
}

export default ProductCard;
