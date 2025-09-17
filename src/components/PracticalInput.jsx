import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function PracticalInput({
    expMap,
    handleExpMap,
    addExpMap,
    deleteExpMap,
    isEdit,
    plain,
    hide,
    idArray,
    moveId,
    uid,
}) {
    return (
        <div>
            {[...idArray].map((id, index) => {
                let el = expMap.get(id);
                return (
                    <div key={id} className="row justify-content-end g-3">
                        {index > 0 && (
                            <button
                                className={`${hide} col-md-2 me-1 button`}
                                onClick={() => moveId(index, "up")}
                            >
                                <FontAwesomeIcon icon="fa-solid fa-arrow-up" />
                            </button>
                        )}
                        {index < idArray.length - 1 && (
                            <button
                                className={`${hide} col-md-2 button`}
                                onClick={() => moveId(index, "down")}
                            >
                                <FontAwesomeIcon icon="fa-solid fa-arrow-down" />
                            </button>
                        )}
                        <div className="col-12">
                            <label htmlFor="company" className="form-label">
                                Company Name
                            </label>
                            <input
                                value={el["company"]}
                                type="text"
                                id="company"
                                className={`${plain}`}
                                readOnly={!isEdit}
                                onChange={(e) => handleExpMap(id, e)}
                            />
                        </div>
                        <div className="col-12">
                            <label htmlFor="position" className="form-label">
                                Position Title
                            </label>
                            <input
                                value={el["position"]}
                                type="text"
                                id="position"
                                className={`${plain}`}
                                readOnly={!isEdit}
                                onChange={(e) => handleExpMap(id, e)}
                            />
                        </div>
                        <div className="col-12">
                            <label htmlFor="location" className="form-label">
                                Location
                            </label>
                            <input
                                value={el["location"]}
                                type="text"
                                id="location"
                                className={`${plain}`}
                                readOnly={!isEdit}
                                onChange={(e) => handleExpMap(id, e)}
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
                                onChange={(e) => handleExpMap(id, e)}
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
                                onChange={(e) => handleExpMap(id, e)}
                            />
                        </div>
                        <div className="col-12">
                            <label htmlFor="desc" className="form-label">
                                Job Description
                            </label>
                            <textarea
                                value={el["desc"]}
                                id="desc"
                                className={`${plain}`}
                                rows="3"
                                readOnly={!isEdit}
                                onChange={(e) => handleExpMap(id, e)}
                            ></textarea>
                        </div>

                        <button
                            className={`${hide} fw-semibold btn btn-danger`}
                            onClick={() => deleteExpMap(id)}
                        >
                            <FontAwesomeIcon icon="fa-solid fa-trash-can" />
                            Delete
                        </button>
                        {index != expMap.size - 1 && <hr />}
                    </div>
                );
            })}
            <div className="row justify-content-end">
                <button
                    className={`${hide} col-md-4 mt-3 button-outline`}
                    onClick={() => addExpMap(uid)}
                >
                    <FontAwesomeIcon icon="fa-solid fa-plus" /> Add more
                </button>
            </div>
        </div>
    );
}

export default PracticalInput;
