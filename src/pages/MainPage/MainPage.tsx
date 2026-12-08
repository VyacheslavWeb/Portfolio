import { projectsList, type IProject } from "../../assets/data/projectsList";
import { reviewsList } from "../../assets/data/reviewsList";
import { Btn } from "../../components/Btn/Btn";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import tick_white from "../../assets/img/MainPage/Services/tick_white.svg";
import source from "../../assets/img/MainPage/Reviews/source.svg";
import tick from "../../assets/img/MainPage/Services/tick.svg";
import link from "../../assets/img/MainPage/Reviews/link.svg";
import "./MainPage.css";

export const MainPage = () => {
    const [projectTab, setProjectTab] = useState<"htmlCssJs" | "react" | "tildaWp" | "turnkeySites" | "vibecoding" | "webDesign">("htmlCssJs");
    const [currentProjects, setCurrentProjects] = useState<IProject[]>([]);

    useEffect(() => setCurrentProjects(projectsList.filter(project => project.id.includes(projectTab))), [projectTab]);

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
                                <Btn text="Посмотреть проекты" link="/Portfolio/#projects" target="" />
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
                                <span className="main-page-hero__stat-text">Услуги</span>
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
                                <p className="main-page-services__item-text">Сверстаю сайт по макету в Figma/PSD с адаптивом под мобильные устройства на HTML/CSS/JS.</p>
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
                                <h3 className="main-page-services__item-title">Редизайн сайта</h3>
                                <p className="main-page-services__item-text">Сделаю обновление сайта: создам новый продающий дизайн и выполню качественную вёрстку.</p>
                            </li>
                            <li className="main-page-services__item">
                                <img className="main-page-services__item-img" src={tick} alt="Галочка" />
                                <img className="main-page-services__item-white-img" src={tick_white} alt="Галочка" />
                                <h3 className="main-page-services__item-title">Написание функционала</h3>
                                <p className="main-page-services__item-text">Создам любой функционал на вашем сайте: слайдеры, аккордеоны, формы и т.д.</p>
                            </li>
                            <li className="main-page-services__item">
                                <img className="main-page-services__item-img" src={tick} alt="Галочка" />
                                <img className="main-page-services__item-white-img" src={tick_white} alt="Галочка" />
                                <h3 className="main-page-services__item-title">Интеграция с Backend</h3>
                                <p className="main-page-services__item-text">Интегрирую любой API в ваш проект и настрою корректную работу.</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
            <section className="main-page-projects" id="projects">
                <div className="container">
                    <div className="main-page-projects__inner">
                        <h2 className="main-page-projects__title">Проекты</h2>
                        <p className="main-page-projects__text">Большинство проектов адаптированы под мобильные устройства, но у некоторых адаптива нет</p>
                        <ul className="main-page-projects__tabs">
                            <li className={`main-page-projects__tab ${projectTab === "htmlCssJs" ? "current" : ""}`} onClick={() => setProjectTab("htmlCssJs")}>Верстка</li>
                            <li className={`main-page-projects__tab ${projectTab === "react" ? "current" : ""}`} onClick={() => setProjectTab("react")}>React</li>
                            <li className={`main-page-projects__tab ${projectTab === "tildaWp" ? "current" : ""}`} onClick={() => setProjectTab("tildaWp")}>Tilda/WP</li>
                            <li className={`main-page-projects__tab ${projectTab === "turnkeySites" ? "current" : ""}`} onClick={() => setProjectTab("turnkeySites")}>Сайты под ключ</li>
                            <li className={`main-page-projects__tab ${projectTab === "vibecoding" ? "current" : ""}`} onClick={() => setProjectTab("vibecoding")}>Вайбкодинг (ИИ)</li>
                            <li className={`main-page-projects__tab ${projectTab === "webDesign" ? "current" : ""}`} onClick={() => setProjectTab("webDesign")}>Веб-Дизайн</li>
                        </ul>
                        <ul className="main-page-projects__list">
                            {currentProjects.filter(project => project.id.includes(projectTab)).map(project => (
                                <li className="main-page-projects__item">
                                    {project.hasLables && (
                                        <ul className="main-page-projects__item-labels">
                                            {project.real && <li className="main-page-projects__item-label main-page-projects__item-label-real">Реальный проект</li>}
                                            {project.team && <li className="main-page-projects__item-label main-page-projects__item-label-team">Командный проект</li>}
                                            {project.multipages && <li className="main-page-projects__item-label main-page-projects__item-label-multipages">Многостраничный сайт</li>}
                                        </ul>
                                    )}
                                    <Link className="main-page-projects__item-link" to={`/Portfolio/projects/${project.id}`}>
                                        <img className="main-page-projects__item-img" src={project.img} alt={project.title} />
                                    </Link>
                                    <div className="main-page-projects__item-content">
                                        <h3 className="main-page-projects__item-title">{project.title}</h3>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>
            <section className="main-page-reviews" id="reviews">
                <div className="container">
                    <div className="main-page-reviews__inner">
                        <h2 className="main-page-reviews__title">Отзывы</h2>
                        <ul className="main-page-reviews__list">
                            {reviewsList.map(review => (
                                <li className="main-page-reviews__item">
                                    <div className="main-page-reviews__item-top">
                                        <div className="main-page-reviews__item-customer">
                                            <img className="main-page-reviews__item-customer-avatar" src={review.customer.avatar} alt={review.customer.name} />
                                            <span className="main-page-reviews__item-customer-name">{review.customer.name}</span>
                                        </div>
                                        <p className="main-page-reviews__item-text">{review.text}</p>
                                    </div>
                                    <div className="main-page-reviews__item-bottom">
                                        <span className="main-page-reviews__item-source">
                                            <img src={source} alt="Источник" />
                                            Источник: {review.orderSource}
                                        </span>
                                        <a className="main-page-reviews__item-link" href={review.orderLink} target="_blank">
                                            <img src={link} alt="Ссылка" />
                                            Посмотреть заказ
                                        </a>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
};