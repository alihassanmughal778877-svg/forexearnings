// import { useState, useEffect } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import { useAuth } from "@/lib/auth-context";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Checkbox } from "@/components/ui/checkbox";
// import { useToast } from "@/hooks/use-toast";
// import { Eye, EyeOff, Loader2 } from "lucide-react";
// import { z } from "zod";
// import logoBg from "../../public/logo-bg.png"

// const signUpSchema = z.object({
//   first_name: z.string().min(2, "First name must be at least 2 characters").max(50),
//   last_name: z.string().min(2, "Last name must be at least 2 characters").max(50),
//   email: z.string().email("Invalid email address").max(255),
//   phone: z.string().min(10, "Phone number must be at least 10 digits").max(15),
//   password: z.string().min(6, "Password must be at least 6 characters").max(100),
//   confirmPassword: z.string().min(6, "Password must be at least 6 characters").max(100),
//   termsAccepted: z.boolean().refine(val => val === true, "You must accept the terms and conditions"),
// }).refine((data) => data.password === data.confirmPassword, {
//   message: "Passwords don't match",
//   path: ["confirmPassword"],
// });

// const signInSchema = z.object({
//   email: z.string().email("Invalid email address").max(255),
//   password: z.string().min(1, "Password is required").max(100),
// });

// export default function Auth() {
//   const [searchParams] = useSearchParams();
//   const [mode, setMode] = useState<'signup' | 'login'>(
//     searchParams.get('mode') === 'login' ? 'login' : 'login'
//   );
//   const [first_name, setfirst_name] = useState("");
//   const [last_name, setlast_name] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [termsAccepted, setTermsAccepted] = useState(false);
//   const referralCode = searchParams.get('ref') || "";
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState<Record<string, string>>({});

//   const { signUp, signIn, user } = useAuth();
//   const navigate = useNavigate();
//   const { toast } = useToast();

//   useEffect(() => {
//     if (user) {
//       navigate('/dashboard');
//     }
//   }, [user, navigate]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setErrors({});

//     try {
//       if (mode === 'signup') {
//         const validation = signUpSchema.safeParse({
//           first_name, last_name, email, phone, password, confirmPassword, termsAccepted
//         });
//         if (!validation.success) {
//           const fieldErrors: Record<string, string> = {};
//           validation.error.errors.forEach(err => {
//             if (err.path[0]) {
//               fieldErrors[err.path[0] as string] = err.message;
//             }
//           });
//           setErrors(fieldErrors);
//           setLoading(false);
//           return;
//         }

//         const fullName = `${first_name} ${last_name}`.trim();
//         const { error } = await signUp(email, password, fullName, referralCode || undefined);
//         if (error) {
//           if (error.message.includes('already registered')) {
//             toast({
//               title: "Account exists",
//               description: "This email is already registered. Please sign in instead.",
//               variant: "destructive",
//             });
//           } else {
//             toast({
//               title: "Sign up failed",
//               description: error.message,
//               variant: "destructive",
//             });
//           }
//         } else {
//           toast({
//             title: "Welcome!",
//             description: "Your account has been created successfully.",
//           });
//           navigate('/dashboard');
//         }
//       } else {
//         const validation = signInSchema.safeParse({ email, password });
//         if (!validation.success) {
//           const fieldErrors: Record<string, string> = {};
//           validation.error.errors.forEach(err => {
//             if (err.path[0]) {
//               fieldErrors[err.path[0] as string] = err.message;
//             }
//           });
//           setErrors(fieldErrors);
//           setLoading(false);
//           return;
//         }

//         const { error } = await signIn(email, password);
//         if (error) {
//           toast({
//             title: "Sign in failed",
//             description: "Invalid email or password. Please try again.",
//             variant: "destructive",
//           });
//         } else {
//           navigate('/dashboard');
//         }
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] flex items-center justify-center p-4">
//       <div className="w-full max-w-md">
//         {/* Logo and Header */}
//         <div className="text-center mb-8">
//           <div className="flex items-center justify-center gap-3 mb-4">
//             <div className="w-48 h-22">
//               {/* <span className="text-primary font-bold text-2xl">FE</span> */}
//               <img src={logoBg} alt="logo" />
//             </div>
//           </div>
//           <h1 className="font-display font-bold text-3xl text-primary-foreground">
//             Forex Earning
//           </h1>
//           <p className="text-primary-foreground/80 text-base mt-2">
//             {mode === 'signup' ? 'Create your account' : 'Welcome back! Please login'}
//           </p>
//         </div>

