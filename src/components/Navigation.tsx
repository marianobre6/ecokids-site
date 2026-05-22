import { NavLink } from 'react-router-dom';
import { navigationItems } from '../data/navigation';

export function Navigation() {
  return (
    <nav className="main-navigation" aria-label="Navegação principal">
      <ul className="nav-list">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  isActive ? 'nav-link nav-link-active' : 'nav-link'
                }
              >
                <Icon aria-hidden="true" size={20} strokeWidth={2.5} />
                <span>{item.label}</span>
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
