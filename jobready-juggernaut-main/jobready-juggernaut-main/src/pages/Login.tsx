import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  User, 
  ArrowRight,
  Target,
  AlertCircle,
  CheckCircle2
} from "lucide-react";
import { toast } from "sonner";

interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface SignupFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

const LoginPage = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [createAdminMode, setCreateAdminMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [loginForm, setLoginForm] = useState<LoginFormData>({
    email: "",
    password: "",
    rememberMe: false
  });

  const [signupForm, setSignupForm] = useState<SignupFormData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false
  });

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string): boolean => {
    return password.length >= 8;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    // Validation
    const newErrors: Record<string, string> = {};
    
    if (!loginForm.email) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(loginForm.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!loginForm.password) {
      newErrors.password = "Password is required";
    } else if (!validatePassword(loginForm.password)) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      if (isAdminMode) {
        // Admin mode: check stored admin accounts in localStorage
        try {
          const stored = localStorage.getItem('admins');
          const admins = stored ? JSON.parse(stored) : [];
          const encoded = btoa(loginForm.password || '');

          if (createAdminMode) {
            // Register a new admin account
            admins.push({ email: loginForm.email, pass: encoded });
            localStorage.setItem('admins', JSON.stringify(admins));
            localStorage.setItem('admin', JSON.stringify({ email: loginForm.email, loginTime: new Date().toISOString() }));
            toast.success('Admin account created', { description: 'Signed in as administrator' });
            // Force a page reload to trigger the AdminProtectedRoute check
            window.location.href = '/admin';
          } else {
            const existing = admins.find((a: any) => a.email === loginForm.email);
            if (existing && existing.pass === encoded) {
              localStorage.setItem('admin', JSON.stringify({ email: loginForm.email, loginTime: new Date().toISOString() }));
              toast.success('Admin login successful', { description: 'Welcome, administrator' });
              // Force a page reload to trigger the AdminProtectedRoute check
              window.location.href = '/admin';
            } else {
              // If no admins exist at all, offer to create the first one automatically
              if (admins.length === 0) {
                // create first admin
                admins.push({ email: loginForm.email, pass: encoded });
                localStorage.setItem('admins', JSON.stringify(admins));
                localStorage.setItem('admin', JSON.stringify({ email: loginForm.email, loginTime: new Date().toISOString() }));
                toast.success('Admin account created', { description: 'Signed in as administrator' });
                // Force a page reload to trigger the AdminProtectedRoute check
                window.location.href = '/admin';
              } else {
                setErrors({ email: 'Invalid admin credentials' });
              }
            }
          }
        } catch (err) {
          setErrors({ email: 'Admin authentication error' });
        }
      } else {
        // Store user session (in real app, this would be handled by backend)
        localStorage.setItem('user', JSON.stringify({
          email: loginForm.email,
          name: loginForm.email.split('@')[0],
          loginTime: new Date().toISOString()
        }));

        toast.success("Login successful!", {
          description: "Welcome back to your placement journey",
        });
        
        navigate("/");
      }
    } catch (error) {
      toast.error("Login failed", {
        description: "Please check your credentials and try again",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    // Validation
    const newErrors: Record<string, string> = {};
    
    if (!signupForm.firstName) {
      newErrors.firstName = "First name is required";
    }
    
    if (!signupForm.lastName) {
      newErrors.lastName = "Last name is required";
    }
    
    if (!signupForm.email) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(signupForm.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!signupForm.password) {
      newErrors.password = "Password is required";
    } else if (!validatePassword(signupForm.password)) {
      newErrors.password = "Password must be at least 8 characters";
    }
    
    if (!signupForm.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (signupForm.password !== signupForm.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    
    if (!signupForm.agreeToTerms) {
      newErrors.agreeToTerms = "Please agree to the terms and conditions";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Store user session
      localStorage.setItem('user', JSON.stringify({
        email: signupForm.email,
        name: `${signupForm.firstName} ${signupForm.lastName}`,
        loginTime: new Date().toISOString()
      }));

      toast.success("Account created successfully!", {
        description: "Welcome to your placement journey",
      });
      
      navigate("/");
    } catch (error) {
      toast.error("Signup failed", {
        description: "Please try again later",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setErrors({});
    setShowPassword(false);
  };

  return (
    <div className="min-h-screen bg-gradient-main flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute -left-36 -top-28 w-80 h-80 rounded-full bg-purple-400/40 blur-3xl animate-rotate-3d" />
      <div className="absolute -right-36 -bottom-28 w-96 h-96 rounded-full bg-pink-400/30 blur-2xl animate-rotate-3d" />

      <div className="w-full max-w-4xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Left hero */}
          <div className="hero-left p-8 rounded-3xl text-center h-[600px] bg-white/10 backdrop-blur-sm">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="p-5 bg-gradient-primary rounded-full shadow-glow">
                <Target className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-3 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-500">
              Land your dream placement
            </h1>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">Practice mock interviews, sharpen skills, and get matched to top companies — all in one place.</p>
            <div className="mt-8 flex justify-center gap-4">
              <div className="w-24 h-24 rounded-xl bg-gradient-primary shadow-glow animate-float" />
              <div className="w-16 h-16 rounded-lg bg-gradient-primary/80 shadow-sm" />
            </div>
          </div>

          {/* Right: Form Card */}
          <div className="flex items-center justify-center">
            <Card className="p-8 card-pink shadow-card hover:shadow-card-hover transition-smooth w-full h-[600px] rounded-3xl">
              <div className="space-y-6">
                {/* Form Header */}
                <div className="text-center">
                  <h2 className="text-2xl sm:text-3xl font-extrabold mb-1 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-400">
                    {isLogin ? "Welcome Back" : "Create Account"}
                  </h2>
                  <p className="text-muted-foreground">
                    {isLogin ? "Sign in to continue your placement journey" : "Join thousands of students achieving their dream placements"}
                  </p>
                </div>

                {/* Login Form */}
                {isLogin ? (
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative">
                        <div className="absolute left-2 top-1/2 transform -translate-y-1/2">
                          <div className="w-8 h-8 flex items-center justify-center rounded-md accent-icon">
                            <Mail className="w-4 h-4" />
                          </div>
                        </div>
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email"
                          className="pl-14 rounded-lg shadow-sm input-pink"
                          value={loginForm.email}
                          onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                        />
                      </div>
                      {errors.email && (
                        <Alert variant="destructive" className="py-2">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>{errors.email}</AlertDescription>
                        </Alert>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <div className="absolute left-2 top-1/2 transform -translate-y-1/2">
                          <div className="w-8 h-8 flex items-center justify-center rounded-md accent-icon">
                            <Lock className="w-4 h-4" />
                          </div>
                        </div>
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          className="pl-14 pr-10 rounded-lg shadow-sm input-pink"
                          value={loginForm.password}
                          onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </Button>
                      </div>
                      {errors.password && (
                        <Alert variant="destructive" className="py-2">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>{errors.password}</AlertDescription>
                        </Alert>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="remember"
                          checked={loginForm.rememberMe}
                          onCheckedChange={(checked) => setLoginForm({...loginForm, rememberMe: !!checked})}
                        />
                        <Label htmlFor="remember" className="text-sm">
                          Remember me
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="adminMode"
                          checked={isAdminMode}
                          onCheckedChange={(checked) => setIsAdminMode(!!checked)}
                        />
                        <Label htmlFor="adminMode" className="text-sm">
                          Admin login?
                        </Label>
                      </div>
                      {isAdminMode && (
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="createAdmin"
                            checked={createAdminMode}
                            onCheckedChange={(checked) => setCreateAdminMode(!!checked)}
                          />
                          <Label htmlFor="createAdmin" className="text-sm">Create admin account</Label>
                        </div>
                      )}
                      <Button variant="link" className="p-0 h-auto text-sm">
                        Forgot password?
                      </Button>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full btn-gradient-cta rounded-lg py-3 shadow-glow hover:opacity-98 transition-smooth"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Signing in...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          Sign In
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      )}
                    </Button>
                  </form>
                ) : (
                  /* Signup Form */
                  <form onSubmit={handleSignup} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                          <Input
                            id="firstName"
                            type="text"
                            placeholder="First name"
                            className="pl-10"
                            value={signupForm.firstName}
                            onChange={(e) => setSignupForm({...signupForm, firstName: e.target.value})}
                          />
                        </div>
                        {errors.firstName && (
                          <Alert variant="destructive" className="py-2">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>{errors.firstName}</AlertDescription>
                          </Alert>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                          <Input
                            id="lastName"
                            type="text"
                            placeholder="Last name"
                            className="pl-10"
                            value={signupForm.lastName}
                            onChange={(e) => setSignupForm({...signupForm, lastName: e.target.value})}
                          />
                        </div>
                        {errors.lastName && (
                          <Alert variant="destructive" className="py-2">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>{errors.lastName}</AlertDescription>
                          </Alert>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder="Enter your email"
                          className="pl-10"
                          value={signupForm.email}
                          onChange={(e) => setSignupForm({...signupForm, email: e.target.value})}
                        />
                      </div>
                      {errors.email && (
                        <Alert variant="destructive" className="py-2">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>{errors.email}</AlertDescription>
                        </Alert>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          id="signup-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a password"
                          className="pl-10 pr-10"
                          value={signupForm.password}
                          onChange={(e) => setSignupForm({...signupForm, password: e.target.value})}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </Button>
                      </div>
                      {errors.password && (
                        <Alert variant="destructive" className="py-2">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>{errors.password}</AlertDescription>
                        </Alert>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          id="confirmPassword"
                          type={showPassword ? "text" : "password"}
                          placeholder="Confirm your password"
                          className="pl-10"
                          value={signupForm.confirmPassword}
                          onChange={(e) => setSignupForm({...signupForm, confirmPassword: e.target.value})}
                        />
                      </div>
                      {errors.confirmPassword && (
                        <Alert variant="destructive" className="py-2">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>{errors.confirmPassword}</AlertDescription>
                        </Alert>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="terms"
                          checked={signupForm.agreeToTerms}
                          onCheckedChange={(checked) => setSignupForm({...signupForm, agreeToTerms: !!checked})}
                        />
                        <Label htmlFor="terms" className="text-sm">
                          I agree to the{" "}
                          <Button variant="link" className="p-0 h-auto text-sm">
                            Terms of Service
                          </Button>{" "}
                          and{" "}
                          <Button variant="link" className="p-0 h-auto text-sm">
                            Privacy Policy
                          </Button>
                        </Label>
                      </div>
                      {errors.agreeToTerms && (
                        <Alert variant="destructive" className="py-2">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>{errors.agreeToTerms}</AlertDescription>
                        </Alert>
                      )}
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-primary hover:opacity-90"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Creating account...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          Create Account
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                      )}
                    </Button>
                  </form>
                )}

                {/* Toggle Mode */}
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                    <Button 
                      variant="link" 
                      className="p-0 h-auto text-sm font-medium"
                      onClick={toggleMode}
                    >
                      {isLogin ? "Sign up" : "Sign in"}
                    </Button>
                  </p>
                </div>

                {/* Social Login */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-3 text-muted-foreground">Or continue with</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button className="w-full rounded-lg shadow-sm transition-smooth hover:shadow-glow social-btn-pastel text-black/80 flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Google
                  </Button>
                  <Button className="w-full rounded-lg shadow-sm transition-smooth hover:shadow-glow social-btn-pastel text-black/80 flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                    Twitter
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-muted-foreground">
          <p>
            By continuing, you agree to our{" "}
            <Button variant="link" className="p-0 h-auto text-sm">
              Terms of Service
            </Button>{" "}
            and{" "}
            <Button variant="link" className="p-0 h-auto text-sm">
              Privacy Policy
            </Button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
