/**
 * @copyright 2025 Bryan Fidello
 * @license Apache-2.0
 */

/**
 * Node Modules
 */
import { motion } from "motion/react";

/**
 * Custom modules
 */
import { fadeUp, staggerContainer } from "@/lib/animations";

/**
 * Components
 */
import { SectionHeader } from "@/components/SectionHeader";
import { Mail, Phone } from "lucide-react";

export const Contact = () => {
  return (
    <motion.section
      id="contact"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerContainer(0)}
      className="py-20"
    >
      <SectionHeader 
        subtitle="Contact" 
        title="Get in touch" 
      />

      <motion.div
        variants={fadeUp}
        className="mt-10 space-y-5 text-lg"
      >
        <div className="flex items-center gap-3">
          <Phone size={20} className="text-primary" />
          <span className="font-medium">+62 859 7391 3192</span>
        </div>

        <div className="flex items-center gap-3">
          <Mail size={20} className="text-primary" />
          <span className="font-medium">bryan.fidello27@gmail.com</span>
        </div>
      </motion.div>
    </motion.section>
  );
};
