import { Btn } from "../../components/Btn/Btn";
import tick from "../../assets/img/MainPage/Services/tick.svg";
import tick_white from "../../assets/img/MainPage/Services/tick_white.svg";
import "./MainPage.css";

export const MainPage = () => {
    return (
        <div className="main-page">
            <section className="main-page-hero" id="hero">
                <div className="container">
                    <div className="main-page-hero__inner">
                        <div className="main-page-hero-top">
                            <div className="main-page-hero__titles">
                                <h2 className="main-page-hero__suptitle">Привет! Меня зовут Вячеслав, я</h2>
                                <h1 className="main-page-hero__title">Frontend-разработчик</h1>
                            </div>
                            <p className="main-page-hero__text">
                                Создаю не просто красивые лендинги, а сайты, которые приносят результат.
                                <br />
                                Гарантирую качественное выполнение заказа и соблюдение сроков.
                            </p>
                            <div className="main-page-hero__btns">
                                <Btn text="Посмотреть проекты" link="/#projects" />
                                <a className="main-page-hero__kwork-link" href="https://kwork.ru/user/vyacheslav2004cher" target="_blank">Сделать заказ на Kwork</a>
                            </div>
                        </div>
                        <div className="main-page-hero-bottom">
                            <div className="main-page-hero__stat">
                                <span className="main-page-hero__stat-value">3+</span>
                                <span className="main-page-hero__stat-text">Лет опыта</span>
                            </div>
                            <div className="main-page-hero__divider"></div>
                            <div className="main-page-hero__stat">
                                <span className="main-page-hero__stat-value">50+</span>
                                <span className="main-page-hero__stat-text">Проектов</span>
                            </div>
                            <div className="main-page-hero__divider"></div>
                            <div className="main-page-hero__stat">
                                <span className="main-page-hero__stat-value">от 500₽</span>
                                <span className="main-page-hero__stat-text">Стоимость услуг</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="main-page-services" id="services">
                <div className="container">
                    <div className="main-page-services__inner">
                        <h2 className="main-page-services__title">Услуги</h2>
                        <p className="main-page-services__text">Полный спектр услуг: от простой верстки до создания сайта под ключ</p>
                        <ul className="main-page-services__list">
                            <li className="main-page-services__item">
                                <img className="main-page-services__item-img" src={tick} alt="Галочка" />
                                <img className="main-page-services__item-white-img" src={tick_white} alt="Галочка" />
                                <h3 className="main-page-services__item-title">Верстка по макету</h3>
                                <p className="main-page-services__item-text">Сверстаю сайт до 10 блоков по макету в Figma/PSD с адаптивом под мобильные устройства на HTML/CSS/JS.</p>
                            </li>
                            <li className="main-page-services__item">
                                <img className="main-page-services__item-img" src={tick} alt="Галочка" />
                                <img className="main-page-services__item-white-img" src={tick_white} alt="Галочка" />
                                <h3 className="main-page-services__item-title">Доработка сайта</h3>
                                <p className="main-page-services__item-text">Доработаю сайт: исправлю баги и ошибки, добавлю желаемый функционал.</p>
                            </li>
                            <li className="main-page-services__item">
                                <img className="main-page-services__item-img" src={tick} alt="Галочка" />
                                <img className="main-page-services__item-white-img" src={tick_white} alt="Галочка" />
                                <h3 className="main-page-services__item-title">Создание сайта под ключ</h3>
                                <p className="main-page-services__item-text">Создам сайт под ключ: от продающего дизайна до верстки и посадки на CMS</p>
                            </li>
                            <li className="main-page-services__item">
                                <img className="main-page-services__item-img" src={tick} alt="Галочка" />
                                <img className="main-page-services__item-white-img" src={tick_white} alt="Галочка" />
                                <h3 className="main-page-services__item-title">Верстка по макету</h3>
                                <p className="main-page-services__item-text">Сверстаю сайт до 10 блоков по макету в Figma/PSD с адаптивом под мобильные устройства на HTML/CSS/JS.</p>
                            </li>
                            <li className="main-page-services__item">
                                <img className="main-page-services__item-img" src={tick} alt="Галочка" />
                                <img className="main-page-services__item-white-img" src={tick_white} alt="Галочка" />
                                <h3 className="main-page-services__item-title">Доработка сайта</h3>
                                <p className="main-page-services__item-text">Доработаю сайт: исправлю баги и ошибки, добавлю желаемый функционал.</p>
                            </li>
                            <li className="main-page-services__item">
                                <img className="main-page-services__item-img" src={tick} alt="Галочка" />
                                <img className="main-page-services__item-white-img" src={tick_white} alt="Галочка" />
                                <h3 className="main-page-services__item-title">Создание сайта под ключ</h3>
                                <p className="main-page-services__item-text">Создам сайт под ключ: от продающего дизайна до верстки и посадки на CMS</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
};