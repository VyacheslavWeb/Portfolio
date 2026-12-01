import keithston from "../img/MainPage/Projects/keithston.png";
import realtime_weather_app from "../img/MainPage/Projects/realtime_weather_app.jpg";
import blanchard from "../img/MainPage/Projects/blanchard.jpg";
import loft_house from "../img/MainPage/Projects/loft_house.png";
import evclid from "../img/MainPage/Projects/evclid.png";
import fromboard_delivery from "../img/MainPage/Projects/fromboard_delivery.png";
import leader_classic from "../img/MainPage/Projects/leader_classic.png";
import ink_house from "../img/MainPage/Projects/ink_house.png";
import pioner from "../img/MainPage/Projects/pioner.png";
import amberkava from "../img/MainPage/Projects/amberkava.png";
import cakes from "../img/MainPage/Projects/cakes.png";
import organic_food from "../img/MainPage/Projects/organic_food.png";
import super_print from "../img/MainPage/Projects/super_print.png";
import foodi from "../img/MainPage/Projects/foodi.png";
import fashion from "../img/MainPage/Projects/fashion.png";
import lapkivet from "../img/MainPage/Projects/lapkivet.png";
import autolaw from "../img/MainPage/Projects/autolaw.png";
import darex_house from "../img/MainPage/Projects/darex_house.png";

export const projectsList: IProject[] = [
    // htmlCssJs
    {
        id: "htmlCssJs-1",
        title: "Keithston",
        text: "Одностраничный сайт пекарни. Сделан на HTML, CSS.",
        img: keithston,
        githubLink: "https://github.com/vyacheslavweb/Keithston",
        liveSiteLink: "https://vyacheslavweb.github.io/Keithston/",
    },
    {
        id: "htmlCssJs-2",
        title: "Realtime Weather App",
        text: "Одностраничное приложение для просмотра погоды по городам с реальными данными. Сделан на JavaScript, API.",
        img: realtime_weather_app,
        githubLink: "https://github.com/vyacheslavweb/Realtime-Weather-App",
        liveSiteLink: "https://vyacheslavweb.github.io/Realtime-Weather-App/",
    },
    {
        id: "htmlCssJs-3",
        title: "Blanchard",
        text: "Одностраничный сайт картинной галереи. Сделан на HTML, CSS, Figma.",
        img: blanchard,
        githubLink: "https://github.com/vyacheslavweb/Blanchard",
        liveSiteLink: "https://vyacheslavweb.github.io/Blanchard/",
    },
    {
        id: "htmlCssJs-4",
        title: "Loft House",
        text: "Одностраничный сайт, созданный для обзора жилого района. Сделан на HTML & CSS, Figma.",
        img: loft_house,
        githubLink: "https://github.com/vyacheslavweb/Loft-House",
        liveSiteLink: "https://vyacheslavweb.github.io/Loft-House/",
    },
    {
        id: "htmlCssJs-5",
        title: "Evclid",
        text: "Одностраничный сайт строительной компании. Сделан на HTML, CSS, Figma.",
        img: evclid,
        githubLink: "https://github.com/vyacheslavweb/Evclid",
        liveSiteLink: "https://vyacheslavweb.github.io/Evclid/",
    },
    {
        id: "htmlCssJs-6",
        title: "Pioner",
        text: "Одностраничный сайт завода силовых машин. Сделан на HTML, CSS, Figma.",
        img: pioner,
        githubLink: "https://github.com/vyacheslavweb/Pioner",
        liveSiteLink: "https://vyacheslavweb.github.io/Pioner/",
    },
    {
        id: "htmlCssJs-7",
        title: "FromBoard Delivery",
        text: "Одностраничный сайт компании по доставке вещей из-за границы. Сделан на HTML, CSS, Figma.",
        img: fromboard_delivery,
        githubLink: "https://github.com/vyacheslavweb/FromBoard-Delivery",
        liveSiteLink: "https://vyacheslavweb.github.io/FromBoard-Delivery/",
    },
    {
        id: "htmlCssJs-8",
        title: "Leader CLassic",
        text: "Одностраничный сайт инвестиционного брокера. Сделан на HTML, CSS, JS, Figma.",
        img: leader_classic,
        githubLink: "https://github.com/vyacheslavweb/Leader-Classic",
        liveSiteLink: "https://vyacheslavweb.github.io/Leader-Classic/",
    },
    {
        id: "htmlCssJs-9",
        title: "InkHouse",
        text: "Одностраничный сайт по продаже картин с имитацией оплаты. Сделан на HTML, CSS, Figma.",
        img: ink_house,
        githubLink: "https://github.com/vyacheslavweb/InkHouse",
        liveSiteLink: "https://vyacheslavweb.github.io/InkHouse/",
    },

    // tildaWp
    {
        id: "tildaWp-1",
        title: "Amberkava",
        text: "Многостраничный сайт компании Amberkava. Сделан на WordPress, Elementor.",
        img: amberkava,
        liveSiteLink: "https://amberkava.22web.org/wp/",
    },
    {
        id: "tildaWp-2",
        title: "Cakes",
        text: "Одностраничный сайт по продаже кондитерских изделий. Сделан на WordPress, Elementor.",
        img: cakes,
        liveSiteLink: "https://cakes.22web.org/",
    },
    {
        id: "tildaWp-3",
        title: "Organic Food",
        text: "Одностраничный сайт ресторана. Сделан на Figma, Tilda.",
        img: organic_food,
        liveSiteLink: "https://chereshniuk.tilda.ws/organic-food",
    },
    {
        id: "tildaWp-4",
        title: "SuperPrint",
        text: "Многостраничный сайт магазина одежды и аксессуаров. Сделан на WordPress, WooCommerce.",
        img: super_print,
        liveSiteLink: "https://adamchereshniuk.byethost4.com/?i=1",
    },
    {
        id: "tildaWp-5",
        title: "Foodi",
        text: "Одностраничный сайт ресторана Foodi. Сделан на WordPress, Elementor.",
        img: foodi,
        liveSiteLink: "http://adamcher.atwebpages.com/#",
    },
    {
        id: "tildaWp-6",
        title: "Fashion",
        text: "Сайт по продаже одежды. Сделан на Figma, Tilda.",
        img: fashion,
        liveSiteLink: "https://chereshniuk.tilda.ws/fashion",
    },

    {
        id: "tildaWp-7",
        title: "LapkiVet",
        text: "Десктопный сайт вет-клиники. Сделан на Tilda.",
        img: lapkivet,
        liveSiteLink: "https://chereshniuk.tilda.ws/lapkivet",
    },
    {
        id: "tildaWp-8",
        title: "Автоюрист",
        text: "Сайт юридической компании. Сделан на Tilda.",
        img: autolaw,
        liveSiteLink: "https://chereshniuk.tilda.ws/autolaw",
    },
    {
        id: "tildaWp-9",
        title: "Darex House",
        text: "Сайт строительной компании. Сделан на Tilda.",
        img: darex_house,
        liveSiteLink: "https://chereshniuk.tilda.ws/darex-house",
    },
];

interface IProject {
    id: string,
    title: string,
    text: string,
    img: string,
    githubLink?: string,
    liveSiteLink?: string,
    real?: string,
    team?: string,
    multipages?: string,
};