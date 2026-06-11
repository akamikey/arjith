import { motion } from "motion/react";
import { Cpu, Layout, Radio, Zap, Settings, ArrowRight } from "lucide-react";

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center">
            <Settings className="text-white w-6 h-6" />
          </div>
          <span className="font-sans font-bold text-xl tracking-tight text-slate-900">
            Arjit Automation Tek
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#courses" className="hover:text-slate-900 transition-colors">Courses</a>
          <a href="#video" className="hover:text-slate-900 transition-colors">Video Trailer</a>
          <a href="#about" className="hover:text-slate-900 transition-colors">About</a>
        </nav>
        <button className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all flex items-center gap-2">
          Contact Us <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl lg:text-6xl font-sans font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-6">
              Degree Alone Is <br />
              <span className="text-blue-600">Not Enough.</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              Bridge the gap between graduation and career. Master industrial automation skills with hands-on training on real hardware.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
                Explore Courses
              </button>
              <button className="bg-white border border-slate-200 text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all">
                Download Brochure
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-8 border-t border-slate-100 pt-8">
              <div>
                <div className="text-2xl font-bold text-slate-900">100%</div>
                <div className="text-sm text-slate-500">Practical Training</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">500+</div>
                <div className="text-sm text-slate-500">Students Trained</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">Real</div>
                <div className="text-sm text-slate-500">Industry Hardware</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl ring-1 ring-slate-200">
              <img
                src="/src/assets/images/hero_lab_1781192058185.jpg"
                alt="Industrial Automation Lab"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Zap className="text-green-600 w-6 h-6" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">Live Training</div>
                <div className="text-xs text-slate-500">Enrollment Open</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const CourseList = () => {
  const courses = [
    { id: "plc", title: "PLC Programming", icon: <Cpu className="w-6 h-6" />, desc: "Logic development for Allen Bradley, Siemens, and Delta PLCs." },
    { id: "hmi", title: "HMI Development", icon: <Layout className="w-6 h-6" />, desc: "Designing intuitive interfaces for industrial machinery monitoring." },
    { id: "scada", title: "SCADA Systems", icon: <Radio className="w-6 h-6" />, desc: "Supervisory control and data acquisition for large scale plants." },
    { id: "wiring", title: "Industrial Wiring", icon: <Zap className="w-6 h-6" />, desc: "Control panel design and systematic troubleshooting techniques." },
  ];

  return (
    <section id="courses" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-sans font-bold text-slate-900 mb-4">Master In-Demand Skills</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Our curriculum is designed by industry experts to ensure you are ready for the modern manufacturing floor from day one.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, idx) => (
            <motion.div
              key={course.id}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm transition-all hover:shadow-md"
            >
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                {course.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{course.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{course.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
