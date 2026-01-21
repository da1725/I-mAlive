import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { User, Mail, Lock, Phone, ArrowRight, ShieldCheck } from "lucide-react";
import logoImage from "@assets/generated_images/minimalist_abstract_logo_for_morrow_app.png";

export default function RegisterPage() {
  const [, setLocation] = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation("/app");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Right Side: Visual (Swapped for variety) */}
      <div className="hidden md:flex md:w-1/2 bg-secondary items-center justify-center p-12 relative overflow-hidden order-2">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary to-secondary/80" />
        <div className="relative z-10 text-secondary-foreground max-w-md">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
              <ShieldCheck className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-5xl font-display font-bold mb-4">Join the Circle.</h1>
            <p className="text-xl text-secondary-foreground/80 leading-relaxed">
              Experience the freedom of independent living with a digital safety net that actually cares about your privacy.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Left Side: Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 order-1">
        <div className="w-full max-w-sm space-y-8">
          <div className="text-center md:text-left">
            <img src={logoImage} alt="Morrow" className="h-12 w-12 mx-auto md:mx-0 rounded-xl mb-4 md:hidden" />
            <h2 className="text-3xl font-display font-bold">Create Account</h2>
            <p className="text-muted-foreground mt-2">Start your 14-day free trial</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium ml-1" htmlFor="name">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input 
                  id="name"
                  type="text" 
                  placeholder="John Doe"
                  className="w-full h-12 pl-11 pr-4 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  required
                />
              </div>
            </div>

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
              <label className="text-sm font-medium ml-1" htmlFor="phone">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input 
                  id="phone"
                  type="tel" 
                  placeholder="+1 (555) 000-0000"
                  className="w-full h-12 pl-11 pr-4 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium ml-1" htmlFor="password">Create Password</label>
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
              className="w-full h-12 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 mt-2"
            >
              Sign Up
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login">
                <span className="text-primary font-bold hover:underline cursor-pointer">Sign in instead</span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
