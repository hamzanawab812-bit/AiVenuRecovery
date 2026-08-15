"use client";

import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import RevenueHealthCards from "@/components/dashboard/RevenueHealthCards";
import RevenueTrendChart from "@/components/dashboard/RevenueTrendChart";
import RevenueLeakAlert from "@/components/dashboard/RevenueLeakAlert";
import AIAgentActivity from "@/components/dashboard/AIAgentActivity";
import RecentActivity from "@/components/dashboard/RecentActivity";
import RescueMyRevenue from "@/components/dashboard/RescueMyRevenue";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />

      <div className="md:ml-64 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl">
          <DashboardHeader />
          <RevenueHealthCards />

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
            <div className="xl:col-span-2">
              <RevenueTrendChart />
            </div>
            <div className="xl:col-span-1">
              <AIAgentActivity />
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
            <div className="xl:col-span-2">
              <RevenueLeakAlert />
            </div>
            <div className="xl:col-span-1">
              <RecentActivity />
            </div>
          </div>

          <RescueMyRevenue />
        </div>
      </div>
    </div>
  );
}
