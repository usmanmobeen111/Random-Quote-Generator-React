import React, { useEffect, useState } from "react";
import Footer from "../components/Footer";
import { FaFacebook, FaInstagram, FaQuoteLeft, FaQuoteRight, FaTwitter } from "react-icons/fa";
import { motion } from "framer-motion";
import axios from "axios";

const Quote = () => {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");

  // Fetch a quote
  const fetchQuote = async () => {
    try {
      const response = await axios.get("https://api.quotable.io/random");
      setQuote(response.data.content);
      setAuthor(response.data.author);
    } catch (error) {
      console.error("Error fetching quote:", error);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div>
      <div className="min-h-screen bg-gradient-to-b from-primary/15 to-secondary/15 flex flex-col items-center justify-center gap-6">
        <motion.div
          className="p-8 rounded-2xl shadow-xl w-3/4 bg-white text-slate-600 font-quote text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h1 className="text-2xl md:text-3xl leading-relaxed relative">
            <FaQuoteLeft className="inline-block mr-2 text-yellow-300 text-3xl drop-shadow-md" />
            <span className="italic">{quote || "Loading quote..."}</span>
            <FaQuoteRight className="inline-block ml-2 text-yellow-300 text-3xl drop-shadow-md" />
          </h1>
        </motion.div>

        <div className="text-center text-primary font-primary">
          <p className="text-xl font-bold text-slate-800">~ {author || "Author"}</p>

          <button
            onClick={fetchQuote}
            className="mt-4 px-6 py-2 rounded-xl text-quote-btn bg-slate-700 hover:bg-slate-800 cursor-pointer transition-all duration-300"
          >
            New Quote
          </button>

          <div className="flex justify-center gap-4 mt-6">
            <button className="text-x cursor-pointer hover:text-x-hover transition-colors duration-300">
              <FaTwitter size={24} />
            </button>
            <button className="text-instagram cursor-pointer hover:text-instagram-hover transition-colors duration-300">
              <FaInstagram size={24} />
            </button>
            <button className="text-facebook cursor-pointer hover:text-facebook-hover transition-colors duration-300">
              <FaFacebook size={24} />
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Quote;
