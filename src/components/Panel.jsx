import styles from "../styles/Panel.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Panel({ children, id, title, activeId, handleClick }) {
    let angle = 0;
    activeId === id ? (angle = 180) : (angle = 0);

    return (
        <div className={`${styles.container} mx-4 mb-4 p-4`}>
            <div className="d-flex justify-content-between align-items-center">
                <div>
                    <div className={styles.title}>{title}</div>
                </div>
                <div className="pointer" onClick={() => handleClick(id)}>
                    <FontAwesomeIcon
                        className={`${styles.size} pe-lg-2`}
                        icon="fa-solid fa-caret-down"
                        transform={`rotate-${angle}`}
                    />
                </div>
            </div>
            <div className="mt-2">{activeId === id && children}</div>
        </div>
    );
}

export default Panel;
