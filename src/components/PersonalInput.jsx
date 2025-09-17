function PersonalInput({ info, handleInfo, isEdit, plain }) {
    return (
        <form className="row g-3">
            <div className="col-md-6">
                <label
                    htmlFor="firstName"
                    className="form-label form-font-size"
                >
                    First Name
                </label>
                <input
                    value={info.firstName}
                    type="text"
                    id="firstName"
                    className={`${plain}`}
                    readOnly={!isEdit}
                    onChange={(e) => handleInfo(e)}
                />
            </div>
            <div className="col-md-6">
                <label htmlFor="lastName" className="form-label">
                    Last Name
                </label>
                <input
                    value={info.lastName}
                    type="text"
                    id="lastName"
                    className={`${plain}`}
                    readOnly={!isEdit}
                    onChange={(e) => handleInfo(e)}
                />
            </div>
            <div className="col-12">
                <label htmlFor="email" className="form-label">
                    Email
                </label>
                <input
                    value={info.email}
                    type="email"
                    id="email"
                    className={`${plain}`}
                    readOnly={!isEdit}
                    onChange={(e) => handleInfo(e)}
                    autoComplete="off"
                />
            </div>
            <div className="col-12">
                <label htmlFor="number" className="form-label">
                    Phone Number
                </label>
                <input
                    value={info.number}
                    type="tel"
                    id="number"
                    className={`${plain}`}
                    readOnly={!isEdit}
                    onChange={(e) => handleInfo(e)}
                    autoComplete="off"
                />
            </div>
            <div className="col-12">
                <label htmlFor="address" className="form-label">
                    Address
                </label>
                <input
                    value={info.address}
                    type="text"
                    id="address"
                    className={`${plain}`}
                    readOnly={!isEdit}
                    onChange={(e) => handleInfo(e)}
                    autoComplete="off"
                />
            </div>
        </form>
    );
}

export default PersonalInput;
