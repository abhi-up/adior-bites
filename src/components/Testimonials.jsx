import React from 'react';
import SectionWrapper from './SectionWrapper';
import { TESTIMONIALS } from '../constants';
import { Star } from 'lucide-react';

const Testimonials = () => {
    return (
        <SectionWrapper id="testimonials" className="bg-white">
            <h2 className="heading-medium text-center mb-16">Customer Love</h2>
            <div className="grid md:grid-cols-3 gap-8">
                {TESTIMONIALS.map((t, idx) => (
                    <div key={idx} className="bg-cream p-8 rounded-2xl relative">
                        <div className="flex text-saffron mb-4">
                            {[...Array(t.rating)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
                        </div>
                        <p className="text-gray-700 italic mb-6">"{t.content}"</p>
                        <div>
                            <h4 className="font-bold text-earthy-brown">{t.name}</h4>
                            <span className="text-xs text-gray-500 uppercase tracking-wide">{t.role}</span>
                        </div>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Testimonials;