//         {/* Form Card */}
//         <div className="rounded-3xl p-6">
//           <form onSubmit={handleSubmit} className="space-y-4">
//             {mode === 'signup' && (
//               <>
//                 <div className="grid grid-cols-2 gap-3">
//                   <div>
//                     <Label htmlFor="first_name" className="text-lg font-medium text-white">First Name</Label>
//                     <Input
//                       id="first_name"
//                       type="text"
//                       value={first_name}
//                       onChange={(e) => setfirst_name(e.target.value)}
//                       placeholder="John"
//                       className="mt-1.5 h-12 text-base rounded-xl"
//                       required
//                     />
//                     {errors.first_name && <p className="text-destructive text-xs mt-1">{errors.first_name}</p>}
//                   </div>
//                   <div>
//                     <Label htmlFor="last_name" className="text-lg font-medium text-white">Last Name</Label>
//                     <Input
//                       id="last_name"
//                       type="text"
//                       value={last_name}
//                       onChange={(e) => setlast_name(e.target.value)}
//                       placeholder="Doe"
//                       className="mt-1.5 h-12 text-base rounded-xl"
//                       required
//                     />
//                     {errors.last_name && <p className="text-destructive text-xs mt-1">{errors.last_name}</p>}
//                   </div>
//                 </div>

//                 <div>
//                   <Label htmlFor="phone" className="text-lg font-medium text-white">Phone Number</Label>
//                   <Input
//                     id="phone"
//                     type="tel"
//                     value={phone}
//                     onChange={(e) => setPhone(e.target.value)}
//                     placeholder="03001234567"
//                     className="mt-1.5 h-12 text-base rounded-xl"
//                     required
//                   />
//                   {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
//                 </div>
//               </>
//             )}

//             <div>
//               <Label htmlFor="email" className="text-lg font-medium text-white">Email Address</Label>
//               <Input
//                 id="email"
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="you@example.com"
//                 className="mt-1.5 h-12 text-base rounded-xl"
//                 required
//               />
//               {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
//             </div>

//             <div>
//               <Label htmlFor="password" className="text-lg font-medium text-white">Password</Label>
//               <div className="relative mt-1.5">
//                 <Input
//                   id="password"
//                   type={showPassword ? "text" : "password"}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   placeholder="••••••••"
//                   className="pr-12 h-12 text-base rounded-xl"
//                   required
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//                 >
//                   {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                 </button>
//               </div>
//               {errors.password && <p className="text-destructive text-xs mt-1">{errors.password}</p>}
//             </div>

//             {mode === 'signup' && (
//               <>
//                 <div>
//                   <Label htmlFor="confirmPassword" className="text-lg font-medium text-white">Confirm Password</Label>
//                   <div className="relative mt-1.5">
//                     <Input
//                       id="confirmPassword"
//                       type={showConfirmPassword ? "text" : "password"}
//                       value={confirmPassword}
//                       onChange={(e) => setConfirmPassword(e.target.value)}
//                       placeholder="••••••••"
//                       className="pr-12 h-12 text-base rounded-xl"
//                       required
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                       className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//                     >
//                       {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                     </button>
//                   </div>
//                   {errors.confirmPassword && <p className="text-destructive text-xs mt-1">{errors.confirmPassword}</p>}
//                 </div>

//                 <div className="flex items-start gap-3 pt-2 text-white">
//                   <Checkbox
//                     id="terms"
//                     checked={termsAccepted}
//                     onCheckedChange={(checked) => setTermsAccepted(checked === true)}
//                     className="mt-0.5 text-white border-light"
//                   />
//                   <Label htmlFor="terms" className="text-lg text-muted-foreground leading-relaxed cursor-pointer text-white">
//                     I agree to the Terms and Conditions and Privacy Policy
//                   </Label>
//                 </div>
//                 {errors.termsAccepted && <p className="text-destructive text-xs">{errors.termsAccepted}</p>}
//               </>
//             )}

//             <Button type="submit" className="w-full h-14 text-lg font-bold rounded-lg bg-primary hover:bg-primary/90 mt-6" disabled={loading}>
//               {loading ? (
//                 <>
//                   <Loader2 className="w-5 h-5 animate-spin mr-2" />
//                   {mode === 'signup' ? 'Creating account...' : 'Signing in...'}
//                 </>
//               ) : (
//                 mode === 'signup' ? 'Create Account' : 'Sign In'
//               )}
//             </Button>
//           </form>

