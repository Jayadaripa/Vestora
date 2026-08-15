import React from "react";
import { resources } from "../data/supportData";

const Resources = () => {
  return (
    <section className="px-6 py-16">

      <div className="max-w-6xl mx-auto">

        <div className="mb-8">

          <p className="text-[#00d09c] text-sm font-medium mb-2">
            LEARN MORE
          </p>

          <h2 className="text-3xl font-bold">
            Helpful resources
          </h2>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">

          {resources.map((resource) => (
            <div
              key={resource.title}
              className="p-6 rounded-2xl bg-[#101620] border border-white/5 hover:border-[#00d09c]/30 transition"
            >

              <div className="text-3xl mb-5">
                {resource.icon}
              </div>

              <h3 className="font-semibold mb-2">
                {resource.title}
              </h3>

              <p className="text-sm text-[#697386] leading-6">
                {resource.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Resources;