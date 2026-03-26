import "./FormStyle.css";
import Modal from "./Modal.jsx";
import { useState } from "react";

export default function LoanForm() {

    const [errorMessage, setErrorMessage] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const [loanInputs, setLoanInputs] = useState({
        name: "",
        phoneNumber: "",
        age: "",
        isEmployee: false,
        salary: ""
    });

 function handleFormSubmit(event) {
    event.preventDefault();

    const ageNumber = Number(loanInputs.age);
    const { phoneNumber } = loanInputs;

    if (ageNumber < 18 || ageNumber > 65) {
        setErrorMessage("Age must be between 18 and 65");
        setShowModal(true);
        return;
    }

    if (phoneNumber.length < 10 || phoneNumber.length > 15) {
        setErrorMessage("Phone number must be between 10 and 15 digits");
        setShowModal(true);
        return;
    }

    setErrorMessage(null);
    setShowModal(true);
}

    const btnISDisabled =
        loanInputs.name === "" ||
        loanInputs.phoneNumber === "" ||
        loanInputs.age === "" ||
        loanInputs.salary === "";

    return (
        <div className="flex" style={{ flexDirection: "column" }}>

            <form
                id="LoanForm"
                className="flex"
                style={{ flexDirection: "column" }}
                onSubmit={handleFormSubmit}
            >
                <h1>Requesting a Loan Form</h1>
                <hr />

                <label>Name:</label>
                <input
                    type="text"
                    value={loanInputs.name}
                    onChange={(e) =>
                        setLoanInputs({ ...loanInputs, name: e.target.value })
                    }
                />

                <label>Number:</label>
                <input
                    type="tel"
                    value={loanInputs.phoneNumber}
                    onChange={(e) =>
                        setLoanInputs({ ...loanInputs, phoneNumber: e.target.value })
                    }
                />

                <label>Age:</label>
                <input
                    type="number"
                    value={loanInputs.age}
                    onChange={(e) =>
                        setLoanInputs({ ...loanInputs, age: e.target.value })
                    }
                />

                <label style={{ marginTop: "20px" }}>
                    Are you an employee?
                </label>
                <input
                    type="checkbox"
                    checked={loanInputs.isEmployee}
                    onChange={(e) =>
                        setLoanInputs({ ...loanInputs, isEmployee: e.target.checked })
                    }
                />

                <label>Salary:</label>
                <select
                    value={loanInputs.salary}
                    onChange={(e) =>
                        setLoanInputs({ ...loanInputs, salary: e.target.value })
                    }
                >
                    <option value="">---Select---</option>
                    <option value="low">Less than 5000</option>
                    <option value="mid">Between 5000 and 8000</option>
                    <option value="high">Above 8000</option>
                </select>

                <button
                    type="submit"
                    disabled={btnISDisabled}
                    id="submit-loan-button"
                    className={btnISDisabled ? "disabled" : ""}
                >
                    Submit
                </button>
            </form>

            {showModal && (
    <Modal
        errorMessage={errorMessage}
        onClose={() => setShowModal(false)}
    />
)}
        </div>
    );
}