import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-start justify-center px-4 sm:px-8 md:px-16 lg:px-32 pt-24"
      style={{
        backgroundImage: 'url("/src/assets/background1.jpeg")', 
      }}
    >
      <div className="text-center">
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-white drop-shadow-lg max-w-3xl"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Welcome To Your Dream Cars
        </motion.h1>

        <motion.p
          className="mt-4 text-sm sm:text-base md:text-lg text-white drop-shadow-md max-w-xl"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Find your perfect car quickly and easily.
        </motion.p>

        <Link to="/brands">
  <motion.button
    className="mt-6 bg-gray-100 hover:bg-gray-200 text-black font-semibold py-2 px-6 rounded-xl shadow-lg transition duration-300"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.6, duration: 0.6 }}
    whileHover={{ scale: 1.2, transition: { duration: 0.2 } }}
    whileTap={{ scale: 0.90 }}
  >
    Explore Cars
  </motion.button>
</Link>
      </div>
    </div>
  );
}

export default Home;
