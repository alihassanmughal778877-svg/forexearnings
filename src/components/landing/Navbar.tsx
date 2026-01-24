import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import logoBg from "../../public/logo-bg.png"

export function Navbar() {
  const { user } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
      <div className="container px-4 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          {/* <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center relative overflow-hidden">
            <span className="text-primary-foreground font-bold text-lg relative z-10">FE</span>
          </div>
          <span className="font-display font-bold text-lg hidden sm:block text-primary">ForexEarning</span> */}
          <img src={logoBg} alt="logo" />
        </Link>
        
        <div className="flex items-center gap-2">
          {user ? (
            <Button asChild variant="hero" size="sm" className="text-xs h-9 px-4">
              <Link to="/dashboard">Dashboard</Link>
            </Button>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex text-xs h-9">
                <Link to="/auth?mode=login">Sign In</Link>
              </Button>
              <Button asChild variant="hero" size="sm" className="text-xs h-9 px-4">
                <Link to="/auth">Get Started</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}