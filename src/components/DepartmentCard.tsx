import { motion } from "framer-motion";
import { LucideIcon, ArrowUpRight } from "lucide-react";

interface DepartmentCardProps {
  icon: LucideIcon;
  title: string;
  doctorCount: number;
  description: string;
  index: number;
  accentColor: string;
}

const DepartmentCard = ({ icon: Icon, title, doctorCount, description, index, accentColor }: DepartmentCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07, type: "spring", stiffness: 120 }}
      whileHover={{ y: -8 }}
      className="group relative cursor-pointer overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-shadow hover:shadow-elevated"
    >
      {/* Colored accent bar at top */}
      <div className={`h-1.5 w-full ${accentColor}`} />

      <div className="p-6">
        {/* Icon with floating ring */}
        <div className="relative mb-5">
          <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${accentColor} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
            <Icon className="h-7 w-7 text-primary-foreground" />
          </div>
          <motion.div
            className={`absolute -right-1 -top-1 h-5 w-5 rounded-full ${accentColor} opacity-30`}
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
          />
        </div>

        {/* Title & description */}
        <h3 className="mb-2 font-heading text-xl font-bold text-card-foreground">{title}</h3>
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{description}</p>

        {/* Bottom row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {Array.from({ length: Math.min(3, Math.ceil(doctorCount / 6)) }).map((_, i) => (
                <div
                  key={i}
                  className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-card text-[10px] font-bold text-primary-foreground ${accentColor}`}
                >
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <span className="text-xs font-semibold text-muted-foreground">
              {doctorCount} Doctors
            </span>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-secondary text-muted-foreground transition-all group-hover:gradient-primary group-hover:text-primary-foreground group-hover:border-transparent group-hover:shadow-glow">
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DepartmentCard;
