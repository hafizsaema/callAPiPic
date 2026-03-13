import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-blue-500 text-white shadow-md">

    

      {/* Menu */}
      <div className="flex gap-6 font-medium">
        <Link href="/" className="hover:text-gray-200">Home</Link>
        <Link href="/about" className="hover:text-gray-200">About</Link>
        <Link href="/contact" className="hover:text-gray-200">Contact</Link>
        <Link href="/products" className="hover:text-gray-200">Products</Link>
      </div>

      {/* Auth */}
      <div className="flex gap-4">
        <Link href="/login">
          <button className="text-white font-medium">
            Login
          </button>
        </Link>

        <Link href="/register">
          <button className="bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-200 transition">
            Register
          </button>
        </Link>
      </div>

    </nav>
  );
};

export default Navbar;