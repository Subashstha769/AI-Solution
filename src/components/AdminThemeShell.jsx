import AdminThemeToggle from './AdminThemeToggle';
import { useAdminTheme } from '../context/AdminThemeContext';

const AdminThemeShell = ({ children }) => {
  const { isLight } = useAdminTheme();

  return (
    <div className={`admin-theme ${isLight ? 'admin-theme-light' : 'admin-theme-dark'} min-h-[calc(100vh-4rem)] transition-colors duration-300`}>
      {children}
      <AdminThemeToggle />
    </div>
  );
};

export default AdminThemeShell;
