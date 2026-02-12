import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface ReviewCardProps {
  name: string;
  rating: number;
  date: string;
  text: string;
  doctor: string;
  index: number;
}

const ReviewCard = ({ name, rating, date, text, doctor, index }: ReviewCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="rounded-2xl border border-border bg-card p-6 shadow-card"
    >
      <Quote className="mb-4 h-8 w-8 text-primary/20" />
      <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{text}</p>
      <div className="flex items-center gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < rating ? "fill-warning text-warning" : "text-border"}`}
          />
        ))}
      </div>
      <div>
        <p className="text-sm font-semibold text-card-foreground">{name}</p>
        <p className="text-xs text-muted-foreground">
          Patient of {doctor} · {date}
        </p>
      </div>
    </motion.div>
  );
};

export default ReviewCard;
