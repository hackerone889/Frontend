import { GalleryVerticalEnd, AlertCircle } from "lucide-react";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginService } from "@/services/API/authentication";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { authenticationValidateForm } from "@/utils/validationSchemas/authentication";

export default function Signin() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const formData = { email };
    const newErrors = await authenticationValidateForm("login", formData);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    try {
      const response = await loginService({ data: { email } });

      if (response && response.status === 200 && response.data.data.token) {
        localStorage.setItem("authToken", response.data.data.token);
        toast.success(response.data.message || "Successfully!");
        navigate("/otp");
      }
    } catch (error) {
      setErrors({
        submit:
          error?.response?.data?.message ||
          "Failed to send OTP. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    setIsLoading(true);
    // TODO: Implement OAuth login
    // console.log(`Logging in with ${provider}`);
    // Redirect to your backend OAuth endpoint
    // window.location.href = `/api/auth/${provider}`;
  };

  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className={cn("flex flex-col gap-6")}>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              {/* Header */}
              <div className="flex flex-col items-center gap-2 text-center">
                <a
                  href="/"
                  className="flex flex-col items-center gap-2 font-medium hover:opacity-80 transition-opacity"
                >
                  <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <GalleryVerticalEnd className="size-6" />
                  </div>
                  <span className="sr-only">Acme Inc.</span>
                </a>
                <h1 className="text-xl font-bold">Welcome to Acme Inc.</h1>
                <p className="text-sm text-muted-foreground">
                  Don&apos;t have an account?{" "}
                  <a
                    href="/register"
                    className="font-medium text-primary hover:underline"
                  >
                    Sign up
                  </a>
                </p>
              </div>

              {/* Error Message */}
              {errors.submit && (
                <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>{errors.submit}</span>
                </div>
              )}

              {/* Email Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  disabled={isLoading}
                />
                {errors.email && (
                  <p id="email-error" className="text-xs text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                isDisable={isLoading}
                className="w-full"
                isLoading={isLoading}
              >
                {"Login"}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or
                  </span>
                </div>
              </div>

              {/* Social Login */}
              <div className="grid gap-4 sm:grid-cols-2">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => handleSocialLogin("apple")}
                  isDisable={isLoading}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="mr-2 h-4 w-4"
                  >
                    <path
                      d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
                      fill="currentColor"
                    />
                  </svg>
                  Apple
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => handleSocialLogin("google")}
                  isDisable={isLoading}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="mr-2 h-4 w-4"
                  >
                    <path
                      d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                      fill="currentColor"
                    />
                  </svg>
                  Google
                </Button>
              </div>
            </div>
          </form>

          {/* Footer */}
          <p className="px-6 text-center text-xs text-muted-foreground">
            By clicking continue, you agree to our{" "}
            <a href="/terms" className="hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="/privacy" className="hover:underline">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

// import React, { useState, useEffect } from 'react';
// import { ChevronRight, Shield, Zap, Users, TrendingUp, Globe, Award, Lock, ArrowRight, Menu, X, Sparkles, BookOpen, Target, Rocket } from 'lucide-react';

// export default function LandingPage() {
//   const [scrollY, setScrollY] = useState(0);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [stats, setStats] = useState({ bugs: 0, rewards: 0, researchers: 0 });
//   const [hoveredCard, setHoveredCard] = useState(null);

//   useEffect(() => {
//     const handleScroll = () => setScrollY(window.scrollY);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setStats(s => ({
//         bugs: s.bugs < 5432 ? s.bugs + 50 : 5432,
//         rewards: s.rewards < 2840000 ? s.rewards + 15000 : 2840000,
//         researchers: s.researchers < 1240 ? s.researchers + 10 : 1240
//       }));
//     }, 30);
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div className="min-h-screen bg-white text-gray-900 overflow-hidden">
      
//       {/* Navigation */}
//       <nav className="fixed top-0 w-full z-50 backdrop-blur-2xl bg-white/40 border-b border-white/30 shadow-lg" style={{background: 'rgba(255, 255, 255, 0.4)', WebkitBackdropFilter: 'blur(20px)', backdropFilter: 'blur(20px)'}}>
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 bg-gradient-to-br from-black to-gray-700 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-110 transition">
//               <Shield size={22} className="text-white" />
//             </div>
//             <span className="font-black text-2xl text-black">BugVault</span>
//           </div>
          
