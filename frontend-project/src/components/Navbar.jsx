import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiLogOut, FiGrid, FiUsers, FiDollarSign, FiFileText, FiHome } from 'react-icons/fi';

const navLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: FiHome },
  { to: '/employee', label: 'Employee', icon: FiUsers },
  { to: '/department', label: 'Department', icon: FiGrid },
  { to: '/salary', label: 'Salary', icon: FiDollarSign },
  { to: '/reports', label: 'Reports', icon: FiFileText },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { logout, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-darkblue-700 text-white shadow-lg select-none">
      <div className="max-w-7xl mx-auto px-2 watch:px-1 xs:px-3 sm:px-4">
        <div className="flex items-center justify-between h-12 watch:h-10 xs:h-12 sm:h-14">
          <Link to="/" className="flex items-center gap-1.5 group">
            <div className="w-6 h-6 watch:w-5 watch:h-5 xs:w-6 xs:h-6 bg-white rounded flex items-center justify-center">
              <span className="text-darkblue-700 font-black text-xs watch:text-[10px] xs:text-xs">EP</span>
            </div>
            <span className="font-bold text-sm watch:text-[10px] xs:text-xs sm:text-sm tracking-wide group-hover:text-darkblue-200 transition-colors">EPMS</span>
          </Link>

          <div className="hidden sm:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all duration-150 ${
                  isActive(link.to)
                    ? 'bg-darkblue-800 text-white shadow-inner'
                    : 'text-darkblue-200 hover:bg-darkblue-600 hover:text-white'
                }`}
              >
                <link.icon size={14} />
                {link.label}
              </Link>
            ))}
            {user && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-darkblue-200 hover:bg-darkblue-800 hover:text-white transition-all duration-150 ml-2"
              >
                <FiLogOut size={14} />
                Logout
              </button>
            )}
          </div>

          <button
            className="sm:hidden p-1.5 rounded-md hover:bg-darkblue-600 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="sm:hidden bg-darkblue-800 border-t border-darkblue-600 pb-2 px-2 watch:px-1 xs:px-3 animate-fadeIn">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm watch:text-[10px] xs:text-xs font-medium mt-1 ${
                isActive(link.to)
                  ? 'bg-darkblue-700 text-white'
                  : 'text-darkblue-200 hover:bg-darkblue-600 hover:text-white'
              }`}
            >
              <link.icon size={14} />
              {link.label}
            </Link>
          ))}
          {user && (
            <button
              onClick={() => { handleLogout(); setOpen(false); }}
              className="flex items-center gap-2 w-full px-3 py-2 rounded-md text-sm watch:text-[10px] xs:text-xs font-medium text-darkblue-200 hover:bg-darkblue-600 hover:text-white mt-1"
            >
              <FiLogOut size={14} />
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
