export default function RiskBreakdown({ breakdown }) {

    const risks = Object.values(breakdown);

    const getBarColor = (score) => {
        if(score === 0) return "bg-secondary";
        if(score < 5) return "bg-success";
        if(score < 10) return "bg-warning";
        return "bg-danger";
    };

    return (
        <div className="card shadow-sm mb-4">
            <div className="card-header fw-bold">
                Risk Contribution
            </div>

            <div className="card-body p-0">
                <table className="table mb-0">
                    <thead>
                        <tr>
                            <th>Risk Type</th>
                            <th>Score</th>
                            <th>Weight</th>
                            <th>Impact</th>
                        </tr>
                    </thead>

                    <tbody>
                        {risks.map(risk => (
                            <tr key={risk.name}>
                                <td>{risk.name}</td>
                                <td>{risk.weighted_score}</td>
                                <td>{(risk.weight * 100).toFixed(0)}%</td>
                                <td style={{ width: "40%" }}>
                                   
                                    <div className="progress">
                                        <div
                                            className={`progress-bar ${getBarColor(risk.weighted_score)}`}
                                            style={{ width: `${risk.weighted_score}%` }}
                                        />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
