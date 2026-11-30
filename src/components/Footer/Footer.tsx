import { NavLink } from "react-router-dom";
import mail from "../../assets/img/Footer/mail.svg";
import phone from "../../assets/img/Footer/phone.svg";
import tg from "../../assets/img/Footer/tg.svg";
import "./Footer.css";

export const Footer = () => {
    return (
        <footer className="footer" id="contacts">
            <div className="container">
                <div className="footer__inner">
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

                    <div className="footer__contacts">
                        <a className="footer__contact" href="mailto:vyacheslav2004cher@yandex.ru">
                            <img src={mail} alt="Почта" />
                            vyacheslav2004cher@yandex.ru
                        </a>
                        <a className="footer__contact" href="https://t.me/chereshniukweb">
                            <img src={tg} alt="Телеграм" />
                            @chereshniukweb
                        </a>
                        <a className="footer__contact" href="tel:+79130846472">
                            <img src={phone} alt="Телефон" />
                            +7 913 084 64 72
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};