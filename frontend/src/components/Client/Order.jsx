import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Order = () => {
  const [cart, setCart] = useState({});
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [customerId, setCustomerId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    state: '',
    notes: ''
  });
  const navigate = useNavigate();

  const stateDeliveryCosts = {
    'ARIANA': 7,
    'BÉJA': 8,
    'BEN AROUS': 6,
    'BIZERTE': 8,
    'GABÈS': 9,
    'GAFSA': 9,
    'JENDOUBA': 8,
    'KAIROUAN': 8,
    'KASSERINE': 9,
    'KEBILI': 10,
    'EL KEF': 9,
    'MAHDIA': 8,
    'MANOUBA': 7,
    'MEDENINE': 10,
    'MONASTIR': 8,
    'NABEUL': 7,
    'SFAX': 8,
    'SIDI BOUZID': 9,
    'SILIANA': 8,
    'SOUSSE': 7,
    'TATAOUINE': 10,
    'TOZEUR': 10,
    'TUNIS': 5,
    'ZAGHOUAN': 7
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        
        if (!token) {
          throw new Error('No token found');
        }

        const userIdResponse = await axios.get('http://localhost:8000/api/user-id', {
          headers: {
            'Authorization': `Bearer ${token}`
          },
          params: {
            token: token
          }
        });

        if (userIdResponse.data.status === 'success') {
          setCustomerId(userIdResponse.data.user_id);
        } else {
          throw new Error(userIdResponse.data.message);
        }

        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
          setCart(JSON.parse(savedCart));
        }

        const productsResponse = await axios.get('http://localhost:8000/api/products');
        setProducts(productsResponse.data);
      } catch (error) {
        console.error('Error:', error.message);
        localStorage.removeItem('token');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateSubtotal = () => {
    return Object.entries(cart).reduce((total, [productId, quantity]) => {
      const product = products.find(p => p.id == productId);
      if (product) {
        const price = product.sale_percentage 
          ? product.price * (1 - product.sale_percentage / 100)
          : product.price;
        return total + (price * quantity);
      }
      return total;
    }, 0);
  };

  const calculateDeliveryCost = () => {
    if (!formData.state || !stateDeliveryCosts[formData.state]) return 0;
    return stateDeliveryCosts[formData.state] === -1 ? 0 : stateDeliveryCosts[formData.state];
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateDeliveryCost();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!customerId) {
      alert('Please login to place an order');
      navigate('/login');
      return;
    }

    if (stateDeliveryCosts[formData.state] === -1) {
      alert('Delivery is not available to your selected state');
      return;
    }

    const token = localStorage.getItem('token');
    
    try {
      const orderData = {
        name: formData.name,
        address: formData.address,
        phone: formData.phone,
        state: formData.state,
        notes: formData.notes,
        items: Object.entries(cart).map(([productId, quantity]) => {
          const product = products.find(p => p.id == productId);
          return {
            productId,
            name: product?.name || 'Unknown Product',
            quantity,
            price: product?.price || 0,
            sale_percentage: product?.sale_percentage || 0
          };
        }),
        subtotal: calculateSubtotal(),
        delivery_cost: calculateDeliveryCost(),
        total: calculateTotal()
      };

      const response = await axios.post('http://localhost:8000/api/orders', orderData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      alert('Order submitted successfully!');
      // Clear cart from local storage
      localStorage.removeItem('cart');
      setCart({});
      navigate('/');
    } catch (error) {
      console.error('Error:', error.response?.data?.message || error.message);
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      } else {
        alert('There was an error submitting your order. Please try again.');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="font-sans bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Complete Your Order</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            
            {Object.keys(cart).length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">Your cart is empty</p>
                <button 
                  onClick={() => navigate('/')}
                  className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div>
                <div className="divide-y divide-gray-200">
                  {Object.entries(cart).map(([productId, quantity]) => {
                    const product = products.find(p => p.id == productId);
                    if (!product) return null;
                    
                    const price = product.sale_percentage 
                      ? product.price * (1 - product.sale_percentage / 100)
                      : product.price;
                    
                    return (
                      <div key={productId} className="py-4 flex items-center">
                        <div className="flex-shrink-0 h-16 w-16 rounded-md overflow-hidden bg-gray-100">
                          {product.image_url ? (
                            <img
                              src={`http://localhost:8000${product.image_url}`}
                              alt={product.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center text-gray-400">
                              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z" />
                              </svg>
                            </div>
                          )}
                        </div>
                        <div className="ml-4 flex-1">
                          <h3 className="text-sm font-medium text-gray-900">{product.name}</h3>
                          <p className="text-sm text-gray-500">Quantity: {quantity}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-900">$ {price.toFixed(2)}</p>
                          <p className="text-xs text-gray-500">$ {(price * quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 border-t border-gray-200 pt-4">
                  <div className="flex justify-between py-2">
                    <span className="text-sm font-medium text-gray-600">Subtotal</span>
                    <span className="text-sm font-medium text-gray-900">$ {calculateSubtotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-sm font-medium text-gray-600">Delivery</span>
                    <span className="text-sm font-medium text-gray-900">
                      {formData.state && stateDeliveryCosts[formData.state] === -1 ? 
                        'Not Available' : 
                        `$ ${calculateDeliveryCost().toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-t border-gray-200 mt-2">
                    <span className="text-base font-bold text-gray-900">Total</span>
                    <span className="text-base font-bold text-gray-900">
                      {formData.state && stateDeliveryCosts[formData.state] === -1 ? 
                        'Delivery Not Available' : 
                        `$ ${calculateTotal().toFixed(2)}`}
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      id="delivery"
                      checked
                      readOnly
                      className="h-4 w-4 text-indigo-600 border-gray-300 rounded mt-1"
                    />
                    <label htmlFor="delivery" className="ml-2 block text-sm text-gray-700">
                      Deliver to my home address
                    </label>
                  </div>
                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      id="cash"
                      checked
                      readOnly
                      className="h-4 w-4 text-indigo-600 border-gray-300 rounded mt-1"
                    />
                    <label htmlFor="cash" className="ml-2 block text-sm text-gray-700">
                      Pay the delivery person directly
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Customer Information */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Customer Information</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">
                    State
                  </label>
                  <select
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    <option value="">Select your state</option>
                    {Object.keys(stateDeliveryCosts)
                      .sort()
                      .map(state => (
                        <option 
                          key={state} 
                          value={state}
                          disabled={stateDeliveryCosts[state] === -1}
                        >
                          {state} {stateDeliveryCosts[state] === -1 ? '(Not Available)' : `(${stateDeliveryCosts[state]} $)`}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                    Order Notes (Optional)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={Object.keys(cart).length === 0 || (formData.state && stateDeliveryCosts[formData.state] === -1)}
                    className={`w-full px-4 py-3 rounded-md shadow-sm text-white font-medium ${
                      Object.keys(cart).length === 0 || (formData.state && stateDeliveryCosts[formData.state] === -1) ? 
                      'bg-gray-400 cursor-not-allowed' : 
                      'bg-indigo-600 hover:bg-indigo-700'
                    }`}
                  >
                    Place Order
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;