//           <div className="hidden md:flex items-center gap-8">
//             <a href="#" className="text-sm font-medium text-gray-700 hover:text-black transition duration-300 relative group">Features<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span></a>
//             <a href="#" className="text-sm font-medium text-gray-700 hover:text-black transition duration-300 relative group">For Companies<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span></a>
//             <a href="#" className="text-sm font-medium text-gray-700 hover:text-black transition duration-300 relative group">Rewards<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span></a>
//             <a href="#" className="text-sm font-medium text-gray-700 hover:text-black transition duration-300 relative group">Community<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span></a>
//           </div>

//           <div className="hidden md:flex items-center gap-3">
//             <button className="px-5 py-2 text-sm font-semibold text-gray-700 hover:text-black transition">Login</button>
//             <button className="px-6 py-2.5 rounded-xl bg-black hover:bg-gray-800 font-semibold text-white text-sm transition duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
//               Get Started
//             </button>
//           </div>

//           <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
//             {mobileOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>
//       </nav>

//       {/* Hero Section with Gradient Background */}
//       <section className="relative pt-40 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center overflow-hidden">
//         <div className="absolute inset-0 -z-10">
//           <div className="absolute top-40 left-20 w-96 h-96 bg-gray-300/10 rounded-full blur-3xl animate-pulse"></div>
//           <div className="absolute bottom-40 right-10 w-80 h-80 bg-gray-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1.5s'}}></div>
//           <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-gray-200/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '0.7s'}}></div>
          
//           {/* Grid Pattern */}
//           <svg className="absolute inset-0 w-full h-full opacity-5" preserveAspectRatio="none">
//             <defs>
//               <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
//                 <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5"/>
//               </pattern>
//             </defs>
//             <rect width="100%" height="100%" fill="url(#grid)" />
//           </svg>
//         </div>

//         <div className="max-w-7xl mx-auto w-full relative z-10 grid md:grid-cols-2 gap-16 items-center">
//           <div className="space-y-10 animate-fade-in">
//             <div className="space-y-8">
//               <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-gray-100 to-gray-50 border border-gray-300 hover:border-gray-400 transition cursor-pointer">
//                 <Sparkles size={16} className="text-gray-700" />
//                 <span className="text-sm font-semibold text-gray-700">The Future of Security Testing</span>
//               </div>
              
//               <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tight">
//                 <span className="text-black">Hunt</span>
//                 <br />
//                 <span className="text-transparent bg-gradient-to-r from-black via-gray-600 to-black bg-clip-text">Vulnerabilities</span>
//                 <br />
//                 <span className="text-gray-500">Get Rewarded</span>
//               </h1>
              
//               <p className="text-xl text-gray-600 leading-relaxed max-w-lg font-light">
//                 Join thousands of elite security researchers discovering real vulnerabilities and earning substantial rewards. Transform your cybersecurity expertise into passive income.
//               </p>
//             </div>

//             <div className="flex flex-col sm:flex-row gap-4 pt-6">
//               <button className="group px-8 py-4 rounded-xl bg-black hover:bg-gray-900 font-bold text-white text-lg flex items-center gap-3 transition duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl hover:shadow-gray-900/20">
//                 <Rocket size={22} />
//                 Start Hunting Now
//                 <ArrowRight size={22} className="group-hover:translate-x-1 transition" />
//               </button>
//               <button className="px-8 py-4 rounded-xl border-2 border-black hover:bg-black hover:text-white font-bold text-black text-lg transition duration-300 transform hover:scale-105">
//                 Browse Programs
//               </button>
//             </div>

