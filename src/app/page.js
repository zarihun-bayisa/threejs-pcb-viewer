// app/page.js
"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import PCBComponent from "@/components/PCBComponent";
import { Suspense, useState, useEffect } from "react";

/**
 * HOME PAGE - Main Application Component
 *
 * PERFORMANCE NOTES:
 * - Rotation speed adjusted to radians per second for frame-rate independence
 * - Suspense boundary prevents rendering issues during load
 * - Efficient state management with minimal re-renders
 */
export default function Home() {
  const [isRotating, setIsRotating] = useState(true);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setIsDark(savedTheme === "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newDarkMode = !isDark;
    setIsDark(newDarkMode);
    localStorage.setItem("theme", newDarkMode ? "dark" : "light");
  };

  return (
    <div
      className={`w-screen h-screen ${isDark ? "bg-gray-900" : "bg-gray-50"}`}
    >
      {/* CONTROL PANEL */}
      <div className="absolute top-5 right-5 flex flex-col sm:flex-row gap-2 sm:gap-4 z-10">
        <button
          onClick={toggleTheme}
          className={`px-4 py-2 rounded-lg shadow-lg font-medium
        ${
          isDark
            ? "bg-gray-700 text-white hover:bg-gray-600"
            : "bg-white/90 text-gray-800 hover:bg-white"
        }`}
        >
          {isDark ? "☀️ Light BG" : "🌙 Dark BG"}
        </button>

        <button
          onClick={() => setIsRotating(!isRotating)}
          className={`px-4 py-2 rounded-lg shadow-lg font-medium
        ${
          isDark
            ? "bg-gray-700 text-white hover:bg-gray-600"
            : "bg-white/90 text-gray-800 hover:bg-white"
        }`}
        >
          {isRotating ? "⏹️ Stop" : "🔄 Rotate"}
        </button>
      </div>

      {/* 3D VISUALIZATION CANVAS */}
      <Canvas camera={{ position: [0, 1.5, 5], fov: 60 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[2, 5, 2]} intensity={0.8} />

          {/**
           * PERFORMANCE-OPTIMIZED PCB COMPONENT
           * Rotation Speed: 1.0 radian per second (~57 degrees per second)
           * This provides smooth, consistent rotation across all devices
           */}
          <PCBComponent isSelected={isRotating} rotationSpeed={1.0} />

          <OrbitControls />
          <Environment preset="studio" />
        </Suspense>
      </Canvas>

      {/* STATUS DISPLAY */}
      <div className="absolute bottom-5 left-5 text-sm bg-black/70 text-white p-2 rounded z-10">
        BG: {isDark ? "Dark" : "Light"} | Rotation: {isRotating ? "ON" : "OFF"}
      </div>
    </div>
  );
}
