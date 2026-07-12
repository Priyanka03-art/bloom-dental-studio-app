export default function Treatments() {
  const treatments = [
    "Clear Aligners",
    "Metal Braces",
    "Ceramic Braces",
    "Dental Implants",
    "Root Canal",
    "Teeth Whitening",
    "Pediatric Dentistry",
    "Dental Crowns & Veneers",
  ];

  return (
    <section className="py-24 bg-[#F8FBFF]">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold text-[#2F4EA2]">
            Our Treatments
          </h2>

          <p className="text-gray-600 mt-5 text-lg">
            Comprehensive dental care for every smile.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {treatments.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 p-8 text-center"
            >

              <div className="text-5xl mb-5">🦷</div>

              <h3 className="text-2xl font-semibold text-[#2F4EA2]">
                {item}
              </h3>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}