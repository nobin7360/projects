import React from 'react';
import { Line, LineChart } from 'recharts';

const students = [
  { "student_id": 1, "name": "Alice", "math": 85, "physics": 78 },
  { "student_id": 2, "name": "Bob", "math": 92, "physics": 88 },
  { "student_id": 3, "name": "Charlie", "math": 74, "physics": 81 },
  { "student_id": 4, "name": "David", "math": 69, "physics": 72 },
  { "student_id": 5, "name": "Eva", "math": 95, "physics": 91 },
  { "student_id": 6, "name": "Frank", "math": 80, "physics": 76 },
  { "student_id": 7, "name": "Grace", "math": 87, "physics": 89 },
  { "student_id": 8, "name": "Henry", "math": 60, "physics": 65 },
  { "student_id": 9, "name": "Ivy", "math": 78, "physics": 83 },
  { "student_id": 10, "name": "Jack", "math": 90, "physics": 85 }
];

const LineCharts = () => {
    return (
        <div>
            <LineChart
                width={600}
                height={300}
                data={students}
                
            >
                <Line dataKey={'math'} stroke='red'></Line>
            </LineChart>
        </div>
    );
};

export default LineCharts;