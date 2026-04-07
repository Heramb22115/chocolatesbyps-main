import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <div className="relative bg-amber-900 text-white h-[500px] flex items-center">
            <div className="absolute inset-0 overflow-hidden">
                <img
                    // src="/images/hero-bg.jpg"
                    src="/images/aaila_chocolates.jpg"
                    alt="Delicious chocolates"
                    className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-amber-950/80 to-transparent"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-2xl">
                    <h1 className="text-5xl md:text-6xl font-bold font-serif mb-6 leading-tight">
                        Handcrafted Moments of Joy
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 text-amber-100/90 font-light">
                        Premium chocolates made in Nepal using the finest local ingredients.
                    </p>
                    <Link
                        to="/category/all"
                        className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 px-8 rounded-full transition transform hover:scale-105 shadow-lg"
                    >
                        Shop Now
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Hero;