//             {/* Animated Stats */}
//             <div className="grid grid-cols-3 gap-6 pt-12">
//               <div className="group cursor-pointer">
//                 <div className="p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 hover:border-black transition duration-300 transform hover:scale-110 shadow-md hover:shadow-lg" style={{background: 'rgba(255, 255, 255, 0.6)', WebkitBackdropFilter: 'blur(10px)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.4)'}}>
//                   <div className="text-2xl font-black text-black">${Math.floor(stats.rewards / 1000)}K+</div>
//                   <div className="text-sm font-semibold text-gray-600 mt-2">Rewards Paid</div>
//                   <div className="mt-2 h-1 w-12 bg-black rounded-full group-hover:w-full transition-all"></div>
//                 </div>
//               </div>
//               <div className="group cursor-pointer">
//                 <div className="p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 hover:border-black transition duration-300 transform hover:scale-110 shadow-md hover:shadow-lg" style={{background: 'rgba(255, 255, 255, 0.6)', WebkitBackdropFilter: 'blur(10px)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.4)'}}>
//                   <div className="text-2xl font-black text-black">{stats.bugs}+</div>
//                   <div className="text-sm font-semibold text-gray-600 mt-2">Bugs Found</div>
//                   <div className="mt-2 h-1 w-12 bg-black rounded-full group-hover:w-full transition-all"></div>
//                 </div>
//               </div>
//               <div className="group cursor-pointer">
//                 <div className="p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 hover:border-black transition duration-300 transform hover:scale-110 shadow-md hover:shadow-lg" style={{background: 'rgba(255, 255, 255, 0.6)', WebkitBackdropFilter: 'blur(10px)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.4)'}}>
//                   <div className="text-2xl font-black text-black">{stats.researchers}+</div>
//                   <div className="text-sm font-semibold text-gray-600 mt-2">Researchers</div>
//                   <div className="mt-2 h-1 w-12 bg-black rounded-full group-hover:w-full transition-all"></div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Hero Visual - Premium Dashboard */}
//           <div className="relative h-96 md:h-full min-h-96 group">
//             <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black rounded-3xl transform -rotate-6 group-hover:rotate-0 transition duration-500 shadow-2xl"></div>
//             <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-3xl p-8 shadow-2xl group-hover:shadow-2xl transition duration-500 overflow-hidden border-2 border-gray-200">
//               <div className="relative w-full h-full flex flex-col justify-between">
//                 {/* Dashboard Header */}
//                 <div className="flex gap-2">
//                   <div className="w-3 h-3 rounded-full bg-red-500"></div>
//                   <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
//                   <div className="w-3 h-3 rounded-full bg-green-500"></div>
//                 </div>

//                 {/* Animated Content */}
//                 <div className="space-y-6 animate-float">
//                   <div className="space-y-3">
//                     <div className="h-3 bg-gradient-to-r from-black to-gray-300 rounded-full w-4/5"></div>
//                     <div className="h-3 bg-gradient-to-r from-gray-400 to-gray-200 rounded-full w-3/5"></div>
//                   </div>
//                   <div className="space-y-3">
//                     <div className="h-3 bg-gradient-to-r from-black to-gray-300 rounded-full w-3/4"></div>
//                     <div className="h-3 bg-gradient-to-r from-gray-400 to-gray-200 rounded-full w-1/2"></div>
//                   </div>
//                 </div>

//                 {/* Animated Circles */}
//                 <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
//                   <div className="w-32 h-32 border-3 border-gray-400/30 rounded-full animate-spin-slow"></div>
//                   <div className="absolute inset-0 w-20 h-20 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-3 border-black/20 rounded-full animate-spin-slow-reverse"></div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* How It Works - Premium Design */}
//       <section className="relative py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-20 space-y-6">
//             <h2 className="text-6xl md:text-7xl font-black text-black">
//               How It Works
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">Three simple, powerful steps to find vulnerabilities and earn substantial rewards</p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8 relative">
//             {/* Connecting Line */}
//             <div className="hidden md:block absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-black to-transparent"></div>

