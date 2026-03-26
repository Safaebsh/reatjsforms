// MyComponent.jsx
import { useContext } from "react";
import { LoanInputContext } from "./contexts/LoanFormInputContext";
export default function MyInput() {
    const inputContext = useContext(LoanInputContext);
    return (
        <>
        <div >
<div></div>
            <label>{inputContext.labelTitle}</label>
            <input
                type="tel"
                value={inputContext.value}
                onChange={(e) =>
                    inputContext.handleChange(e.target.value)
                }
            />
        </div>
        </>
    );
}