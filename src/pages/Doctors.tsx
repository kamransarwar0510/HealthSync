import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DoctorCard from "@/components/DoctorCard";
import { doctors } from "@/data/mockData";
import doctor1 from "@/assets/doctor-1.jpg";
import doctor2 from "@/assets/doctor-2.jpg";
import doctor3 from "@/assets/doctor-3.jpg";
import doctor4 from "@/assets/doctor-4.jpg";
import doctor5 from "@/assets/doctor-5.jpg";
import doctor6 from "@/assets/doctor-6.jpg";

const doctorImages = [doctor1, doctor2, doctor3, doctor4, doctor5, doctor6];

const Doctors = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="mb-12">
          <h1 className="font-heading text-4xl font-bold text-foreground">Our Doctors</h1>
          <p className="mt-2 text-muted-foreground">Find the right specialist for your healthcare needs</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doc, i) => (
            <DoctorCard key={doc.name} {...doc} image={doctorImages[i]} index={i} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Doctors;
