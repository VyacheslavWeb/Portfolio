import "./Btn.css";

export const Btn = ({ text, link, target }: { text: string, link: string, target: string }) => {
    return (
        <a className="btn" href={link} target={target}>{text}</a>
    );
};