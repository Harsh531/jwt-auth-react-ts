import { api } from '../api/axios';
import { clearAccessToken } from '../auth/authStore';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [userId, setUserId] = useState<string | null>(null);

  const logout = async () => {
    await api.post('/auth/logout');
    clearAccessToken();
    window.location.href = '/login';
  };

  useEffect(() => {
    api.get('/protected/me').then(res => {
      // alert(res.data.user.userId, "userId");
      setUserId(res.data.user.userId);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow w-96 text-center">
        <h2 className="text-xl font-semibold mb-4">
          Dashboard
        </h2>

        <p className="text-gray-600 mb-6">
          Logged in as user:
          <br />
          <span className="font-mono text-sm">{userId}</span>
        </p>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
}