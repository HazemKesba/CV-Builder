import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function EducationInput({
    edMap,
    handleEdMap,
    addEdMap,
    deleteEdMap,
    isEdit,
    plain,
    hide,
    uid,
}) {
    return (
        <div>
            {[...edMap.entries()].map(([id, el], index) => {
                return (
                    <div key={id} className="row g-3">
                        <div className="col-12">
                            <label htmlFor="school" className="form-label">
                                School Name
                            </label>
                            <input
                                value={el["school"]}
                                type="text"
                                id="school"
                                className={`${plain}`}
                                readOnly={!isEdit}
                                onChange={(e) => handleEdMap(id, e)}
                            />
                        </div>
                        <div className="col-12">
                            <label htmlFor="degree" className="form-label">
                                Degree
                            </label>
                            <input
                                value={el["degree"]}
                                type="text"
                                id="degree"
                                className={`${plain}`}
                                readOnly={!isEdit}
                                onChange={(e) => handleEdMap(id, e)}
                            />
                        </div>
                        <div className="col-md-6">
                            <label htmlFor="start" className="form-label">
                                Start Date
                            </label>
                            <input
                                value={el["start"]}
                                type="text"
                                id="start"
                                className={`${plain}`}
                                readOnly={!isEdit}
                                onChange={(e) => handleEdMap(id, e)}
                            />
                        </div>
                        <div className="col-md-6">
                            <label htmlFor="end" className="form-label">
                                End Date
                            </label>
                            <input
                                value={el["end"]}
                                type="text"
                                id="end"
                                className={`${plain}`}
                                readOnly={!isEdit}
                                onChange={(e) => handleEdMap(id, e)}
                            />
                        </div>
                        <button
                            className={`${hide} fw-semibold btn btn-danger`}
                            onClick={() => deleteEdMap(id)}
                        >
                            <FontAwesomeIcon icon="fa-solid fa-trash-can" />
                            Delete
                        </button>
                        {index != edMap.size - 1 && <hr />}
                    </div>
                );
            })}
            <div className="row justify-content-end">
                <button
                    className={`${hide} col-md-4 mt-3 button-outline`}
                    onClick={() => addEdMap(uid)}
                >
                    <FontAwesomeIcon icon="fa-solid fa-plus" /> Add more
                </button>
            </div>
        </div>
    );
}

export default EducationInput;
