
'use client';

import React from 'react';
import {
  Users,
  UserPlus,
  Building,
  TrendingDown,
} from 'lucide-react';
import { DashboardHeader } from '@/components/dashboard/header';
import { MetricCard } from '@/components/dashboard/metric-card';
import { Charts } from '@/components/dashboard/charts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface Metric {
  title: string;
  value: string;
  change: string;
  icon: 'Users' | 'UserPlus' | 'Building' | 'TrendingDown';
}

interface RecentHire {
  name: string;
  email: string;
  department: string;
}

const icons = {
  Users,
  UserPlus,
  Building,
  TrendingDown,
};

// Dados de exemplo
const sampleRecentHires: RecentHire[] = [
    { name: 'Alice Johnson', email: 'alice.j@example.com', department: 'Engenharia' },
    { name: 'Bob Williams', email: 'bob.w@example.com', department: 'Marketing' },
    { name: 'Charlie Brown', email: 'charlie.b@example.com', department: 'Vendas' },
    { name: 'Diana Miller', email: 'diana.m@example.com', department: 'Engenharia' },
    { name: 'Ethan Garcia', email: 'ethan.g@example.com', department: 'Recursos Humanos' },
];

const sampleMetrics: Metric[] = [
    { title: 'Total de Colaboradores', value: '1,257', change: '+12 no último mês', icon: 'Users' },
    { title: 'Novas Contratações', value: '+23', change: '+5 neste mês', icon: 'UserPlus' },
    { title: 'Departamentos', value: '14', change: '+1 no último trimestre', icon: 'Building' },
    { title: 'Taxa de Turnover', value: '4.2%', change: '-0.5% do último mês', icon: 'TrendingDown' },
];

export default function Home() {
  const metrics = sampleMetrics;
  const recentHires = sampleRecentHires;

  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <DashboardHeader />
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <MetricCard
              key={index}
              title={metric.title}
              value={metric.value}
              change={metric.change}
              icon={icons[metric.icon]}
            />
          ))}
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <Charts />
          </div>
          <div className="flex flex-col gap-4 md:gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Contratações Recentes</CardTitle>
                <CardDescription>{recentHires.length} novas contratações este mês.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {recentHires.map((hire, index) => (
                    <div className="flex items-center" key={index}>
                      <Avatar className="h-9 w-9">
                        <AvatarFallback>{hire.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="ml-4 space-y-1">
                        <p className="text-sm font-medium leading-none">{hire.name}</p>
                        <p className="text-sm text-muted-foreground">{hire.email}</p>
                      </div>
                      <div className="ml-auto font-medium">{hire.department}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
