import { useState } from "react";
import Form from "./Form";
import CV from "./CV";
import styles from "../styles/Home.module.css";

function Home() {
    const uid = () => crypto.randomUUID();
    const [info, setInfo] = useState({
        firstName: "Mark",
        lastName: "Doe",
        email: "mark.doe@mail.com",
        address: "123 XY Street, London, UK",
        number: "+44 1234 5678 9000",
    });
    const [edMap, setEdMap] = useState(() => {
        const initialEdMap = new Map();
        initialEdMap.set(uid(), {
            school: "Flower University",
            degree: "Bachelors in Economics",
            start: "09/2019",
            end: "06/2022",
        });
        initialEdMap.set(uid(), {
            school: "Rose University",
            degree: "Masters in Economics",
            start: "07/2023",
            end: "04/2025",
        });
        return initialEdMap;
    });
    const [expMap, setExpMap] = useState(() => {
        const initialExpMap = new Map();
        initialExpMap.set(uid(), {
            company: "Flower Inc.",
            position: "Junior Frontend developer",
            location: "London, UK",
            start: "08/2022",
            end: "09/2023",
            desc:
                "Developed and maintained responsive web applications using modern frontend technologies." +
                " Collaborated with senior developers and designers to implement user-friendly interfaces and" +
                " enhance user experience across multiple platforms.",
        });
        initialExpMap.set(uid(), {
            company: "Rocks Tech",
            position: "Backend developer",
            location: "Manchester, UK",
            start: "11/2024",
            end: "Present",
            desc:
                "Developed and maintained server-side applications and APIs using modern backend technologies." +
                " Collaborated with frontend developers and database administrators" +
                " to build scalable and efficient server solutions.",
        });
        return initialExpMap;
    });
    const [idArray, setIdArray] = useState([...expMap.keys()]);
    const [newInfo, setNewInfo] = useState({ ...info });
    const [newEdMap, setNewEdMap] = useState(edMap);
    const [newExpMap, setNewExpMap] = useState(expMap);
    const [isEdit, setIsEdit] = useState(false);
    function handleInfo(e) {
        setInfo({ ...info, [e.target.id]: e.target.value });
    }
    function handleEdit() {
        setIsEdit(!isEdit);
    }
    function handleNewInfo(val) {
        setNewInfo(val);
    }
    function handleEdMap(id, e) {
        setEdMap((prevEdMap) => {
            const nextEdMap = new Map(prevEdMap);
            let obj = nextEdMap.get(id);
            nextEdMap.set(id, { ...obj, [e.target.id]: e.target.value });
            return nextEdMap;
        });
    }
    function addEdMap(id) {
        setEdMap((prevEdMap) => {
            const addedEdMap = new Map(prevEdMap);
            addedEdMap.set(id, { school: "", degree: "", start: "", end: "" });
            return addedEdMap;
        });
    }
    function deleteEdMap(id) {
        setEdMap((prevEdMap) => {
            const deletedEdMap = new Map(prevEdMap);
            deletedEdMap.delete(id);
            return deletedEdMap;
        });
    }
    function handleNewEdMap(val) {
        setNewEdMap(val);
    }
    function handleExpMap(id, e) {
        setExpMap((prevExpMap) => {
            const nextExpMap = new Map(prevExpMap);
            let obj = nextExpMap.get(id);
            nextExpMap.set(id, { ...obj, [e.target.id]: e.target.value });
            return nextExpMap;
        });
    }
    function addExpMap(id) {
        setExpMap((prevExpMap) => {
            const addedExpMap = new Map(prevExpMap);
            addedExpMap.set(id, {
                company: "",
                position: "",
                location: "",
                start: "",
                end: "",
                desc: "",
            });
            return addedExpMap;
        });
        setIdArray((prev) => [...prev, id]);
    }
    function deleteExpMap(id) {
        setExpMap((prevExpMap) => {
            const deletedExpMap = new Map(prevExpMap);
            deletedExpMap.delete(id);
            return deletedExpMap;
        });
        setIdArray((prev) => [...prev].filter((el) => el !== id));
    }
    function handleNewExpMap(val) {
        setNewExpMap(val);
    }
    function moveId(index, direction) {
        setIdArray((prevIdArray) => {
            const nextIdArray = [...prevIdArray];
            if (direction === "up") {
                let temp = nextIdArray[index - 1];
                nextIdArray[index - 1] = nextIdArray[index];
                nextIdArray[index] = temp;
            } else if (direction === "down") {
                let temp = nextIdArray[index + 1];
                nextIdArray[index + 1] = nextIdArray[index];
                nextIdArray[index] = temp;
            }
            return nextIdArray;
        });
    }
    return (
        <div className="row m-0 justify-content-md-between">
            <div className="col-lg-4 px-lg-0 px-4">
                <Form
                    info={info}
                    handleInfo={handleInfo}
                    isEdit={isEdit}
                    edMap={edMap}
                    handleEdMap={handleEdMap}
                    addEdMap={addEdMap}
                    deleteEdMap={deleteEdMap}
                    expMap={expMap}
                    handleExpMap={handleExpMap}
                    addExpMap={addExpMap}
                    deleteExpMap={deleteExpMap}
                    idArray={idArray}
                    moveId={moveId}
                    uid={uid}
                />
            </div>
            <div className="col-lg-7 px-4">
                <CV
                    info={info}
                    newInfo={newInfo}
                    handleNewInfo={handleNewInfo}
                    isEdit={isEdit}
                    handleEdit={handleEdit}
                    edMap={edMap}
                    newEdMap={newEdMap}
                    handleNewEdMap={handleNewEdMap}
                    expMap={expMap}
                    newExpMap={newExpMap}
                    handleNewExpMap={handleNewExpMap}
                    idArray={idArray}
                />
            </div>
        </div>
    );
}

export default Home;
