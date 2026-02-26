import { useState } from "react";
import { Search, CheckCircle2, Clock, FileSearch, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";

const timeline = [
  { label: "Submitted", date: "20 Feb 2026, 10:30 AM", done: true },
  { label: "Under Review", date: "22 Feb 2026, 2:15 PM", done: true },
  { label: "Approved", date: "25 Feb 2026, 11:00 AM", done: true },
  { label: "Completed", date: "Pending", done: false },
];

const TrackApplication = () => {
  const [appId, setAppId] = useState("");
  const [searched, setSearched] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container max-w-2xl py-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-8 text-center">
            <h1 className="mb-2 text-2xl font-bold text-foreground">Track Your Application</h1>
            <p className="text-sm text-muted-foreground">Enter your Application ID to check status</p>
          </div>

          <div className="mb-8 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={appId}
                onChange={(e) => setAppId(e.target.value)}
                placeholder="Enter Application ID (e.g. APP-2026-001)"
                className="pl-10"
              />
            </div>
            <Button
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={() => setSearched(true)}
            >
              Track <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </div>

          {searched && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-foreground">Birth Certificate</h2>
                  <p className="text-xs text-muted-foreground">{appId || "APP-2026-001"} • Municipal Corporation</p>
                </div>
                <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                  Approved
                </span>
              </div>

              {/* Timeline */}
              <div className="space-y-0">
                {timeline.map((item, i) => (
                  <div key={item.label} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full ${
                          item.done ? "bg-accent text-accent-foreground" : "bg-secondary text-muted-foreground"
                        }`}
                      >
                        {item.done ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <Clock className="h-4 w-4" />
                        )}
                      </div>
                      {i < timeline.length - 1 && (
                        <div className={`w-0.5 flex-1 my-1 ${item.done ? "bg-accent" : "bg-border"}`} />
                      )}
                    </div>
                    <div className="pb-6">
                      <p className={`text-sm font-medium ${item.done ? "text-foreground" : "text-muted-foreground"}`}>
                        {item.label}
                      </p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {!searched && (
            <div className="py-16 text-center">
              <FileSearch className="mx-auto mb-4 h-12 w-12 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">Enter your Application ID above to track your application status</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default TrackApplication;



