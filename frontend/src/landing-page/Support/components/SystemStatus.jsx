import React from "react";

const services = [
  "Website",
  "Account Services",
  "Paper Trading",
  "Portfolio",
  "AI Assistant",
];

const SystemStatus = () => {
  return (
    <section className="px-6 py-16">

      <div className="max-w-4xl mx-auto">

        <div className="bg-[#101620] border border-white/5 rounded-2xl p-6 md:p-8">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

            <div>

              <p className="text-[#00d09c] text-sm font-medium mb-2">
                SYSTEM STATUS
              </p>

              <h2 className="text-2xl font-bold">
                Everything is operational
              </h2>

            </div>

            <div className="flex items-center gap-2 text-sm text-[#00d09c]">
              <span className="w-2 h-2 rounded-full bg-[#00d09c]" />
              All systems operational
            </div>

          </div>

          <div className="grid sm:grid-cols-2 gap-3">

            {services.map((service) => (
              <div
                key={service}
                className="flex items-center justify-between px-4 py-4 rounded-lg bg-[#080b11]"
              >

                <span className="text-sm text-[#a1a9b8]">
                  {service}
                </span>

                <span className="text-xs text-[#00d09c] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#00d09c]" />
                  Operational
                </span>

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default SystemStatus;