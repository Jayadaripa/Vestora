import React, { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Active Day Trader",
    image: "https://i.pravatar.cc/100?img=47",
    review:
      "Verodha's charting tools are unmatched. I switched from my previous broker 2 years ago and never looked back.",
  },
  {
    name: "Rahul Mehta",
    role: "Long-term Investor",
    image: "https://i.pravatar.cc/100?img=12",
    review:
      "The zero brokerage on delivery trades has saved me a lot. The platform is incredibly intuitive and friendly.",
  },
  {
    name: "Ananya Reddy",
    role: "Mutual Fund Investor",
    image: "https://i.pravatar.cc/100?img=32",
    review:
      "SIP investments are so easy on Verodha. The Coin platform is intuitive and the experience is absolutely brilliant.",
  },
  {
    name: "Arjun Malhotra",
    role: "Equity Investor",
    image: "https://i.pravatar.cc/100?img=11",
    review:
      "The platform is clean, fast and easy to understand. I can track my investments without unnecessary complexity.",
  },
  {
    name: "Karan Singh",
    role: "Options Trader",
    image: "https://i.pravatar.cc/100?img=68",
    review:
      "Advanced charts and real-time market data make Verodha my preferred platform for tracking the market.",
  },
  {
    name: "Neha Kapoor",
    role: "Long-term Investor",
    image: "https://i.pravatar.cc/100?img=44",
    review:
      "Opening my account was simple and the overall experience has been smooth from day one.",
  },
  {
    name: "Rohan Gupta",
    role: "Day Trader",
    image: "https://i.pravatar.cc/100?img=13",
    review:
      "The execution speed and clean interface make it much easier to focus on the market.",
  },
  {
    name: "Sneha Verma",
    role: "Equity Investor",
    image: "https://i.pravatar.cc/100?img=25",
    review:
      "I love how everything is available in one place. Managing my portfolio has become much simpler.",
  },
  {
    name: "Vikram Rao",
    role: "Futures Trader",
    image: "https://i.pravatar.cc/100?img=15",
    review:
      "The combination of powerful tools and a simple interface makes Verodha stand out.",
  },
];

const Testimonials = () => {
  const [currentPage, setCurrentPage] = useState(0);

  const cardsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / cardsPerPage);

  // Automatic movement
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % totalPages);
    }, 4000);

    return () => clearInterval(interval);
  }, [totalPages]);

  const startIndex = currentPage * cardsPerPage;

  const visibleTestimonials = testimonials.slice(
    startIndex,
    startIndex + cardsPerPage
  );

  return (
    <section
      id="testimonials"
      className="w-full bg-[#0e1420] text-white py-24 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">

        {/* Heading */}
        <div className="text-center mb-14">

          <span className="inline-block px-3 py-1 rounded-full bg-[#00d09c]/10 border border-[#00d09c]/20 text-[#00d09c] text-xs font-semibold tracking-wide mb-5">
            USER FEEDBACK
          </span>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            What Our Traders Say
          </h2>

          <p className="text-[#8c95a5] mt-4 max-w-xl mx-auto">
            Thousands of traders trust Verodha for a simple,
            powerful and reliable investing experience.
          </p>

        </div>


        {/* Testimonial Cards */}
        <div
          key={currentPage}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5
                     animate-[testimonialSlide_0.7s_ease-in-out]"
        >

          {visibleTestimonials.map((testimonial, index) => (

            <div
              key={testimonial.name}
              className="group bg-[#101620] border border-white/5 rounded-2xl p-7
                         hover:border-[#00d09c]/30
                         hover:-translate-y-2
                         transition-all duration-300"
            >

              {/* Stars */}
              <div className="flex gap-1 text-[#00d09c] text-sm mb-6">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>


              {/* Review */}
              <p className="text-[#a0a8b8] text-sm leading-7 italic min-h-[105px]">
                "{testimonial.review}"
              </p>


              {/* Divider */}
              <div className="h-px bg-white/5 my-6"></div>


              {/* User */}
              <div className="flex items-center gap-4">

                {/* Profile Image */}
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover
                             border-2 border-[#00d09c]/20
                             group-hover:border-[#00d09c]/60
                             transition-all duration-300"
                />

                {/* User Details */}
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    {testimonial.name}
                  </h4>

                  <p className="text-xs text-[#687386] mt-1">
                    {testimonial.role}
                  </p>
                </div>

              </div>

            </div>

          ))}

        </div>


        {/* Pagination */}
        <div className="flex justify-center items-center gap-2 mt-10">

          {Array.from({ length: totalPages }).map((_, index) => (

            <button
              key={index}
              onClick={() => setCurrentPage(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentPage === index
                  ? "w-8 bg-[#00d09c]"
                  : "w-2 bg-[#536070] hover:bg-[#00d09c]/50"
              }`}
              aria-label={`Testimonial page ${index + 1}`}
            />

          ))}

        </div>

      </div>
    </section>
  );
};

export default Testimonials;