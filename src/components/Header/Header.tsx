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
                                <a href="/#hero">Главная</a>
                            </li>
                            <li className={`header__item ${window.location.pathname === "/#services" ? "current" : ""}`}>
                                <a href="/#services">Услуги</a>
                            </li>
                            <li className={`header__item ${window.location.pathname === "/#projects" ? "current" : ""}`}>
                                <a href="/#projects">Проекты</a>
                            </li>
                            <li className={`header__item ${window.location.pathname === "/#contacts" ? "current" : ""}`}>
                                <a href="/#contacts">Контакты</a>
                            </li>
                        </ul>
                    </nav>

                    <Btn text="Позвонить мне" link="tel:+79130846472" target="" />
                </div>
            </div>
        </header>
    );
};