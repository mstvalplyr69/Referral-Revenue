import { ReferralSite } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { ExternalLink, CheckCircle, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

interface ReferralCardProps {
  site: ReferralSite;
  index: number;
}

export function ReferralCard({ site, index }: ReferralCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group overflow-hidden relative">
        {site.featured && (
          <div className="absolute top-0 right-0 bg-primary/20 text-primary text-[10px] font-bold px-3 py-1 rounded-bl-lg border-b border-l border-primary/20">
            FEATURED
          </div>
        )}
        
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-lg font-bold font-display text-primary border border-white/5">
                {site.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-display font-bold text-lg leading-none group-hover:text-primary transition-colors">
                  {site.name}
                </h3>
                {site.verified && (
                  <div className="flex items-center gap-1 text-xs text-emerald-400 mt-1">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Verified</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="pb-3 space-y-4">
          <div className="bg-primary/5 border border-primary/10 rounded-lg p-3">
            <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider mb-1">Sign Up Bonus</p>
            <p className="text-primary font-bold font-mono">{site.bonus}</p>
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-2">
            {site.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {site.tags.map(tag => (
              <Badge key={tag} variant="secondary" className="text-[10px] bg-secondary/50 hover:bg-secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
        
        <CardFooter>
          <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold group-hover:shadow-[0_0_15px_-3px_rgba(74,222,128,0.4)] transition-all">
            <a href={site.url} target="_blank" rel="noopener noreferrer">
              Claim Offer
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
