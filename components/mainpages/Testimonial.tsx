import Image from "next/image";

const testimonials = [
  {
    text:
      "DeepShield Has Become An Indispensable Layer In Our Identity Verification Stack. The Accuracy In Detecting Sophisticated Voice Clones Is Unmatched.",
    name: "Rohit Malhotra",
    role: "Digital Journalist",
    rating: 4,
  },
  {
    text:
      "I often receive edited or AI-generated clips in my DMs. This platform makes it easy to check authenticity and protect my credibility online.",
    name: "Ananya Verma",
    role: "Content Creator",
    rating: 5,
  },
  {
    text:
      "We Used It To Verify Media Shared During A Sensitive Campaign. The Accuracy And Clarity Of The Results Made Decision-Making Much Easier.",
    name: "Kunal Shah",
    role: "Startup Founder",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-black text-white px-6 sm:px-10 lg:px-24 py-16 lg:py-20">
      
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-12 lg:mb-16">
        Trusted by People{" "}
        <span className="text-white/60">Who Value</span>
        <br />
        Digital Truth
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="
              relative
              rounded-2xl
              border border-white/10
              bg-gradient-to-b from-white/5 to-white/[0.02]
              p-6 sm:p-7 lg:p-8
              backdrop-blur-md
            "
          >
            {/* Quote icon */}
            <Image
              src="/assets/logo/quote.png"
              width={48}
              height={48}
              alt="Quote"
              className="mb-4 w-10 h-10 lg:w-12 lg:h-12"
            />

            {/* Text */}
            <p className="text-white/80 text-sm sm:text-[15px] leading-relaxed mb-6 lg:mb-8">
              {t.text}
            </p>

            {/* Divider */}
            <div className="h-px w-full bg-white/10 mb-5 lg:mb-6" />

            {/* Footer */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-sm sm:text-base">
                  {t.name}
                </p>
                <p className="text-xs sm:text-sm text-white/60">
                  • {t.role}
                </p>
              </div>

              {/* Stars */}
              <div className="flex gap-1 shrink-0">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`text-sm ${
                      idx < t.rating
                        ? "text-yellow-400"
                        : "text-white/20"
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
