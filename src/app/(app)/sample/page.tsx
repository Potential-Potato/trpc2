import React from "react";

export default function page() {
  return (
    <div className="flex flex-1 max-w-screen-2xl mx-auto w-full">
      {/* <!-- Sidebar --> */}
      <aside className="w-64 bg-white border-r hidden md:flex flex-col">
        <div className="p-4 font-bold border-b">Menu</div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="block p-2 rounded hover:bg-gray-100">
            Dashboard
          </a>
          <a href="#" className="block p-2 rounded hover:bg-gray-100">
            Analytics
          </a>
          <a href="#" className="block p-2 rounded hover:bg-gray-100">
            Settings
          </a>
        </nav>
      </aside>

      {/* <!-- Main --> */}
      <main className="flex-1 p-6 space-y-6">
        <header className="text-2xl font-bold">Dashboard</header>

        {/* <!-- Cards --> */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded shadow">Card 1 content...</div>
          <div className="bg-white p-4 rounded shadow">Card 2 content...</div>
          <div className="bg-white p-4 rounded shadow">Card 3 content...</div>
          <div className="bg-white p-4 rounded shadow">Card 4 content...</div>
          <div className="bg-white p-4 rounded shadow">Card 5 content...</div>
          <div className="bg-white p-4 rounded shadow">Card 6 content...</div>
        </div>

        {/* <!-- Table --> */}
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-2 text-left">Name</th>
                <th className="p-2 text-left">Role</th>
                <th className="p-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-2">Alice</td>
                <td className="p-2">Admin</td>
                <td className="p-2">Active</td>
              </tr>
              <tr className="border-t">
                <td className="p-2">Bob</td>
                <td className="p-2">User</td>
                <td className="p-2">Pending</td>
              </tr>
              <tr className="border-t">
                <td className="p-2">Charlie</td>
                <td className="p-2">Manager</td>
                <td className="p-2">Inactive</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
