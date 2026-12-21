import styles from './Menu.module.css';

const menuOptions = ['Lugares para cenar', 'Actividades', 'Hospedaje'];

function Menu() {
    return (
        <nav className={styles.menu}>
            <ul className={styles.list}>
                {menuOptions.map((option) => (
                    <li key={option} className={styles.item}>{option}</li>
                ))}
            </ul>
        </nav>
    );
}

export default Menu;