function Cart({ cart, increaseQty, decreaseQty, removeItem, clearCart }) {
  const totalHarga = cart.reduce(
    (total, item) => total + item.harga * (item.qty || 1),
    0,
  );

  const nomorWA = "6212345678912";

  const handleCheckout = () => {
    let pesan = "Halo min, saya mau beli:%0A%0A";

    cart.forEach((item, index) => {
      const qty = item.qty || 1;
      const subtotal = item.harga * qty;

      pesan += `${index + 1}. ${item.nama} x${qty} - Rp${subtotal.toLocaleString(
        "id-ID",
      )}%0A`;
    });

    pesan += `%0ATotal: Rp${totalHarga.toLocaleString("id-ID")}`;

    const link = `https://wa.me/${nomorWA}?text=${pesan}`;

    window.open(link, "_blank");

    clearCart();
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold text-cyan-400 mb-6">Keranjang 🛒</h1>

      {cart.length === 0 ? (
        <p>Cart kosong</p>
      ) : (
        <>
          {cart.map((item) => {
            const qty = item.qty || 1;
            const subtotal = item.harga * qty;

            return (
              <div key={item.id} className="bg-zinc-900 p-4 rounded-xl mb-4">
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-lg">{item.nama}</p>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-400 hover:text-red-600"
                  >
                    ✕
                  </button>
                </div>

                <p>Harga: Rp {item.harga.toLocaleString("id-ID")}</p>

                <div className="flex items-center gap-3 mt-2">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="px-3 py-1 bg-red-500 rounded"
                  >
                    -
                  </button>

                  <span>{qty}</span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="px-3 py-1 bg-green-500 rounded"
                  >
                    +
                  </button>
                </div>

                <p className="text-cyan-400 font-semibold mt-2">
                  Subtotal: Rp {subtotal.toLocaleString("id-ID")}
                </p>
              </div>
            );
          })}

          <p className="mt-4 font-bold text-xl">
            Total: Rp {totalHarga.toLocaleString("id-ID")}
          </p>

          <button
            onClick={handleCheckout}
            className="mt-4 w-full bg-green-500 hover:bg-green-600 transition py-3 rounded-xl font-bold"
          >
            Beli via WhatsApp
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
