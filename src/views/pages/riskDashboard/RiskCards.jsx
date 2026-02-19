import RiskDonut from "./RiskDonut";

export default function RiskCards({ breakdown }) {

    const risks = Object.values(breakdown);

    const getCardColor = (score) => {
        if(score === 0) return "bg-grey text-white";
        if(score < 40) return "bg-success text-white";
        if(score < 70) return "bg-warning";
        return "bg-danger text-white";
    };

    return (
        <div className="row">
            {risks.map(risk => (
                <div className="col-md-4 mb-3" key={risk.name}>
                    <div className={`card risk-card shadow-sm h-100 ${getCardColor(risk.score)}`}>
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center">

                                <div>
                                    <h6 className="text-uppercase text-muted mb-0">
                                        {risk.name.replaceAll("_"," ")}
                                    </h6>

                                    <h3 className="fw-bold mb-0">
                                        {risk.score}
                                    </h3>
                                </div>

                                
                                <RiskDonut value={risk.weighted_score} />

                            </div>


                            <h6 className="text-muted text-uppercase">
                                {risk.name}
                            </h6>

                            <h3>{risk.score}</h3>

                            {risk.details.error &&
                                <span className="badge bg-light text-dark mt-2">
                                ⚠ {risk.details.error}
                                </span>
                                }

                                {risk.details.message &&
                                <span className="badge bg-info mt-2">
                                ℹ {risk.details.message}
                                </span>
                            }

                            <hr />

                            <div className="mt-3">

                                
                                <div className="d-flex justify-content-between mb-2">

                                    <span className="badge bg-light text-dark px-3 py-2">
                                        Weight
                                        <strong className="ms-1">
                                            {(risk.weight * 100).toFixed(0)}%
                                        </strong>
                                    </span>

                                    <span className="badge bg-dark px-3 py-2">
                                        Impact
                                        <strong className="ms-1">
                                            {risk.weighted_score.toFixed(1)}
                                        </strong>
                                    </span>

                                </div>

                                
                                <div className="progress" style={{height:"6px"}}>
                                    <div
                                        className="progress-bar bg-primary"
                                        style={{
                                            width: `${risk.weighted_score}%`
                                        }}
                                    />
                                </div>

                                </div>

                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
