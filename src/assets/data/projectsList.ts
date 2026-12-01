import keithston from "../img/MainPage/Projects/keithston.png";
import realtime_weather_app from "../img/MainPage/Projects/realtime_weather_app.jpg";
import blanchard from "../img/MainPage/Projects/blanchard.jpg";

export const projectsList: IProject[] = [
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