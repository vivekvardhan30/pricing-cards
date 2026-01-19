import { motion } from "framer-motion";
import { useRef } from "react";
import html2canvas from "html2canvas";

const weddingPackages = [
  {
    name: "Basic",
    price: "₹11,999",
    color: "from-gray-700/30 to-black/30",
    features: [
      "📍 1 Full Event Coverage",
      "🎬 5 Reels",
      "📱 Shot on iPhone",
      "📸 15 Edited Photos",
    ],
  },
  {
    name: "Silver",
    price: "₹29,999",
    color: "from-blue-600/30 to-black/30",
    features: [
      "📍 3 Event Coverages",
      "🎬 15 Reels",
      "📱 Shot on iPhone",
      "📸 25 Edited Photos",
      "✨ Conceptual Reels",
    ],
  },
  {
    name: "Gold",
    price: "₹49,999",
    color: "from-yellow-500/30 to-black/30",
    features: [
      "📍 6 Event Coverages",
      "🎬 20 Reels",
      "📸 50 Edited Photos",
      "✨ Conceptual Reels",
      "📱 Shot on iPhone",
    ],
  },
  {
    name: "Platinum",
    price: "₹89,999",
    highlight: true,
    color: "from-red-600/30 to-pink-600/20",
    features: [
      "📍 Whole Event Coverages",
      "🎬 25 Reels",
      "📸 100 Photos",
      "✨ Conceptual Reels",
      "📱 Shot on iPhone",
      "📲 Daily Stories & Posts",
      "🎞️ Highlights + Reel Posts",
      "📅 Instagram Handling for 15 Days",
    ],
  },
];

function WeddingPackages() {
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

    // 🔥 Force RED–BLACK gradient (no opacity)
    element.style.backgroundImage =
      "linear-gradient(135deg, #7f1d1d 0%, #000000 70%)";
    element.style.backgroundColor = "#000000";
    element.style.filter = "none";

    const canvas = await html2canvas(element, {
      scale: 4,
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
      id="weddingpackages"
      className="py-24 px-6"
      style={{
        background:
          "radial-gradient(circle at top, #1a0508 0%, #0b0b0f 65%, #000000 100%)",
      }}
    >
      {/* Heading */}
      <div className="text-center max-w-4xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Wedding Instagram{" "}
          <span className="text-red-500">Handling Packages</span>
        </h2>
        <p className="mt-4 text-gray-400 text-sm md:text-base">
          We manage your wedding content professionally — from reels and photos
          to daily Instagram updates.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {weddingPackages.map((pkg, index) => (
          <motion.div
            key={index}
            ref={(el) => (cardRefs.current[index] = el)}
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ duration: 0.3 }}
            className={`
              relative rounded-3xl p-8
              bg-gradient-to-br ${pkg.color}
              border ${pkg.highlight ? "border-red-500/60" : "border-white/10"}
              shadow-lg shadow-black/40
              hover:shadow-[0_30px_70px_rgba(220,38,38,0.35)]
              transition-all duration-300
              text-white antialiased
            `}
          >
            {/* Badge */}
            {pkg.highlight && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs px-4 py-1 rounded-full shadow-md">
                💍 Complete Wedding Package
              </span>
            )}

            {/* Title */}
            <h3 className="text-xl font-semibold text-center mb-2">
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

            {/* Enquire Now (visible in download) */}
            <a
              href="#enquiry"
              className={`block h-11 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300
                ${
                  pkg.highlight
                    ? "bg-red-600 hover:bg-red-700"
                    : "border border-white/30 hover:bg-white/10"
                }`}
            >
              Enquire Now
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

export default WeddingPackages;
