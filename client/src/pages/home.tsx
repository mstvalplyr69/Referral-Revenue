import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { CATEGORIES, MOCK_SITES } from "@/lib/data";
import { ReferralCard } from "@/components/referral-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/abstract_dark_neon_fintech_background.png";

export default function Home() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredSites = activeTab === "all" 
    ? MOCK_SITES 
    : MOCK_SITES.filter(site => site.category === activeTab);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Digital Finance Background" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80 z-10" />
        </div>

        <div className="container relative z-20 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-display mb-6 tracking-tight">
              Earn <span className="text-gradient">Crypto</span> & <br />
              <span className="text-white">Real Money</span> Online
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 font-light leading-relaxed">
              The ultimate directory of paying referral links. From no-deposit bonuses to high-yield crypto faucets. Verified and updated daily.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-6 rounded-full font-bold shadow-[0_0_20px_-5px_rgba(74,222,128,0.3)]">
                Start Earning
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 rounded-full border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10">
                Submit a Site
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-16 flex-1">
        <Tabs defaultValue="all" className="space-y-8" onValueChange={setActiveTab}>
          <div className="flex justify-center overflow-x-auto pb-4 scrollbar-hide">
            <TabsList className="bg-secondary/50 backdrop-blur-md border border-white/5 p-1 h-auto rounded-full">
              <TabsTrigger 
                value="all" 
                className="rounded-full px-6 py-3 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all"
              >
                All Sites
              </TabsTrigger>
              {CATEGORIES.map(cat => (
                <TabsTrigger 
                  key={cat.id} 
                  value={cat.id}
                  className="rounded-full px-6 py-3 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-display mb-2">
              {activeTab === 'all' ? 'Latest Opportunities' : CATEGORIES.find(c => c.id === activeTab)?.label}
            </h2>
            <p className="text-muted-foreground">
              {activeTab === 'all' 
                ? 'Hand-picked opportunities verified by our community.' 
                : CATEGORIES.find(c => c.id === activeTab)?.description}
            </p>
          </div>

          <TabsContent value={activeTab} className="mt-0">
            {filteredSites.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredSites.map((site, index) => (
                  <ReferralCard key={site.id} site={site} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-muted-foreground">
                <p>No sites found in this category yet. Be the first to submit one!</p>
              </div>
            )}
          </TabsContent>

          {/* Hidden content blocks to prevent mounting issues with tabs but ensuring structure */}
          {CATEGORIES.map(cat => (
             <TabsContent key={cat.id} value={cat.id} className="mt-0" />
          ))}
        </Tabs>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border/40 bg-secondary/20">
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold font-display mb-4">Have a site we missed?</h2>
            <p className="text-muted-foreground mb-8">
              Submit your own referral links and start earning passive income when others join through your link.
            </p>
            <Button size="lg" variant="secondary" className="rounded-full px-8">
              Submit Link Now
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12 bg-background/50">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p className="mb-4">
            &copy; {new Date().getFullYear()} RefMoney. All rights reserved.
          </p>
          <p className="text-xs max-w-lg mx-auto opacity-60">
            Disclaimer: This site contains referral links. We may earn a commission if you sign up through these links. 
            Cryptocurrency and gambling involve risk. Please invest responsibly.
          </p>
        </div>
      </footer>
    </div>
  );
}
