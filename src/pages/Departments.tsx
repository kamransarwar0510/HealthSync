import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DepartmentCard from "@/components/DepartmentCard";
import { departments } from "@/data/mockData";
import { Heart, Brain, Bone, Baby, Sparkles, Eye, Ribbon, SmilePlus } from "lucide-react";

const deptIcons = [Heart, Brain, Bone, Baby, Sparkles, Eye, Ribbon, SmilePlus];

const Departments = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="mb-12">
          <h1 className="font-heading text-4xl font-bold text-foreground">All Departments</h1>
          <p className="mt-2 text-muted-foreground">Browse our comprehensive range of medical specialties</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {departments.map((dept, i) => (
            <DepartmentCard key={dept.title} icon={deptIcons[i]} index={i} {...dept} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Departments;
