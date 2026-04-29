import { useState } from 'react';

const DUMMY_DATA = Array.from({ length: 45 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: i % 3 === 0 ? 'Admin' : i % 2 === 0 ? 'Editor' : 'Viewer',
  status: i % 5 === 0 ? 'Inactive' : 'Active',
}));

export default function Table() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(DUMMY_DATA.length / itemsPerPage);

  const paginatedData = DUMMY_DATA.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
        <h2 className="text-xl font-bold text-slate-800" data-testid="table-title">User Management Table</h2>
        <span className="text-sm font-medium text-slate-500" data-testid="total-records">Total Records: {DUMMY_DATA.length}</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse" data-testid="data-table">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-200 text-slate-500 uppercase text-xs tracking-wider">
              <th className="px-6 py-4 font-semibold">ID</th>
              <th className="px-6 py-4 font-semibold">Name</th>
              <th className="px-6 py-4 font-semibold">Email</th>
              <th className="px-6 py-4 font-semibold">Role</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paginatedData.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50 transition-colors" data-testid={`table-row-${user.id}`}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">#{user.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-800">{user.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{user.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{user.role}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${user.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-indigo-600 hover:text-indigo-900 mx-2" data-testid={`edit-btn-${user.id}`}>Edit</button>
                  <button className="text-rose-600 hover:text-rose-900" data-testid={`delete-btn-${user.id}`}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
        <p className="text-sm text-slate-600">
          Showing <span className="font-medium" data-testid="page-start">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-medium" data-testid="page-end">{Math.min(currentPage * itemsPerPage, DUMMY_DATA.length)}</span> of <span className="font-medium">{DUMMY_DATA.length}</span> results
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            data-testid="prev-page-btn"
            className="px-3 py-1.5 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <div className="flex items-center px-4 text-sm font-medium text-slate-700" data-testid="current-page-info">
            Page {currentPage} of {totalPages}
          </div>
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            data-testid="next-page-btn"
            className="px-3 py-1.5 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
