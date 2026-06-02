import { useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { FiFileText, FiDownload, FiCalendar, FiUsers, FiGrid } from 'react-icons/fi';

const reports = [
  { key: 'daily', label: 'Daily Payroll', icon: FiCalendar },
  { key: 'weekly', label: 'Weekly Payroll', icon: FiCalendar },
  { key: 'monthly', label: 'Monthly Payroll', icon: FiCalendar },
  { key: 'employees', label: 'Employee Report', icon: FiUsers },
  { key: 'departments', label: 'Department Report', icon: FiGrid },
  { key: 'salaries', label: 'Salary Report', icon: FiFileText },
];

const Reports = () => {
  const [reportData, setReportData] = useState(null);
  const [reportType, setReportType] = useState('');
  const [loading, setLoading] = useState(false);
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');

  const fetchReport = async (key) => {
    setReportType(key);
    setLoading(true);
    setReportData(null);
    try {
      let res;
      if (key === 'monthly') {
        const params = {};
        if (month) params.month = month;
        if (year) params.year = year;
        res = await api.get('/report/monthly', { params });
      } else {
        res = await api.get(`/report/${key}`);
      }
      setReportData(res.data);
      toast.success(`${reports.find(r => r.key === key)?.label} loaded`);
    } catch { /* handled */ } finally { setLoading(false); }
  };

  const exportCSV = () => {
    if (!reportData?.length) { toast.error('No data to export'); return; }
    let csv = '';
    if (reportType === 'employees') {
      csv = 'Emp #,Name,Position,Department,Gender,Phone,Hired Date\n';
      reportData.forEach((r) => { csv += `"${r.employeeNumber}","${r.firstName} ${r.lastName}","${r.position}","${r.departmentId?.departmentName || ''}","${r.gender}","${r.telephone}","${new Date(r.hiredDate).toLocaleDateString()}"\n`; });
    } else if (reportType === 'departments') {
      csv = 'Code,Name,Employee Count\n';
      reportData.forEach((r) => { csv += `"${r.department?.departmentCode}","${r.department?.departmentName}",${r.employeeCount}\n`; });
    } else {
      csv = 'Emp #,Name,Gross,Deduction,Net,Month\n';
      reportData.forEach((r) => { csv += `"${r.employeeId?.employeeNumber}","${r.employeeId?.firstName} ${r.employeeId?.lastName}",${r.grossSalary},${r.totalDeduction},${r.netSalary},"${new Date(r.monthOfPayment || r.createdAt).toLocaleDateString()}"\n`; });
    }
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${reportType}_report.csv`; a.click();
    URL.revokeObjectURL(url);
    toast.success('Report exported');
  };

  const getTotal = (field) => {
    if (!reportData?.length) return 0;
    if (reportType === 'departments') return reportData.reduce((s, r) => s + (r.employeeCount || 0), 0);
    return reportData.reduce((s, r) => s + (Number(r[field]) || 0), 0);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 watch:gap-1 xs:gap-1.5 sm:gap-2 mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3 lg:mb-4">
        <h1 className="text-lg watch:text-xs xs:text-sm sm:text-xl lg:text-3xl font-bold text-darkblue-800">Reports</h1>
        {reportData?.length > 0 && (
          <button onClick={exportCSV}
            className="btn-primary flex items-center gap-1.5 text-xs watch:text-[8px] xs:text-[10px] sm:text-xs">
            <FiDownload size={12} /> Export CSV
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 xs:grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 watch:gap-1 xs:gap-1 sm:gap-1.5 lg:gap-2 mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3 lg:mb-4">
        {reports.map((r) => (
          <button key={r.key} onClick={() => fetchReport(r.key)}
            className={`flex flex-col items-center gap-1 px-2 py-2 watch:py-1 xs:py-1.5 sm:py-2 rounded-lg text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium transition-all ${
              reportType === r.key
                ? 'bg-darkblue-600 text-white shadow'
                : 'bg-white text-darkblue-600 border border-darkblue-200 hover:bg-darkblue-50'
            }`}>
            <r.icon size={14} className="watch:w-2.5 watch:h-2.5 xs:w-3 xs:h-3 sm:w-3.5 sm:h-3.5" />
            <span className="leading-tight text-center">{r.label}</span>
          </button>
        ))}
      </div>

      {reportType === 'monthly' && (
        <div className="flex flex-wrap gap-2 watch:gap-1 xs:gap-1.5 sm:gap-2 mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3 lg:mb-4">
          <div>
            <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">Month</label>
            <select value={month} onChange={(e) => setMonth(e.target.value)} className="input-field text-sm watch:text-[9px] xs:text-[10px] sm:text-xs">
              <option value="">All</option>
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i + 1} value={i + 1}>{new Date(0, i).toLocaleString('en', { month: 'long' })}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">Year</label>
            <input type="number" value={year} onChange={(e) => setYear(e.target.value)}
              className="input-field w-20 watch:w-14 xs:w-16 sm:w-20 text-sm watch:text-[9px] xs:text-[10px] sm:text-xs" />
          </div>
        </div>
      )}

      {loading && (
        <div className="flex justify-center py-8"><div className="animate-spin rounded-full h-6 w-6 border-2 border-darkblue-600 border-t-transparent"></div></div>
      )}

      {reportData && !loading && (
        <div className="card">
          {reportData.length > 0 && (
            <div className="p-2 watch:p-1 xs:p-1.5 sm:p-2 lg:p-3 bg-darkblue-50 border-b border-darkblue-100 flex flex-wrap gap-2 watch:gap-1 xs:gap-1.5 sm:gap-2 lg:gap-3 text-xs watch:text-[8px] xs:text-[9px] sm:text-xs">
              {reportType !== 'employees' && reportType !== 'departments' && (
                <>
                  <span className="text-darkblue-600">Gross: <strong className="text-darkblue-800">${getTotal('grossSalary').toFixed(2)}</strong></span>
                  <span className="text-darkblue-400">|</span>
                  <span className="text-darkblue-600">Deductions: <strong className="text-darkblue-800">${getTotal('totalDeduction').toFixed(2)}</strong></span>
                  <span className="text-darkblue-400">|</span>
                  <span className="text-darkblue-600">Net: <strong className="text-darkblue-800">${getTotal('netSalary').toFixed(2)}</strong></span>
                </>
              )}
              {reportType === 'departments' && (
                <span className="text-darkblue-600">Total Employees: <strong className="text-darkblue-800">{getTotal('employeeCount')}</strong></span>
              )}
              <span className="text-darkblue-400">|</span>
              <span className="text-darkblue-600">Records: <strong className="text-darkblue-800">{reportData.length}</strong></span>
            </div>
          )}
          <div className="overflow-x-auto">
            {reportType === 'employees' && (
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
                  </tr>
                </thead>
                <tbody className="divide-y divide-darkblue-100">
                  {reportData.map((emp) => (
                    <tr key={emp._id} className="hover:bg-darkblue-50">
                      <td className="table-cell font-medium">{emp.employeeNumber}</td>
                      <td className="table-cell">{emp.firstName} {emp.lastName}</td>
                      <td className="table-cell hidden xs:table-cell">{emp.position}</td>
                      <td className="table-cell hidden sm:table-cell">{emp.departmentId?.departmentName || 'N/A'}</td>
                      <td className="table-cell hidden watch:table-cell">{emp.gender}</td>
                      <td className="table-cell hidden md:table-cell">{emp.telephone}</td>
                      <td className="table-cell hidden lg:table-cell">{new Date(emp.hiredDate).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {reportType === 'departments' && (
              <table className="w-full">
                <thead className="table-header">
                  <tr>
                    <th className="table-cell">Code</th>
                    <th className="table-cell">Name</th>
                    <th className="table-cell">Employees</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-darkblue-100">
                  {reportData.map((r, i) => (
                    <tr key={i} className="hover:bg-darkblue-50">
                      <td className="table-cell font-medium">{r.department?.departmentCode}</td>
                      <td className="table-cell">{r.department?.departmentName}</td>
                      <td className="table-cell">{r.employeeCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {(reportType !== 'employees' && reportType !== 'departments') && (
              <table className="w-full">
                <thead className="table-header">
                  <tr>
                    <th className="table-cell">Employee</th>
                    <th className="table-cell">Gross</th>
                    <th className="table-cell hidden xs:table-cell">Deduction</th>
                    <th className="table-cell">Net</th>
                    <th className="table-cell hidden sm:table-cell">Month</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-darkblue-100">
                  {reportData.map((sal) => (
                    <tr key={sal._id} className="hover:bg-darkblue-50">
                      <td className="table-cell">{sal.employeeId?.firstName} {sal.employeeId?.lastName}</td>
                      <td className="table-cell">${Number(sal.grossSalary).toFixed(2)}</td>
                      <td className="table-cell hidden xs:table-cell">${Number(sal.totalDeduction).toFixed(2)}</td>
                      <td className="table-cell font-semibold text-darkblue-700">${Number(sal.netSalary).toFixed(2)}</td>
                      <td className="table-cell hidden sm:table-cell text-darkblue-400">
                        {new Date(sal.monthOfPayment || sal.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {reportData.length === 0 && (
              <p className="text-center text-darkblue-300 py-6 text-sm">No data found for this report</p>
            )}
          </div>
        </div>
      )}

      {!reportData && !loading && (
        <div className="card p-6 watch:p-3 xs:p-4 sm:p-6 text-center">
          <FiFileText size={32} className="mx-auto text-darkblue-200 mb-2 watch:w-4 watch:h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8" />
          <p className="text-darkblue-300 text-sm watch:text-[9px] xs:text-[10px] sm:text-xs lg:text-sm">Select a report type above to view data</p>
        </div>
      )}
    </div>
  );
};

export default Reports;
