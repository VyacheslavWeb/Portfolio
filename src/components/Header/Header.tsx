import { NavLink } from "react-router";
import { Btn } from "../Btn/Btn";
import "./Header.css";

export const Header = () => {
    return (
        <header className="header">
            <div className="container">
                <div className="header__inner">
                    <NavLink className="header__logo" to="/Portfolio/">Freelancer Portfolio</NavLink>

                    <nav className="header__nav">
                        <ul className="header__list">
                            <li className={`header__item ${window.location.pathname === "/Portfolio/" ? "current" : ""}`}>
                                <a href="/Portfolio/#hero">Главная</a>
                            </li>
                            <li className={`header__item ${window.location.pathname === "/Portfolio/#services" ? "current" : ""}`}>
                                <a href="/Portfolio/#services">Услуги</a>
                            </li>
                            <li className={`header__item ${window.location.pathname === "/Portfolio/#projects" ? "current" : ""}`}>
                                <a href="/Portfolio/#projects">Проекты</a>
                            </li>
                            <li className={`header__item ${window.location.pathname === "/Portfolio/#reviews" ? "current" : ""}`}>
                                <a href="/Portfolio/#reviews">Отзывы</a>
                            </li>
                            <li className={`header__item ${window.location.pathname === "/Portfolio/#contacts" ? "current" : ""}`}>
                                <a href="/Portfolio/#contacts">Контакты</a>
                            </li>
                        </ul>
                    </nav>

                    <Btn text="Позвонить" link="tel:+79130846472" target="" />
                </div>
            </div>
        </header>
    );
};