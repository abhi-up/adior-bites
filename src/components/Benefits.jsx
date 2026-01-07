import React from 'react';
import SectionWrapper from './SectionWrapper';
import { BENEFITS } from '../constants';
import * as Icons from 'lucide-react';

const Benefits = () => {
    return (
        <SectionWrapper id="benefits" className="bg-white">
            <div className="text-center mb-16">
                <h2 className="heading-medium text-4xl">Why Eat Makhana?</h2>
                <p className="text-gray-600">Pure health in every bite.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {BENEFITS.map((benefit, idx) => {
                    const IconComponent = Icons[benefit.icon] || Icons.HelpCircle;
                    return (
                        <div
                            key={idx}
                            className="bg-cream p-6 rounded-2xl hover:bg-saffron/20 transition-colors duration-300"
                        >
                            <div className="w-12 h-12 bg-earthy-brown text-white rounded-lg flex items-center justify-center mb-4">
                                <IconComponent size={24} />
                            </div>
                            <h3 className="text-lg font-bold text-earthy-brown mb-2">{benefit.title}</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">{benefit.description}</p>
                        </div>
                    );
                })}
            </div>
        </SectionWrapper>
    );
};

export default Benefits;
