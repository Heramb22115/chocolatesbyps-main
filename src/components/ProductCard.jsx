import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleQuickAdd = (e) => {
        e.preventDefault();
        addToCart(product);
    };

    return (
        <Link to={`/product/${product.slug}`} className="group block h-full">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition border border-gray-100 h-full flex flex-col">
                <div className="relative aspect-square overflow-hidden bg-gray-100 flex-shrink-0">
                    <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        loading="lazy"
                    />
                    {product.compareAtPrice && (
                        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                            Sale
                        </span>
                    )}
                </div>
                <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-bold text-gray-900 group-hover:text-amber-700 transition mb-1 truncate" title={product.title}>{product.title}</h3>
                    <div className="flex justify-between items-center mt-auto">
                        <div className="flex items-baseline gap-2">
                            <span className="font-bold text-amber-900">
                                {product.currency} {product.price.toFixed(2)}
                            </span>
                            {product.compareAtPrice && (
                                <span className="text-sm text-gray-400 line-through">
                                    {product.currency} {product.compareAtPrice.toFixed(2)}
                                </span>
                            )}
                        </div>
                        <button
                            onClick={handleQuickAdd}
                            className="p-2 bg-amber-100 text-amber-800 rounded-full hover:bg-amber-200 transition"
                            aria-label="Add to cart"
                        >
                            <ShoppingBag className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
