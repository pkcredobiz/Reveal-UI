
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import styled from 'styled-components';

type Props = {
    data: any;
   
}

const PieContainer = styled.div`
    max-height: 300px;
`

ChartJS.register(ArcElement, Tooltip, Legend);

export const GraphPie = (props: Props) => {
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
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(153, 102, 255, 0.2)',
                    'rgba(255, 159, 64, 0.2)',
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)',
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