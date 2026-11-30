import keithston from "../img/MainPage/Projects/keithston.png";

export const projectsList: IProject[] = [
    {
        id: "htmlCssJs-1",
        title: "Keithston",
        text: "Одностраничный сайт пекарни. Сделан на HTML, CSS.",
        img: keithston,
        githubLink: "https://github.com/vyacheslavweb/Keithston",
        liveSiteLink: "https://vyacheslavweb.github.io/Keithston/",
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