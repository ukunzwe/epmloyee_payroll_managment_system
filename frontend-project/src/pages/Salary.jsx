import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { FiPlus, FiX, FiDollarSign, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';

const Salary = () => {
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    employeeId: '', grossSalary: '', totalDeduction: '', monthOfPayment: '',
  });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [salRes, empRes] = await Promise.all([api.get('/salary'), api.get('/employee')]);
      setSalaries(salRes.data);
      setEmployees(empRes.data);
    } catch { /* handled */ } finally { setLoading(false); }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm({ employeeId: '', grossSalary: '', totalDeduction: '', monthOfPayment: '' });
    setEditing(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.employeeId) { toast.error('Please select an employee'); return; }
    try {
      if (editing) {
        const res = await api.put(`/salary/${editing}`, form);
        setSalaries(salaries.map((s) => (s._id === editing ? res.data.salary : s)));
        toast.success(res.data.message);
      } else {
        const res = await api.post('/salary', form);
        setSalaries([...salaries, res.data.salary]);
        toast.success(res.data.message);
      }
      resetForm();
    } catch { /* handled */ }
  };

  const handleEdit = (salary) => {
    setForm({
      employeeId: salary.employeeId?._id || '',
      grossSalary: salary.grossSalary,
      totalDeduction: salary.totalDeduction,
      monthOfPayment: salary.monthOfPayment?.split('T')[0] || '',
    });
    setEditing(salary._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this salary record?')) return;
    try {
      await api.delete(`/salary/${id}`);
      setSalaries(salaries.filter((s) => s._id !== id));
      toast.success('Salary record deleted');
    } catch { /* handled */ }
  };

  const getNet = (g, d) => Number(g) - Number(d || 0);

  const filtered = salaries.filter(s =>
    `${s.employeeId?.firstName} ${s.employeeId?.lastName} ${s.employeeId?.employeeNumber}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 watch:gap-1 xs:gap-1.5 sm:gap-2 mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3 lg:mb-4">
        <h1 className="text-lg watch:text-xs xs:text-sm sm:text-xl lg:text-3xl font-bold text-darkblue-800">Salary Records</h1>
        <button onClick={() => { if (!showForm) resetForm(); setShowForm(!showForm); setSearch(''); }}
          className="btn-primary flex items-center gap-1.5 text-xs watch:text-[8px] xs:text-[10px] sm:text-xs">
          {showForm ? <><FiX size={12} /> Cancel</> : <><FiPlus size={12} /> Add Salary</>}
        </button>
      </div>

      {!showForm && (
        <div className="relative mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3">
          <FiSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-darkblue-300" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-8 text-sm watch:text-[9px] xs:text-[10px] sm:text-xs"
            placeholder="Search salary records..." />
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-3 watch:p-1.5 xs:p-2 sm:p-3 lg:p-5 mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3 lg:mb-4">
          <div className="flex items-center gap-2 mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3">
            <div className="p-1.5 bg-darkblue-600 rounded-lg text-white">
              <FiDollarSign size={14} className="watch:w-2.5 watch:h-2.5 xs:w-3 xs:h-3" />
            </div>
            <h2 className="text-sm watch:text-[10px] xs:text-xs sm:text-sm lg:text-base font-semibold text-darkblue-800">
              {editing ? 'Edit Salary' : 'New Salary Record'}
            </h2>
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 watch:gap-1 xs:gap-1.5 sm:gap-2 lg:gap-3">
            <div>
              <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">Employee *</label>
              <select name="employeeId" value={form.employeeId} onChange={handleChange} required className="input-field text-sm watch:text-[9px] xs:text-[10px] sm:text-xs">
                <option value="">Select Employee</option>
                {employees.map((emp) => (
                  <option key={emp._id} value={emp._id}>{emp.firstName} {emp.lastName} ({emp.employeeNumber})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">Gross Salary *</label>
              <input type="number" name="grossSalary" value={form.grossSalary} onChange={handleChange} required min="0" step="0.01"
                className="input-field text-sm watch:text-[9px] xs:text-[10px] sm:text-xs" />
            </div>
            <div>
              <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">Total Deduction</label>
              <input type="number" name="totalDeduction" value={form.totalDeduction} onChange={handleChange} min="0" step="0.01"
                className="input-field text-sm watch:text-[9px] xs:text-[10px] sm:text-xs" />
            </div>
            <div>
              <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">Month of Payment *</label>
              <input type="date" name="monthOfPayment" value={form.monthOfPayment} onChange={handleChange} required
                className="input-field text-sm watch:text-[9px] xs:text-[10px] sm:text-xs" />
            </div>
          </div>
          {form.grossSalary && (
            <div className="mt-2 watch:mt-1 xs:mt-1.5 sm:mt-2 p-2 watch:p-1 xs:p-1.5 sm:p-2 bg-darkblue-50 rounded-lg">
              <p className="text-xs watch:text-[8px] xs:text-[9px] sm:text-xs text-darkblue-600">
                <span className="font-semibold">Net Salary:</span>{' '}
                <span className="font-bold text-darkblue-800">${getNet(form.grossSalary, form.totalDeduction).toFixed(2)}</span>
                <span className="text-darkblue-300"> (Gross: ${Number(form.grossSalary).toFixed(2)} - Deduction: ${Number(form.totalDeduction || 0).toFixed(2)})</span>
              </p>
            </div>
          )}
          <button type="submit" className="btn-primary mt-3 watch:mt-1.5 xs:mt-2 sm:mt-3">{editing ? 'Update Salary' : 'Save Salary'}</button>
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
                  <th className="table-cell">Employee</th>
                  <th className="table-cell">Gross</th>
                  <th className="table-cell hidden xs:table-cell">Deduction</th>
                  <th className="table-cell">Net</th>
                  <th className="table-cell hidden sm:table-cell">Month</th>
                  <th className="table-cell">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-darkblue-100">
                {filtered.map((sal) => (
                  <tr key={sal._id} className="hover:bg-darkblue-50 transition-colors">
                    <td className="table-cell">
                      {sal.employeeId?.firstName} {sal.employeeId?.lastName}
                      <span className="text-darkblue-300 ml-0.5 text-[10px]">({sal.employeeId?.employeeNumber})</span>
                    </td>
                    <td className="table-cell">${Number(sal.grossSalary).toFixed(2)}</td>
                    <td className="table-cell hidden xs:table-cell">${Number(sal.totalDeduction).toFixed(2)}</td>
                    <td className="table-cell font-semibold text-darkblue-700">${Number(sal.netSalary).toFixed(2)}</td>
                    <td className="table-cell hidden sm:table-cell text-darkblue-400">
                      {new Date(sal.monthOfPayment).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                    </td>
                    <td className="table-cell">
                      <div className="flex gap-1">
                        <button onClick={() => handleEdit(sal)}
                          className="p-1.5 watch:p-1 rounded bg-darkblue-100 text-darkblue-600 hover:bg-darkblue-200 transition-colors" title="Edit">
                          <FiEdit2 size={12} className="watch:w-2.5 watch:h-2.5" />
                        </button>
                        <button onClick={() => handleDelete(sal._id)}
                          className="p-1.5 watch:p-1 rounded bg-darkblue-100 text-darkblue-700 hover:bg-darkblue-200 transition-colors" title="Delete">
                          <FiTrash2 size={12} className="watch:w-2.5 watch:h-2.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={6} className="table-cell text-center text-darkblue-300 py-6">No salary records found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Salary;
