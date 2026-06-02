import Navbar from './Navbar';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
  const { user } = useAuth();
  return (
    <div className="min-h-screen bg-darkblue-50">
      {user && <Navbar />}
      <main className={user
        ? 'max-w-7xl mx-auto px-2 watch:px-1 xs:px-3 sm:px-4 lg:px-6 py-3 watch:py-1 xs:py-2 sm:py-4 lg:py-6'
        : ''}
      >
        {children}
      </main>
    </div>
  );
};

export default Layout;
