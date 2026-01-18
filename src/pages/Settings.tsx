import { AdminLayout } from "@/components/layout/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Save, Globe, Bell, Shield, Palette } from "lucide-react";

export default function Settings() {
  return (
    <AdminLayout breadcrumbs={[{ label: "Settings" }]}>
      <div className="space-y-6 max-w-4xl">
        {/* Header */}
        <div>
          <h1 className="font-heading text-2xl lg:text-3xl font-bold text-foreground">
            Settings
          </h1>
          <p className="text-muted-foreground mt-1">
            Configure your admin panel and website preferences.
          </p>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {/* General Settings */}
          <div className="lamp-card-elevated p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-lamp-mustard/20 flex items-center justify-center">
                <Globe className="w-5 h-5 text-lamp-olive" />
              </div>
              <div>
                <h2 className="font-heading font-bold text-foreground">General</h2>
                <p className="text-sm text-muted-foreground">Basic site configuration</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>School Name</Label>
                  <Input 
                    defaultValue="EduPrime International School" 
                    className="rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Contact Email</Label>
                  <Input 
                    type="email"
                    defaultValue="admin@eduprime.edu" 
                    className="rounded-xl"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>School Address</Label>
                <Textarea 
                  defaultValue="123 Education Lane, Knowledge City, IN 560001" 
                  className="rounded-xl resize-none"
                  rows={2}
                />
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="lamp-card-elevated p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-lamp-mustard/20 flex items-center justify-center">
                <Bell className="w-5 h-5 text-lamp-olive" />
              </div>
              <div>
                <h2 className="font-heading font-bold text-foreground">Notifications</h2>
                <p className="text-sm text-muted-foreground">Manage alert preferences</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                <div>
                  <p className="font-medium text-foreground">New Inquiry Alerts</p>
                  <p className="text-sm text-muted-foreground">Get notified for new admissions</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                <div>
                  <p className="font-medium text-foreground">Notice Reminders</p>
                  <p className="text-sm text-muted-foreground">Remind to post regular notices</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                <div>
                  <p className="font-medium text-foreground">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive updates via email</p>
                </div>
                <Switch />
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="lamp-card-elevated p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-lamp-mustard/20 flex items-center justify-center">
                <Shield className="w-5 h-5 text-lamp-olive" />
              </div>
              <div>
                <h2 className="font-heading font-bold text-foreground">Security</h2>
                <p className="text-sm text-muted-foreground">Account security options</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Current Password</Label>
                  <Input type="password" className="rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label>New Password</Label>
                  <Input type="password" className="rounded-xl" />
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button className="lamp-btn-primary rounded-xl px-8">
              <Save className="w-5 h-5 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
