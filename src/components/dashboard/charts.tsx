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

const generateDepartmentData = () => [
    { department: "Engenharia", employees: Math.floor(Math.random() * 80) + 20 },
    { department: "Vendas", employees: Math.floor(Math.random() * 80) + 20 },
    { department: "Marketing", employees: Math.floor(Math.random() * 80) + 20 },
    { department: "RH", employees: Math.floor(Math.random() * 80) + 20 },
    { department: "Suporte", employees: Math.floor(Math.random() * 80) + 20 },
    { department: "Produto", employees: Math.floor(Math.random() * 80) + 20 },
  ];
  
const chartConfig = {
  employees: {
    label: "Colaboradores",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export function Charts() {
  const [departmentData, setDepartmentData] = React.useState<any[]>([]);

  React.useEffect(() => {
    setDepartmentData(generateDepartmentData());
  }, []);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Colaboradores por Departamento</CardTitle>
        <CardDescription>Distribuição de colaboradores nos principais departamentos.</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <ChartContainer config={chartConfig} className="h-[350px] w-full">
          <BarChart accessibilityLayer data={departmentData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="department"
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
              tickFormatter={(value) => `${value}`}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="employees" fill="var(--color-employees)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
