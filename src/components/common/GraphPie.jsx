
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import styled from 'styled-components';



const PieContainer = styled.div`
    max-height: 300px;
`

ChartJS.register(ArcElement, Tooltip, Legend);

export const GraphPie = (props) => {
    console.log('props', props)

    const options = {
  responsive: false,
  maintainAspectRatio: true, // Crucial for the div's styles to work
  plugins: {
    legend: {
      display: true,
      position: 'right', // Legend at the bottom
      align: 'right', // Centered alignment
      labels: {
        font: {
          size: 14,
          weight: 'bold',
        },
        color: 'black',
        boxWidth: 20, // Larger legend boxes
        // usePointStyle: true, // Use point style for legend items
      },
      
    },
  },
};

    const data = {
        labels: props.data.labels,
        datasets: [
            {
                label: 'PII Data',
                data: props.data.data,
                backgroundColor: [
                   "#008B8B", "#FF8C00", "#6A5ACD", "#32CD32", "#DC143C", "#FFD700", "#4B0082", "#228B22", "#FF7F50", "#191970", "#EE82EE", "#8B4513", "#008080", "#808000", "#FF69B4"
                ],
                borderColor: [
                   "#006161", "#b26200", "#4a3e8f", "#238f23", "#9a0e2a", "#b29600", "#34005b", "#176117", "#b25838", "#11114e", "#a65ba6", "#61300d", "#005959", "#595900", "#b2497d"
                ],
                borderWidth: 1,
            },
        ],
        
    };




    return (
        <PieContainer>
            <Pie data={data}  options={options} width={500} height={300}/>
        </PieContainer>
    )



}