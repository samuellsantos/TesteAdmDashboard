import {
  DollarSign,
  Users,
  CreditCard,
  Activity,
} from 'lucide-react';
import { DashboardHeader } from '@/components/dashboard/header';
import { MetricCard } from '@/components/dashboard/metric-card';
import { Charts } from '@/components/dashboard/charts';
import { InsightsGenerator } from '@/components/dashboard/insights-generator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const recentSales = [
    { name: 'Olivia Martin', email: 'olivia.martin@email.com', amount: '+$1,999.00' },
    { name: 'Jackson Lee', email: 'jackson.lee@email.com', amount: '+$39.00' },
    { name: 'Isabella Nguyen', email: 'isabella.nguyen@email.com', amount: '+$299.00' },
    { name: 'William Kim', email: 'will@email.com', amount: '+$99.00' },
    { name: 'Sofia Davis', email: 'sofia.davis@email.com', amount: '+$39.00' },
];

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <DashboardHeader />
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <MetricCard 
            title="Total Revenue" 
            value="$45,231.89" 
            change="+20.1% from last month" 
            icon={DollarSign} 
          />
          <MetricCard 
            title="Subscriptions" 
            value="+2350" 
            change="+180.1% from last month" 
            icon={Users} 
          />
          <MetricCard 
            title="Sales" 
            value="+12,234" 
            change="+19% from last month" 
            icon={CreditCard} 
          />
          <MetricCard 
            title="Active Now" 
            value="+573" 
            change="+201 since last hour" 
            icon={Activity} 
          />
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <Charts />
          </div>
          <div className="flex flex-col gap-4 md:gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Recent Sales</CardTitle>
                <CardDescription>You made 265 sales this month.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {recentSales.map((sale, index) => (
                    <div className="flex items-center" key={index}>
                      <Avatar className="h-9 w-9">
                         <AvatarFallback>{sale.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="ml-4 space-y-1">
                        <p className="text-sm font-medium leading-none">{sale.name}</p>
                        <p className="text-sm text-muted-foreground">{sale.email}</p>
                      </div>
                      <div className="ml-auto font-medium">{sale.amount}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <InsightsGenerator />
          </div>
        </div>
      </main>
    </div>
  );
}
