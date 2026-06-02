import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { FiPlus, FiX, FiUsers, FiSearch, FiTrash2 } from 'react-icons/fi';

const Employee = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    employeeNumber: '', firstName: '', lastName: '', address: '',
    position: '', telephone: '', gender: 'Male', hiredDate: '', departmentId: '',
  });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [empRes, deptRes] = await Promise.all([api.get('/employee'), api.get('/department')]);
      setEmployees(empRes.data);
      setDepartments(deptRes.data);
    } catch { /* handled */ } finally { setLoading(false); }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.departmentId) { toast.error('Please select a department'); return; }
    try {
      const res = await api.post('/employee', form);
      setEmployees([...employees, res.data.employee]);
      toast.success(res.data.message);
      setForm({ employeeNumber: '', firstName: '', lastName: '', address: '', position: '', telephone: '', gender: 'Male', hiredDate: '', departmentId: '' });
      setShowForm(false);
    } catch { /* handled */ }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this employee?')) return;
    try {
      await api.delete(`/employee/${id}`);
      setEmployees(employees.filter(e => e._id !== id));
      toast.success('Employee deleted');
    } catch { /* handled */ }
  };

  const filtered = employees.filter(e =>
    `${e.firstName} ${e.lastName} ${e.employeeNumber} ${e.position}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 watch:gap-1 xs:gap-1.5 sm:gap-2 mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3 lg:mb-4">
        <h1 className="text-lg watch:text-xs xs:text-sm sm:text-xl lg:text-3xl font-bold text-darkblue-800">Employees</h1>
        <button onClick={() => { setShowForm(!showForm); setSearch(''); }}
          className="btn-primary flex items-center gap-1.5 text-xs watch:text-[8px] xs:text-[10px] sm:text-xs">
          {showForm ? <><FiX size={12} /> Cancel</> : <><FiPlus size={12} /> Add Employee</>}
        </button>
      </div>

      {!showForm && (
        <div className="relative mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3">
          <FiSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-darkblue-300" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-8 text-sm watch:text-[9px] xs:text-[10px] sm:text-xs"
            placeholder="Search employees..." />
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-3 watch:p-1.5 xs:p-2 sm:p-3 lg:p-5 mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3 lg:mb-4">
          <div className="flex items-center gap-2 mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3">
            <div className="p-1.5 bg-darkblue-600 rounded-lg text-white">
              <FiUsers size={14} className="watch:w-2.5 watch:h-2.5 xs:w-3 xs:h-3" />
            </div>
            <h2 className="text-sm watch:text-[10px] xs:text-xs sm:text-sm lg:text-base font-semibold text-darkblue-800">New Employee</h2>
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 watch:gap-1 xs:gap-1.5 sm:gap-2 lg:gap-3">
            {[
              { label: 'Employee Number *', name: 'employeeNumber', type: 'text' },
              { label: 'First Name *', name: 'firstName', type: 'text' },
              { label: 'Last Name *', name: 'lastName', type: 'text' },
              { label: 'Address *', name: 'address', type: 'text' },
              { label: 'Position *', name: 'position', type: 'text' },
              { label: 'Telephone *', name: 'telephone', type: 'text' },
            ].map((f) => (
              <div key={f.name}>
                <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">{f.label}</label>
                <input type={f.type} name={f.name} value={form[f.name]} onChange={handleChange} required
                  className="input-field text-sm watch:text-[9px] xs:text-[10px] sm:text-xs" />
              </div>
            ))}
            <div>
              <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">Gender *</label>
              <select name="gender" value={form.gender} onChange={handleChange} required className="input-field text-sm watch:text-[9px] xs:text-[10px] sm:text-xs">
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">Hired Date *</label>
              <input type="date" name="hiredDate" value={form.hiredDate} onChange={handleChange} required
                className="input-field text-sm watch:text-[9px] xs:text-[10px] sm:text-xs" />
            </div>
            <div>
              <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">Department *</label>
              <select name="departmentId" value={form.departmentId} onChange={handleChange} required className="input-field text-sm watch:text-[9px] xs:text-[10px] sm:text-xs">
                <option value="">Select Department</option>
                {departments.map((d) => (
                  <option key={d._id} value={d._id}>{d.departmentName} ({d.departmentCode})</option>
                ))}
              </select>
            </div>
          </div>
          <button type="submit" className="btn-primary mt-3 watch:mt-1.5 xs:mt-2 sm:mt-3">Save Employee</button>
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
                  <th className="table-cell">Emp #</th>
                  <th className="table-cell">Name</th>
                  <th className="table-cell hidden xs:table-cell">Position</th>
                  <th className="table-cell hidden sm:table-cell">Dept</th>
                  <th className="table-cell hidden watch:table-cell">Gender</th>
                  <th className="table-cell hidden md:table-cell">Phone</th>
                  <th className="table-cell hidden lg:table-cell">Hired</th>
                  <th className="table-cell w-12">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-darkblue-100">
                {filtered.map((emp) => (
                  <tr key={emp._id} className="hover:bg-darkblue-50 transition-colors">
                    <td className="table-cell font-medium">{emp.employeeNumber}</td>
                    <td className="table-cell">{emp.firstName} {emp.lastName}</td>
                    <td className="table-cell hidden xs:table-cell">{emp.position}</td>
                    <td className="table-cell hidden sm:table-cell">{emp.departmentId?.departmentName || 'N/A'}</td>
                    <td className="table-cell hidden watch:table-cell">{emp.gender}</td>
                    <td className="table-cell hidden md:table-cell">{emp.telephone}</td>
                    <td className="table-cell hidden lg:table-cell">{new Date(emp.hiredDate).toLocaleDateString()}</td>
                    <td className="table-cell">
                      <button onClick={() => handleDelete(emp._id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                        title="Delete employee">
                        <FiTrash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={8} className="table-cell text-center text-darkblue-300 py-6">No employees found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employee;