//             {[
//               {
//                 step: 1,
//                 title: "Explore Programs",
//                 desc: "Browse curated bug bounty programs from verified companies worldwide",
//                 icon: Globe,
//                 color: "from-black to-gray-600"
//               },
//               {
//                 step: 2,
//                 title: "Find Vulnerabilities",
//                 desc: "Test applications and discover critical security weaknesses",
//                 icon: Target,
//                 color: "from-gray-700 to-black"
//               },
//               {
//                 step: 3,
//                 title: "Get Rewarded",
//                 desc: "Submit detailed reports and receive instant payouts",
//                 icon: Award,
//                 color: "from-black to-gray-800"
//               }
//             ].map((item, idx) => (
//               <div key={idx} className="group relative">
//                 <div className="h-full p-8 rounded-2xl bg-white border-2 border-gray-200 hover:border-black transition duration-500 transform hover:-translate-y-2 hover:shadow-2xl" style={{background: 'rgba(255, 255, 255, 0.7)', WebkitBackdropFilter: 'blur(10px)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.5)'}}>
//                   <div className={`absolute -top-6 -left-6 w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center font-black text-2xl text-white shadow-lg group-hover:scale-110 transition duration-300`}>
//                     {item.step}
//                   </div>
//                   <div className="mt-8 space-y-5">
//                     <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center group-hover:scale-125 transition">
//                       <item.icon className="w-7 h-7 text-black" />
//                     </div>
//                     <h3 className="text-2xl font-black text-black">{item.title}</h3>
//                     <p className="text-gray-600 leading-relaxed font-medium">{item.desc}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Features Grid - Premium */}
//       <section className="py-32 px-4 sm:px-6 lg:px-8 bg-black text-white relative overflow-hidden">
//         <div className="absolute inset-0 opacity-5">
//           <div className="absolute top-10 left-10 w-96 h-96 border border-white rounded-full"></div>
//           <div className="absolute bottom-20 right-20 w-80 h-80 border border-white rounded-full"></div>
//         </div>

//         <div className="max-w-7xl mx-auto relative z-10">
//           <div className="text-center mb-20 space-y-6">
//             <h2 className="text-6xl md:text-7xl font-black">
//               Premium Features
//             </h2>
//             <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">Everything you need to succeed as a security researcher</p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {[
//               { icon: Zap, title: "Lightning Fast Payouts", desc: "Get paid within 48 hours of bug verification", delay: 0 },
//               { icon: Lock, title: "Bank-Level Security", desc: "Military-grade encryption for all communications", delay: 100 },
//               { icon: TrendingUp, title: "Leaderboards", desc: "Compete with others and earn exclusive badges", delay: 200 },
//               { icon: Users, title: "Elite Community", desc: "Learn from experienced hunters worldwide", delay: 300 },
//               { icon: Globe, title: "Global Opportunities", desc: "Access bug bounties from companies worldwide", delay: 400 },
//               { icon: Award, title: "Build Your Brand", desc: "Create your professional security profile", delay: 500 }
//             ].map((feature, idx) => (
//               <div key={idx} className="p-8 rounded-2xl border-2 border-gray-700 bg-gradient-to-br from-gray-900 to-black hover:border-white transition duration-300 group transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-white/10" style={{transitionDelay: `${feature.delay}ms`, background: 'rgba(30, 30, 30, 0.5)', WebkitBackdropFilter: 'blur(15px)', backdropFilter: 'blur(15px)', border: '1px solid rgba(255, 255, 255, 0.2)'}}>
//                 <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center mb-6 group-hover:scale-125 transition">
//                   <feature.icon className="w-7 h-7 text-black" />
//                 </div>
//                 <h3 className="font-black text-white mb-3 text-xl">{feature.title}</h3>
//                 <p className="text-gray-400 font-light leading-relaxed">{feature.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Top Programs Showcase */}
//       <section className="py-32 px-4 sm:px-6 lg:px-8 bg-white">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-20 space-y-6">
//             <h2 className="text-6xl md:text-7xl font-black text-black">
//               Featured Programs
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">Join thousands of researchers on active, high-paying bounty programs</p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {[
//               { name: "TechCorp", range: "$100 - $5,000", reports: 342, avg: "2.5h", badge: "⭐ Most Active" },
//               { name: "SecureApp Inc", range: "$200 - $8,000", reports: 156, avg: "3.1h", badge: "💰 High Payout" },
//               { name: "CloudNet Systems", range: "$150 - $6,000", reports: 289, avg: "2.8h", badge: "🚀 New" },
//               { name: "DataShield", range: "$300 - $10,000", reports: 421, avg: "2.2h", badge: "🏆 Premium" },
//               { name: "WebSecure Pro", range: "$100 - $4,000", reports: 198, avg: "3.5h", badge: "✨ Popular" },
//               { name: "CyberGuard Labs", range: "$250 - $7,000", reports: 267, avg: "2.9h", badge: "⚡ Fast Pays" }
//             ].map((program, idx) => (
//               <div key={idx} className="group cursor-pointer">
//                 <div className="h-full p-8 rounded-2xl bg-white border-2 border-gray-200 hover:border-black transition duration-300 transform hover:-translate-y-3 hover:shadow-2xl relative overflow-hidden">
//                   <div className="absolute top-4 right-4 px-3 py-1 bg-gray-100 text-xs font-black text-gray-700 rounded-full">
//                     {program.badge}
//                   </div>
                  
