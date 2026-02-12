import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReviewCard from "@/components/ReviewCard";
import { reviews } from "@/data/mockData";

const Reviews = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="mb-12">
          <h1 className="font-heading text-4xl font-bold text-foreground">Patient Reviews</h1>
          <p className="mt-2 text-muted-foreground">Real experiences from our valued patients</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((rev, i) => (
            <ReviewCard key={rev.name} {...rev} index={i} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Reviews;
