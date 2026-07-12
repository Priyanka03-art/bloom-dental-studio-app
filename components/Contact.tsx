export default function Contact() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#2F4EA2]">
            Visit Bloom Dental Studio
          </h2>

          <p className="text-gray-600 mt-4">
            We'd love to welcome you to our clinic.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          <div className="bg-[#F8FBFF] rounded-3xl p-10 shadow-lg">

            <h3 className="text-3xl font-bold text-[#2F4EA2] mb-8">
              Contact Information
            </h3>

            <div className="space-y-6 text-gray-700">

              <p>
                📍 Shop No. 05, Atulya Horizon,
                Pandit Jawaharlal Nehru Road,
                Mulund West,
                Mumbai – 400080
              </p>

              <p>
                📞 7738572102
              </p>

              <p>
                💬 WhatsApp: 7738572102
              </p>

              <p>
                📧 bloomdentalstudio14@gmail.com
              </p>

              <div>
  <p className="font-semibold text-[#2F4EA2]">🕒 Clinic Timings</p>
  <p>Monday – Saturday</p>
  <p>Morning: 10:00 AM – 2:00 PM</p>
  <p>Evening: 5:00 PM – 9:00 PM</p>
</div>

            </div>

          </div>

          <div className="bg-gray-100 rounded-3xl h-[450px] flex items-center justify-center">

            <div className="text-center">

              <h3 className="text-2xl font-bold text-[#2F4EA2]">
                Google Map
              </h3>

              <p className="text-gray-500 mt-3">
                We'll embed your clinic map here.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}