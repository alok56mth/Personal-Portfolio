import React from "react";
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="about-me" />

        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex-1 font-mono text-gray-300 leading-relaxed"
          >
            <p className="mb-6">
              Hello! I'm <span className="text-neon font-bold">Alok Kumar</span>, a Software Engineer and B.Tech graduate in Computer Science & Engineering (2021–2025) from Gurukul Kangri University, Haridwar. I graduated with a <span className="text-neon">CGPA of 8.6</span> and a deep commitment to engineering clean, scalable digital products.
            </p>

            <p className="mb-6">
              Currently, I am a <span className="text-white font-bold">Software Developer Trainee</span> at Alstonair Technologies Pvt. Ltd., Bengaluru. My daily work involves architecting responsive web applications using <span className="text-neon">React.js, Next.js, and TypeScript</span>, while building robust backend services with <span className="text-neon">Node.js and Express.js</span>. I have hands-on experience with MongoDB, MySQL, and modern security implementations like OAuth (Firebase).
            </p>

            <p className="mb-6">
              I view development as architecting complete products—not just writing code. Beyond professional work, I am an avid problem-solver with <span className="text-neon font-bold">250+ DSA problems</span> solved across various platforms, sharpening my analytical and backend architecture skills.
            </p>

            <p className="mb-8">
              Through hands-on builds and continuous learning, I ensure every system I create is functional, scalable, and performance-ready, combining intuitive user experiences with strong engineering principles.
            </p>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex-1 flex justify-center md:justify-end"
          >
            <div className="relative w-full max-w-md aspect-square">
              {/* Decoration Border */}
              <div className="absolute inset-0 border-2 border-neon translate-x-4 translate-y-4 rounded-sm z-0"></div>

              {/* Image */}
              <img
                src="/asset3.png"
                alt="Workspace"
                className="relative z-10 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 rounded-sm"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
