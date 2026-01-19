import { motion } from "framer-motion";
import { useRef } from "react";
import html2canvas from "html2canvas";

const packages = [
  {
    name: "Basic Package",
    price: "₹1,999",
    highlight: false,
    color: "from-gray-700/30 to-black/30",
    features: [
      "🎬 1 Professional Reel",
      "📱 Shot on Latest iPhone",
      "⏱️ 1 Hour Shooting Time",
      "✨ Professional Editing with Effects",
      "⚡ Same-Day Delivery",
      "📲 Social Media Optimized",
    ],
  },
  {
    name: "Standard Package",
    price: "₹4,999",
    highlight: true,
    color: "from-red-600/30 to-pink-600/20",
    features: [
      "🎬 3 Professional Reels",
      "📱 Shot on Latest iPhone",
      "⏱️ Up to 3 Hours Shooting",
      "✨ Advanced Editing & Transitions",
      "⚡ Priority Same-Day Delivery",
      "📲 Social Media Optimized",
      "🔥 Most Popular Choice",
    ],
  },
  {
    name: "Premium Package",
    price: "₹9,999",
    highlight: false,
    color: "from-purple-600/30 to-black/30",
    features: [
      "🎬 5 Professional Reels",
      "📸 Premium Camera + iPhone",
      "⏱️ Full Event Coverage",
      "✨ Cinematic Editing & Effects",
      "🚀 Instant Priority Delivery",
      "📲 Platform-Ready for All Social Media",
    ],
  },
];

function PackagesPricing() {
  const cardRefs = useRef([]);

  const downloadCard = async (index, name) => {
    const element = cardRefs.current[index];
    if (!element) return;

    // Hide only download button
    const downloadBtn = element.querySelector(".download-hide");
    if (downloadBtn) downloadBtn.style.display = "none";

    // Backup styles
    const originalBgImage = element.style.backgroundImage;
    const originalBgColor = element.style.backgroundColor;
    const originalFilter = element.style.filter;

    // 🔥 Force red–black gradient (NO opacity) for mobile clarity
    element.style.backgroundImage =
      "linear-gradient(135deg, #7f1d1d 0%, #000000 70%)";
    element.style.backgroundColor = "#000000";
    element.style.filter = "none";

    const canvas = await html2canvas(element, {
      scale: 4, // sharper text
      useCORS: true,
      backgroundColor: "#000000",
      letterRendering: true,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
    });

    // Restore styles
    element.style.backgroundImage = originalBgImage;
    element.style.backgroundColor = originalBgColor;
    element.style.filter = originalFilter;
    if (downloadBtn) downloadBtn.style.display = "block";

    // Download image
    const image = canvas.toDataURL("image/png", 1.0);
    const link = document.createElement("a");
    link.href = image;
    link.download = `${name.replace(/\s+/g, "_")}.png`;
    link.click();
  };

  return (
    <section
      id="pricing"
      className="py-24 px-6"
      style={{ background: "radial-gradient(circle at top, #1a0306, #000)" }}
    >
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Packages & <span className="text-red-500">Pricing</span>
        </h2>
        <p className="mt-4 text-gray-400 text-sm md:text-base">
          Flexible packages designed for weddings, creators, brands & events.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
        {packages.map((pkg, index) => (
          <motion.div
            key={index}
            ref={(el) => (cardRefs.current[index] = el)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -10, scale: 1.03 }}
            className={`
              relative rounded-3xl p-8
              bg-gradient-to-br ${pkg.color}
              border ${pkg.highlight ? "border-red-500/60" : "border-white/10"}
              shadow-lg shadow-black/40
              transition-all duration-300
              hover:shadow-[0_30px_70px_rgba(220,38,38,0.35)]
              text-white antialiased
            `}
          >
            {/* Badge */}
            {pkg.highlight && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs px-4 py-1 rounded-full shadow-md">
                ⭐ Most Popular
              </span>
            )}

            {/* Title */}
            <h3 className="text-xl font-semibold mb-2 text-center">
              {pkg.name}
            </h3>

            {/* Price */}
            <p className="text-3xl font-bold text-center mb-6">
              {pkg.price}
            </p>

            {/* Features */}
            <ul className="space-y-3 text-gray-300 text-sm mb-8">
              {pkg.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>

            {/* Book Button (visible in download) */}
            <a
              href="https://wa.me/919010781782"
              target="_blank"
              rel="noopener noreferrer"
              className={`block text-center h-11 rounded-full flex items-center justify-center font-medium text-sm transition-all duration-300
                ${
                  pkg.highlight
                    ? "bg-red-600 hover:bg-red-700"
                    : "border border-white/30 hover:bg-white/10"
                }`}
            >
              Book This Package
            </a>

            {/* Download Button (hidden in download) */}
            <button
              onClick={() => downloadCard(index, pkg.name)}
              className="download-hide mt-3 w-full h-10 rounded-full text-sm border border-white/30 hover:bg-white/10 transition"
            >
              Download Card
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default PackagesPricing;
