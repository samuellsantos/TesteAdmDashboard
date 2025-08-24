"use client"

import React from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig
} from "@/components/ui/chart"

const generateOverviewData = () => [
    { month: "Jan", total: Math.floor(Math.random() * 5000) + 1000 },
    { month: "Feb", total: Math.floor(Math.random() * 5000) + 1000 },
    { month: "Mar", total: Math.floor(Math.random() * 5000) + 1000 },
    { month: "Apr", total: Math.floor(Math.random() * 5000) + 1000 },
    { month: "May", total: Math.floor(Math.random() * 5000) + 1000 },
    { month: "Jun", total: Math.floor(Math.random() * 5000) + 1000 },
    { month: "Jul", total: Math.floor(Math.random() * 5000) + 1000 },
    { month: "Aug", total: Math.floor(Math.random() * 5000) + 1000 },
    { month: "Sep", total: Math.floor(Math.random() * 5000) + 1000 },
    { month: "Oct", total: Math.floor(Math.random() * 5000) + 1000 },
    { month: "Nov", total: Math.floor(Math.random() * 5000) + 1000 },
    { month: "Dec", total: Math.floor(Math.random() * 5000) + 1000 },
  ];
  
const chartConfig = {
  total: {
    label: "Revenue",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export function Charts() {
  const [overviewData, setOverviewData] = React.useState<any[]>([]);

  React.useEffect(() => {
    setOverviewData(generateOverviewData());
  }, []);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Revenue Overview</CardTitle>
        <CardDescription>Your business performance over the last year.</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <ChartContainer config={chartConfig} className="h-[350px] w-full">
          <BarChart accessibilityLayer data={overviewData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickFormatter={(value) => `$${value / 1000}K`}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="total" fill="var(--color-total)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
