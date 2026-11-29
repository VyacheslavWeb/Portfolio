import { Btn } from "../../components/Btn/Btn";
import "./MainPage.css";

export const MainPage = () => {
    return (
        <div className="main-page">
            <section className="main-page-hero">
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
        </div>
    );
};