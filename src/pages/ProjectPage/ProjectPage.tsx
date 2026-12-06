import { projectsList } from "../../assets/data/projectsList";
import { Btn } from "../../components/Btn/Btn";
import { useParams } from "react-router-dom";
import "./ProjectPage.css";

export const ProjectPage = () => {
    const { id } = useParams();
    const project = projectsList.find(project => project.id === id);
    document.title = `Проект ${project?.title}`;

    return (
        <div className="project-page">
            <div className="container">
                <div className="project-page__inner">
                    <h1 className="project-page__title">{project?.title}</h1>
                    <span className="project-page__text">{project?.text}</span>
                    <img className="project-page__img" src={project?.img} alt={project?.title} />
                    <div className="project-page__btns">
                        {project?.githubLink && <a className="main-page-hero__kwork-link" href={project.githubLink} target="_blank">GitHub</a>}
                        {project?.liveSiteLink && <Btn text="Посмотреть" link={project.liveSiteLink} target="_blank" />}
                    </div>
                </div>
            </div>
        </div>
    );
};