import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Smartphone, Mail, Lock, ArrowRight } from "lucide-react";
import logoImage from "@assets/generated_images/minimalist_abstract_logo_for_morrow_app.png";

export default function LoginPage() {
  const [, setLocation] = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation("/app");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Left Side: Branding/Visual */}
      <div className="hidden md:flex md:w-1/2 bg-primary items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />
        <div className="relative z-10 text-primary-foreground max-w-md">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <img src={logoImage} alt="Morrow" className="h-16 w-16 rounded-2xl bg-white/10 backdrop-blur-sm p-2 mb-6" />
            <h1 className="text-5xl font-display font-bold mb-4">Welcome back.</h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Your safety net is waiting. Log in to manage your daily pulse and trusted circle.
            </p>
          </motion.div>
        </div>
        {/* Abstract shapes */}
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
      </div>

      {/* Right Side: Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-sm space-y-8">
          <div className="text-center md:text-left">
            <img src={logoImage} alt="Morrow" className="h-12 w-12 mx-auto md:mx-0 rounded-xl mb-4 md:hidden" />
            <h2 className="text-3xl font-display font-bold">Sign In</h2>
            <p className="text-muted-foreground mt-2">Enter your credentials to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium ml-1" htmlFor="email">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input 
                  id="email"
                  type="email" 
                  placeholder="name@example.com"
                  className="w-full h-12 pl-11 pr-4 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-medium" htmlFor="password">Password</label>
                <a href="#" className="text-xs text-primary hover:underline font-medium">Forgot?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input 
                  id="password"
                  type="password" 
                  placeholder="••••••••"
                  className="w-full h-12 pl-11 pr-4 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full h-12 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
            >
              Sign In
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              New to Morrow?{" "}
              <Link href="/register">
                <span className="text-primary font-bold hover:underline cursor-pointer">Create an account</span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
