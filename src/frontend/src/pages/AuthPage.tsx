import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, FileText } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { User } from "../types/resume";

export default function AuthPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginErrors, setLoginErrors] = useState<Record<string, string>>({});
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupErrors, setSignupErrors] = useState<Record<string, string>>({});

  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!loginEmail) errors.email = "Email is required";
    else if (!validateEmail(loginEmail)) errors.email = "Invalid email format";
    if (!loginPassword) errors.password = "Password is required";
    if (Object.keys(errors).length > 0) {
      setLoginErrors(errors);
      return;
    }

    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(
      (u) => u.email === loginEmail && u.password === loginPassword,
    );
    if (!user) {
      setLoginErrors({ general: "Invalid email or password" });
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    toast.success(`Welcome back, ${user.name}!`);
    navigate({ to: "/dashboard" });
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!signupName.trim()) errors.name = "Name is required";
    if (!signupEmail) errors.email = "Email is required";
    else if (!validateEmail(signupEmail)) errors.email = "Invalid email format";
    if (!signupPassword) errors.password = "Password is required";
    else if (signupPassword.length < 6)
      errors.password = "Minimum 6 characters";
    if (Object.keys(errors).length > 0) {
      setSignupErrors(errors);
      return;
    }

    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u) => u.email === signupEmail)) {
      setSignupErrors({ email: "Email already registered" });
      return;
    }

    const newUser: User = {
      name: signupName.trim(),
      email: signupEmail,
      password: signupPassword,
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));
    toast.success(`Account created! Welcome, ${newUser.name}!`);
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="page-bg min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-white text-2xl">
            Resume Builder
          </span>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="w-full rounded-none h-14 bg-slate-50 border-b border-slate-200">
              <TabsTrigger
                value="login"
                data-ocid="auth.tab"
                className="flex-1 h-full rounded-none data-[state=active]:bg-white data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary font-semibold"
              >
                Sign In
              </TabsTrigger>
              <TabsTrigger
                value="signup"
                data-ocid="auth.tab"
                className="flex-1 h-full rounded-none data-[state=active]:bg-white data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary font-semibold"
              >
                Create Account
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="p-8 mt-0">
              <h2 className="text-2xl font-bold text-foreground mb-1">
                Welcome back
              </h2>
              <p className="text-muted-foreground text-sm mb-6">
                Sign in to your account to continue
              </p>
              <form onSubmit={handleLogin} className="space-y-5">
                {loginErrors.general && (
                  <div
                    data-ocid="auth.error_state"
                    className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3"
                  >
                    {loginErrors.general}
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="login-email" className="font-medium">
                    Email
                  </Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={loginEmail}
                    onChange={(e) => {
                      setLoginEmail(e.target.value);
                      setLoginErrors({});
                    }}
                    data-ocid="auth.input"
                    className={loginErrors.email ? "border-red-400" : ""}
                  />
                  {loginErrors.email && (
                    <p className="text-red-500 text-xs">{loginErrors.email}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password" className="font-medium">
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Your password"
                      value={loginPassword}
                      onChange={(e) => {
                        setLoginPassword(e.target.value);
                        setLoginErrors({});
                      }}
                      data-ocid="auth.input"
                      className={`${loginErrors.password ? "border-red-400" : ""} pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {loginErrors.password && (
                    <p className="text-red-500 text-xs">
                      {loginErrors.password}
                    </p>
                  )}
                </div>
                <Button
                  type="submit"
                  data-ocid="auth.submit_button"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-base rounded-xl"
                >
                  Sign In
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup" className="p-8 mt-0">
              <h2 className="text-2xl font-bold text-foreground mb-1">
                Create account
              </h2>
              <p className="text-muted-foreground text-sm mb-6">
                Start building your professional resume
              </p>
              <form onSubmit={handleSignup} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="signup-name" className="font-medium">
                    Full Name
                  </Label>
                  <Input
                    id="signup-name"
                    placeholder="John Smith"
                    value={signupName}
                    onChange={(e) => {
                      setSignupName(e.target.value);
                      setSignupErrors({});
                    }}
                    data-ocid="auth.input"
                    className={signupErrors.name ? "border-red-400" : ""}
                  />
                  {signupErrors.name && (
                    <p className="text-red-500 text-xs">{signupErrors.name}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email" className="font-medium">
                    Email
                  </Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="you@example.com"
                    value={signupEmail}
                    onChange={(e) => {
                      setSignupEmail(e.target.value);
                      setSignupErrors({});
                    }}
                    data-ocid="auth.input"
                    className={signupErrors.email ? "border-red-400" : ""}
                  />
                  {signupErrors.email && (
                    <p className="text-red-500 text-xs">{signupErrors.email}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password" className="font-medium">
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Min. 6 characters"
                      value={signupPassword}
                      onChange={(e) => {
                        setSignupPassword(e.target.value);
                        setSignupErrors({});
                      }}
                      data-ocid="auth.input"
                      className={`${signupErrors.password ? "border-red-400" : ""} pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {signupErrors.password && (
                    <p className="text-red-500 text-xs">
                      {signupErrors.password}
                    </p>
                  )}
                </div>
                <Button
                  type="submit"
                  data-ocid="auth.submit_button"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-base rounded-xl"
                >
                  Create Account
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>

        <p className="text-center text-blue-300 text-sm mt-6">
          &copy; {new Date().getFullYear()}{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white"
          >
            caffeine.ai
          </a>
        </p>
      </motion.div>
    </div>
  );
}
