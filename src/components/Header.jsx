import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { cartItemCount } = useCart();

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-amber-900 font-serif">
                    Chocolates By PS
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex space-x-8 items-center">
                    <Link to="/" className="text-gray-700 hover:text-amber-700 transition">Home</Link>
                    <Link to="/category/all" className="text-gray-700 hover:text-amber-700 transition">Shop</Link>
                    <Link to="/blog" className="text-gray-700 hover:text-amber-700 transition">Blog</Link>
                    <Link to="/about" className="text-gray-700 hover:text-amber-700 transition">About</Link>
                    <Link to="/contact" className="text-gray-700 hover:text-amber-700 transition">Contact</Link>
                </nav>

                <div className="flex items-center space-x-4">
                    <Link to="/cart" className="relative text-gray-700 hover:text-amber-700 transition">
                        <ShoppingBag className="w-6 h-6" />
                        {cartItemCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                {cartItemCount}
                            </span>
                        )}
                    </Link>

                    <button
                        className="md:hidden text-gray-700"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 flex flex-col space-y-4">
                    <Link to="/" className="text-gray-700 hover:text-amber-700" onClick={() => setIsMenuOpen(false)}>Home</Link>
                    <Link to="/category/all" className="text-gray-700 hover:text-amber-700" onClick={() => setIsMenuOpen(false)}>Shop</Link>
                    <Link to="/blog" className="text-gray-700 hover:text-amber-700" onClick={() => setIsMenuOpen(false)}>Blog</Link>
                    <Link to="/about" className="text-gray-700 hover:text-amber-700" onClick={() => setIsMenuOpen(false)}>About</Link>
                    <Link to="/contact" className="text-gray-700 hover:text-amber-700" onClick={() => setIsMenuOpen(false)}>Contact</Link>
                </div>
            )}
        </header>
    );
};

export default Header;
