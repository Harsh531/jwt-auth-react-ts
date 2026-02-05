import { useEffect, useRef } from 'react';
import { api } from './api/axios';
import { setAccessToken, getAccessToken } from './auth/authStore';
import AppRoutes from './routes/AppRoutes';
import { useLocation, useNavigate } from 'react-router-dom';
import "./App.css"

export default function App() {
  const currentRef = useRef(false);
  const navigate = useNavigate();
  const pathName = useLocation().pathname;

  const handleNavigate = (path: string) => {
    navigate(path);
  }

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const res = await api.get('/auth/refresh');
        setAccessToken(res.data.accessToken);
      } catch {
        // not logged in
      }
    };

    if (!currentRef.current && !getAccessToken() && pathName !== '/login') {
      currentRef.current = true;
      bootstrap();
    }
  }, [currentRef, pathName]);

  return (
    <div>

      <nav className='flex items-center justify-center gap-4 px-4 py-4 '>
        {['/dashboard', '/profile'].map(path => {
          return (
            <button key={path} onClick={() => handleNavigate(path)}  className={`shadow cursor-pointer px-4 py-2 rounded-sm uppercase font-semibold ${path === pathName ? 'bg-blue-500 text-white' : 'bg-white '}`}> {path.replaceAll("/", "")} </button>
          )
        })}
        {/* <a href="/dashboard">Dashboard</a>
        <a href="/profile">Profile</a> */}
      </nav>

      <AppRoutes />
    </div>
  )
}