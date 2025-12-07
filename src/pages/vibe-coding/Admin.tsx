import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, UserPlus, UserMinus, Clock, DollarSign, Mail, Calendar } from 'lucide-react';

export default function Admin() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<any>(null);

  // Mock data
  const users = [
    {
      uid: 'user001',
      email: 'john@example.com',
      name: 'John Doe',
      access_status: ['premium'],
      valid_until: null,
      registered_at: '2025-01-15T10:30:00Z',
      access_method: 'purchase',
      last_login: '2025-05-20T14:22:00Z',
    },
    {
      uid: 'user002',
      email: 'jane@example.com',
      name: 'Jane Smith',
      access_status: ['trial'],
      valid_until: '2025-06-15T00:00:00Z',
      registered_at: '2025-05-10T09:15:00Z',
      access_method: 'scholarship',
      last_login: '2025-05-19T16:45:00Z',
    },
    {
      uid: 'user003',
      email: 'bob@example.com',
      name: 'Bob Johnson',
      access_status: [],
      valid_until: null,
      registered_at: '2025-05-18T12:00:00Z',
      access_method: 'none',
      last_login: '2025-05-20T11:30:00Z',
    },
  ];

  const recentPayments = [
    { id: '1', user: 'john@example.com', amount: '$59', method: 'Card', date: '2025-05-20', status: 'Completed' },
    { id: '2', user: 'sarah@example.com', amount: '$249', method: 'Bank', date: '2025-05-19', status: 'Completed' },
    { id: '3', user: 'mike@example.com', amount: '$59', method: 'Card', date: '2025-05-18', status: 'Pending' },
  ];

  const stats = [
    { label: 'Total Users', value: '1,234', icon: UserPlus, color: 'from-purple-600 to-purple-500' },
    { label: 'Active Premium', value: '856', icon: DollarSign, color: 'from-blue-600 to-blue-500' },
    { label: 'This Month', value: '$42,567', icon: DollarSign, color: 'from-green-600 to-green-500' },
    { label: 'Scholarships', value: '45', icon: Mail, color: 'from-yellow-600 to-yellow-500' },
  ];

  return (
    <div className="bg-[#1E1E26] text-white min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-br from-[#2a2a35] to-[#1E1E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="mb-2 text-white">Admin Portal</h1>
              <p className="text-gray-400">Manage users, access, and payments</p>
            </div>
            <div className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-500 rounded-xl">
              <span className="text-white">Admin Dashboard</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#2a2a35] to-[#1E1E26] p-6 rounded-xl border border-purple-500/30"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="mb-1">{stat.value}</div>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* User Management */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* User List */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-[#2a2a35] to-[#1E1E26] rounded-2xl border border-purple-500/30 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-white">User Management</h2>
                  <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-500 rounded-lg text-white hover:shadow-lg transition-all">
                    Add User
                  </button>
                </div>

                {/* Search */}
                <div className="mb-6">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search users by email, name, or UID..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-[#1E1E26] border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                {/* User Table */}
                <div className="space-y-3">
                  {users.map((user) => (
                    <div
                      key={user.uid}
                      onClick={() => setSelectedUser(user)}
                      className={`p-4 rounded-xl cursor-pointer transition-all ${
                        selectedUser?.uid === user.uid
                          ? 'bg-purple-900/40 border-2 border-purple-500'
                          : 'bg-[#1E1E26] border border-purple-500/20 hover:border-purple-500/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white mb-1">{user.name}</h4>
                          <p className="text-gray-400 mb-2">{user.email}</p>
                          <div className="flex items-center space-x-3">
                            <span
                              className={`px-3 py-1 rounded-full ${
                                user.access_status.includes('premium')
                                  ? 'bg-green-900/40 text-green-400'
                                  : user.access_status.includes('trial')
                                  ? 'bg-yellow-900/40 text-yellow-400'
                                  : 'bg-gray-900/40 text-gray-400'
                              }`}
                            >
                              {user.access_status.length > 0 ? user.access_status[0] : 'No Access'}
                            </span>
                            <span className="text-gray-500">{user.access_method}</span>
                          </div>
                        </div>
                        <div className="text-right text-gray-400">
                          <div className="mb-1">UID: {user.uid}</div>
                          <div>Last login: {new Date(user.last_login).toLocaleDateString()}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* User Details Panel */}
            <div className="lg:col-span-1">
              {selectedUser ? (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-gradient-to-br from-[#2a2a35] to-[#1E1E26] rounded-2xl border border-purple-500/30 p-6 sticky top-24"
                >
                  <h3 className="mb-6 text-white">User Details</h3>

                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="text-gray-400 mb-1 block">Name</label>
                      <input
                        type="text"
                        value={selectedUser.name}
                        className="w-full px-4 py-2 bg-[#1E1E26] border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 mb-1 block">Email</label>
                      <input
                        type="email"
                        value={selectedUser.email}
                        className="w-full px-4 py-2 bg-[#1E1E26] border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 mb-1 block">Access Status</label>
                      <select className="w-full px-4 py-2 bg-[#1E1E26] border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500">
                        <option>No Access</option>
                        <option>Trial</option>
                        <option>Premium</option>
                        <option>Lifetime</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-gray-400 mb-1 block">Valid Until</label>
                      <input
                        type="date"
                        className="w-full px-4 py-2 bg-[#1E1E26] border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-lg hover:shadow-xl transition-all flex items-center justify-center">
                      <UserPlus className="w-5 h-5 mr-2" />
                      Grant Access
                    </button>
                    <button className="w-full py-3 bg-[#1E1E26] border border-red-500/50 text-red-400 rounded-lg hover:bg-red-900/20 transition-all flex items-center justify-center">
                      <UserMinus className="w-5 h-5 mr-2" />
                      Revoke Access
                    </button>
                    <button className="w-full py-3 bg-[#1E1E26] border border-purple-500/30 text-white rounded-lg hover:border-purple-500 transition-all flex items-center justify-center">
                      <Clock className="w-5 h-5 mr-2" />
                      Extend Access
                    </button>
                  </div>

                  <div className="mt-6 pt-6 border-t border-purple-500/30">
                    <h4 className="text-white mb-3">User Metadata</h4>
                    <div className="text-gray-400 space-y-2">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        Registered: {new Date(selectedUser.registered_at).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        Last Login: {new Date(selectedUser.last_login).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-gradient-to-br from-[#2a2a35] to-[#1E1E26] rounded-2xl border border-purple-500/30 p-12 text-center">
                  <UserPlus className="w-16 h-16 text-purple-400 mx-auto mb-4 opacity-50" />
                  <p className="text-gray-400">Select a user to view details</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Payments */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#2a2a35] to-[#1E1E26] rounded-2xl border border-purple-500/30 p-6">
            <h2 className="mb-6 text-white">Recent Payments</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-purple-500/30">
                    <th className="text-left text-gray-400 pb-3">User</th>
                    <th className="text-left text-gray-400 pb-3">Amount</th>
                    <th className="text-left text-gray-400 pb-3">Method</th>
                    <th className="text-left text-gray-400 pb-3">Date</th>
                    <th className="text-left text-gray-400 pb-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPayments.map((payment) => (
                    <tr key={payment.id} className="border-b border-purple-500/10">
                      <td className="py-4 text-white">{payment.user}</td>
                      <td className="py-4 text-white">{payment.amount}</td>
                      <td className="py-4 text-gray-400">{payment.method}</td>
                      <td className="py-4 text-gray-400">{payment.date}</td>
                      <td className="py-4">
                        <span
                          className={`px-3 py-1 rounded-full ${
                            payment.status === 'Completed'
                              ? 'bg-green-900/40 text-green-400'
                              : 'bg-yellow-900/40 text-yellow-400'
                          }`}
                        >
                          {payment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
