"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  
  const [users, setUsers] = useState<any[]>([]);
  const [settings, setSettings] = useState({ contactEmail: '', contactPhone: '', address: '' });
  const [activeTab, setActiveTab] = useState('users');

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== 'admin') {
        router.push('/');
      } else {
        fetchUsers();
        fetchSettings();
      }
    }
  }, [user, loading, router]);

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/admin/users');
      if (res.ok) {
        const data = await res.json();
        setUsers(data.users);
      }
    } catch (error) {
      toast.error('Failed to load users');
    }
  };

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/admin/settings');
      if (res.ok) {
        const data = await res.json();
        if (data.settings) {
          setSettings(data.settings);
        }
      }
    } catch (error) {
      toast.error('Failed to load settings');
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('User deleted successfully');
        fetchUsers();
      } else {
        toast.error('Failed to delete user');
      }
    } catch (error) {
      toast.error('An error occurred');
    }
  };

  const handleSeizePackage = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/admin/users/${id}/package`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPackageSeized: !currentStatus }),
      });
      if (res.ok) {
        toast.success(`Package ${!currentStatus ? 'seized' : 'restored'} successfully`);
        fetchUsers();
      } else {
        toast.error('Failed to update package status');
      }
    } catch (error) {
      toast.error('An error occurred');
    }
  };

  const handleUpdateSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        toast.success('Settings updated successfully');
      } else {
        toast.error('Failed to update settings');
      }
    } catch (error) {
      toast.error('An error occurred');
    }
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!user || user.role !== 'admin') return null;

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-[#094793] mb-8">Admin Dashboard</h1>

        <div className="flex gap-4 mb-8">
          <button 
            className={`px-6 py-2 font-bold rounded transition-colors ${activeTab === 'users' ? 'bg-[#f59a11] text-white' : 'bg-white text-gray-700 border border-gray-200'}`}
            onClick={() => setActiveTab('users')}
          >
            Manage Users
          </button>
          <button 
            className={`px-6 py-2 font-bold rounded transition-colors ${activeTab === 'settings' ? 'bg-[#f59a11] text-white' : 'bg-white text-gray-700 border border-gray-200'}`}
            onClick={() => setActiveTab('settings')}
          >
            Website Settings
          </button>
        </div>

        {activeTab === 'users' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-gray-700">
                    <th className="p-4 border-b">Name</th>
                    <th className="p-4 border-b">Email</th>
                    <th className="p-4 border-b">Package</th>
                    <th className="p-4 border-b">Status</th>
                    <th className="p-4 border-b">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id} className="border-b hover:bg-gray-50">
                      <td className="p-4">{u.name} <br/><span className="text-xs text-gray-500">{u.fullName}</span></td>
                      <td className="p-4">{u.email}</td>
                      <td className="p-4 font-semibold text-[#094793]">{u.package.toUpperCase()}</td>
                      <td className="p-4">
                        {u.isPackageSeized ? (
                          <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-bold">SEIZED</span>
                        ) : (
                          <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-bold">ACTIVE</span>
                        )}
                      </td>
                      <td className="p-4 flex gap-2">
                        <button 
                          onClick={() => handleSeizePackage(u._id, u.isPackageSeized)}
                          className={`px-3 py-1 text-xs font-bold rounded text-white ${u.isPackageSeized ? 'bg-green-500 hover:bg-green-600' : 'bg-orange-500 hover:bg-orange-600'}`}
                        >
                          {u.isPackageSeized ? 'RESTORE PACKAGE' : 'SEIZE PACKAGE'}
                        </button>
                        <button 
                          onClick={() => handleDeleteUser(u._id)}
                          className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-xs font-bold rounded"
                        >
                          DELETE
                        </button>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-gray-500">No users found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 max-w-2xl">
            <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
            <form onSubmit={handleUpdateSettings} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
                <input 
                  type="email" 
                  value={settings.contactEmail} 
                  onChange={e => setSettings({...settings, contactEmail: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded focus:border-[#f59a11] outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone</label>
                <input 
                  type="text" 
                  value={settings.contactPhone} 
                  onChange={e => setSettings({...settings, contactPhone: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded focus:border-[#f59a11] outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input 
                  type="text" 
                  value={settings.address} 
                  onChange={e => setSettings({...settings, address: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded focus:border-[#f59a11] outline-none" 
                />
              </div>
              <button 
                type="submit" 
                className="px-6 py-3 bg-[#094793] hover:bg-[#073670] text-white font-bold rounded transition"
              >
                Save Settings
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
