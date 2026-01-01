import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Activity, Heart, Users, Shield, ArrowRight, AlertCircle,
  Lock, Eye, EyeOff, Stethoscope, Calendar, CreditCard,
  FileText, CheckCircle2, TrendingUp, Clock, Zap
} from "lucide-react";

export function LandingPage() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  // Scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard');
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-cyan-500/30">

      {/* 🌟 SCROLL PROGRESS & DECORATIONS */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[120px]" />
      </div>

      {/* 🌟 NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-slate-950/80 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent py-6"
        }`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Activity className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              HMS Core
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
            <a href="#comparison" className="hover:text-cyan-400 transition-colors">Comparison</a>
            <a href="#security" className="hover:text-cyan-400 transition-colors">Security</a>
          </div>
          <Button
            className="bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg shadow-cyan-500/20 rounded-full px-6"
            onClick={() => {
              document.getElementById('auth-panel')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Get Started
          </Button>
        </div>
      </nav>

      {/* 🌟 HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">

            {/* LEFT CONTENT */}
            <div className="lg:w-1/2 space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-sm font-medium animate-in fade-in slide-in-from-bottom-4 duration-700">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                New: AI Case Summaries Released
              </div>

              <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
                Smart Hospital <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">
                  Management.
                </span>
              </h1>

              <p className="text-xl text-slate-400 max-w-xl leading-relaxed">
                One unified platform to manage patients, staff, billing, and clinical operations with speed, security, and simplicity.
              </p>

              <div className="flex flex-wrap gap-4">
                <Button className="h-14 px-8 text-lg bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white rounded-full shadow-lg shadow-cyan-500/25 transition-all hover:scale-105 active:scale-95">
                  Get Started Free
                </Button>
                <Button
                  className="group relative h-14 px-8 text-lg bg-white/90 hover:bg-white text-teal-950 rounded-full shadow-lg shadow-white/5 border border-white/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-teal-500/20 active:scale-95"
                >
                  <span className="font-semibold mr-2">View Live Demo</span>
                  <ArrowRight className="w-5 h-5 text-teal-600 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>

              <div className="pt-8 flex items-center gap-8 opacity-70">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="h-10 w-10 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center text-xs overflow-hidden">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="user" />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <span className="block font-bold text-white">Trusted by 500+</span>
                  <span className="text-slate-500">Hospitals & Clinics</span>
                </div>
              </div>
            </div>

            {/* RIGHT MOCKUP + LIVE PREVIEW */}
            <div className="lg:w-1/2 relative">
              {/* Floating Cards Animation */}
              <div className="absolute top-10 -right-10 w-24 h-24 bg-cyan-500/20 backdrop-blur-md rounded-2xl border border-white/10 z-0 animate-pulse" />

              <div className="relative bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">
                {/* Mock Header */}
                <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="h-6 w-32 bg-white/5 rounded-full" />
                </div>

                {/* LIVE STATS GRID */}
                <div className="grid grid-cols-2 gap-4">
                  <StatCard
                    icon={Users}
                    label="Total Patients"
                    value="12,543"
                    trend="+12%"
                    color="text-cyan-400"
                    delay={0}
                  />
                  <StatCard
                    icon={Calendar}
                    label="Appointments"
                    value="482"
                    trend="Today"
                    color="text-teal-400"
                    delay={100}
                  />
                  <StatCard
                    icon={Stethoscope}
                    label="Doctors Active"
                    value="18"
                    trend="Online"
                    color="text-purple-400"
                    delay={200}
                  />
                  <StatCard
                    icon={AlertCircle}
                    label="Emergencies"
                    value="03"
                    trend="Urgent"
                    color="text-red-400"
                    delay={300}
                  />
                </div>

                {/* GRAPH MOCK */}
                <div className="mt-6 h-32 w-full bg-white/5 rounded-xl flex items-end justify-between p-4 gap-2">
                  {[40, 60, 45, 70, 50, 80, 65].map((h, i) => (
                    <div
                      key={i}
                      className="w-full bg-cyan-500/20 rounded-t-sm hover:bg-cyan-500/40 transition-colors"
                      style={{ height: `${h}%` }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🌟 AUTH SECTION (INTERACTIVE PANEL) */}
      <section id="auth-panel" className="py-20 relative bg-slate-900/50">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-0 overflow-hidden rounded-3xl bg-slate-950 border border-white/10 shadow-2xl">

            {/* Auth Left - Promo */}
            <div className="hidden md:flex flex-col justify-between p-8 bg-gradient-to-br from-cyan-950 to-slate-950 relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">Join the Future</h3>
                <p className="text-slate-400">Experience the world's most advanced HMS.</p>
              </div>
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400" /> HIPAA Compliant
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400" /> Bank-Grade Security
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400" /> 24/7 Support
                </div>
              </div>
              {/* Decoration */}
              <div className="absolute bottom-[-20%] right-[-20%] w-64 h-64 bg-cyan-500/20 blur-[80px] rounded-full" />
            </div>

            {/* Auth Right - Form */}
            <div className="p-8 bg-slate-950">
              <div className="flex w-full p-1 bg-slate-900 rounded-lg mb-8">
                <button
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${isLogin ? "bg-cyan-500 text-white shadow-lg" : "text-slate-400 hover:text-white"
                    }`}
                >
                  Login
                </button>
                <button
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${!isLogin ? "bg-cyan-500 text-white shadow-lg" : "text-slate-400 hover:text-white"
                    }`}
                >
                  Sign Up
                </button>
              </div>

              {isLogin ? <LoginForm setIsLogin={setIsLogin} /> : <SignupForm setIsLogin={setIsLogin} />}
            </div>
          </div>
        </div>
      </section>

      {/* 🌟 FEATURES SECTION */}
      <section id="features" className="py-24 container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-4">Complete Hospital Intelligence</h2>
          <p className="text-slate-400">Everything you need to run a modern healthcare facility, powered by advanced automation.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={Zap}
            title="AI Case Management"
            desc="Automated case summaries and priority tagging powered by predictive AI models."
          />
          <FeatureCard
            icon={Clock}
            title="Patient Timeline"
            desc="View complete medical history, prescriptions, and vitals in one scrollable timeline."
          />
          <FeatureCard
            icon={Users}
            title="Role-Based Access"
            desc="Granular permission controls for doctors, nurses, admins, and support staff."
          />
          <FeatureCard
            icon={Calendar}
            title="Smart Appointments"
            desc="Auto-reminders via SMS/Email and intelligent scheduling to reduce no-shows."
          />
          <FeatureCard
            icon={CreditCard}
            title="Billing & Insurance"
            desc="Integrated invoicing, payment tracking, and real-time insurance status verification."
          />
          <FeatureCard
            icon={FileText}
            title="Automated Reports"
            desc="Generate OPD, IPD, and revenue reports instantly with one-click exports."
          />
        </div>
      </section>

      {/* 🌟 FOOTER */}
      <footer className="py-12 border-t border-white/10 bg-slate-950">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Activity className="h-6 w-6 text-cyan-500" />
            <span className="text-lg font-bold">HMS Core</span>
          </div>
          <p className="text-slate-500 text-sm mb-8">
            &copy; 2024 HMS Core. All rights reserved. Built for the future of healthcare.
          </p>
          <div className="flex justify-center gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-cyan-400">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-400">Terms of Service</a>
            <a href="#" className="hover:text-cyan-400">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* --- SUB COMPONENTS --- */

function StatCard({ icon: Icon, label, value, trend, color, delay }: any) {
  return (
    <div className={`p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors animate-in fade-in slide-in-from-bottom-4 duration-700 delay-[${delay}ms]`}>
      <div className="flex items-start justify-between mb-2">
        <Icon className={`w-5 h-5 ${color}`} />
        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-white/10 ${color}`}>
          {trend}
        </span>
      </div>
      <div className="text-2xl font-bold text-white mb-1">{value}</div>
      <div className="text-xs text-slate-400">{label}</div>
    </div>
  )
}

function FeatureCard({ icon: Icon, title, desc }: any) {
  return (
    <div className="group p-8 rounded-2xl bg-slate-900 border border-white/5 hover:border-cyan-500/50 transition-all hover:-translate-y-1 duration-300">
      <div className="w-12 h-12 rounded-lg bg-cyan-950/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-cyan-400" />
      </div>
      <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-sm">{desc}</p>
    </div>
  )
}

function LoginForm({ setIsLogin }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hospitalId, setHospitalId] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login({ email, password, hospitalId });
      navigate('/dashboard');
    } catch {
      // error handled in UI via toast usually, putting simple log for now or state
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-in slide-in-from-right-2 duration-300">
      <div className="space-y-2">
        <Label className="text-slate-300">Hospital ID</Label>
        <Input
          className="bg-slate-900/50 border-input border-slate-700 text-white focus:ring-cyan-500/50"
          value={hospitalId} onChange={e => setHospitalId(e.target.value)} required placeholder="e.g. city_general"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-slate-300">Email</Label>
        <Input
          className="bg-slate-900/50 border-input border-slate-700 text-white focus:ring-cyan-500/50"
          value={email} onChange={e => setEmail(e.target.value)} required type="email" placeholder="admin@hospital.com"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-slate-300">Password</Label>
        <div className="relative">
          <Input
            className="bg-slate-900/50 border-input border-slate-700 text-white focus:ring-cyan-500/50 pr-10"
            type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••"
          />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-slate-500 hover:text-white">
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>
      <Button className="w-full bg-cyan-500 hover:bg-cyan-600">
        {loading ? "Accessing Secure Portal..." : "Secure Login"}
      </Button>
    </form>
  )
}

function SignupForm({ setIsLogin }: any) {
  const [hospitalName, setHospitalName] = useState("");
  const [subdomain, setSubdomain] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminName, setAdminName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signup({ hospitalName, subdomain, adminEmail, adminName, password });
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-in slide-in-from-left-4 fade-in duration-300">
      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-slate-300" htmlFor="hospitalName">Hospital Name</Label>
          <Input
            id="hospitalName"
            placeholder="City Hospital"
            value={hospitalName}
            onChange={(e) => setHospitalName(e.target.value)}
            required
            className="bg-slate-900/50 border-input border-slate-700 text-white focus:ring-cyan-500/50"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-slate-300" htmlFor="subdomain">Subdomain</Label>
          <Input
            id="subdomain"
            placeholder="cityhospital"
            value={subdomain}
            onChange={(e) => setSubdomain(e.target.value)}
            required
            className="bg-slate-900/50 border-input border-slate-700 text-white focus:ring-cyan-500/50"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label className="text-slate-300" htmlFor="adminEmail">Admin Email</Label>
        <Input
          id="adminEmail"
          type="email"
          placeholder="admin@hospital.com"
          value={adminEmail}
          onChange={(e) => setAdminEmail(e.target.value)}
          required
          className="bg-slate-900/50 border-input border-slate-700 text-white focus:ring-cyan-500/50"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-slate-300" htmlFor="adminName">Admin Name</Label>
        <Input
          id="adminName"
          placeholder="Dr. Sarah Smith"
          value={adminName}
          onChange={(e) => setAdminName(e.target.value)}
          required
          className="bg-slate-900/50 border-input border-slate-700 text-white focus:ring-cyan-500/50"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-slate-300" htmlFor="signupPassword">Password</Label>
        <div className="relative">
          <Input
            id="signupPassword"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            autoComplete="new-password"
            className="bg-slate-900/50 border-input border-slate-700 text-white focus:ring-cyan-500/50 pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>
      <Button
        type="submit"
        className="w-full bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg shadow-cyan-500/20"
        disabled={loading}
      >
        {loading ? "Creating Hospital..." : "Create Hospital"} <ArrowRight className="ml-2 h-4 w-4" />
      </Button>

      <div className="space-y-2 text-center">
        <button
          type="button"
          onClick={() => setIsLogin(true)}
          className="text-cyan-400 hover:text-cyan-300 hover:underline font-medium text-sm"
        >
          Back to Login
        </button>
      </div>
    </form>
  );
}
