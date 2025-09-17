import { useState } from "react";
import Panel from "./Panel";
import PersonalInput from "./PersonalInput";
import EducationInput from "./EducationInput";
import PracticalInput from "./PracticalInput";

function Form({
    info,
    handleInfo,
    isEdit,
    edMap,
    handleEdMap,
    addEdMap,
    deleteEdMap,
    expMap,
    handleExpMap,
    addExpMap,
    deleteExpMap,
    idArray,
    moveId,
    uid,
}) {
    let plain = isEdit
        ? "form-control bg-body-secondary"
        : "form-control-plaintext";
    let hide = !isEdit && "d-none";
    const [activeId, setActiveId] = useState(null);
    function handleClick(id) {
        id === activeId ? setActiveId(null) : setActiveId(id);
    }
    return (
        <div>
            <Panel
                id={0}
                title="Personal Details"
                activeId={activeId}
                handleClick={handleClick}
            >
                <PersonalInput
                    info={info}
                    handleInfo={handleInfo}
                    isEdit={isEdit}
                    plain={plain}
                />
            </Panel>
            <Panel
                id={1}
                title="Education"
                activeId={activeId}
                handleClick={handleClick}
            >
                <EducationInput
                    edMap={edMap}
                    handleEdMap={handleEdMap}
                    addEdMap={addEdMap}
                    deleteEdMap={deleteEdMap}
                    isEdit={isEdit}
                    plain={plain}
                    hide={hide}
                    uid={uid}
                />
            </Panel>
            <Panel
                id={2}
                title="Practical Experience"
                activeId={activeId}
                handleClick={handleClick}
            >
                <PracticalInput
                    expMap={expMap}
                    handleExpMap={handleExpMap}
                    addExpMap={addExpMap}
                    deleteExpMap={deleteExpMap}
                    isEdit={isEdit}
                    plain={plain}
                    hide={hide}
                    idArray={idArray}
                    moveId={moveId}
                    uid={uid}
                />
            </Panel>
        </div>
    );
}

export default Form;
