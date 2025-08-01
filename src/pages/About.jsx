import { Link } from "react-router-dom";

function About() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-12">
      <div className="max-w-3xl text-center space-y-6">
        <h1 className="text-4xl font-bold">About Us</h1>
        <p className="text-lg text-gray-300">
          Welcome to{" "}
          <Link
            to="/"
            className="text-blue-500 font-semibold hover:text-white transition duration-200"
          >
            Arabitk
          </Link>{" "}
          — your trusted platform for discovering and purchasing new and used cars from top brands.
        </p>
        <p className="text-gray-400">
          Our mission is to make the car buying process simple, fast, and secure. We provide you with the best deals and detailed information for each car to help you make confident decisions.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 text-left text-gray-300 pt-4">
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">💡 Why Choose Us?</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Simple and user-friendly interface</li>
              <li>High-quality images and detailed car specifications</li>
              <li>Competitive prices</li>
              <li>Reliable customer support</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">🎯 Our Mission</h3>
            <p>
              We believe everyone deserves to own their dream car. Our goal is to help you find it quickly and easily.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
