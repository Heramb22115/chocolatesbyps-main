import ProductGrid from './ProductGrid';

const FeaturedProducts = ({ products }) => {
    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-serif text-amber-900 mb-4">Featured Collections</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Our most loved creations, perfect for gifting or a personal treat.
                    </p>
                </div>

                <ProductGrid products={products} />

                <div className="text-center mt-12">
                    <a href="/category/all" className="inline-block border-2 border-amber-900 text-amber-900 hover:bg-amber-900 hover:text-white font-bold py-3 px-8 rounded-full transition">
                        View All Products
                    </a>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;
