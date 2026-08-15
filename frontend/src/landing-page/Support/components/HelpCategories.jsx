import React from "react";
import { categories } from "../data/supportData";

const HelpCategories = ({ setSearch }) => {
  return (
    <section className="px-6 py-16">

      <div className="max-w-6xl mx-auto">

        <div className="mb-8">
          <p className="text-[#00d09c] text-sm font-medium mb-2">
            QUICK HELP
          </p>

          <h2 className="text-3xl font-bold">
            What do you need help with?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {categories.map((category) => (
            <button
              key={category.title}
              onClick={() => setSearch(category.title)}
              className="text-left p-6 rounded-2xl bg-[#101620] border border-white/5 hover:border-[#00d09c]/30 hover:-translate-y-1 transition duration-300"
            >

              <div className="w-12 h-12 rounded-xl bg-[#00d09c]/10 flex items-center justify-center text-2xl mb-5">
                {category.icon}
              </div>

              <h3 className="font-semibold text-lg mb-2">
                {category.title}
              </h3>

              <p className="text-sm text-[#697386] leading-6">
                {category.description}
              </p>

            </button>
          ))}

        </div>

      </div>

    </section>
  );
};

export default HelpCategories;