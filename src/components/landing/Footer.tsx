import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="py-12 border-t border-border bg-card">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-cyan-500 to-primary-glow opacity-90" />
              <span className="text-primary-foreground font-bold text-xl relative z-10">FE</span>
            </div>
            <span className="font-display font-bold text-xl bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">Forex Earning</span>
          </div>
          
          <div className="flex gap-8 text-lg text-muted-foreground">
            <Link to="/auth" className="hover:text-primary transition-colors">Sign Up</Link>
            <Link to="/auth?mode=login" className="hover:text-primary transition-colors">Login</Link>
          </div>
          
          <p className="text-lg text-muted-foreground">
            © {new Date().getFullYear()} Forex Earning. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}