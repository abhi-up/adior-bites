import React from 'react';
import SectionWrapper from './SectionWrapper';

const WhyChoose = () => {
    return (
        <SectionWrapper className="bg-soft-green/20">
            <div className="text-center mb-12">
                <h2 className="heading-medium">Why Add ADIOR to Your Bites?</h2>
                <p className="text-gray-600 mt-2">See what makes our bites better than the rest.</p>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse bg-white rounded-2xl overflow-hidden shadow-sm">
                    <thead>
                        <tr className="bg-earthy-brown text-white">
                            <th className="p-4 md:p-6 text-lg">Feature</th>
                            <th className="p-4 md:p-6 text-lg bg-saffron text-earthy-brown font-bold">ADIOR Bites</th>
                            <th className="p-4 md:p-6 text-lg text-white/70">Regular Brands</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-700">
                        {[
                            { feature: "Sourcing", us: "Direct Farm Source", them: "Unknown Origins" },
                            { feature: "Quality Check", us: "Triple Screened", them: "Random Mix" },
                            { feature: "Packaging", us: "Moisture-Lock Seal", them: "Standard Plastic" },
                            { feature: "Preservatives", us: "Zero", them: "Often Added" },
                        ].map((row, idx) => (
                            <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                                <td className="p-4 md:p-6 font-medium">{row.feature}</td>
                                <td className="p-4 md:p-6 font-bold text-earthy-brown bg-saffron/10">✅ {row.us}</td>
                                <td className="p-4 md:p-6 text-gray-400 opacity-70">❌ {row.them}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </SectionWrapper>
    );
};

export default WhyChoose;
