import React from "react";
import { motion } from "framer-motion";
import Button from "./Button";
import SectionWrapper from "./SectionWrapper";
import heroImg from "../assets/hero-makhana.png";
import fssaiLogo from "../assets/fssai-logo.png";
import customer1 from "../assets/customer-1.jpg";
import customer2 from "../assets/customer-2.jpg";
import customer3 from "../assets/customer-3.jpg";

const CUSTOMER_AVATARS = [
  { src: customer1, alt: "ADIOR Bites customer" },
  { src: customer2, alt: "ADIOR Bites customer" },
  { src: customer3, alt: "ADIOR Bites customer" },
];

const Hero = () => {
  return (
    <SectionWrapper
      id="home"
      className="min-h-screen flex items-center pt-24 bg-gradient-to-b from-cream to-white overflow-hidden relative"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 z-10"
        >
          <span className="text-saffron font-bold text-lg tracking-wider uppercase">
            Premium Raw Makhana
          </span>
          <h1 className="heading-large">
            ADIOR <span className="text-saffron">Bites</span> <br />
            <span className="text-3xl md:text-4xl text-gray-400 font-normal mt-2 block">
              "Add In Your <span className="text-green-600 italic">Bites</span>"
            </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-md leading-relaxed pt-4">
            That's what ADIOR stands for. We add nutrition, purity, and crunch
            to every bite. Experience the finest, guilt-free Fox Nuts directly
            from the farm.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#product">
              <Button variant="primary">Explore Makhana</Button>
            </a>
            <a href="#about">
              <Button variant="secondary">Why ADIOR Bites?</Button>
            </a>
          </div>

          <div className="flex items-center gap-4 pt-8">
            <div className="flex -space-x-3">
              {CUSTOMER_AVATARS.map((customer) => (
                <img
                  key={customer.src}
                  src={customer.src}
                  alt={customer.alt}
                  className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                />
              ))}
            </div>
            <div className="text-sm font-medium text-gray-500">
              Trusted by 1000+ happy customers
            </div>
          </div>
        </motion.div>

        {/* Image/Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 flex justify-center"
        >
          {/* Decorative Blob */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-soft-green/30 rounded-full blur-3xl -z-10" />

          <div className="relative w-80 h-80 md:w-96 md:h-96 bg-white rounded-full shadow-2xl flex items-center justify-center p-2 border-8 border-cream">
            <img
              src={heroImg}
              alt="Bowl of Premium Raw Makhana"
              className="w-full h-full object-cover rounded-full"
            />

            {/* Floating Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-4 -right-4 bg-white p-3 rounded-xl shadow-lg flex items-center gap-2"
            >
              <span className="text-2xl">🌿</span>
              <span className="font-bold text-xs text-earthy-brown">
                100% Natural
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, delay: 0.5 }}
              className="absolute -top-4 -left-4 bg-white p-3 rounded-xl shadow-lg flex items-center gap-2"
            >
              <img
                src={fssaiLogo}
                alt="FSSAI"
                className="w-8 h-8 object-contain"
              />
              <div className="text-xs text-earthy-brown">
                <span className="font-bold block">
                  <i>fssai</i> Licensed
                </span>
                <span className="text-gray-500">22726750000246</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-white p-3 rounded-xl shadow-lg flex items-center gap-2"
            >
              <span className="text-2xl">❤️</span>
              <span className="font-bold text-xs text-earthy-brown">
                Heart Healthy
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-saffron/10 -skew-x-12 translate-x-1/4 -z-0" />
    </SectionWrapper>
  );
};

export default Hero;
