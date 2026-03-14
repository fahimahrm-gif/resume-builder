import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { ChevronRight, FileText, LogOut, Plus, User } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import type { User as UserType } from "../types/resume";

export default function DashboardPage() {
  const navigate = useNavigate();
  const currentUser: UserType = JSON.parse(
    localStorage.getItem("currentUser") || "{}",
  );

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    toast.success("Signed out successfully");
    navigate({ to: "/" });
  };

  const initials = currentUser.name
    ? currentUser.name
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  return (
    <div className="page-bg min-h-screen flex flex-col">
      <header className="bg-white/10 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-white text-lg">
              Resume Builder
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5">
              <div className="w-7 h-7 bg-white/30 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">{initials}</span>
              </div>
              <span className="text-white text-sm font-medium hidden sm:block">
                {currentUser.name}
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              data-ocid="dashboard.button"
              onClick={handleLogout}
              className="border-white/30 text-white bg-white/10 hover:bg-white/20 hover:text-white gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:block">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl"
        >
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6">
            <User className="w-10 h-10 text-white" />
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-bold text-white mb-3"
          >
            Welcome back,
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-display text-4xl md:text-5xl font-bold text-blue-200 mb-6"
          >
            {currentUser.name}!
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-blue-100 text-lg mb-10"
          >
            Ready to create your perfect resume? Let&apos;s get started.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Button
              size="lg"
              data-ocid="dashboard.primary_button"
              onClick={() => navigate({ to: "/builder" })}
              className="bg-white text-blue-900 hover:bg-blue-50 font-semibold px-12 py-7 text-lg rounded-xl shadow-2xl transition-all duration-300 hover:-translate-y-1 gap-3"
            >
              <Plus className="w-5 h-5" />
              Create Resume
              <ChevronRight className="w-5 h-5" />
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16 w-full max-w-2xl"
        >
          {[
            { label: "Templates", value: "2", desc: "Modern & Classic" },
            { label: "Export Formats", value: "2", desc: "PDF & PNG" },
            { label: "Sections", value: "7", desc: "Fully customizable" },
          ].map(({ label, value, desc }) => (
            <div
              key={label}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/15 text-center"
            >
              <div className="text-4xl font-bold text-white mb-1">{value}</div>
              <div className="font-semibold text-white text-sm">{label}</div>
              <div className="text-blue-300 text-xs mt-0.5">{desc}</div>
            </div>
          ))}
        </motion.div>
      </main>

      <footer className="py-5 text-center">
        <p className="text-blue-300 text-sm">
          &copy; {new Date().getFullYear()}. Built with &hearts; using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
