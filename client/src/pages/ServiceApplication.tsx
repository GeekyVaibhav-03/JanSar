import { useState } from "react";
import { Check, Upload, FileCheck, IndianRupee, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";

const steps = ["Personal Details", "Documents", "Review & Pay", "Submit"];

const requiredDocs = [
  { name: "Proof of Identity (Aadhaar/Voter ID)", uploaded: false },
  { name: "Proof of Address", uploaded: false },
  { name: "Passport-size Photo", uploaded: false },
  { name: "Supporting Documents", uploaded: false },
];

const ServiceApplication = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [docs, setDocs] = useState(requiredDocs);

  const toggleDoc = (i: number) => {
    setDocs((prev) => prev.map((d, idx) => (idx === i ? { ...d, uploaded: !d.uploaded } : d)));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container max-w-3xl py-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="mb-2 text-2xl font-bold text-foreground">Apply for Birth Certificate</h1>
          <p className="mb-8 text-sm text-muted-foreground">Municipal Corporation • Est. 7-10 days</p>

          {/* Step Progress */}
          <div className="mb-10 flex items-center justify-between">
            {steps.map((step, i) => (
              <div key={step} className="flex flex-1 items-center">
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                      i <= currentStep
                        ? "bg-accent text-accent-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {i < currentStep ? <Check className="h-4 w-4" /> : i + 1}
                  </div>
                  <span className={`hidden text-xs font-medium sm:block ${i <= currentStep ? "text-foreground" : "text-muted-foreground"}`}>
                    {step}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`mx-2 h-0.5 flex-1 rounded-full ${i < currentStep ? "bg-accent" : "bg-border"}`} />
                )}
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            {currentStep === 0 && (
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-foreground">Personal Information</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">Full Name</label>
                    <Input placeholder="Enter full name" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">Date of Birth</label>
                    <Input type="date" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">Mobile Number</label>
                    <Input placeholder="+91" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">Aadhaar Number</label>
                    <Input placeholder="XXXX XXXX XXXX" />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Address</label>
                  <Input placeholder="Enter full address" />
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-foreground">Upload Documents</h3>
                <div className="space-y-3">
                  {docs.map((doc, i) => (
                    <div
                      key={doc.name}
                      onClick={() => toggleDoc(i)}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-all ${
                        doc.uploaded
                          ? "border-green-india/30 bg-green-india/5"
                          : "border-border hover:border-accent/30"
                      }`}
                    >
                      {doc.uploaded ? (
                        <FileCheck className="h-5 w-5 text-green-india" />
                      ) : (
                        <Upload className="h-5 w-5 text-muted-foreground" />
                      )}
                      <span className="text-sm font-medium text-foreground">{doc.name}</span>
                      {doc.uploaded && (
                        <span className="ml-auto text-xs text-green-india">Uploaded</span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="rounded-lg border-2 border-dashed border-border p-8 text-center">
                  <Upload className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Drag & drop files here, or <span className="text-accent cursor-pointer font-medium">browse</span>
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">PDF, JPG, PNG up to 5MB</p>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-foreground">Review & Payment</h3>
                <div className="rounded-lg bg-secondary p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Service</span>
                    <span className="font-medium text-foreground">Birth Certificate</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Department</span>
                    <span className="font-medium text-foreground">Municipal Corporation</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Documents</span>
                    <span className="font-medium text-foreground">{docs.filter(d => d.uploaded).length}/{docs.length} uploaded</span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between text-sm font-semibold">
                    <span className="flex items-center gap-1 text-foreground">
                      <IndianRupee className="h-3.5 w-3.5" /> Total Fee
                    </span>
                    <span className="text-foreground">₹50.00</span>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="py-8 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-india/10">
                  <Check className="h-8 w-8 text-green-india" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-foreground">Application Submitted!</h3>
                <p className="text-sm text-muted-foreground">
                  Your application ID is <span className="font-semibold text-accent">APP-2026-004</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Track your application status from the dashboard.
                </p>
              </div>
            )}

            {/* Navigation */}
            <div className="mt-6 flex justify-between">
              {currentStep > 0 && currentStep < 3 && (
                <Button variant="outline" onClick={() => setCurrentStep((s) => s - 1)}>
                  <ArrowLeft className="mr-1.5 h-4 w-4" /> Back
                </Button>
              )}
              {currentStep < 3 && (
                <Button
                  className="ml-auto bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={() => setCurrentStep((s) => s + 1)}
                >
                  {currentStep === 2 ? "Pay & Submit" : "Next"} <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServiceApplication;



