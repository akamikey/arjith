/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header, Hero, CourseList } from "./components/Sections";
import { VideoSection } from "./components/VideoSection";
import { Footer } from "./components/Footer";
import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <Header />
      <main>
        <Hero />
        <CourseList />
        <VideoSection />
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-blue-600 rounded-[3rem] p-12 lg:p-20 text-center text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full -mr-48 -mt-48"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 blur-[100px] rounded-full -ml-48 -mb-48"></div>
              
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 relative z-10">Ready to start your <br />automation career?</h2>
              <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto relative z-10">
                Join hundreds of successful graduates who are now working in top-tier manufacturing plants worldwide.
              </p>
              <div className="flex flex-wrap justify-center gap-6 relative z-10">
                <button className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all shadow-xl">
                  Enroll Now
                </button>
                <button className="bg-blue-700/50 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all">
                  Talk to Mentor
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
