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
import { ExpCard } from "@/components/ExpCard";
import { ToolsCard } from "@/components/ToolsCard";

/**
 * Constants
 */
import { education, tools } from "@/constants";




export const Resume = () => {
  return (
    <motion.section
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3}}
    variants={staggerContainer(0)}
    className='mt-30 scroll-mt-10'
    id='resume'
    >
        <SectionHeader 
            subtitle="Resume"
            title="Educational and Practical experience" 
            />

            <motion.p 
                variants={fadeUp}
                className="mt-4 text-neutral-300">
                    With a background in Informatics Engineering and hands-on experience across 
                    data analysis, visualization, and front-end development, 
                    I’ve delivered projects ranging from interactive dashboards to end-to-end 
                    machine learning pipelines. Each project has sharpened my ability to convert messy,
                     high-dimensional data into clean, user-friendly interfaces and insight-driven 
                     decisions—so teams can act faster and with more confidence.
            </motion.p>

            <div className="grid gap-x-10 my-16 md:grid-cols-2">
                <motion.div 
                    variants={fadeUp}
                    className="mb-16 md:mb-0"
                >
                    <h2 className="text-3xl font-semibold mb-8">
                        Education
                    </h2>

                    <div className="space-y-8 border-l border-neutral-700 pl-6">
                        {education.map((item, i) => (
                            <ExpCard 
                                key={i}
                                item={item}  />
                        ))}
                    </div>
                </motion.div>

            </div>

            <div className="my-16">
                <motion.h2 
                    variants={fadeUp}
                    className="text-3xl font-semibold mb-8 capitalize"
                >
                    Working Tools
                </motion.h2>

                <motion.div
                    initial="hidden"
                    whileInView='visible'
                    viewport={{ once:true, amount: 0.3}}
                    variants={staggerContainer(0.5)}
                    className="grid grid-cols-2 gap-5 sm:grid-cols-4 md:grid-cols-5"
                    >
                        {tools.map((tool, i) => (
                            <ToolsCard
                                key={i}
                                tool={tool}
                            />
                        ))}
                </motion.div>
            </div>
    </motion.section>
  )
}