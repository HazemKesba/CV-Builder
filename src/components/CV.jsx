import styles from "../styles/CV.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function CV({
    info,
    newInfo,
    handleNewInfo,
    isEdit,
    handleEdit,
    edMap,
    newEdMap,
    handleNewEdMap,
    expMap,
    newExpMap,
    handleNewExpMap,
    idArray,
}) {
    return (
        <div>
            <div
                className={`${styles.personal} text-light row justify-content-center pb-4`}
            >
                <div
                    className={`${styles.name} col-12 text-center fw-semibold mt-4`}
                >{`${newInfo.firstName} ${newInfo.lastName}`}</div>
                <div className={`${styles.info} col-12 mt-2 text-center`}>
                    <span className="pe-3">
                        <FontAwesomeIcon icon="fa-solid fa-envelope" />{" "}
                        {newInfo.email}
                    </span>
                    <span className="pe-3">
                        <FontAwesomeIcon icon="fa-solid fa-phone" />{" "}
                        {newInfo.number}
                    </span>
                    <span>
                        <FontAwesomeIcon icon="fa-solid fa-location-dot" />{" "}
                        {newInfo.address}
                    </span>
                </div>
            </div>
            <div className="row justify-content-center px-md-5 bg-light pb-3">
                <div className="row justify-content-center pt-5">
                    <div
                        className={`${styles.cvTitle} col-12 text-center bg-secondary-subtle mb-3`}
                    >
                        Education
                    </div>
                </div>
                <div className={`${styles.cvSection}`}>
                    {[...newEdMap.entries()].map(([id, val]) => {
                        return (
                            <div key={id} className="my-3 px-1">
                                <div className="row g-3">
                                    <div className="col-md-3 col-5 ps-0">
                                        {val.start}{" "}
                                        {val.start && val.end && "-"} {val.end}
                                    </div>
                                    <div className="col-md-9 col-7">
                                        <div>{val.school}</div>
                                        <div className="">{val.degree}</div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div className="row justify-content-center pt-md-5 pt-3">
                    <div
                        className={`${styles.cvTitle} col-12 text-center bg-secondary-subtle mb-3`}
                    >
                        Practical Experience
                    </div>
                </div>
                <div className={`${styles.cvSection}`}>
                    {[...idArray].map((id) => {
                        if (newExpMap.has(id)) {
                            let val = newExpMap.get(id);
                            return (
                                <div key={id} className="my-3">
                                    <div className="row g-3">
                                        <div className="col-md-3 col-5 px-1">
                                            <div>
                                                {val.start}{" "}
                                                {val.start && val.end && "-"}{" "}
                                                {val.end}
                                            </div>
                                            <div>{val.location}</div>
                                        </div>
                                        <div className="col-md-9 col-7">
                                            <div className="fw-bold">
                                                {val.company}
                                            </div>
                                            <div className="pb-2">
                                                {val.position}
                                            </div>
                                            <div className={styles.justify}>
                                                {val.desc}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        }
                    })}
                </div>
            </div>
            <div className="row justify-content-center mt-2">
                <button
                    className="col-10 button p-2"
                    onClick={() => {
                        handleEdit();
                        handleNewInfo(info);
                        handleNewEdMap(edMap);
                        handleNewExpMap(expMap);
                    }}
                >
                    {isEdit ? (
                        <div>
                            <FontAwesomeIcon icon="fa-solid fa-check" /> Save
                        </div>
                    ) : (
                        <div>
                            <FontAwesomeIcon icon="fa-solid fa-pen" /> Edit
                        </div>
                    )}
                </button>
            </div>
        </div>
    );
}

export default CV;
