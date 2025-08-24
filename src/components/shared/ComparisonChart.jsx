import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const ComparisonChart = ({ financingTotal, consortiumTotal }) => {
  const data = [
    {
      name: "Comparativo",
      Financiamento: financingTotal,
      Consórcio: consortiumTotal,
    },
  ];

  return (
    <div style={{ width: "100%", height: 300, marginTop: "20px" }}>
      <ResponsiveContainer>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            type="number"
            tickFormatter={(value) => `R$ ${value / 1000}k`}
          />
          <YAxis type="category" dataKey="name" width={10} />
          <Tooltip
            formatter={(value) =>
              `R$ ${value.toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
              })}`
            }
          />
          <Legend />
          <Bar dataKey="Financiamento" fill="#ff6b6b" barSize={30} />
          <Bar dataKey="Consórcio" fill="#4dabf7" barSize={30} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ComparisonChart;
