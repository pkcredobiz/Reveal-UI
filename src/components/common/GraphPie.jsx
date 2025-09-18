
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
                'rgba(255, 179, 186, 0.8)', // pastel pink
                'rgba(255, 223, 186, 0.8)', // pastel peach
                'rgba(255, 255, 186, 0.8)', // pastel yellow
                'rgba(186, 255, 201, 0.8)', // pastel green
                'rgba(186, 225, 255, 0.8)', // pastel blue
                'rgba(218, 186, 255, 0.8)', // pastel lavender
                'rgba(79, 88, 95, 0.8)', // pastel blue
                'rgba(201, 75, 138, 0.8)', // pastel lavender
                'rgba(201, 128, 136, 0.8)', // pastel pink
                'rgba(201, 169, 117, 0.8)', // pastel peach
                'rgba(201, 201, 119, 0.8)', // pastel yellow
                'rgba(201, 189, 135, 0.8)', // pastel green
                ],
                borderColor: [
                'rgba(7, 7, 7, 1)',
                'rgba(7, 7, 7, 1)',
                'rgba(7, 7, 7, 1)',
                'rgba(7, 7, 7, 1)',
                'rgba(7, 7, 7, 1)',
                'rgba(7, 7, 7, 1)',
                'rgba(7, 7, 7, 1)',
                'rgba(7, 7, 7, 1)',
                'rgba(7, 7, 7, 1)',
                'rgba(7, 7, 7, 1)',
                'rgba(7, 7, 7, 1)',
                'rgba(7, 7, 7, 1)',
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