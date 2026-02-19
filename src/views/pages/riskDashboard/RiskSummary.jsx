export default function RiskSummary({ score, level }) {

    const getRiskClass = () => {
        if(score < 30) return "low-risk";
        if(score < 70) return "medium-risk";
        return "high-risk";
    };

    return (
        <div className={`card shadow mb-4 risk-gradient-card ${getRiskClass()}`}>
            <div className="card-body d-flex justify-content-between align-items-center">

                <div>
                    <h6>Overall Risk Score</h6>
                    <h1>{score}</h1>
                </div>

                <div>
                    <span className="badge bg-dark p-2 fs-6">
                        {level}
                    </span>
                </div>

            </div>
        </div>
    );
}
