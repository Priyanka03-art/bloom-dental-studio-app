export default function WhyChoose() {
  const features = [
    {
      title: "12+ Years of Experience",
      description: "Expert orthodontic care with years of trusted experience.",
      icon: "⭐",
    },
    {
      title: "Advanced Technology",
      description: "Modern diagnostics, digital scans, and precise treatments.",
      icon: "🦷",
    },
    {
      title: "Personalized Care",
      description: "Every treatment plan is tailored to your unique smile.",
      icon: "💙",
    },
    {
      title: "Comfort & Hygiene",
      description: "Strict sterilization protocols in a relaxing environment.",
      icon: "🛡️",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#2F4EA2]">
            Why Choose Bloom Dental Studio?
          </h2>

          <p className="text-gray-600 mt-5 text-lg max-w-2xl mx-auto">
            Combining advanced technology with compassionate care to create
            confident and healthy smiles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="bg-blue-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-5xl mb-6">{item.icon}</div>

              <h3 className="text-2xl font-bold text-[#2F4EA2] mb-4">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}