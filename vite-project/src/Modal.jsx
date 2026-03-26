import "./FormStyle.css";

export default function Modal({ errorMessage = null, onClose }) {

    return (
        // 👉 CLICK SUR OVERLAY = fermer
        <div id="Modal" onClick={onClose}>

            {/* 👉 STOP propagation = ne ferme pas */}
            <div
                id="Modal-content"
                onClick={(e) => e.stopPropagation()}
            >
                <h2
                    style={{
                        fontSize: "30px",
                        color: errorMessage ? "red" : "green"
                    }}
                >
                    {errorMessage
                        ? errorMessage
                        : "The Form Has Been Submitted Successfully"}
                </h2>
            </div>

        </div>
    );
}