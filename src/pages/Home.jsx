import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-blush font-elegant text-royal flex items-center justify-center overflow-hidden">
      {/* Animated floral background */}
      <div className="absolute inset-0 bg-[url('/floral-bg.svg')] bg-cover bg-center opacity-10 animate-pulse"></div>

      {/* Content */}
      <div className="relative z-10 text-center p-8 max-w-xl border border-gold rounded-lg shadow-lg bg-white/80 backdrop-blur-md">
        {/* Logo placeholder */}
        <div className="mb-4">
          <img
            src="/logo.svg"
            alt="Supermarket Logo"
            className="mx-auto h-16 w-16 rounded-full border-2 border-gold"
          />
        </div>

        <h2 className="text-4xl font-bold border-b-2 border-gold pb-2 mb-4">
          Welcome to Supermarket 🌸
        </h2>
        <p className="text-lg mb-6">
          Your elegant shopping experience starts here.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/register"
            className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 transition"
          >
            Register
          </Link>
          <Link
            to="/login"
            className="bg-gold text-white px-6 py-2 rounded hover:bg-yellow-500 transition"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
