import { Users, UserPlus, Bell, GraduationCap } from "lucide-react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";

const stats = [
  { title: "Total Students", value: "1,247", icon: Users, trend: { value: 12, isPositive: true } },
  { title: "New Inquiries", value: "38", icon: UserPlus, trend: { value: 8, isPositive: true } },
  { title: "Active Notices", value: "12", icon: Bell },
  { title: "Total Faculty", value: "45", icon: GraduationCap, trend: { value: 2, isPositive: true } },
];

export default function Dashboard() {
  return (
    <AdminLayout breadcrumbs={[{ label: "Dashboard" }]}>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-heading text-2xl lg:text-3xl font-bold text-foreground">
            Welcome back, Admin
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening at EduPrime today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.title}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <StatCard {...stat} />
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Activity Feed */}
          <div className="lg:col-span-2">
            <ActivityFeed />
          </div>

          {/* Quick Actions */}
          <div className="lamp-card-elevated p-6 space-y-4">
            <h3 className="font-heading text-lg font-bold text-foreground">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button className="w-full p-4 rounded-xl bg-lamp-mustard/10 hover:bg-lamp-mustard/20 text-left transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-lamp-mustard/20 flex items-center justify-center group-hover:bg-lamp-mustard/30 transition-colors">
                    <Bell className="w-5 h-5 text-lamp-olive" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Post Notice</p>
                    <p className="text-sm text-muted-foreground">Announce to all</p>
                  </div>
                </div>
              </button>
              <button className="w-full p-4 rounded-xl bg-lamp-mustard/10 hover:bg-lamp-mustard/20 text-left transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-lamp-mustard/20 flex items-center justify-center group-hover:bg-lamp-mustard/30 transition-colors">
                    <UserPlus className="w-5 h-5 text-lamp-olive" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Add Faculty</p>
                    <p className="text-sm text-muted-foreground">New staff member</p>
                  </div>
                </div>
              </button>
              <button className="w-full p-4 rounded-xl bg-lamp-mustard/10 hover:bg-lamp-mustard/20 text-left transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-lamp-mustard/20 flex items-center justify-center group-hover:bg-lamp-mustard/30 transition-colors">
                    <GraduationCap className="w-5 h-5 text-lamp-olive" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">View Inquiries</p>
                    <p className="text-sm text-muted-foreground">38 pending</p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
