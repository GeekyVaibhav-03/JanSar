import { useState } from "react";
import { Link } from "react-router-dom";
import { Shield, Smartphone, Fingerprint, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";

const Login = () => {
  const [tab, setTab] = useState<"otp" | "aadhaar">("otp");
  const [step, setStep] = useState<"phone" | "verify">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container flex min-h-[calc(100vh-5rem)] items-center justify-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary">
              <Shield className="h-7 w-7 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Welcome to OneNation</h1>
            <p className="mt-1 text-sm text-muted-foreground">Sign in to access government services</p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            {/* Tab selector */}
            <div className="mb-6 flex rounded-lg bg-secondary p-1">
              <button
                onClick={() => { setTab("otp"); setStep("phone"); }}
                className={`flex flex-1 items-center justify-center gap-2 rounded-md py-2.5 text-sm font-medium transition-colors ${
                  tab === "otp" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
                }`}
              >
                <Smartphone className="h-4 w-4" /> OTP Login
              </button>
              <button
                onClick={() => { setTab("aadhaar"); setStep("phone"); }}
                className={`flex flex-1 items-center justify-center gap-2 rounded-md py-2.5 text-sm font-medium transition-colors ${
                  tab === "aadhaar" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
                }`}
              >
                <Fingerprint className="h-4 w-4" /> Aadhaar Login
              </button>
            </div>

            {tab === "otp" && step === "phone" && (
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Mobile Number</label>
                  <Input
                    type="tel"
                    placeholder="Enter 10-digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    maxLength={10}
                  />
                </div>
                <Button
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={() => setStep("verify")}
                >
                  Send OTP <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            )}

            {tab === "otp" && step === "verify" && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">OTP sent to +91 {phone}</p>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Enter OTP</label>
                  <Input
                    type="text"
                    placeholder="6-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={6}
                  />
                </div>
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                  <Link to="/dashboard">Verify & Login</Link>
                </Button>
                <button
                  onClick={() => setStep("phone")}
                  className="w-full text-center text-sm text-muted-foreground hover:text-foreground"
                >
                  Change number
                </button>
              </div>
            )}

            {tab === "aadhaar" && (
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Aadhaar Number</label>
                  <Input type="text" placeholder="XXXX XXXX XXXX" maxLength={14} />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Enter OTP</label>
                  <Input type="text" placeholder="OTP sent to registered mobile" maxLength={6} />
                </div>
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                  <Link to="/dashboard">Verify & Login</Link>
                </Button>
              </div>
            )}

            <p className="mt-5 text-center text-xs text-muted-foreground">
              By continuing, you agree to our{" "}
              <span className="underline cursor-pointer">Terms of Service</span> and{" "}
              <span className="underline cursor-pointer">Privacy Policy</span>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;



