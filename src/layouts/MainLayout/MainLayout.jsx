import { useDispatch, useSelector } from 'react-redux';
import { Link, Outlet } from 'react-router';

import ViewToggle from '@/components/molecules/ViewToggle/ViewToggle.jsx';
import { ROUTES } from '@/constants/routes.js';
import { selectThemeMode, toggleTheme } from '@/store/slices/themeSlice.js';

import styles from './MainLayout.module.css';

export default function MainLayout() {
  const dispatch = useDispatch();
  const mode = useSelector(selectThemeMode);

  function handleToggleTheme() {
    dispatch(toggleTheme());
  }

  return (
    <div className={styles.layout} data-theme={mode}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to={ROUTES.HOME} className={styles.titleLink}>
            Епідемстатистика Dashboard
          </Link>
          <ViewToggle isDark={mode === 'dark'} onToggle={handleToggleTheme} />
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
