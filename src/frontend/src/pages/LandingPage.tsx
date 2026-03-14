import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { Download, FileText, Layout, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="page-bg flex flex-col min-h-screen">
      <header className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
            <FileText className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-white text-lg tracking-tight">
            Resume Builder
          </span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button
            variant="outline"
            onClick={() => navigate({ to: "/auth" })}
            className="border-white/30 text-white bg-white/10 hover:bg-white/20 hover:text-white backdrop-blur-sm"
          >
            Sign In
          </Button>
        </motion.div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 mb-8 border border-white/20"
        >
          <Sparkles className="w-4 h-4 text-blue-200" />
          <span className="text-blue-100 text-sm font-medium">
            For Employees &amp; Students
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
        >
          Build Your
          <br />
          <span className="text-blue-200">Professional</span>
          <br />
          Resume
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-blue-100 text-xl md:text-2xl mb-12 max-w-2xl leading-relaxed"
        >
          Create stunning, professional resumes in minutes. Live preview,
          multiple templates, and instant export.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button
            size="lg"
            data-ocid="landing.primary_button"
            onClick={() => navigate({ to: "/auth" })}
            className="bg-white text-blue-900 hover:bg-blue-50 font-semibold px-10 py-6 text-lg rounded-xl shadow-2xl transition-all duration-300 hover:-translate-y-1"
          >
            Get Started Free
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => navigate({ to: "/auth" })}
            className="border-white/30 text-white bg-white/10 hover:bg-white/20 hover:text-white backdrop-blur-sm px-10 py-6 text-lg rounded-xl"
          >
            View Templates
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-20 w-full max-w-3xl"
        >
          {[
            {
              icon: Layout,
              title: "2 Templates",
              desc: "Modern & Classic styles",
            },
            {
              icon: FileText,
              title: "Live Preview",
              desc: "See changes instantly",
            },
            {
              icon: Download,
              title: "PDF & PNG",
              desc: "Export in any format",
            },
          ].map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/15 text-left hover:bg-white/15 transition-colors"
            >
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-3">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-white mb-1">{title}</h3>
              <p className="text-blue-200 text-sm">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </main>

      <footer className="py-6 text-center">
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
