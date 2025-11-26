import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import MobileHeader from './MobileHeader';

function Layout() {
  return (
    <div className="layout">
      <Sidebar />
      <MobileHeader />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;

