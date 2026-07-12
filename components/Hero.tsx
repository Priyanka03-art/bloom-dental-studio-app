import Image from "next/image";
export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-white to-blue-50 min-h-[90vh] flex items-center">

      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}

        <div>

          <span className="inline-block bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-medium">
            Premium Orthodontic & Dental Care
          </span>

          <h1 className="mt-8 text-6xl font-extrabold leading-tight text-[#2F4EA2]">
            Where Every Smile
            <br />
            Blooms with Confidence
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-8">

            Bloom Dental Studio provides advanced orthodontic and dental
            treatments with personalized care for children, teens, and adults.

          </p>

          <div className="mt-10 flex gap-5">

            <button className="bg-[#2F4EA2] hover:bg-blue-900 text-white px-8 py-4 rounded-full font-semibold transition">

              Book Consultation

            </button>

            <button className="border-2 border-[#2F4EA2] text-[#2F4EA2] px-8 py-4 rounded-full font-semibold hover:bg-[#2F4EA2] hover:text-white transition">

              Call Now

            </button>

          </div>

          <div className="grid grid-cols-3 gap-6 mt-14">

            <div>
              <h2 className="text-3xl font-bold text-[#2F4EA2]">
                12+
              </h2>

              <p className="text-gray-500">
                Years Experience
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#2F4EA2]">
                15+
              </h2>

              <p className="text-gray-500">
                Treatments
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#2F4EA2]">
                100%
              </h2>

              <p className="text-gray-500">
                Personalized Care
              </p>
            </div>

          </div>

        </div>

        {/* Right */}

<div className="flex justify-center">

  <div className="relative">

    <Image
  src="/images/hero.jpg"
  alt="Bloom Dental Studio"
  width={550}
  height={650}
  className="w-[500px] h-[600px] rounded-[40px] shadow-2xl object-cover"
/>

    <div className="absolute bottom-6 left-6 bg-white rounded-2xl shadow-xl px-6 py-4">

      <h3 className="text-[#2F4EA2] text-xl font-bold">
        12+ Years Experience
      </h3>

      <p className="text-gray-600">
        Specialist in Braces & Clear Aligners
      </p>

    </div>

    </div>

</div>

</div>

</section>
  );
}