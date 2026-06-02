import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { FiPlus, FiX, FiGrid, FiSearch, FiTrash2 } from 'react-icons/fi';

const Department = () => {
  const [departments, setDepartments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ departmentCode: '', departmentName: '' });

  useEffect(() => { fetchDepartments(); }, []);

  const fetchDepartments = async () => {
    try {
      const res = await api.get('/department');
      setDepartments(res.data);
    } catch { /* handled */ } finally { setLoading(false); }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/department', form);
      setDepartments([...departments, res.data.department]);
      toast.success(res.data.message);
      setForm({ departmentCode: '', departmentName: '' });
      setShowForm(false);
    } catch { /* handled */ }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this department?')) return;
    try {
      await api.delete(`/department/${id}`);
      setDepartments(departments.filter(d => d._id !== id));
      toast.success('Department deleted');
    } catch { /* handled */ }
  };

  const filtered = departments.filter(d =>
    `${d.departmentCode} ${d.departmentName}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 watch:gap-1 xs:gap-1.5 sm:gap-2 mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3 lg:mb-4">
        <h1 className="text-lg watch:text-xs xs:text-sm sm:text-xl lg:text-3xl font-bold text-darkblue-800">Departments</h1>
        <button onClick={() => { setShowForm(!showForm); setSearch(''); }}
          className="btn-primary flex items-center gap-1.5 text-xs watch:text-[8px] xs:text-[10px] sm:text-xs">
          {showForm ? <><FiX size={12} /> Cancel</> : <><FiPlus size={12} /> Add Department</>}
        </button>
      </div>

      {!showForm && (
        <div className="relative mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3">
          <FiSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-darkblue-300" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-8 text-sm watch:text-[9px] xs:text-[10px] sm:text-xs"
            placeholder="Search departments..." />
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-3 watch:p-1.5 xs:p-2 sm:p-3 lg:p-5 mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3 lg:mb-4">
          <div className="flex items-center gap-2 mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3">
            <div className="p-1.5 bg-darkblue-600 rounded-lg text-white">
              <FiGrid size={14} className="watch:w-2.5 watch:h-2.5 xs:w-3 xs:h-3" />
            </div>
            <h2 className="text-sm watch:text-[10px] xs:text-xs sm:text-sm lg:text-base font-semibold text-darkblue-800">New Department</h2>
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 watch:gap-1 xs:gap-1.5 sm:gap-2 lg:gap-3">
            <div>
              <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">Department Code *</label>
              <input type="text" name="departmentCode" value={form.departmentCode} onChange={handleChange} required
                className="input-field text-sm watch:text-[9px] xs:text-[10px] sm:text-xs" />
            </div>
            <div>
              <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">Department Name *</label>
              <input type="text" name="departmentName" value={form.departmentName} onChange={handleChange} required
                className="input-field text-sm watch:text-[9px] xs:text-[10px] sm:text-xs" />
            </div>
          </div>
          <button type="submit" className="btn-primary mt-3 watch:mt-1.5 xs:mt-2 sm:mt-3">Save Department</button>
        </form>
      )}

      {loading ? (
        <div className="flex justify-center py-8"><div className="animate-spin rounded-full h-6 w-6 border-2 border-darkblue-600 border-t-transparent"></div></div>
      ) : (
        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="table-header">
                <tr>
                  <th className="table-cell">Code</th>
                  <th className="table-cell">Name</th>
                  <th className="table-cell w-12">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-darkblue-100">
                {filtered.map((dept) => (
                  <tr key={dept._id} className="hover:bg-darkblue-50 transition-colors">
                    <td className="table-cell font-medium">{dept.departmentCode}</td>
                    <td className="table-cell">{dept.departmentName}</td>
                    <td className="table-cell">
                      <button onClick={() => handleDelete(dept._id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                        title="Delete department">
                        <FiTrash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={3} className="table-cell text-center text-darkblue-300 py-6">No departments found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Department;
