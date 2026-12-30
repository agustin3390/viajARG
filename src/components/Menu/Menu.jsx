import { NavLink } from 'react-router';
import styles from './Menu.module.css';

const menuOptions = [
  { label: 'Lugares para cenar', path: '/restaurantes' },
  { label: 'Actividades', path: '/actividades' },
  { label: 'Hospedaje', path: '/hospedaje' },
  { label: 'Transporte', path: '/transporte' },
  { label: 'Transporte', path: '/transporte' },
  { label: 'Emergencias', path: '/emergencias' },
];

function Menu({ onSelect }) {
  return (
    <nav className={styles.menu}>
      <ul className={styles.list}>
        {menuOptions.map((option) => (
          <li key={option.path} className={styles.item}>
            <NavLink to={option.path} onClick={onSelect}>
              {option.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Menu;