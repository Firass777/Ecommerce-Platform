const Home = () => {
  return (
    <section className="text-center py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="mb-24" data-aos="fade-up">
          <h1 className="text-5xl font-extrabold mb-6 text-indigo-700">
            Welcome to E-Shop Toys
          </h1>
          <p className="text-xl mb-12 text-gray-600">
            Where imagination comes to life! Discover the best toys for your little ones.
          </p>
          <div className="flex justify-center">
            <a
              href="/categories"
              className="px-8 py-4 bg-pink-500 hover:bg-pink-600 text-white text-lg rounded-full transition duration-300 shadow-lg hover:shadow-xl"
              data-aos="zoom-in"
            >
              Shop Now
            </a>
          </div>
        </div>

        {/* New Arrivals */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold mb-16 text-indigo-700">New Arrivals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-2"
                data-aos="fade-up"
              >
                <div className="h-48 bg-blue-100 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-gray-500">Toy Image {item}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">Awesome Toy {item}</h3>
                <p className="text-gray-600 mb-4">$29.99</p>
                <button className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition duration-300">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Sale Section */}
        <div className="mb-24 py-12 bg-pink-50 rounded-xl">
          <h2 className="text-3xl font-bold mb-4 text-indigo-700">Hot Deals</h2>
          <p className="text-lg text-pink-600 mb-12">Up to 50% Off Selected Items!</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 relative"
                data-aos="fade-up"
              >
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  SALE
                </div>
                <div className="h-48 bg-yellow-100 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-gray-500">Discount Toy {item}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">Super Toy {item}</h3>
                <div className="flex justify-center gap-4 mb-4">
                  <span className="text-gray-400 line-through">$49.99</span>
                  <span className="text-red-500 font-bold">$24.99</span>
                </div>
                <button className="w-full py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-lg transition duration-300">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold mb-16 text-indigo-700">Shop by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {['Building', 'Dolls', 'Educational', 'Outdoor', 'Puzzles', 'Electronic'].map((category) => (
              <div
                key={category}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 cursor-pointer group"
                data-aos="fade-up"
              >
                <div className="h-32 bg-indigo-100 rounded-lg mb-4 flex items-center justify-center group-hover:bg-indigo-200 transition duration-300">
                  <span className="text-gray-500">{category}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">{category} Toys</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Best Sellers */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold mb-16 text-indigo-700">Best Sellers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-2"
                data-aos="fade-up"
              >
                <div className="h-48 bg-green-100 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-gray-500">Popular Toy {item}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">Best Seller {item}</h3>
                <p className="text-gray-600 mb-4">$39.99</p>
                <button className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition duration-300">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-24 py-12 bg-indigo-50 rounded-xl">
          <h2 className="text-3xl font-bold mb-16 text-indigo-700">What Parents Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
            {[
              {
                quote: "My kids love the toys from E-Shop! Great quality and fast shipping.",
                name: "Sarah M.",
                role: "Parent"
              },
              {
                quote: "The educational toys have really helped my child's development. Highly recommend!",
                name: "Michael T.",
                role: "Teacher"
              },
              {
                quote: "Excellent customer service and the toys last much longer than others we've tried.",
                name: "Lisa K.",
                role: "Parent"
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-md"
                data-aos="fade-up"
              >
                <p className="text-lg text-gray-700 mb-6 italic">"{testimonial.quote}"</p>
                <p className="font-semibold text-indigo-700">{testimonial.name}</p>
                <p className="text-gray-500">{testimonial.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="py-16 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-xl text-white">
          <h2 className="text-3xl font-bold mb-6">Join Our Newsletter</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get exclusive offers, toy recommendations, and updates on new arrivals!
          </p>
          <div className="max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-grow px-4 py-3 rounded-l-lg focus:outline-none text-gray-800"
            />
            <button className="px-6 py-3 bg-indigo-800 hover:bg-indigo-900 rounded-r-lg transition duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;