import React, { useEffect, useReducer } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWindowSize } from "react-use";
import Confetti from "react-confetti";
import "./App.css";

// --- Scene Management ---
const initialState = {
  name: "",
  scene: "ENTRY", // ENTRY, TYPING, FINISHED
  typedMessage: "",
};

function sceneReducer(state, action) {
  switch (action.type) {
    case "SET_NAME": 
      return { ...state, name: action.payload };
    case "START_TYPING": 
      return { ...state, scene: "TYPING" };
    case "SET_TYPED_MESSAGE": 
      return { ...state, typedMessage: action.payload };
    case "FINISH_TYPING": 
      return { ...state, scene: "FINISHED" };
    case "RESET":
      return { ...initialState, name: state.name };
    default: 
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(sceneReducer, initialState);
  const { width, height } = useWindowSize();

  const messageText = (name) => `Dearest ${name}... 💖

You are the poetry my soul has been writing for a lifetime.

Every beat of my heart belongs to you, and every moment is brighter because you are in it.

Thank you for just being you. You are loved, deeply and completely. ❤️`;

  // --- Typing Logic ---
  useEffect(() => {
    if (state.scene !== "TYPING") return;

    let i = 0;
    const fullText = messageText(state.name);

    const interval = setInterval(() => {
      dispatch({ type: "SET_TYPED_MESSAGE", payload: fullText.slice(0, i + 1) });
      i++;
      
      if (i >= fullText.length) {
        clearInterval(interval);
        dispatch({ type: "FINISH_TYPING" });
      }
    }, 50);

    return () => clearInterval(interval);
  }, [state.scene, state.name]);

  return (
    <div className="dynamic-scene">
      {/* 1. LAYER: PERPETUAL HEART RAIN (Starts when typing) */}
      {(state.scene === "TYPING" || state.scene === "FINISHED") && (
        <Confetti
          width={width}
          height={height}
          recycle={true}
          numberOfPieces={state.scene === "FINISHED" ? 40 : 15}
          gravity={0.05}
          colors={['#ff4d6d', '#ff758c', '#c9184a']}
          drawShape={(ctx) => {
            ctx.beginPath();
            ctx.font = "24px Arial";
            ctx.fillText("❤️", 0, 0); 
            ctx.closePath();
          }}
          style={{ zIndex: 1 }}
        />
      )}

      {/* 2. LAYER: FINAL CELEBRATION EXPLOSION */}
      {state.scene === "FINISHED" && (
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={400}
          gravity={0.15}
          initialVelocityY={20}
          colors={['#ff758c', '#ffccd5', '#ff4d6d', '#c9184a', '#ffffff']}
          style={{ zIndex: 100 }}
        />
      )}

      {/* 3. LAYER: ANIMATED BACKGROUND */}
      <div className="bg-container">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <AnimatePresence mode="wait">
        {state.scene === "ENTRY" ? (
          <motion.div 
            key="entry"
            className="magic-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5 }}
          >
            <h1 className="gradient-h1">A Secret Letter ✨</h1>
            <div className="input-group">
              <input
                type="text"
                placeholder="Enter your name..."
                value={state.name}
                onChange={(e) => dispatch({ type: "SET_NAME", payload: e.target.value })}
              />
              <motion.button
                className="action-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => state.name.trim() && dispatch({ type: "START_TYPING" })}
              >
                Open with Love 💌
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="message"
            className="magic-card message-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="scroll-content">
              <p className="message-p">
                {state.typedMessage}
                {state.scene === "TYPING" && (
                  <motion.span 
                    className="cursor"
                    animate={{ opacity: [0, 1, 0] }} 
                    transition={{ repeat: Infinity, duration: 0.8 }}
                  >
                    ❤️
                  </motion.span>
                )}
              </p>
            </div>
            
            {state.scene === "FINISHED" && (
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="replay-btn"
                onClick={() => dispatch({ type: "RESET" })}
              >
                Read Again 🔄
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;