//                   <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl mb-6 group-hover:scale-110 transition"></div>
                  
//                   <h3 className="font-black text-black text-xl mb-2">{program.name}</h3>
//                   <p className="text-sm text-gray-600 font-bold mb-4">💰 {program.range}</p>
                  
//                   <div className="flex justify-between text-xs font-bold text-gray-600 mb-6 pb-6 border-b-2 border-gray-200">
//                     <span className="flex items-center gap-2">📊 {program.reports} Reports</span>
//                     <span className="flex items-center gap-2">⏱️ {program.avg}</span>
//                   </div>
                  
//                   <button className="w-full py-3 rounded-lg border-2 border-black text-black font-bold hover:bg-black hover:text-white transition duration-300 group-hover:scale-105">
//                     Explore
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Testimonials - Premium */}
//       <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-20 space-y-6">
//             <h2 className="text-6xl md:text-7xl font-black text-black">
//               Success Stories
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">Join researchers who've transformed their careers with BugVault</p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               { name: "Alex Chen", role: "Security Researcher", text: "Earned $50k in just 6 months. The transparency and reliability is unmatched. Highly recommended!", earnings: "$50K+", stars: 5 },
//               { name: "Jordan Lee", role: "Bug Hunter", text: "Best platform I've used. Lightning-fast payouts, incredible community, and amazing support team.", earnings: "$35K+", stars: 5 },
//               { name: "Sam Kumar", role: "Full-time Researcher", text: "Replaced my job income within 3 months. This is a legitimate opportunity for serious researchers.", earnings: "$120K+", stars: 5 }
//             ].map((testimonial, idx) => (
//               <div key={idx} className="group">
//                 <div className="h-full p-8 rounded-2xl bg-white border-2 border-gray-200 hover:border-black transition duration-300 transform hover:-translate-y-3 hover:shadow-2xl">
//                   <div className="flex gap-1 mb-6">
//                     {[...Array(testimonial.stars)].map((_, i) => (
//                       <span key={i} className="text-2xl">⭐</span>
//                     ))}
//                   </div>
                  
//                   <p className="text-gray-700 mb-6 font-light text-lg leading-relaxed italic">"{testimonial.text}"</p>
                  
//                   <div className="border-t-2 border-gray-200 pt-6">
//                     <p className="font-black text-black text-lg">{testimonial.name}</p>
//                     <p className="text-sm text-gray-600 font-bold mb-3">{testimonial.role}</p>
//                     <p className="text-lg font-black text-black">{testimonial.earnings} earned</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Final CTA - Premium */}
//       <section className="py-40 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black">
//         <div className="absolute inset-0">
//           <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
//         </div>

//         <div className="max-w-4xl mx-auto text-center relative z-10">
//           <h2 className="text-6xl md:text-7xl font-black text-white mb-8">
//             Ready to Hunt?
//           </h2>
//           <p className="text-2xl text-gray-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
//             Join thousands of elite security researchers and turn your cybersecurity skills into substantial income today.
//           </p>
          
