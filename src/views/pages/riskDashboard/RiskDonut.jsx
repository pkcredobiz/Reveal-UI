import { PieChart, Pie, Cell } from "recharts";

export default function RiskDonut({ value }) {

    const data = [
        { name: "impact", value: value },
        { name: "remaining", value: 100 - value }
    ];

    const COLORS = ["#6366f1", "#e5e7eb"];

    return (
        <div style={{ position:"relative", width:"70px", height:"70px" }}>

    <PieChart width={70} height={70}>
        <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={22}
            outerRadius={30}
            dataKey="value"
        >
            {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
            ))}
        </Pie>
    </PieChart>

    <div style={{
        position:"absolute",
        top:"50%",
        left:"50%",
        transform:"translate(-50%,-50%)",
        fontSize:"12px",
        fontWeight:"600"
    }}>
        {value.toFixed(1)}
    </div>

</div>

    );
}
