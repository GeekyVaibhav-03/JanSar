import { FileText, Bell, Download, PlusCircle, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";

const applications = [
  { id: "APP-2026-001", service: "Birth Certificate", status: "Approved", date: "20 Feb 2026", color: "text-green-india" },
  { id: "APP-2026-002", service: "Aadhaar Update", status: "Under Review", date: "24 Feb 2026", color: "text-accent" },
  { id: "APP-2026-003", service: "Samagra ID", status: "Submitted", date: "25 Feb 2026", color: "text-primary" },
];

const documents = [
  { name: "Birth Certificate", issued: "15 Jan 2026" },
  { name: "Aadhaar Card", issued: "01 Mar 2020" },
  { name: "PAN Card", issued: "10 Jun 2022" },
];

const notifications = [
  { text: "Your Birth Certificate application has been approved!", unread: true },
  { text: "Aadhaar Update is under review by the officer.", unread: true },
  { text: "Welcome to jansarthi Portal!", unread: false },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {/* Welcome */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Welcome, Citizen 👋</h1>
              <p className="text-sm text-muted-foreground">Manage your applications and documents</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link to="/track"><Clock className="mr-1.5 h-4 w-4" /> Track Application</Link>
              </Button>
              <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                <Link to="/apply"><PlusCircle className="mr-1.5 h-4 w-4" /> Apply New</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Applications */}
            <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 shadow-card">
              <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-foreground">
                <FileText className="h-5 w-5 text-primary" /> Application Status
              </h2>
              <div className="space-y-3">
                {applications.map((app) => (
                  <div key={app.id} className="flex items-center justify-between rounded-lg border border-border p-3.5">
                    <div>
                      <p className="text-sm font-medium text-foreground">{app.service}</p>
                      <p className="text-xs text-muted-foreground">{app.id} • {app.date}</p>
                    </div>
                    <span className={`rounded-full bg-secondary px-3 py-1 text-xs font-medium ${app.color}`}>
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Notifications */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-card">
              <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-foreground">
                <Bell className="h-5 w-5 text-accent" /> Notifications
              </h2>
              <div className="space-y-2.5">
                {notifications.map((n, i) => (
                  <div key={i} className="flex items-start gap-2.5 rounded-lg p-2.5 hover:bg-secondary transition-colors">
                    {n.unread ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    ) : (
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    )}
                    <p className={`text-sm ${n.unread ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                      {n.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* My Documents */}
            <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 shadow-card">
              <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-foreground">
                <FileText className="h-5 w-5 text-primary" /> My Documents
              </h2>
              <div className="space-y-2.5">
                {documents.map((doc) => (
                  <div key={doc.name} className="flex items-center justify-between rounded-lg border border-border p-3.5">
                    <div>
                      <p className="text-sm font-medium text-foreground">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">Issued: {doc.issued}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="mr-1.5 h-3.5 w-3.5" /> Download
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;



