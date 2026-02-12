import { Button } from "@/components/ui/button";
import { Search, MapPin, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-hospital.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Modern medical center" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur-sm">
            ✦ Trusted by 50,000+ Patients
          </span>
          <h1 className="mb-6 font-heading text-4xl font-bold leading-tight text-primary-foreground md:text-6xl">
            Your Health, Our <span className="text-accent">Priority</span>
          </h1>
          <p className="mb-8 text-lg text-primary-foreground/80">
            Book appointments with top specialists, access world-class healthcare facilities, and manage your health journey — all in one place.
          </p>

          <div className="rounded-2xl border border-primary-foreground/10 bg-card/10 p-2 backdrop-blur-md">
            <div className="flex flex-col gap-2 md:flex-row">
              <div className="flex flex-1 items-center gap-2 rounded-xl bg-card/90 px-4 py-3">
                <Search className="h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search doctors, specialties..."
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>
              <div className="flex flex-1 items-center gap-2 rounded-xl bg-card/90 px-4 py-3">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Location"
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>
              <div className="flex flex-1 items-center gap-2 rounded-xl bg-card/90 px-4 py-3">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Select date"
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>
              <Button variant="hero" size="lg" className="rounded-xl">
                Search
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-12 flex flex-wrap gap-8"
        >
          {[
            { label: "Expert Doctors", value: "200+" },
            { label: "Departments", value: "35+" },
            { label: "Patient Rating", value: "4.9★" },
            { label: "Years of Care", value: "25+" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-bold text-primary-foreground">{stat.value}</p>
              <p className="text-sm text-primary-foreground/60">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
