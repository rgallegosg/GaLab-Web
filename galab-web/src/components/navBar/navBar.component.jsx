import { useState } from "react";
import logo from "../../assets/navBar/galaNavBarLogo.png";
import styles from "./navBar.module.css";
import { navItems } from "../../data/navItems";

export default function NavBar() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isTogglerOpen, setIsTogglerOpen] = useState(false);

  const currentPath = window.location.pathname;

  const navToggle = () => {
    setIsNavOpen((prev) => !prev);
    setIsTogglerOpen((prev) => !prev);
  };

  // Clases dinámicas usando CSS Modules
  const navMenuClass = `${styles.navMenu} ${
    isNavOpen ? styles.navActive : ""
  }`;

  const togglerClass = `${styles.navToggler} ${
    isTogglerOpen ? styles.toggle : ""
  }`;

  // Ordenar y filtrar items visibles
  const items = navItems
    .filter((item) => item.visible)
    .sort((a, b) => a.order - b.order);

  return (
    <nav className={styles.nav}>
      <a href="/" className={styles.navBrand}>
        <img src={logo} alt="GaLab logo" />
      </a>

      <ul className={navMenuClass}>
        {items.map((item) => (
          <li key={item.id} className={styles.navItem}>
            <a
              href={item.path}
              target={item.target || "_self"}
              className={`${styles.navLink} ${
                currentPath === item.path ? styles.active : ""
              }`}
            >
              {item.label}

              {/* Badge opcional */}
              {item.badge && (
                <span className={styles.badge}>{item.badge}</span>
              )}
            </a>
          </li>
        ))}
      </ul>

      <div onClick={navToggle} className={togglerClass}>
        <div className={styles.line1}></div>
        <div className={styles.line2}></div>
        <div className={styles.line3}></div>
      </div>
    </nav>
  );
}