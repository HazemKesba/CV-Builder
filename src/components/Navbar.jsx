import styles from "../styles/Navbar.module.css";
function Navbar({ handleHome, handleAccent }) {
    return (
        <div className={styles.navbar}>
            <div className={styles.container}>
                <div className={`${styles.title} pointer`} onClick={handleHome}>
                    CV Builder
                </div>
                {/* <div className={styles.buttonsContainer}>
                    <button
                        className={`${styles.button} pointer`}
                        onClick={handleHome}
                    >
                        Home
                    </button>
                    <button
                        className={`${styles.button} pointer`}
                        onClick={handleAccent}
                    >
                        Accent Color
                    </button>
                </div> */}
            </div>
        </div>
    );
}

export default Navbar;
