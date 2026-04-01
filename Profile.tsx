import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserCircle, Camera, Save } from 'lucide-react';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatar || '');
  const [message, setMessage] = useState('');

  if (!user) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ fullName, avatar: avatarUrl });
    setMessage('Profile updated successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-blue-600 px-6 py-8 text-center">
          <div className="relative inline-block">
            {avatarUrl ? (
              <img src={avatarUrl} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md" />
            ) : (
              <UserCircle className="w-24 h-24 text-white bg-blue-500 rounded-full border-4 border-white shadow-md" />
            )}
            <button className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-lg text-blue-600 hover:text-blue-800 transition-colors">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-white">{user.fullName}</h2>
          <p className="text-blue-100 text-sm">Citizen / Patient Profile</p>
        </div>

        <div className="p-8">
          {message && <div className="mb-6 p-3 bg-green-50 text-green-700 rounded-lg border border-green-200 text-sm text-center">{message}</div>}
          
          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Avatar Image URL</label>
                <input
                  type="url"
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  placeholder="https://example.com/avatar.jpg"
                  className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address <span className="text-xs text-gray-400 font-normal">(Readonly for security)</span></label>
                <input
                  type="email"
                  value={user.email}
                  readOnly
                  className="w-full border border-gray-200 bg-gray-50 text-gray-500 rounded-lg p-2.5 outline-none cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number <span className="text-xs text-gray-400 font-normal">(Readonly for security)</span></label>
                <input
                  type="tel"
                  value={user.phone}
                  readOnly
                  className="w-full border border-gray-200 bg-gray-50 text-gray-500 rounded-lg p-2.5 outline-none cursor-not-allowed"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button
                type="submit"
                className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
              >
                <Save className="w-4 h-4" /> Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
