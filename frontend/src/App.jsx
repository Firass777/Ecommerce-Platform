import { Link, Routes, Route, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import axios from 'axios';

import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Users from "./components/SuperAdmin/Users";
import AdminProducts from "./components/Admin/AdminProducts";
import AdminOrders from "./components/Admin/AdminOrder";
import Categories from "./components/Client/Categories/Categories";
import Summer from "./components/Client/Categories/Sub_Categories/Summer";
import Winter from "./components/Client/Categories/Sub_Categories/Winter";
import Spring from "./components/Client/Categories/Sub_Categories/Spring";
import Autumn from "./components/Client/Categories/Sub_Categories/Autumn";
import Order from "./components/Client/Order";
import TrackOrder from "./components/Client/TrackOrder";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get('http://localhost:8000/api/user-id', {
        headers: {
          'Authorization': `Bearer ${token}`
        },
        params: {
          token: token
        }
      });

      if (response.data.status === 'success') {
        setUser({
          id: response.data.user_id,
          role: response.data.role
        });
      }
    } catch (error) {
      console.error('Error verifying token:', error);
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (userData) => {
    setUser({
      id: userData.id,
      role: userData.role
    });
    checkAuth(); // Force re-check of auth status
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 overflow-x-hidden flex flex-col" style={{ overflow: 'hidden' }}>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
        <div className="container mx-auto flex justify-between items-center py-4 px-6">
          <h1 className="text-2xl font-bold text-blue-600">E-Shop</h1>
          <ul className="flex space-x-6">
            <li>
              <Link to="/" className="text-gray-700 hover:text-blue-500 font-medium">
                Home
              </Link>
            </li>

            {!user ? (
              <>
                <li>
                  <Link to="/login" className="text-gray-700 hover:text-blue-500 font-medium">
                    Login
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="text-gray-700 hover:text-blue-500 font-medium">
                    Register
                  </Link>
                </li>
              </>
            ) : user.role === 'client' ? (
              <>
                <li>
                  <Link to="/categories" className="text-gray-700 hover:text-blue-500 font-medium">
                    Shop Now
                  </Link>
                </li>
                <li>
                  <Link to="/trackorder" className="text-gray-700 hover:text-blue-500 font-medium">
                    Your Orders
                  </Link>
                </li>
                <li>
                  <button onClick={handleLogout} className="text-gray-700 hover:text-blue-500 font-medium">
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                {user.role === 'admin' && (
                  <>
                    <li>
                      <Link to="/aproducts" className="text-gray-700 hover:text-blue-500 font-medium">
                        Products
                      </Link>
                    </li>
                    <li>
                      <Link to="/aorder" className="text-gray-700 hover:text-blue-500 font-medium">
                        Orders
                      </Link>
                    </li>
                  </>
                )}
                {user.role === 'superadmin' && (
                  <li>
                    <Link to="/users" className="text-gray-700 hover:text-blue-500 font-medium">
                      Users
                    </Link>
                  </li>
                )}
                <li>
                  <button onClick={handleLogout} className="text-gray-700 hover:text-blue-500 font-medium">
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/users" element={<Users />} />

          <Route path="/aproducts" element={<AdminProducts />} />
          <Route path="/aorder" element={<AdminOrders />} />    

          <Route path="/categories" element={<Categories />} />          

          <Route path="/summer" element={<Summer />} />          
          <Route path="/winter" element={<Winter />} />     
          <Route path="/spring" element={<Spring />} />    
          <Route path="/autumn" element={<Autumn />} />    

          <Route path="/order" element={<Order />} />   
          <Route path="/trackorder" element={<TrackOrder />} />   
        </Routes>
      </div>
    </div>
  );
}

export default App;