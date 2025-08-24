
'use client';

import React, { useEffect, useState } from 'react';
import { collection, doc, getDocs, getDoc, writeBatch } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import {
  Users,
  UserPlus,
  Building,
  TrendingDown,
  Upload,
} from 'lucide-react';
import { DashboardHeader } from '@/components/dashboard/header';
import { MetricCard } from '@/components/dashboard/metric-card';
import { Charts } from '@/components/dashboard/charts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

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

// Dados de exemplo para popular o banco de dados
const sampleRecentHires = [
    { name: 'Alice Johnson', email: 'alice.j@example.com', department: 'Engenharia' },
    { name: 'Bob Williams', email: 'bob.w@example.com', department: 'Marketing' },
    { name: 'Charlie Brown', email: 'charlie.b@example.com', department: 'Vendas' },
    { name: 'Diana Miller', email: 'diana.m@example.com', department: 'Engenharia' },
    { name: 'Ethan Garcia', email: 'ethan.g@example.com', department: 'Recursos Humanos' },
];

const sampleMetrics = [
    { id: 'total-colaboradores', title: 'Total de Colaboradores', value: '1,257', change: '+12 no último mês', icon: 'Users' },
    { id: 'novas-contratacoes', title: 'Novas Contratações', value: '+23', change: '+5 neste mês', icon: 'UserPlus' },
    { id: 'departamentos', title: 'Departamentos', value: '14', change: '+1 no último trimestre', icon: 'Building' },
    { id: 'taxa-turnover', title: 'Taxa de Turnover', value: '4.2%', change: '-0.5% do último mês', icon: 'TrendingDown' },
];

const sampleDepartmentData = [
    { id: 'engenharia', department: "Engenharia", employees: 75 },
    { id: 'vendas', department: "Vendas", employees: 120 },
    { id: 'marketing', department: "Marketing", employees: 45 },
    { id: 'rh', department: "RH", employees: 25 },
    { id: 'suporte', department: "Suporte", employees: 60 },
    { id: 'produto', department: "Produto", employees: 30 },
];

export default function Home() {
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [recentHires, setRecentHires] = useState<RecentHire[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch Metrics
        const metricsSnapshot = await getDocs(collection(db, 'metrics'));
        const metricsData = metricsSnapshot.docs.map(doc => doc.data() as Metric);
        setMetrics(metricsData);

        // Fetch Recent Hires
        const recentHiresSnapshot = await getDocs(collection(db, 'recentHires'));
        const recentHiresData = recentHiresSnapshot.docs.map(doc => doc.data() as RecentHire);
        setRecentHires(recentHiresData);

      } catch (error) {
        console.error("Error fetching data from Firestore: ", error);
        toast({
          title: "Erro ao carregar dados",
          description: "Não foi possível buscar os dados do Firestore. Verifique o console para mais detalhes.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [toast]);
  
  const seedDatabase = async () => {
    try {
      const batch = writeBatch(db);

      // Seed metrics
      sampleMetrics.forEach((metric) => {
        const docRef = doc(db, 'metrics', metric.id);
        batch.set(docRef, { title: metric.title, value: metric.value, change: metric.change, icon: metric.icon });
      });

      // Seed recent hires
      sampleRecentHires.forEach((hire) => {
        const docRef = doc(collection(db, 'recentHires'));
        batch.set(docRef, hire);
      });

      // Seed department data
      sampleDepartmentData.forEach((dept) => {
        const docRef = doc(db, 'departments', dept.id);
        batch.set(docRef, { department: dept.department, employees: dept.employees });
      });

      await batch.commit();
      
      toast({
        title: "Sucesso!",
        description: "O banco de dados foi populado com dados de exemplo.",
      });
      // Refresh data on screen
      const metricsSnapshot = await getDocs(collection(db, 'metrics'));
      setMetrics(metricsSnapshot.docs.map(doc => doc.data() as Metric));
      const recentHiresSnapshot = await getDocs(collection(db, 'recentHires'));
      setRecentHires(recentHiresSnapshot.docs.map(doc => doc.data() as RecentHire));

    } catch (error) {
      console.error("Error seeding database: ", error);
      toast({
        title: "Erro ao popular o banco de dados",
        description: "Ocorreu um erro ao tentar inserir os dados de exemplo.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <DashboardHeader />
        <div className="flex justify-end">
            <Button onClick={seedDatabase} size="sm">
                <Upload className="mr-2 h-4 w-4" />
                Popular com Dados de Exemplo
            </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="h-[126px] animate-pulse bg-muted/50" />
            ))
          ) : (
            metrics.map((metric, index) => (
              <MetricCard
                key={index}
                title={metric.title}
                value={metric.value}
                change={metric.change}
                icon={icons[metric.icon]}
              />
            ))
          )}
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
                {loading ? (
                    <div className="space-y-8">
                        {Array.from({ length: 5 }).map((_, index) => (
                            <div className="flex items-center" key={index}>
                                <div className="h-9 w-9 rounded-full bg-muted/50 animate-pulse"></div>
                                <div className="ml-4 space-y-2">
                                    <div className="h-4 w-32 rounded bg-muted/50 animate-pulse"></div>
                                    <div className="h-3 w-40 rounded bg-muted/50 animate-pulse"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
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
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

    