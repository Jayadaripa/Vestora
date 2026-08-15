import React, { useState } from "react";

const ContactSupport = () => {

  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "Trading",
    subject: "",
    message: "",
  });

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    setSubmitted(true);

  };

  return (
    <section className="px-6 py-20">

      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10">

        {/* Left */}

        <div>

          <p className="text-[#00d09c] text-sm font-medium mb-3">
            NEED MORE HELP?
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            Still stuck?
          </h2>

          <p className="text-[#8c95a5] leading-7 mb-8">
            If you couldn't find the answer you're looking for,
            send us a support request and we'll help you out.
          </p>

          <div className="space-y-4">

            <div className="p-5 rounded-xl bg-[#101620] border border-white/5">

              <div className="text-2xl mb-3">
                📧
              </div>

              <h3 className="font-semibold mb-1">
                Email Support
              </h3>

              <p className="text-sm text-[#697386]">
                support@vestora.demo
              </p>

            </div>

            <div className="p-5 rounded-xl bg-[#101620] border border-white/5">

              <div className="text-2xl mb-3">
                💬
              </div>

              <h3 className="font-semibold mb-1">
                AI Support
              </h3>

              <p className="text-sm text-[#697386]">
                Chat with Vestora AI using the assistant.
              </p>

            </div>

          </div>

        </div>

        {/* Form */}

        <div className="bg-[#101620] border border-white/5 rounded-2xl p-6 md:p-8">

          {submitted ? (

            <div className="min-h-[450px] flex flex-col items-center justify-center text-center">

              <div className="w-16 h-16 rounded-full bg-[#00d09c]/10 flex items-center justify-center text-3xl mb-5">
                ✓
              </div>

              <h3 className="text-2xl font-bold mb-3">
                Request submitted
              </h3>

              <p className="text-[#697386] mb-4">
                Your support request has been received.
              </p>

              <div className="px-4 py-2 rounded-lg bg-[#080b11] text-[#00d09c] text-sm">
                Ticket ID: #VST-{Math.floor(10000 + Math.random() * 90000)}
              </div>

            </div>

          ) : (

            <form onSubmit={handleSubmit}>

              <h3 className="text-xl font-bold mb-6">
                Submit a support ticket
              </h3>

              <div className="space-y-5">

                <div>

                  <label className="block text-sm text-[#a1a9b8] mb-2">
                    Name
                  </label>

                  <input
                    required
                    value={formData.name}
                    onChange={(e) =>
                      updateField("name", e.target.value)
                    }
                    className="w-full h-12 px-4 rounded-lg bg-[#080b11] border border-white/10 outline-none focus:border-[#00d09c]"
                  />

                </div>

                <div>

                  <label className="block text-sm text-[#a1a9b8] mb-2">
                    Email
                  </label>

                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      updateField("email", e.target.value)
                    }
                    className="w-full h-12 px-4 rounded-lg bg-[#080b11] border border-white/10 outline-none focus:border-[#00d09c]"
                  />

                </div>

                <div>

                  <label className="block text-sm text-[#a1a9b8] mb-2">
                    Category
                  </label>

                  <select
                    value={formData.category}
                    onChange={(e) =>
                      updateField("category", e.target.value)
                    }
                    className="w-full h-12 px-4 rounded-lg bg-[#080b11] border border-white/10 outline-none focus:border-[#00d09c]"
                  >
                    <option>Account</option>
                    <option>Trading</option>
                    <option>Portfolio</option>
                    <option>KYC</option>
                    <option>AI Features</option>
                    <option>Technical</option>
                    <option>Other</option>
                  </select>

                </div>

                <div>

                  <label className="block text-sm text-[#a1a9b8] mb-2">
                    Subject
                  </label>

                  <input
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      updateField("subject", e.target.value)
                    }
                    className="w-full h-12 px-4 rounded-lg bg-[#080b11] border border-white/10 outline-none focus:border-[#00d09c]"
                  />

                </div>

                <div>

                  <label className="block text-sm text-[#a1a9b8] mb-2">
                    Describe your issue
                  </label>

                  <textarea
                    required
                    rows="5"
                    value={formData.message}
                    onChange={(e) =>
                      updateField("message", e.target.value)
                    }
                    className="w-full px-4 py-3 rounded-lg bg-[#080b11] border border-white/10 outline-none focus:border-[#00d09c] resize-none"
                  />

                </div>

                <button
                  type="submit"
                  className="w-full h-12 rounded-lg bg-[#00d09c] text-[#06100d] font-bold hover:bg-[#00e6ad] transition"
                >
                  Submit Ticket →
                </button>

              </div>

            </form>

          )}

        </div>

      </div>

    </section>
  );
};

export default ContactSupport;