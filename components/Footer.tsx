export default function Footer() {
  return (
    <footer className="bg-[#1F2D5A] text-white py-10">
      <div className="max-w-7xl mx-auto px-8 text-center">

        <img
          src="/images/logo.png"
          className="w-20 mx-auto"
          alt="Bloom Dental Studio"
        />

        <h2 className="text-3xl font-bold mt-4">
          Bloom Dental Studio
        </h2>

        <p className="text-blue-200 mt-4">
          Creating Beautiful & Confident Smiles
        </p>

        <p className="text-gray-400 mt-8">
          © {new Date().getFullYear()} Bloom Dental Studio. All rights reserved.
        </p>

      </div>
    </footer>
  );
}