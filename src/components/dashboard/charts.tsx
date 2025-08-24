
"use client"

import React, { useEffect, useState } from "react";
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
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

export function Charts() {
  const [departmentData, setDepartmentData] = useState<DepartmentData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        setLoading(true);
        const querySnapshot = await getDocs(collection(db, "departments"));
        const data = querySnapshot.docs.map(doc => doc.data() as DepartmentData);
        setDepartmentData(data);
      } catch (error) {
        console.error("Error fetching department data: ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchChartData();
  }, []);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Colaboradores por Departamento</CardTitle>
        <CardDescription>Distribuição de colaboradores nos principais departamentos.</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        {loading ? (
          <div className="h-[350px] w-full flex items-center justify-center">
            <div className="h-full w-full animate-pulse bg-muted/50 rounded-lg" />
          </div>
        ) : (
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
        )}
      </CardContent>
    </Card>
  )
}

    