import { useState, useEffect } from 'react';
import { fetchProducts, fetchBlogPosts, fetchTestimonials, fetchEvents } from '../utils/api';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import FeaturedProducts from '../components/FeaturedProducts';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import BlogPreview from '../components/BlogPreview';
import EventsCarousel from '../components/EventsCarousel';

const Home = () => {
    const [data, setData] = useState({
        products: [],
        blogPosts: [],
        testimonials: [],
        events: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [products, blogPosts, testimonials, events] = await Promise.all([
                    fetchProducts(),
                    fetchBlogPosts(),
                    fetchTestimonials(),
                    fetchEvents()
                ]);

                // Filter featured products
                const featured = products.filter(p => p.isFeatured).slice(0, 8);

                // Sort blog posts by date descending
                const sortedBlogPosts = blogPosts.sort((a, b) => new Date(b.date) - new Date(a.date));

                setData({
                    products: featured,
                    blogPosts: sortedBlogPosts,
                    testimonials,
                    events
                });
            } catch (error) {
                console.error("Failed to load homepage data", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;

    return (
        <>
            <SEO title="Home" />
            <Hero />
            <FeaturedProducts products={data.products} />

            {/* Event Highlights */}
            <EventsCarousel events={data.events} />

            <BlogPreview posts={data.blogPosts} />

            {/* Testimonials Section */}
            <section className="py-16 bg-amber-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold font-serif text-center text-amber-900 mb-12">What Our Customers Say</h2>

                    {/* Static Grid for first 3 */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {data.testimonials.slice(0, 3).map((testimonial) => (
                            <div key={testimonial.id} className="bg-white p-8 rounded-2xl shadow-sm text-center">
                                <p className="text-lg text-gray-700 italic mb-6">"{testimonial.quote}"</p>
                                <div className="flex items-center justify-center gap-4">
                                    <img
                                        src={testimonial.photo || (testimonial.gender === 'female' ? 'https://avatar.iran.liara.run/public/girl' : 'https://avatar.iran.liara.run/public/boy')}
                                        alt={testimonial.name}
                                        className="w-12 h-12 rounded-full object-cover"
                                    />
                                    <div className="text-left">
                                        <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                        <p className="text-sm text-gray-500">{testimonial.location}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Carousel for remaining */}
                    {data.testimonials.length > 3 && (
                        <TestimonialsCarousel testimonials={data.testimonials.slice(3)} />
                    )}
                </div>
            </section>

            {/* Location Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold font-serif text-amber-900 mb-8">Visit Us</h2>
                    <div className="max-w-4xl mx-auto bg-gray-100 h-[400px] rounded-xl overflow-hidden relative">
                        {/* Placeholder for Map */}
                        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                            <p>Google Maps Embed Would Go Here</p>
                        </div>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d247.9274095662936!2d85.3215269702157!3d27.653897012794733!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2snp!4v1765043819849!5m2!1sen!2snp"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            title="Store Location"
                        ></iframe>
                    </div>
                    <div className="mt-8">
                        <p className="font-bold text-xl text-gray-900">Satdobato, Lalitpur</p>
                        <p className="text-gray-600">Open Daily: 10 AM - 8 PM</p>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
