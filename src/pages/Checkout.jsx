import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import SEO from '../components/SEO';
import { Mail, MessageCircle, ArrowLeft } from 'lucide-react';

const Checkout = () => {
    const { cart, cartTotal } = useCart();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        notes: ''
    });

    if (cart.items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <p>Your cart is empty.</p>
                <button onClick={() => navigate('/category/all')} className="text-amber-600 underline mt-4">Go Shopping</button>
            </div>
        );
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const generateOrderText = () => {
        let text = `New Order from ${formData.name}\n\n`;
        text += `Customer Details:\n`;
        text += `Name: ${formData.name}\n`;
        text += `Email: ${formData.email}\n`;
        text += `Phone: ${formData.phone}\n`;
        text += `Address: ${formData.address}, ${formData.city}\n`;
        if (formData.notes) text += `Notes: ${formData.notes}\n`;

        text += `\nOrder Items:\n`;
        cart.items.forEach(item => {
            const itemPrice = item.variation ? (item.price + (item.variation.priceModifier || 0)) : item.price;
            const variationText = item.variation ? ` (${item.variation.label})` : '';
            text += `- ${item.quantity}x ${item.title}${variationText} @ ${cart.currency} ${itemPrice.toFixed(2)}/unit = ${cart.currency} ${(itemPrice * item.quantity).toFixed(2)}\n`;
        });

        text += `\nTotal: ${cart.currency} ${cartTotal.toFixed(2)}`;
        return text;
    };

    const handleEmailOrder = (e) => {
        e.preventDefault();
        const subject = encodeURIComponent(`New Order from ${formData.name}`);
        const body = encodeURIComponent(generateOrderText());
        window.location.href = `mailto:owner@example.com?subject=${subject}&body=${body}`;
        // Optional: clearCart();
    };

    const handleWhatsAppOrder = (e) => {
        e.preventDefault();
        const text = encodeURIComponent(generateOrderText());
        // Replace with real number
        const phoneNumber = '9779840099441';
        window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
        // Optional: clearCart();
    };

    return (
        <>
            <SEO title="Checkout" />
            <div className="container mx-auto px-4 py-12">
                <button onClick={() => navigate('/cart')} className="flex items-center gap-2 text-gray-600 hover:text-amber-700 mb-8">
                    <ArrowLeft className="w-4 h-4" /> Back to Cart
                </button>

                <h1 className="text-3xl font-bold font-serif mb-8">Checkout</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Form */}
                    <div>
                        <h2 className="text-xl font-bold mb-6">Shipping Details</h2>
                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full border-gray-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500"
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full border-gray-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full border-gray-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                                <input
                                    type="text"
                                    name="address"
                                    required
                                    value={formData.address}
                                    onChange={handleChange}
                                    className="w-full border-gray-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                                <input
                                    type="text"
                                    name="city"
                                    required
                                    value={formData.city}
                                    onChange={handleChange}
                                    className="w-full border-gray-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Order Notes (Optional)</label>
                                <textarea
                                    name="notes"
                                    rows="3"
                                    value={formData.notes}
                                    onChange={handleChange}
                                    className="w-full border-gray-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500"
                                ></textarea>
                            </div>
                        </form>
                    </div>

                    {/* Order Summary & Actions */}
                    <div>
                        <div className="bg-gray-50 p-6 rounded-lg">
                            <h2 className="text-xl font-bold font-serif mb-6">Your Order</h2>

                            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                                {cart.items.map((item, idx) => {
                                    const itemPrice = item.variation ? (item.price + (item.variation.priceModifier || 0)) : item.price;
                                    return (
                                        <div key={idx} className="flex justify-between text-sm">
                                            <div>
                                                <span className="font-medium">{item.title}</span>
                                                <span className="text-gray-500"> x {item.quantity}</span>
                                                <div className="text-xs text-gray-500">
                                                    {item.variation && <span>{item.variation.label} • </span>}
                                                    @{cart.currency} {itemPrice.toFixed(2)}/unit
                                                </div>
                                            </div>
                                            <span>{cart.currency} {(itemPrice * item.quantity).toFixed(2)}</span>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="border-t border-gray-200 pt-4 mb-8">
                                <div className="flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span>{cart.currency} {cartTotal.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <p className="text-sm text-gray-600 mb-2">Select a method to send your order:</p>
                                <button
                                    onClick={handleEmailOrder}
                                    disabled={!formData.name || !formData.email}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Mail className="w-5 h-5" /> Send via Email
                                </button>
                                <button
                                    onClick={handleWhatsAppOrder}
                                    disabled={!formData.name || !formData.phone}
                                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <MessageCircle className="w-5 h-5" /> Send via WhatsApp
                                </button>
                            </div>

                            <p className="text-xs text-center text-gray-500 mt-4">
                                * This will open your email client or WhatsApp to send the order details. No payment is processed here.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Checkout;