//           <p className="mt-6 text-center text-muted-foreground text-base text-white">
//             {mode === 'signup' ? (
//               <>
//                 Already have an account?{' '}
//                 <button
//                   onClick={() => setMode('login')}
//                   className=" font-bold hover:underline"
//                 >
//                   Sign in
//                 </button>
//               </>
//             ) : (
//               <>
//                 Don't have an account?{' '}
//                 <button
//                   onClick={() => setMode('signup')}
//                   className=" font-bold hover:underline"
//                 >
//                   Sign up
//                 </button>
//               </>
//             )}
//           </p>
//         </div>

//         {/* Referral Info */}
//         {referralCode && mode === 'signup' && (
//           <div className="mt-6 bg-primary-foreground/20 backdrop-blur-lg rounded-2xl p-4 text-center">
//             <p className="text-primary-foreground text-base">
//               Referred by: <span className="font-bold">{referralCode}</span>
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { z } from "zod";
import logoBg from "../../public/logo-bg.png";

const signUpSchema = z
  .object({
    first_name: z
      .string()
      .min(2, "First name must be at least 2 characters")
      .max(50),
    last_name: z
      .string()
      .min(2, "Last name must be at least 2 characters")
      .max(50),
    username: z
      .string()
      .min(3, "username must be at least 3 characters")
      .max(30, "Username must be at most 30 characters"),
    email: z.string().email("Invalid email address").max(255),
    phone: z
      .string()
      .min(10, "Phone number must be at least 10 digits")
      .max(15),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(100),
    confirmPassword: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(100),
    termsAccepted: z
      .boolean()
      .refine(
        (val) => val === true,
        "You must accept the terms and conditions",
      ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

const signInSchema = z.object({
  email: z.string().email("Invalid email address").max(255),
  password: z.string().min(1, "Password is required").max(100),
});

export default function Auth() {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<"signup" | "login">(
    searchParams.get("mode") === "login" ? "login" : "login",
  );
  const [first_name, setfirst_name] = useState("");
  const [last_name, setlast_name] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [referralInput, setReferralInput] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const referralCode = searchParams.get("ref") || "";
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { signUp, signIn, user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  useEffect(() => {
    if (referralCode) {
      setReferralInput(referralCode);
    } else {
      setReferralInput(username);
    }
  }, [referralCode, username]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      if (mode === "signup") {
        const validation = signUpSchema.safeParse({
          username,
          email,
          phone,
          password,
          confirmPassword,
          termsAccepted,
          first_name,
          last_name,
        });
        if (!validation.success) {
          const fieldErrors: Record<string, string> = {};
          validation.error.errors.forEach((err) => {
            if (err.path[0]) {
              fieldErrors[err.path[0] as string] = err.message;
            }
          });
          setErrors(fieldErrors);
          setLoading(false);
          return;
        }

        // const fullName = `${first_name} ${last_name}`.trim();
        const { error } = await signUp(
          email,
          password,
          username,
          first_name,
          last_name,
          phone,
          referralInput || undefined,
        );
        // const { error } = await signUp(email, password, {
        //   data: {
        //     username: username,
        //     first_name: first_name,
        //     last_name: last_name,
        //     full_name: `${first_name} ${last_name}`.trim(),
        //     phone: phone,
        //     referral_code: referralCode || undefined,
        //   },
        // });
        if (error) {
          if (error.message.includes("already registered")) {
            toast({
              title: "Account exists",
              description:
                "This email is already registered. Please sign in instead.",
              variant: "destructive",
            });
          } else {
            toast({
              title: "Sign up failed",
              description: error.message,
              variant: "destructive",
            });
          }
        } else {
          toast({
            title: "Welcome!",
            description: "Your account has been created successfully.",
          });
          navigate("/dashboard");
        }
      } else {
        const validation = signInSchema.safeParse({ email, password });
        if (!validation.success) {
          const fieldErrors: Record<string, string> = {};
          validation.error.errors.forEach((err) => {
            if (err.path[0]) {
              fieldErrors[err.path[0] as string] = err.message;
            }
          });
          setErrors(fieldErrors);
          setLoading(false);
          return;
        }

        const { error } = await signIn(email, password);
        if (error) {
          toast({
            title: "Sign in failed",
            description: "Invalid email or password. Please try again.",
            variant: "destructive",
          });
        } else {
          toast({
            // title: "Welcome back!",
            description: "You have signed in successfully.",
          });
          navigate("/dashboard");
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-48 h-22">
              {/* <span className="text-primary font-bold text-2xl">FE</span> */}
              <img src={logoBg} alt="logo" />
            </div>
          </div>
          <h1 className="font-display font-bold text-3xl text-primary-foreground">
            Forex Earning
          </h1>
          <p className="text-primary-foreground/80 text-base mt-2">
            {mode === "signup"
              ? "Create your account"
              : "Welcome back! Please login"}
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-3xl p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label
                      htmlFor="first_name"
                      className="text-lg font-medium text-white"
                    >
                      First Name
                    </Label>
                    <Input
                      id="first_name"
                      type="text"
                      value={first_name}
                      onChange={(e) => setfirst_name(e.target.value)}
                      placeholder="John"
                      className="mt-1.5 h-12 text-base rounded-xl"
                      required
                    />
                    {errors.first_name && (
                      <p className="text-destructive text-xs mt-1">
                        {errors.first_name}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label
                      htmlFor="last_name"
                      className="text-lg font-medium text-white"
                    >
                      Last Name
                    </Label>
                    <Input
                      id="last_name"
                      type="text"
                      value={last_name}
                      onChange={(e) => setlast_name(e.target.value)}
                      placeholder="Doe"
                      className="mt-1.5 h-12 text-base rounded-xl"
                      required
                    />
                    {errors.last_name && (
                      <p className="text-destructive text-xs mt-1">
                        {errors.last_name}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <Label
                    htmlFor="username"
                    className="text-lg font-medium text-white"
                  >
                    Username
                  </Label>
                  <Input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username"
                    className="mt-1.5 h-12 text-base rounded-xl"
                    required
                  />
                  {errors.username && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.username}
                    </p>
                  )}
                </div>

                <div>
                  <Label
                    htmlFor="phone"
                    className="text-lg font-medium text-white"
                  >
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03001234567"
                    className="mt-1.5 h-12 text-base rounded-xl"
                    required
                  />
                  {errors.phone && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </>
            )}

            <div>
              <Label htmlFor="email" className="text-lg font-medium text-white">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 h-12 text-base rounded-xl"
                required
              />
              {errors.email && (
                <p className="text-destructive text-xs mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <Label
                htmlFor="password"
                className="text-lg font-medium text-white"
              >
                Password
              </Label>
              <div className="relative mt-1.5">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pr-12 h-12 text-base rounded-xl"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-destructive text-xs mt-1">
                  {errors.password}
                </p>
              )}
            </div>

            {mode === "signup" && (
              <>
                <div>
                  <Label
                    htmlFor="confirmPassword"
                    className="text-lg font-medium text-white"
                  >
                    Confirm Password
                  </Label>
                  <div className="relative mt-1.5">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="pr-12 h-12 text-base rounded-xl"
                      required
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>

                {mode === "signup" && (
                  <div>
                    <Label
                      htmlFor="referral"
                      className="text-lg font-medium text-white"
                    >
                      Referral Code
                    </Label>
                    <Input
                      id="referral"
                      type="text"
                      value={referralInput}
                      onChange={(e) => setReferralInput(e.target.value)}
                      placeholder="Referral code"
                      className="mt-1.5 h-12 text-base rounded-xl"
                    />
                  </div>
                )}

                <div className="flex items-start gap-3 pt-2 text-white">
                  <Checkbox
                    id="terms"
                    checked={termsAccepted}
                    onCheckedChange={(checked) =>
                      setTermsAccepted(checked === true)
                    }
                    className="mt-0.5 text-white border-light"
                  />
                  <Label
                    htmlFor="terms"
                    className="text-lg text-muted-foreground leading-relaxed cursor-pointer text-white"
                  >
                    I agree to the Terms and Conditions and Privacy Policy
                  </Label>
                </div>
                {errors.termsAccepted && (
                  <p className="text-destructive text-xs">
                    {errors.termsAccepted}
                  </p>
                )}
              </>
            )}

            <Button
              type="submit"
              className="w-full h-14 text-lg font-bold rounded-lg bg-primary hover:bg-primary/90 mt-6"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  {mode === "signup" ? "Creating account..." : "Signing in..."}
                </>
              ) : mode === "signup" ? (
                "Create Account"
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <p className="mt-6 text-center text-muted-foreground text-base text-white">
            {mode === "signup" ? (
              <>
                Already have an account?{" "}
                <button
                  onClick={() => setMode("login")}
                  className=" font-bold hover:underline"
                >
                  Sign in
                </button>
              </>
            ) : (
              <>
                Don't have an account?{" "}
                <button
                  onClick={() => setMode("signup")}
                  className=" font-bold hover:underline"
                >
                  Sign up
                </button>
              </>
            )}
          </p>
        </div>

        {/* Referral Info */}
        {referralCode && mode === "signup" && (
          <div className="mt-6 bg-primary-foreground/20 backdrop-blur-lg rounded-2xl p-4 text-center">
            <p className="text-primary-foreground text-base">
              Referred by: <span className="font-bold">{referralCode}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
