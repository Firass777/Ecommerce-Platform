import React from 'react';
import { Link } from 'react-router-dom';

const SeasonCard = ({ name, description, image, path }) => (
  <Link 
    to={path} 
    className="group relative block h-full w-full overflow-hidden rounded-2xl transition-all duration-700 hover:shadow-2xl"
  >
    <div className="relative h-full w-full">
      <img 
        src={image} 
        alt={name}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70"></div>
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white transition-all duration-500 group-hover:pb-8">
        <div className="mb-2 flex items-center gap-2">
          <div className="h-0.5 w-6 bg-white transition-all duration-500 group-hover:w-8"></div>
          <span className="text-sm font-medium uppercase tracking-wider text-white/80">{name}</span>
        </div>
        <h3 className="text-2xl font-bold">{name} Toys</h3>
        <p className="mt-1 text-white/90">{description}</p>
        <button className="mt-4 flex items-center gap-1 text-sm font-medium uppercase tracking-wider opacity-0 transition-all duration-300 group-hover:opacity-100">
          Explore
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  </Link>
);

const Categories = () => {
  const seasons = [
    { 
      name: 'Summer', 
      description: 'Outdoor toys and water play for sunny days', 
      image: 'https://www.outdoortoys.com/cdn/shop/articles/the-9-best-outdoor-water-toys-to-buy-ready-for-summer-975879_800x.webp?v=1716560378', 
      path: '/summer' 
    },
    { 
      name: 'Winter', 
      description: 'Indoor games and cozy play sets for cold days', 
      image: 'https://www.parentmap.com/sites/default/files/styles/1180x660_scaled_cropped/public/2024-01/kids%20on%20a%20sled%20day%20with%20the%20best%20snow%20toys%20and%20gear_istock.jpg?itok=pkboXRMd', 
      path: '/winter' 
    },
    { 
      name: 'Spring', 
      description: 'Educational toys and garden activities', 
      image: 'https://images.squarespace-cdn.com/content/v1/6530f74c2ea33729e76f804e/1d38d1ab-0593-4ee0-adb4-090ab6e123aa/gardening.png', 
      path: '/spring' 
    },
    { 
      name: 'Autumn', 
      description: 'Creative crafts and building sets', 
      image: 'https://m.media-amazon.com/images/I/71zwBrFHo7L.jpg', 
      path: '/autumn' 
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50">
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
            Seasonal Toy Collections
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-600">
            Perfect playthings for every season of childhood
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {seasons.map((season) => (
            <SeasonCard key={season.name} {...season} />
          ))}
        </div>

        <div className="mt-24 flex flex-col items-center justify-center rounded-2xl bg-neutral-900 px-6 py-16 text-center text-white">
          <h2 className="text-3xl font-bold sm:text-4xl">Need Help Choosing?</h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-300">
            Our toy experts can help you find the perfect seasonal toys for your child.
          </p>
          <button className="mt-8 rounded-full bg-white px-8 py-3 text-sm font-medium uppercase tracking-wider text-neutral-900 transition-colors hover:bg-neutral-200">
            Get Toy Recommendations
          </button>
        </div>
      </main>
    </div>
  );
};

export default Categories;