import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./Counter.css";
import clickSound from "../sounds/click.mp3";

const MIN = 0;
const MAX = 100;

const Counter = () => {
  const [count, setCount] = useState(
    Number(localStorage.getItem("count")) || 0
  );
  const [dark, setDark] = useState(true);

  const playSound = () => {
    new Audio(clickSound).play();
  };

  useEffect(() => {
    localStorage.setItem("count", count);
  }, [count]);

  const increment = () => {
    if (count < MAX) {
      playSound();
      setCount(count + 1);
    }
  };

  const decrement = () => {
    if (count > MIN) {
      playSound();
      setCount(count - 1);
    }
  };

  const reset = () => {
    playSound();
    setCount(0);
  };

  return (
    <div className={dark ? "app dark" : "app light"}>
      <motion.div
        className="counter-card"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <button className="mode-btn" onClick={() => setDark(!dark)}>
          {dark ? "🌞 Light Mode" : "🌙 Dark Mode"}
        </button>

        <h1>Counter App</h1>
        <p className="description">
  Animated React Counter App with sound effects, dark/light mode, min-max
  validation and persistent state using localStorage. This project is part
  of my <strong>12 Days of React Series</strong> and marks Day 1 of the journey. By: Sidra Gillani🦋
</p>



        <motion.div
          key={count}
          className="count"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          {count}
        </motion.div>

        <p className="limit">
          Min: {MIN} | Max: {MAX}
        </p>

        <div className="btn-group">
          <button onClick={decrement} disabled={count === MIN}>
            −
          </button>
          <button onClick={reset}>Reset</button>
          <button onClick={increment} disabled={count === MAX}>
            +
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Counter;
