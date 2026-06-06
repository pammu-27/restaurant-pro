import { motion } from "framer-motion";

export default function Hero() {
  return (

    <section
      className="h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4')"
      }}
    >

      <div className="bg-black/50 p-10 rounded-xl text-center">

        <motion.h1
          initial={{opacity:0,y:-50}}
          animate={{opacity:1,y:0}}
          transition={{duration:1}}
          className="text-7xl text-white font-bold"
        >
          Fine Dining Experience
        </motion.h1>

        <p className="text-white mt-4 text-xl">
          Taste the best dishes in town
        </p>

        <button
          className="mt-8 bg-orange-500 px-8 py-3 rounded-full text-white"
        >
          Reserve Now
        </button>

      </div>

    </section>
  );
}