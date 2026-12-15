
import "./CommonTopHead.css";

export default function CommonTopHead({
    title,
    description,
    buttonText,
    icon: Icon,
    onButtonClick
}) {

    return (
        <div className="top-section">

            <div>
                <h2>{title}</h2>
                <p>{description}</p>
            </div>

            <div className="addNew-button">

                <button onClick={onButtonClick}>
                    {Icon && <Icon size={18} />}
                    {buttonText}
                </button>

            </div>

        </div>
    );
}
