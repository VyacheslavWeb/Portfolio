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
                    <NavLink className="header__logo" to="/Portfolio/">Freelancer Portfolio</NavLink>

                    <nav className="footer__nav">
                        <ul className="header__list">
                            <li className={`header__item ${window.location.pathname === "/" ? "current" : ""}`}>
                                <a href="/Portfolio/#hero">Главная</a>
                            </li>
                            <li className={`header__item ${window.location.pathname === "/#services" ? "current" : ""}`}>
                                <a href="/Portfolio/#services">Услуги</a>
                            </li>
                            <li className={`header__item ${window.location.pathname === "/#projects" ? "current" : ""}`}>
                                <a href="/Portfolio/#projects">Проекты</a>
                            </li>
                            <li className={`header__item ${window.location.pathname === "/#contacts" ? "current" : ""}`}>
                                <a href="/Portfolio/#contacts">Контакты</a>
                            </li>
                        </ul>
                    </nav>

                    <div className="footer__contacts">
                        <a className="footer__contact" href="mailto:vyacheslav2004cher@yandex.ru" target="_blank">
                            <img src={mail} alt="Почта" />
                            vyacheslav2004cher@yandex.ru
                        </a>
                        <a className="footer__contact" href="https://t.me/chereshniukweb" target="_blank">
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