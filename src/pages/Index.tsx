import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DepartmentCard from "@/components/DepartmentCard";
import DoctorCard from "@/components/DoctorCard";
import ReviewCard from "@/components/ReviewCard";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { departments, doctors, reviews } from "@/data/mockData";
import { Heart, Brain, Bone, Baby, Sparkles, Eye, Ribbon, SmilePlus, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import doctor1 from "@/assets/doctor-1.jpg";
import doctor2 from "@/assets/doctor-2.jpg";
import doctor3 from "@/assets/doctor-3.jpg";
import doctor4 from "@/assets/doctor-4.jpg";
import doctor5 from "@/assets/doctor-5.jpg";
import doctor6 from "@/assets/doctor-6.jpg";

const doctorImages = [doctor1, doctor2, doctor3, doctor4, doctor5, doctor6];
const deptIcons = [Heart, Brain, Bone, Baby, Sparkles, Eye, Ribbon, SmilePlus];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />

      {/* Departments */}
      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <div className="mb-12 text-center">
          <span className="mb-2 inline-block text-sm font-medium text-primary">Our Specialties</span>
          <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">Departments</h2>
          <p className="mt-3 text-muted-foreground">Comprehensive care across all medical specialties</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {departments.map((dept, i) => (
            <DepartmentCard key={dept.title} icon={deptIcons[i]} index={i} {...dept} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/departments">
            <Button variant="outline" className="gap-2">
              View All Departments <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Top Doctors */}
      <section className="bg-secondary/50 py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-12 text-center">
            <span className="mb-2 inline-block text-sm font-medium text-primary">Meet Our Experts</span>
            <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">Top Doctors</h2>
            <p className="mt-3 text-muted-foreground">Experienced specialists dedicated to your health</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.slice(0, 3).map((doc, i) => (
              <DoctorCard key={doc.name} {...doc} image={doctorImages[i]} index={i} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/doctors">
              <Button variant="outline" className="gap-2">
                View All Doctors <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <div className="mb-12 text-center">
          <span className="mb-2 inline-block text-sm font-medium text-primary">Patient Experiences</span>
          <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">What Patients Say</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.slice(0, 3).map((rev, i) => (
            <ReviewCard key={rev.name} {...rev} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-hero py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl px-4 text-center"
        >
          <h2 className="mb-4 font-heading text-3xl font-bold text-primary-foreground md:text-4xl">
            Ready to Take Care of Your Health?
          </h2>
          <p className="mb-8 text-primary-foreground/80">
            Book an appointment with our top specialists today. Your well-being is just a click away.
          </p>
          <Button size="lg" className="rounded-xl bg-card text-foreground hover:bg-card/90 font-semibold">
            Book Your Appointment Now
          </Button>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
