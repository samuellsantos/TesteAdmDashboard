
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

interface DepartmentData {
  department: string;
  employees: number;
}
  
const chartConfig = {
  employees: {
    label: "Colaboradores",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

const sampleDepartmentData: DepartmentData[] = [
    { department: "Engenharia", employees: 75 },
    { department: "Vendas", employees: 120 },
    { department: "Marketing", employees: 45 },
    { department: "RH", employees: 25 },
    { department: "Suporte", employees: 60 },
    { department: "Produto", employees: 30 },
];

export function Charts() {
  const departmentData = sampleDepartmentData;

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
