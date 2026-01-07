import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { Leaf, Award, ShieldCheck } from 'lucide-react';

const About = () => {
    return (
        <SectionWrapper id="about" className="bg-white">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="heading-medium">The Meaning of ADIOR</h2>
                <p className="text-gray-600 text-lg">
                    <b>ADIOR</b> simply means <b>"Add In Your Bites"</b>.
                    Born from a passion for healthy living, our mission is to ensure that whatever you add to your bites
                    adds value to your life. We bring you the finest quality Makhana that is natural, pure, and wholesome.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {[
                    { icon: Leaf, title: "Natural Sourcing", desc: "Harvested from the pristine wetlands of Bihar, ensuring authenticity." },
                    { icon: ShieldCheck, title: "Quality Assurance", desc: "Triple-screened for size, crunch, and purity before packing." },
                    { icon: Award, title: "Premium Grade", desc: "Only the biggest, fluffiest, and whitest fox nuts make the cut." }
                ].map((item, idx) => (
                    <motion.div
                        key={idx}
                        whileHover={{ y: -5 }}
                        className="p-8 rounded-2xl bg-cream border border-stone-100 hover:shadow-xl transition-all text-center group"
                    >
                        <div className="w-16 h-16 mx-auto mb-6 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                            <item.icon className="w-8 h-8 text-earthy-brown" />
                        </div>
                        <h3 className="text-xl font-bold text-earthy-brown mb-3">{item.title}</h3>
                        <p className="text-gray-500">{item.desc}</p>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default About;
