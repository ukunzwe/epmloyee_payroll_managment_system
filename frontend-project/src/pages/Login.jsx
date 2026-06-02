import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';
import { FiLock, FiUser, FiLogIn, FiArrowLeft } from 'react-icons/fi';

const Login = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/auth/login', form);
      login(res.data.token, res.data.username);
      toast.success(res.data.message);
      navigate('/dashboard');
    } catch {
      // handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-darkblue-900 via-darkblue-800 to-darkblue-900 flex items-center justify-center px-3 watch:px-2 xs:px-4 sm:px-6">
      <div className="bg-white rounded-2xl watch:rounded-xl xs:rounded-xl sm:rounded-2xl shadow-xl w-full max-w-sm watch:max-w-[220px] xs:max-w-[280px] sm:max-w-sm p-5 watch:p-2.5 xs:p-3.5 sm:p-5 lg:p-8">
        <div className="text-center mb-5 watch:mb-2 xs:mb-3 sm:mb-4 lg:mb-6">
          <div className="w-10 h-10 watch:w-6 watch:h-6 xs:w-8 xs:h-8 sm:w-10 sm:h-10 bg-darkblue-600 rounded-xl watch:rounded-lg xs:rounded-lg flex items-center justify-center mx-auto mb-2 watch:mb-1 xs:mb-1.5 sm:mb-2">
            <FiLock size={20} className="text-white watch:w-3 watch:h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5" />
          </div>
          <h1 className="text-xl watch:text-sm xs:text-base sm:text-lg lg:text-2xl font-bold text-darkblue-800">Welcome Back</h1>
          <p className="text-xs watch:text-[9px] xs:text-[10px] sm:text-xs lg:text-sm text-darkblue-300 mt-0.5 watch:mt-0 xs:mt-0 sm:mt-0.5">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 watch:space-y-1.5 xs:space-y-2 sm:space-y-3 lg:space-y-4">
          <div>
            <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5 watch:mb-0 xs:mb-0 sm:mb-0.5">Username</label>
            <div className="relative">
              <FiUser size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-darkblue-300 watch:w-2.5 watch:h-2.5 xs:w-3 xs:h-3" />
              <input type="text" name="username" value={form.username} onChange={handleChange} required
                className="input-field pl-8 watch:pl-6 xs:pl-7 sm:pl-8 watch:text-[9px] xs:text-[10px]"
                placeholder="Enter username" />
            </div>
          </div>
          <div>
            <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">Password</label>
            <div className="relative">
              <FiLock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-darkblue-300 watch:w-2.5 watch:h-2.5 xs:w-3 xs:h-3" />
              <input type="password" name="password" value={form.password} onChange={handleChange} required
                className="input-field pl-8 watch:pl-6 xs:pl-7 sm:pl-8 watch:text-[9px] xs:text-[10px]"
                placeholder="Enter password" />
            </div>
          </div>
          <button type="submit" disabled={loading}
            className="w-full bg-darkblue-600 text-white py-2.5 watch:py-1.5 xs:py-2 sm:py-2.5 rounded-lg font-medium text-sm watch:text-[9px] xs:text-[10px] sm:text-xs lg:text-sm hover:bg-darkblue-700 active:bg-darkblue-800 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
            <FiLogIn size={14} className="watch:hidden xs:inline" />
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-4 watch:mt-2 xs:mt-2.5 sm:mt-3 lg:mt-5 text-center space-y-1.5 watch:space-y-1 xs:space-y-1 sm:space-y-1.5">
          <Link to="/forgot-password" className="text-xs watch:text-[8px] xs:text-[9px] sm:text-xs text-darkblue-600 hover:text-darkblue-800 hover:underline block font-medium">
            Forgot Password?
          </Link>
          <p className="text-xs watch:text-[8px] xs:text-[9px] sm:text-xs text-darkblue-300">
            No account?{' '}
            <Link to="/register" className="text-darkblue-600 font-semibold hover:underline">Register</Link>
          </p>
          <Link to="/" className="inline-flex items-center gap-1 text-xs watch:text-[8px] xs:text-[9px] sm:text-xs text-darkblue-300 hover:text-darkblue-600 mt-1">
            <FiArrowLeft size={10} /> Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
