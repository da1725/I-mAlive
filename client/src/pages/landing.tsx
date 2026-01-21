import { Link } from "wouter";
import { motion } from "framer-motion";
import { Shield, Clock, Heart, Globe, Bell, CheckCircle, Lock, Smartphone } from "lucide-react";
import heroImage from "@assets/generated_images/cozy_morning_scene_with_smartphone.png";
import logoImage from "@assets/generated_images/minimalist_abstract_logo_for_morrow_app.png";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <img src={logoImage} alt="Morrow Logo" className="h-8 w-8 rounded-lg" />
            <span className="font-display text-xl font-bold tracking-tight text-foreground">Morrow</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a>
            <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <span className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Sign In</span>
            </Link>
            <Link href="/register">
              <button className="hidden md:inline-flex h-9 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-white shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 md:pt-24 lg:pt-32 pb-16">
          <div className="container px-4 md:px-6 relative z-10">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
              <div className="space-y-6">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary"
                >
                  <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                  New: Vacation Mode is here
                </motion.div>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-4xl font-display font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
                >
                  Peace of mind, <br/>
                  <span className="text-primary">automated.</span>
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="max-w-[600px] text-lg text-muted-foreground md:text-xl/relaxed"
                >
                  Morrow is the daily check-in tool that ensures you're okay. If you don't respond, we gently let your trusted contacts know.
                </motion.p>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex flex-col gap-4 min-[400px]:flex-row"
                >
                  <Link href="/register">
                    <button className="h-12 px-8 rounded-full bg-foreground text-background font-medium hover:bg-foreground/90 transition-all flex items-center justify-center gap-2">
                      <Smartphone className="w-4 h-4" />
                      Get Started
                    </button>
                  </Link>
                  <Link href="/login">
                    <button className="h-12 px-8 rounded-full border border-input bg-background hover:bg-accent/10 hover:text-accent-foreground transition-all font-medium">
                      Member Sign In
                    </button>
                  </Link>
                </motion.div>
                
                <div className="pt-8 flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex -space-x-2">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-slate-200 flex items-center justify-center text-xs overflow-hidden">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="Avatar" />
                      </div>
                    ))}
                  </div>
                  <p>Trusted by 10,000+ independent lives</p>
                </div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative mx-auto w-full max-w-[500px] aspect-[4/5] lg:aspect-square rounded-3xl overflow-hidden shadow-2xl ring-1 ring-border"
              >
                <img 
                  src={heroImage} 
                  alt="App Preview" 
                  className="object-cover w-full h-full"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-background/90 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">You're all set</p>
                      <p className="text-sm text-muted-foreground">Checked in at 8:00 AM</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
          
          {/* Abstract Background Elements */}
          <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
          <div className="absolute bottom-0 left-0 -z-10 w-1/3 h-1/2 bg-gradient-to-t from-secondary/20 to-transparent pointer-events-none blur-3xl" />
        </section>

        {/* Personas / Use Cases */}
        <section id="features" className="py-16 md:py-24 bg-secondary/30">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl font-display font-bold md:text-4xl">Who is Morrow for?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Designed for anyone who cherishes their independence but wants a safety net.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <PersonaCard 
                icon={<Heart className="w-6 h-6 text-rose-500" />}
                title="The Solo Senior"
                description="Live independently in your own home with confidence. Morrow acts as your daily check-in, so your kids don't have to worry."
              />
              <PersonaCard 
                icon={<Globe className="w-6 h-6 text-blue-500" />}
                title="The Solo Traveler"
                description="Exploring a new city or hiking a remote trail? Let Morrow be your tether to safety while you roam the world."
              />
              <PersonaCard 
                icon={<Lock className="w-6 h-6 text-amber-500" />}
                title="The Independent Liver"
                description="Living alone shouldn't mean being alone. Morrow ensures someone knows if you need help, without invading your privacy."
              />
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-display font-bold md:text-4xl mb-6">Simple, secure, and smart.</h2>
                <div className="space-y-8">
                  <FeatureRow 
                    title="Daily Pulse Check"
                    desc="Set a time. We send a gentle notification. One tap confirms you're okay."
                  />
                  <FeatureRow 
                    title="Smart Escalation"
                    desc="Miss a check-in? We try again. Still silent? We notify your chosen contacts."
                  />
                  <FeatureRow 
                    title="Vacation Mode"
                    desc="Pausing your routine? Snooze Morrow for the weekend or a holiday."
                  />
                  <FeatureRow 
                    title="Private by Design"
                    desc="We don't track your location or data until an emergency is triggered."
                  />
                </div>
              </div>
              <div className="bg-muted rounded-3xl p-8 aspect-square flex items-center justify-center relative overflow-hidden">
                 {/* Decorative illustration placeholder */}
                 <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                 <div className="w-full max-w-xs space-y-4 relative z-10">
                   <div className="bg-white p-4 rounded-2xl shadow-sm border border-border/50 flex items-center gap-3 animate-in slide-in-from-bottom-4 fade-in duration-700">
                     <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                       <Bell className="w-5 h-5" />
                     </div>
                     <div>
                       <p className="font-semibold text-sm">Time to check in</p>
                       <p className="text-xs text-muted-foreground">It's 9:00 AM</p>
                     </div>
                     <button className="ml-auto bg-primary text-white text-xs px-3 py-1.5 rounded-full">I'm OK</button>
                   </div>
                   
                   <div className="bg-white p-4 rounded-2xl shadow-sm border border-border/50 flex items-center gap-3 opacity-60 scale-95 animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-200">
                     <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                       <Clock className="w-5 h-5" />
                     </div>
                     <div>
                       <p className="font-semibold text-sm">Reminder sent</p>
                       <p className="text-xs text-muted-foreground">15 minutes ago</p>
                     </div>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-primary text-primary-foreground text-center">
          <div className="container px-4">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Start your safety signal today.</h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-10 text-lg">
              Join thousands of users who sleep better knowing Morrow is watching out for them.
            </p>
            <Link href="/register">
              <button className="h-14 px-10 rounded-full bg-white text-primary font-bold text-lg hover:bg-white/90 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                Create Free Account
              </button>
            </Link>
          </div>
        </section>

        <footer className="py-12 bg-background border-t border-border">
          <div className="container px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <img src={logoImage} alt="Morrow Logo" className="h-6 w-6 rounded opacity-80" />
              <span className="font-display font-bold text-muted-foreground">Morrow</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2026 Morrow Inc. All rights reserved.</p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground">Privacy</a>
              <a href="#" className="hover:text-foreground">Terms</a>
              <a href="#" className="hover:text-foreground">Contact</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function PersonaCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-background p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
      <div className="w-12 h-12 rounded-xl bg-secondary/50 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function FeatureRow({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="flex gap-4">
      <div className="w-12 h-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
        <CheckCircle className="w-6 h-6" />
      </div>
      <div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
