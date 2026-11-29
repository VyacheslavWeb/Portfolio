import "./Btn.css";

export const Btn = ({ text, link }: { text: string, link: string }) => {
    return (
        <a className="btn" href={link}>{text}</a>
    );
};