import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { FiUsers, FiGrid, FiDollarSign, FiFileText, FiPlus, FiArrowRight } from 'react-icons/fi';

const Dashboard = () => {
  const [stats, setStats] = useState({ employees: 0, departments: 0, salaries: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [empRes, deptRes, salRes] = await Promise.all([
          api.get('/employee'),
          api.get('/department'),
          api.get('/salary'),
        ]);
        setStats({
          employees: empRes.data.length,
          departments: deptRes.data.length,
          salaries: salRes.data.length,
        });
      } catch {
        // handled
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const cards = [
    { label: 'Total Employees', value: stats.employees, icon: FiUsers, link: '/employee', shade: '600' },
    { label: 'Departments', value: stats.departments, icon: FiGrid, link: '/department', shade: '500' },
    { label: 'Salary Records', value: stats.salaries, icon: FiDollarSign, link: '/salary', shade: '700' },
    { label: 'Reports', value: 'View', icon: FiFileText, link: '/reports', shade: '800' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 watch:h-6 xs:h-8 w-8 watch:w-6 xs:w-8 border-2 border-darkblue-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4 watch:mb-2 xs:mb-3 sm:mb-4 lg:mb-6">
        <h1 className="text-lg watch:text-xs xs:text-sm sm:text-xl lg:text-3xl font-bold text-darkblue-800">Dashboard</h1>
      </div>

      <div className="grid grid-cols-2 watch:grid-cols-2 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 watch:gap-1 xs:gap-1.5 sm:gap-3 lg:gap-4 mb-4 watch:mb-2 xs:mb-3 sm:mb-4 lg:mb-6">
        {cards.map((card, i) => (
          <Link key={i} to={card.link}
            className="card p-3 watch:p-1.5 xs:p-2 sm:p-3 lg:p-5 hover:shadow-md transition-all group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] watch:text-[7px] xs:text-[8px] sm:text-xs lg:text-sm text-darkblue-300 font-medium">{card.label}</p>
                <p className="text-base watch:text-xs xs:text-sm sm:text-lg lg:text-3xl font-bold text-darkblue-800 mt-0.5 watch:mt-0 xs:mt-0 sm:mt-0.5">{card.value}</p>
              </div>
              <div className={`p-2 watch:p-1 xs:p-1.5 sm:p-2 lg:p-3 rounded-lg watch:rounded xs:rounded sm:rounded-lg bg-darkblue-${card.shade} text-white group-hover:scale-110 transition-transform`}>
                <card.icon size={20} className="watch:w-3 watch:h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="card p-3 watch:p-1.5 xs:p-2 sm:p-3 lg:p-5">
        <h2 className="text-sm watch:text-[10px] xs:text-xs sm:text-sm lg:text-lg font-semibold text-darkblue-800 mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3">Quick Actions</h2>
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2 watch:gap-1 xs:gap-1.5 sm:gap-2 lg:gap-3">
          {[
            { to: '/employee', label: 'Add Employee', icon: FiUsers },
            { to: '/department', label: 'Add Department', icon: FiGrid },
            { to: '/salary', label: 'Add Salary', icon: FiDollarSign },
          ].map((item, i) => (
            <Link key={i} to={item.to}
              className="flex items-center justify-between gap-1.5 p-2.5 watch:p-1.5 xs:p-2 sm:p-2.5 lg:p-3 border-2 border-dashed border-darkblue-200 rounded-lg text-darkblue-600 hover:bg-darkblue-50 hover:border-darkblue-400 transition-all group text-xs watch:text-[8px] xs:text-[9px] sm:text-xs lg:text-sm font-medium">
              <span className="flex items-center gap-1.5">
                <item.icon size={14} className="watch:w-2.5 watch:h-2.5 xs:w-3 xs:h-3 sm:w-3.5 sm:h-3.5" />
                {item.label}
              </span>
              <FiPlus size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
