"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { formatCurrency } from "@/lib/utils";

interface RevenueChartProps {
  currentRevenue: number;
  potentialRevenue: number;
}

export function RevenueChart({
  currentRevenue,
  potentialRevenue,
}: RevenueChartProps) {
  const data = [
    { name: "Current revenue", value: currentRevenue },
    { name: "Potential revenue", value: potentialRevenue },
  ];

  return (
    <div className="h-72 w-full rounded-2xl border border-line bg-sand px-4 py-5">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 12, right: 12, left: 12, bottom: 20 }}>
          <CartesianGrid vertical={false} stroke="#E7E1D6" />
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#52525B", fontSize: 12 }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={88}
            tick={{ fill: "#71717A", fontSize: 12 }}
            tickFormatter={(value: number) =>
              `Rs. ${new Intl.NumberFormat("en-IN", {
                notation: "compact",
                maximumFractionDigits: 1,
              }).format(value)}`
            }
          />
          <Tooltip
            cursor={{ fill: "rgba(186, 117, 23, 0.08)" }}
            formatter={(value: number) => [formatCurrency(value), "Revenue"]}
            contentStyle={{
              borderRadius: 16,
              border: "1px solid #E0DDD5",
              background: "#FFFFFF",
            }}
          />
          <Bar dataKey="value" radius={[14, 14, 0, 0]} maxBarSize={96}>
            <Cell fill="#D66A55" />
            <Cell fill="#BA7517" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
