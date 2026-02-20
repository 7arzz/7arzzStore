import { Link } from "react-router-dom";

function Header({ cart }) {
  const totalItems = cart.reduce((total, item) => total + item.qty, 0);

  return (
    <header className="bg-zinc-950 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold text-cyan-400">7arzzStore</h1>

      <nav className="flex gap-6 items-center">
        <Link to="/" className="hover:text-cyan-400">
          Home
        </Link>

        <Link to="/cart" className="relative hover:text-cyan-400">
          Cart 🛒
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-xs px-2 py-0.5 rounded-full">
              {totalItems}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
}

export default Header;
