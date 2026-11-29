import { NavLink } from "react-router";
import { Btn } from "../Btn/Btn";
import "./Header.css";

export const Header = () => {
    return (
        <header className="header">
            <div className="container">
                <div className="header__inner">
                    <NavLink className="header__logo" to="/">Freelancer Portfolio</NavLink>

                    <nav className="header__nav">
                        <ul className="header__list">
                            <li className={`header__item ${window.location.pathname === "/" ? "current" : ""}`}>
                                <NavLink to="/">Главная</NavLink>
                            </li>
                            <li className={`header__item ${window.location.pathname === "/#services" ? "current" : ""}`}>
                                <NavLink to="/#services">Услуги</NavLink>
                            </li>
                            <li className={`header__item ${window.location.pathname === "/#projects" ? "current" : ""}`}>
                                <NavLink to="/#projects">Проекты</NavLink>
                            </li>
                            <li className={`header__item ${window.location.pathname === "/#contacts" ? "current" : ""}`}>
                                <NavLink to="/#contacts">Контакты</NavLink>
                            </li>
                        </ul>
                    </nav>

                    <Btn text="Позвонить мне" link="tel:+79130846472" />
                </div>
            </div>
        </header>
    );
};