//           <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
//             <button className="group px-10 py-5 rounded-2xl bg-white hover:bg-gray-100 text-black font-black text-lg flex items-center gap-3 transition duration-300 transform hover:scale-110 shadow-2xl">
//               <Rocket size={24} />
//               Start Hunting
//               <ArrowRight size={24} className="group-hover:translate-x-1 transition" />
//             </button>
//             <button className="px-10 py-5 rounded-2xl border-3 border-white hover:bg-white hover:text-black text-white font-black text-lg transition duration-300 transform hover:scale-110">
//               Browse Programs
//             </button>
//           </div>

//           <p className="text-gray-400 mt-10 font-light">✓ No credit card required  ✓ Start earning in 24 hours  ✓ Join 1000+ researchers</p>
//         </div>
//       </section>

//       {/* Footer - Premium */}
//       <footer className="border-t-2 border-gray-200 py-16 px-4 sm:px-6 lg:px-8 bg-white">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid md:grid-cols-4 gap-12 mb-12">
//             <div>
//               <div className="flex items-center gap-3 mb-6">
//                 <div className="w-10 h-10 bg-black rounded-xl"></div>
//                 <span className="font-black text-xl text-black">BugVault</span>
//               </div>
//               <p className="text-gray-600 font-light">The elite platform for security researchers to hunt bugs and earn rewards.</p>
//             </div>
//             <div>
//               <h3 className="font-black text-black mb-6 text-lg">Product</h3>
//               <ul className="space-y-3 text-gray-600 font-medium">
//                 <li><a href="#" className="hover:text-black transition duration-300">Features</a></li>
//                 <li><a href="#" className="hover:text-black transition duration-300">Pricing</a></li>
//                 <li><a href="#" className="hover:text-black transition duration-300">Security</a></li>
//                 <li><a href="#" className="hover:text-black transition duration-300">API</a></li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="font-black text-black mb-6 text-lg">Company</h3>
//               <ul className="space-y-3 text-gray-600 font-medium">
//                 <li><a href="#" className="hover:text-black transition duration-300">About</a></li>
//                 <li><a href="#" className="hover:text-black transition duration-300">Blog</a></li>
//                 <li><a href="#" className="hover:text-black transition duration-300">Careers</a></li>
//                 <li><a href="#" className="hover:text-black transition duration-300">Press</a></li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="font-black text-black mb-6 text-lg">Legal</h3>
//               <ul className="space-y-3 text-gray-600 font-medium">
//                 <li><a href="#" className="hover:text-black transition duration-300">Privacy</a></li>
//                 <li><a href="#" className="hover:text-black transition duration-300">Terms</a></li>
//                 <li><a href="#" className="hover:text-black transition duration-300">Contact</a></li>
//                 <li><a href="#" className="hover:text-black transition duration-300">Support</a></li>
//               </ul>
//             </div>
//           </div>
          
//           <div className="border-t-2 border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
//             <p className="text-gray-600 font-medium">&copy; 2024 BugVault. All rights reserved.</p>
//             <div className="flex gap-6 mt-6 md:mt-0">
//               <a href="#" className="text-gray-600 hover:text-black transition font-bold">Twitter</a>
//               <a href="#" className="text-gray-600 hover:text-black transition font-bold">GitHub</a>
//               <a href="#" className="text-gray-600 hover:text-black transition font-bold">Discord</a>
//               <a href="#" className="text-gray-600 hover:text-black transition font-bold">LinkedIn</a>
//             </div>
//           </div>
//         </div>
//       </footer>

//       <style jsx>{`
//         @keyframes fade-in {
//           from { opacity: 0; transform: translateY(30px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes float {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-25px); }
//         }
//         @keyframes spin-slow {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }
//         @keyframes spin-slow-reverse {
//           from { transform: rotate(360deg); }
//           to { transform: rotate(0deg); }
//         }
//         .animate-fade-in {
//           animation: fade-in 1.2s ease-out;
//         }
//         .animate-float {
//           animation: float 4s ease-in-out infinite;
//         }
//         .animate-spin-slow {
//           animation: spin-slow 5s linear infinite;
//         }
//         .animate-spin-slow-reverse {
//           animation: spin-slow-reverse 7s linear infinite;
//         }
//       `}</style>
//     </div>
//   );
// }