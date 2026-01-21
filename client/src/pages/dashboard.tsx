import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Settings, User, Bell, Shield, Phone, ChevronRight, Sun, Moon, Check, X, Clock } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import logoImage from "@assets/generated_images/minimalist_abstract_logo_for_morrow_app.png";

type AppState = "waiting" | "checked-in" | "warning" | "alert";

export default function AppSimulation() {
  const [state, setState] = useState<AppState>("waiting");
  const [activeTab, setActiveTab] = useState("home");
  const [timeUntilDeadline, setTimeUntilDeadline] = useState("04:32:10");

  const handleCheckIn = () => {
    setState("checked-in");
    toast({
      title: "You're safe!",
      description: "Signal sent. We'll check on you again tomorrow.",
      duration: 3000,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
      {/* Mobile Device Frame */}
      <div className="w-full max-w-[390px] h-[844px] bg-background rounded-[40px] shadow-2xl border-[8px] border-gray-900 overflow-hidden relative flex flex-col">
        {/* Dynamic Island / Notch Area */}
        <div className="absolute top-0 left-0 right-0 h-8 z-50 flex justify-center pt-2">
          <div className="w-32 h-6 bg-black rounded-full" />
        </div>

        {/* Status Bar Mockup */}
        <div className="h-12 w-full bg-background flex justify-between items-end px-6 pb-2 text-xs font-medium z-40">
          <span>9:41</span>
          <div className="flex gap-1">
            <span className="w-4 h-3 bg-foreground/80 rounded-sm"></span>
            <span className="w-4 h-3 bg-foreground/80 rounded-sm"></span>
            <span className="w-6 h-3 bg-foreground/80 rounded-sm"></span>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto bg-background relative">
          
          <AnimatePresence mode="wait">
            {activeTab === "home" && (
              <HomeTab key="home" state={state} onCheckIn={handleCheckIn} time={timeUntilDeadline} />
            )}
            {activeTab === "contacts" && <ContactsTab key="contacts" />}
            {activeTab === "settings" && <SettingsTab key="settings" />}
          </AnimatePresence>

        </div>

        {/* Bottom Tab Bar */}
        <div className="h-20 bg-background border-t border-border flex justify-around items-center px-4 pb-4 z-40">
          <TabButton 
            active={activeTab === "home"} 
            onClick={() => setActiveTab("home")} 
            icon={<Sun className="w-6 h-6" />} 
            label="Daily" 
          />
          <TabButton 
            active={activeTab === "contacts"} 
            onClick={() => setActiveTab("contacts")} 
            icon={<User className="w-6 h-6" />} 
            label="Circle" 
          />
          <TabButton 
            active={activeTab === "settings"} 
            onClick={() => setActiveTab("settings")} 
            icon={<Settings className="w-6 h-6" />} 
            label="Settings" 
          />
        </div>
      </div>
      
      {/* Simulation Controls (Outside Device) */}
      <div className="absolute bottom-4 right-4 bg-white p-4 rounded-xl shadow-lg border hidden md:block">
        <p className="text-xs font-bold uppercase text-muted-foreground mb-2">Simulate State</p>
        <div className="flex gap-2">
          <button onClick={() => setState("waiting")} className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded">Waiting</button>
          <button onClick={() => setState("checked-in")} className="text-xs bg-green-100 hover:bg-green-200 text-green-800 px-3 py-1 rounded">Safe</button>
          <button onClick={() => setState("warning")} className="text-xs bg-orange-100 hover:bg-orange-200 text-orange-800 px-3 py-1 rounded">Warning</button>
        </div>
        <div className="mt-4 pt-4 border-t">
          <Link href="/">
            <button className="text-xs text-primary hover:underline">← Back to Landing</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function HomeTab({ state, onCheckIn, time }: { state: AppState, onCheckIn: () => void, time: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="h-full flex flex-col p-6"
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Good Morning, Alex</h1>
          <p className="text-sm text-muted-foreground">Today looks calm.</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-secondary overflow-hidden">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="User" />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center relative">
        {/* The Main Pulse Button */}
        <div className="relative">
          {state === "waiting" && (
            <>
              <motion.div 
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="absolute inset-0 bg-primary rounded-full blur-2xl"
              />
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={onCheckIn}
                className="relative w-64 h-64 rounded-full bg-primary text-white shadow-2xl flex flex-col items-center justify-center z-10 border-4 border-white/10"
              >
                <div className="w-20 h-20 mb-4 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                   <Sun className="w-10 h-10 text-white" />
                </div>
                <span className="text-2xl font-bold font-display">I'm Okay</span>
                <span className="text-primary-foreground/70 text-sm mt-2">Tap to signal</span>
              </motion.button>
            </>
          )}

          {state === "checked-in" && (
             <motion.div
               initial={{ scale: 0.8, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               className="relative w-64 h-64 rounded-full bg-secondary/50 border-4 border-secondary text-foreground flex flex-col items-center justify-center"
             >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 10 }}
                  className="w-24 h-24 mb-4 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg"
                >
                   <Check className="w-12 h-12" />
                </motion.div>
                <span className="text-xl font-bold font-display">Signal Sent</span>
                <span className="text-muted-foreground text-sm mt-1">See you tomorrow</span>
             </motion.div>
          )}
          
          {state === "warning" && (
            <motion.div
               animate={{ rotate: [0, -2, 2, -2, 2, 0] }}
               transition={{ repeat: Infinity, duration: 0.5 }}
               className="relative w-64 h-64 rounded-full bg-accent text-white shadow-2xl shadow-orange-500/30 flex flex-col items-center justify-center z-10 border-4 border-white/20"
             >
                <Bell className="w-12 h-12 mb-2 text-white animate-bounce" />
                <span className="text-2xl font-bold font-display">Check In!</span>
                <span className="text-white/80 text-sm mt-2 text-center max-w-[180px]">We will notify contacts in 15 mins</span>
                <button onClick={onCheckIn} className="mt-4 bg-white text-accent px-6 py-2 rounded-full font-bold text-sm">I'm Safe</button>
             </motion.div>
          )}
        </div>
      </div>

      <div className="mt-auto mb-4 text-center">
        {state === "waiting" && (
           <p className="text-sm text-muted-foreground font-medium flex items-center justify-center gap-2">
             <Clock className="w-4 h-4" /> 
             Check-in closes in {time}
           </p>
        )}
         {state === "checked-in" && (
           <div className="bg-white/50 backdrop-blur p-4 rounded-2xl border border-border">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                 <Shield className="w-5 h-5 text-blue-600" />
               </div>
               <div className="text-left">
                 <p className="text-sm font-bold">Safety Net Active</p>
                 <p className="text-xs text-muted-foreground">Monitoring resumes at 8:00 AM</p>
               </div>
             </div>
           </div>
        )}
      </div>
    </motion.div>
  );
}

function ContactsTab() {
  return (
    <div className="p-6 h-full flex flex-col">
       <h1 className="text-2xl font-display font-bold text-foreground mb-6">Trusted Circle</h1>
       
       <div className="space-y-4">
         <div className="bg-white p-4 rounded-2xl border shadow-sm flex items-center gap-4">
           <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-bold text-lg">M</div>
           <div className="flex-1">
             <h3 className="font-bold">Mom</h3>
             <p className="text-xs text-muted-foreground">+1 (555) 123-4567</p>
           </div>
           <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold uppercase rounded-md">Active</span>
         </div>
         
         <div className="bg-white p-4 rounded-2xl border shadow-sm flex items-center gap-4">
           <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-lg">D</div>
           <div className="flex-1">
             <h3 className="font-bold">Daniel (Brother)</h3>
             <p className="text-xs text-muted-foreground">+1 (555) 987-6543</p>
           </div>
           <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold uppercase rounded-md">Active</span>
         </div>

         <button className="w-full py-4 rounded-2xl border-2 border-dashed border-border text-muted-foreground font-medium flex items-center justify-center gap-2 hover:bg-muted/50 transition-colors">
            <span className="text-xl">+</span> Add Contact
         </button>
       </div>
       
       <div className="mt-8 p-4 bg-blue-50 text-blue-800 text-sm rounded-xl">
         <p className="flex gap-2">
           <Shield className="w-4 h-4 shrink-0 mt-0.5" />
           Your contacts are ONLY notified if you miss a check-in and fail to respond to our warnings.
         </p>
       </div>
    </div>
  );
}

function SettingsTab() {
  return (
     <div className="p-6 h-full flex flex-col overflow-y-auto pb-24">
       <h1 className="text-2xl font-display font-bold text-foreground mb-6">Settings</h1>
       
       <div className="space-y-6">
         <Section title="Routine">
            <SettingRow label="Check-in Window" value="8:00 AM - 12:00 PM" />
            <SettingRow label="Time Zone" value="EST (New York)" />
         </Section>

         <Section title="Vacation Mode">
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium">Pause Check-ins</p>
                <p className="text-xs text-muted-foreground">For when you're off the grid</p>
              </div>
              <Switch />
            </div>
         </Section>

         <Section title="Notifications">
            <div className="flex items-center justify-between py-3">
               <span className="font-medium">Push Notifications</span>
               <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between py-3">
               <span className="font-medium">SMS Warnings</span>
               <Switch defaultChecked />
            </div>
         </Section>
         
         <div className="pt-6">
           <button className="w-full py-3 bg-red-50 text-red-600 rounded-xl font-medium text-sm">Log Out</button>
           <p className="text-center text-xs text-muted-foreground mt-4">Version 1.0.0 (Prototype)</p>
         </div>
       </div>
    </div>
  );
}

function Section({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider ml-1">{title}</h3>
      <div className="bg-white rounded-2xl border shadow-sm px-4 py-2 divide-y">
        {children}
      </div>
    </div>
  );
}

function SettingRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex items-center justify-between py-4 cursor-pointer">
      <span className="font-medium">{label}</span>
      <div className="flex items-center gap-2 text-muted-foreground">
        <span className="text-sm">{value}</span>
        <ChevronRight className="w-4 h-4" />
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-colors ${active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}
