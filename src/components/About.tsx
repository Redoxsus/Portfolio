/**
 * @copyright 2025 Bryan Fidello
 * @license Apache-2.0
 */

/**
 * Node Modules
 */
import { motion } from "motion/react";


/**
 * Custom Modules
 */
import { fadeUp, staggerContainer } from "@/lib/animations";

/**
 * Components
 */
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";

/**
 * Constants
 */




export const About = () => {
  return (
    <motion.section
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3}}
    variants={staggerContainer(0)}
    className='mt-30 scroll-mt-10'
    id='about'
    >
        <SectionHeader 
            subtitle="About"
            title="Translating complexity into intelligent simplicity" 
            />

            <motion.p 
                variants={fadeUp}
                className="mt-4 text-neutral-300"
            >
                I'm an Informatics Engineering student with a strong passion for data analysis and data-driven problem-solving. 
                I have a solid foundation in SQL, Microsoft Excel, Machine Learning, and Deep Learning, and I continuously sharpen these skills through personal projects, coursework, and self-directed learning.
            </motion.p>

            <motion.p 
                variants={fadeUp}
                className="mt-4 text-neutral-300"
            >
                I aim to bring meaningful contributions to any team by combining technical skills with analytical thinking. 
                I’m passionate about leveraging data to create clarity, drive improvements, and deliver measurable results.
            </motion.p>

            <motion.div
                variants={fadeUp}
                transition={{ delay: 0.2 }}
            >
                <Button asChild className="mt-5">
                    <a href="#contact">
                    Contact Me 
                    </a>
                </Button>
            </motion.div>
    </motion.section>
  )
}
