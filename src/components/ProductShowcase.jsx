import React, { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import Button from "./Button";
import productImg from "../assets/product-pack.png";

const ProductShowcase = () => {
  const [showNutrition, setShowNutrition] = useState(false);

  return (
    <SectionWrapper
      id="product"
      className="bg-soft-green/30 relative overflow-hidden"
    >
      {/* Background Patterns */}
      <div
        className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#5D4037 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-2 lg:order-1"
        >
          <h2 className="heading-medium mb-2">Premium Raw Makhana</h2>
          <div className="flex items-center gap-2 mb-6">
            <span className="bg-saffron px-3 py-1 rounded-full text-xs font-bold text-earthy-brown uppercase tracking-wide">
              Bestseller
            </span>
            <span className="text-green-600 text-sm font-semibold">
              In Stock
            </span>
          </div>

          <p className="text-gray-700 text-lg mb-8 leading-relaxed">
            Our signature product. 100% natural, unroasted, and
            preservative-free fox nuts. Perfect for roasting at home with your
            favorite spices or adding to curries and desserts. Each bite is a
            promise of purity and health.
          </p>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 mb-8">
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => setShowNutrition(!showNutrition)}
            >
              <h3 className="font-bold text-earthy-brown text-lg">
                Nutrition Highlights
              </h3>
              <span className="text-2xl text-saffron">
                {showNutrition ? "-" : "+"}
              </span>
            </div>

            {showNutrition && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-600"
              >
                <div className="flex justify-between border-b border-dashed border-gray-200 pb-1">
                  <span>Protein</span> <span>9.7g</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-gray-200 pb-1">
                  <span>Fiber</span> <span>14.5g</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-gray-200 pb-1">
                  <span>Calories</span> <span>347 kcal</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-gray-200 pb-1">
                  <span>Fat</span> <span>0.1g</span>
                </div>
              </motion.div>
            )}
          </div>

          <Button className="w-full md:w-auto shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all">
            Order Now
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          className="order-1 lg:order-2 flex justify-center"
        >
          <div className="relative group w-full max-w-xl">
            {/* Soft Glow */}
            <div className="absolute -inset-4 bg-saffron/20 blur-3xl rounded-3xl opacity-30 group-hover:opacity-50 transition duration-500"></div>

            <img
              src={productImg}
              alt="Premium Raw Makhana"
              className="
            relative
            w-full
            h-auto
            rounded-3xl
            shadow-2xl
            object-cover
            transition-all
            duration-500
            group-hover:scale-105
        "
            />
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default ProductShowcase;
