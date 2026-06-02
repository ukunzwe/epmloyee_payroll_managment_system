import { Link } from 'react-router-dom';
import { FiTrendingUp, FiUsers, FiLayers, FiDollarSign, FiFileText, FiArrowRight } from 'react-icons/fi';

const Homepage = () => {
  const token = localStorage.getItem('token');
  return (
    <div className="min-h-screen bg-gradient-to-br from-darkblue-900 via-darkblue-800 to-darkblue-900">
      <div className="max-w-7xl mx-auto px-3 watch:px-2 xs:px-4 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between py-3 watch:py-2 xs:py-3 sm:py-4 lg:py-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 watch:w-5 watch:h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 bg-white rounded flex items-center justify-center">
              <span className="text-darkblue-800 font-black text-xs watch:text-[8px] xs:text-[10px] sm:text-xs">EP</span>
            </div>
            <span className="font-bold text-sm watch:text-[10px] xs:text-xs sm:text-sm lg:text-lg text-white tracking-wide">EPMS</span>
          </div>
          <div className="flex gap-2 watch:gap-1 xs:gap-1.5 sm:gap-2">
            {token ? (
              <Link to="/dashboard" className="btn-primary text-xs watch:text-[8px] xs:text-[10px] sm:text-xs px-3 watch:px-1.5 xs:px-2 sm:px-3 py-1.5 watch:py-1 xs:py-1 sm:py-1.5">
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn-outline text-xs watch:text-[8px] xs:text-[10px] sm:text-xs px-3 watch:px-1.5 xs:px-2 sm:px-3 py-1.5 watch:py-1 xs:py-1 sm:py-1.5 border-white text-white hover:bg-white hover:text-darkblue-800">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-xs watch:text-[8px] xs:text-[10px] sm:text-xs px-3 watch:px-1.5 xs:px-2 sm:px-3 py-1.5 watch:py-1 xs:py-1 sm:py-1.5">
                  Register
                </Link>
              </>
            )}
          </div>
        </header>

        <div className="flex flex-col items-center justify-center text-center py-10 watch:py-4 xs:py-6 sm:py-12 lg:py-20">
          <div className="inline-flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1 watch:px-2 watch:py-0.5 xs:px-2.5 xs:py-1 sm:px-4 sm:py-1.5 mb-4 watch:mb-2 xs:mb-3 sm:mb-4 lg:mb-6">
            <FiTrendingUp size={12} className="text-darkblue-200" />
            <span className="text-darkblue-200 text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium">Full-Stack Payroll Solution</span>
          </div>
          <h1 className="text-2xl watch:text-sm xs:text-lg sm:text-3xl md:text-5xl lg:text-7xl font-bold text-white mb-3 watch:mb-1 xs:mb-2 sm:mb-3 lg:mb-6 leading-tight">
            Employee Payroll <br /><span className="text-darkblue-200">Management System</span>
          </h1>
          <p className="text-xs watch:text-[8px] xs:text-[10px] sm:text-sm md:text-base lg:text-xl text-darkblue-100 max-w-2xl mb-6 watch:mb-3 xs:mb-4 sm:mb-6 lg:mb-12 px-2">
            Streamline payroll processing, manage employee records, track departments, and generate reports in one place.
          </p>
          {token ? (
            <Link to="/dashboard" className="flex items-center gap-2 bg-white text-darkblue-800 px-5 watch:px-3 xs:px-4 sm:px-6 lg:px-8 py-2.5 watch:py-1.5 xs:py-2 sm:py-2.5 lg:py-4 rounded-xl text-sm watch:text-[10px] xs:text-xs sm:text-sm lg:text-lg font-bold hover:bg-darkblue-100 transition-all hover:scale-105 shadow-lg">
              Go to Dashboard <FiArrowRight size={16} className="watch:hidden xs:inline" />
            </Link>
          ) : (
            <Link to="/login" className="flex items-center gap-2 bg-white text-darkblue-800 px-5 watch:px-3 xs:px-4 sm:px-6 lg:px-8 py-2.5 watch:py-1.5 xs:py-2 sm:py-2.5 lg:py-4 rounded-xl text-sm watch:text-[10px] xs:text-xs sm:text-sm lg:text-lg font-bold hover:bg-darkblue-100 transition-all hover:scale-105 shadow-lg">
              Get Started <FiArrowRight size={16} className="watch:hidden xs:inline" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-2 watch:grid-cols-2 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 watch:gap-1 xs:gap-1.5 sm:gap-3 lg:gap-6 pb-10 watch:pb-4 xs:pb-6 sm:pb-8 lg:pb-12">
          {[
            { icon: FiUsers, title: 'Employees', desc: 'Manage records' },
            { icon: FiLayers, title: 'Departments', desc: 'Organize teams' },
            { icon: FiDollarSign, title: 'Salary', desc: 'Process payroll' },
            { icon: FiFileText, title: 'Reports', desc: 'Export analytics' },
          ].map((item, i) => (
            <div key={i} className="bg-white/5 backdrop-blur rounded-xl watch:rounded-lg xs:rounded-lg sm:rounded-xl p-3 watch:p-1.5 xs:p-2 sm:p-3 lg:p-6 text-center hover:bg-white/10 transition-all border border-white/5">
              <div className="inline-flex p-2 watch:p-1 xs:p-1.5 sm:p-2 lg:p-3 bg-darkblue-600 rounded-lg watch:rounded xs:rounded sm:rounded-lg text-white mb-1.5 watch:mb-1 xs:mb-1 sm:mb-1.5 lg:mb-3">
                <item.icon size={18} className="watch:w-3 watch:h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4 lg:w-6 lg:h-6" />
              </div>
              <h3 className="text-xs watch:text-[8px] xs:text-[10px] sm:text-sm lg:text-lg font-semibold text-white mb-0.5 watch:mb-0 xs:mb-0 sm:mb-0.5 lg:mb-1">{item.title}</h3>
              <p className="text-[10px] watch:text-[7px] xs:text-[8px] sm:text-xs lg:text-sm text-darkblue-200">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-white/5 py-4 watch:py-2 xs:py-3 sm:py-4 lg:py-6 text-center text-darkblue-300 text-xs watch:text-[8px] xs:text-[10px] sm:text-xs">
          &copy; {new Date().getFullYear()} EPMS. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default Homepage;
