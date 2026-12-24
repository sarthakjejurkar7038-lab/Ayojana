
import { useEffect } from "react";
import { motion } from "framer-motion";
import "./WelcomeIntro.css";

function WelcomeIntro({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="welcome-intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
    >
      <motion.div
        className="welcome-content"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1 }}
      >
        <motion.span
          className="welcome-line"
          initial={{ width: 0 }}
          animate={{ width: 55 }}
          transition={{ duration: 0.8 }}
        />

        <motion.h1
          initial={{ opacity: 0, letterSpacing: "8px" }}
          animate={{ opacity: 1, letterSpacing: "2px" }}
          transition={{ duration: 1.2 }}
        >
          Welcome to <span>Ayojana</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1 }}
        >
          Where Experiences Find Their Moment.
        </motion.p>

        <motion.button
          className="skip-intro"
          onClick={onComplete}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Skip Intro →
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

export default WelcomeIntro;
