import { Moon, Sun } from 'lucide-react';
import { useAdminTheme } from '../context/AdminThemeContext';

const AdminThemeToggle = () => {
  const { isLight, toggleTheme } = useAdminTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isLight ? 'dark' : 'light'} mode`}
      className="admin-theme-toggle fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-bold shadow-xl transition-all font-outfit"
    >
      {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      <span>{isLight ? 'Dark' : 'Light'} Mode</span>
    </button>
  );
};

export default AdminThemeToggle;
