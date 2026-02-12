import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star, Clock, MapPin } from "lucide-react";

interface DoctorCardProps {
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  experience: string;
  location: string;
  available: boolean;
  image: string;
  index: number;
}

const DoctorCard = ({ name, specialty, rating, reviews, experience, location, available, image, index }: DoctorCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all hover:shadow-elevated"
    >
      <div className="relative h-52 overflow-hidden">
        <img src={image} alt={name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        {available && (
          <span className="absolute right-3 top-3 rounded-full bg-success px-3 py-1 text-xs font-medium text-success-foreground">
            Available Today
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-heading text-lg font-semibold text-card-foreground">{name}</h3>
        <p className="mb-3 text-sm text-primary">{specialty}</p>
        <div className="mb-3 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-warning text-warning" />
            {rating} ({reviews})
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {experience}
          </span>
        </div>
        <div className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          {location}
        </div>
        <Button variant="hero" className="w-full" size="sm">
          Book Appointment
        </Button>
      </div>
    </motion.div>
  );
};

export default DoctorCard;
