import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Wallet, PlusCircle } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();

  return (
    <nav className="border-b border-border/40 bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
              <Wallet className="w-5 h-5 text-primary" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">RefMoney</span>
          </a>
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/">
            <a className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              location === "/" ? "text-primary" : "text-muted-foreground"
            )}>
              Explore
            </a>
          </Link>
          <Link href="/submit">
            <a className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              location === "/submit" ? "text-primary" : "text-muted-foreground"
            )}>
              Submit Link
            </a>
          </Link>
          
          <Link href="/submit">
            <a className="hidden sm:flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-all hover:shadow-[0_0_20px_-5px_rgba(74,222,128,0.4)]">
              <PlusCircle className="w-4 h-4" />
              <span>Add Site</span>
            </a>
          </Link>
        </div>
      </div>
    </nav>
  );
}
