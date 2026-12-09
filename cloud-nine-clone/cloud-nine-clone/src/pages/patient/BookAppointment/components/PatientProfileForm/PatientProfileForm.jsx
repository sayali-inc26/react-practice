
export default function PatientProfileForm({
    formData,
    onChange,
    onContinue
}) {
    return (
        <section className="appointmentForm">

            <h1>Patient Profile</h1>

            <div className="newCustomerForm">

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        onContinue();
                    }}
                >

                    <div className="registerInput">
                        <i className="fa-solid fa-user"></i>

                        <input
                            type="text"
                            name="name"
                            placeholder="Name"
                            value={formData.name}
                            onChange={onChange}
                            required
                        />
                    </div>

                    <div className="registerInput">
                        <i className="fa-solid fa-envelope"></i>

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={onChange}
                            required
                        />
                    </div>

                    <div className="registerInput">
                        <i className="fa-solid fa-calendar-days"></i>

                        <input
                            type="date"
                            name="dob"
                            value={formData.dob}
                            onChange={onChange}
                            max={new Date().toISOString().split("T")[0]}
                            required
                        />
                    </div>

                    <div className="genderContainer">

                        <i className="fa-solid fa-venus-mars"></i>

                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Female"
                                checked={formData.gender === "Female"}
                                onChange={onChange}
                            />
                            Female
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Male"
                                checked={formData.gender === "Male"}
                                onChange={onChange}
                            />
                            Male
                        </label>

                    </div>

                    <button
                        type="submit"
                        className="continueBtn"
                    >
                        Continue
                    </button>

                </form>

            </div>

        </section>
    );
}
