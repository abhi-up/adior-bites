import React from 'react';
import SectionWrapper from './SectionWrapper';
import { USAGE_STEPS } from '../constants';
import usageImg from '../assets/usage-makhana.png';

const Usage = () => {
    return (
        <SectionWrapper id="usage" className="bg-earthy-brown text-cream">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="heading-medium text-white mb-6">How to Enjoy</h2>
                    <div className="space-y-8">
                        {USAGE_STEPS.map((step, idx) => (
                            <div key={idx} className="flex gap-4">
                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-saffron text-earthy-brown font-bold flex items-center justify-center">
                                    {idx + 1}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-saffron mb-1">{step.title}</h3>
                                    <p className="text-stone-300">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl border-4 border-white/10 group">
                    <img src={usageImg} alt="Roasted Makhana Usage" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
                        <p className="text-lg font-medium text-white">Perfect for roasting, curries, or straight out of the bag!</p>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Usage;
