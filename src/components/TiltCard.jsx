"use client";
/*
 * From beUI (beui.dev/components/motion/tilt-card), changed to JavaScript and without the glare.
 *
 * MIT License. Copyright (c) 2026 Saurabh Chauhan
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const SPRING = { stiffness: 200, damping: 15, mass: 0.3 };
const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/**
 * Leans toward the mouse. `max` counts edge to edge, so 10 is 5 degrees each way. The outer box stays
 * flat and follows the mouse. If the leaning box did, its edge would move away and the card would shake.
 */
export function TiltCard({ children, max = 10, className }) {
  const isReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, SPRING);
  const rotateY = useSpring(y, SPRING);
  const transform = useMotionTemplate`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  const lean = (event) => {
    if (isReduced || !canHover()) return;
    const box = event.currentTarget.getBoundingClientRect();
    y.set(((event.clientX - box.left) / box.width - 0.5) * max);
    x.set((0.5 - (event.clientY - box.top) / box.height) * max);
  };

  const rest = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div onMouseMove={lean} onMouseLeave={rest}>
      <motion.div style={{ transform }} className={className}>
        {children}
      </motion.div>
    </div>
  );
}
