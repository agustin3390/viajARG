import styles from './Menu.module.css';
import { Link } from 'react-router';

const menuOptions = [
    { label: 'Lugares para cenar', path: '/restaurants' },
    { label: 'Actividades', path: '/activities' },
    { label: 'Hospedaje', path: '/lodging' },
];

function Menu({ onSelect }) {
    return (
        <nav className={styles.menu}>
            <ul className={styles.list}>
                {menuOptions.map((option) => (
                    <li key={option.path} className={styles.item}>
                        <Link to={option.path} onClick={onSelect}>{option.label}</Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Menu;