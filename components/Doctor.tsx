export default function Doctor() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">

        {/* Doctor Image Placeholder */}

        <div className="bg-[#F8FBFF] rounded-[40px] shadow-xl h-[500px] flex items-center justify-center">

          <div className="text-center">

            <div className="text-8xl">👩‍⚕️</div>

            <h3 className="mt-6 text-2xl font-bold text-[#2F4EA2]">
              Doctor Photo
            </h3>

            <p className="text-gray-500 mt-2">
              Professional photo coming soon
            </p>

          </div>

        </div>

        {/* Doctor Details */}

        <div>

          <span className="bg-blue-100 text-[#2F4EA2] px-4 py-2 rounded-full font-medium">
            Meet Your Orthodontist
          </span>

          <h2 className="mt-6 text-5xl font-bold text-[#2F4EA2]">
            Dr. Bhavitha Arackal
          </h2>

          <p className="mt-4 text-xl text-gray-600">
            BDS | Orthodontist
          </p>

          <p className="mt-6 text-gray-600 leading-8">
            With over 12 years of experience, Dr. Bhavitha Arackal specializes in
            braces, clear aligners, and personalized orthodontic treatments.
            Her goal is to help every patient achieve a healthy, confident smile
            using modern techniques and compassionate care.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-10">

            <div className="bg-blue-50 rounded-2xl p-6">
              <h3 className="text-3xl font-bold text-[#2F4EA2]">
                12+
              </h3>
              <p className="text-gray-600">
                Years Experience
              </p>
            </div>

            <div className="bg-blue-50 rounded-2xl p-6">
              <h3 className="text-3xl font-bold text-[#2F4EA2]">
                Braces
              </h3>
              <p className="text-gray-600">
                & Clear Aligners
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}