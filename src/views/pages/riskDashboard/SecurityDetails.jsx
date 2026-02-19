export default function SecurityDetails({ security }) {

    return (
        <div className="accordion mt-4" id="securityAcc">

            <div className="accordion-item">
                <h2 className="accordion-header">
                    <button
                        className="accordion-button"
                        data-bs-toggle=""
                        data-bs-target="#sec"
                    >
                        Security Risk Details
                    </button>
                </h2>

                <div id="sec" className="accordion-collapse collapse show">
                    <div className="accordion-body">

                        {Object.entries(security).map(([key, val]) => (
                            <div className="d-flex justify-content-between border-bottom py-2">
                                <span>{key}</span>
                                <span className={`badge ${val ? "bg-success" : "bg-danger"}`}>
                                    {val ? "Enabled" : "Disabled"}
                                </span>
                            </div>
                        ))}

                    </div>
                </div>
            </div>

        </div>
    );
}
