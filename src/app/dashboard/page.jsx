"use client";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [sensor, setSensor] = useState({});
  const [actuator, setActuator] = useState({});

  // Fetch sensor data
  const fetchSensor = async () => {
    const res = await fetch("/api/sensor");
    const data = await res.json();
    setSensor(data);
  };

  // Fetch actuator state
  const fetchActuator = async () => {
    const res = await fetch("/api/actuator");
    const data = await res.json();
    setActuator(data);
  };

  useEffect(() => {
    fetchSensor();
    fetchActuator();
    const interval = setInterval(fetchSensor, 2000);
    return () => clearInterval(interval);
  }, []);

  const updateActuator = async (key) => {
    const newState = { [key]: !actuator[key] };

    const res = await fetch("/api/actuator", {
      method: "POST",
      body: JSON.stringify(newState)
    });

    const data = await res.json();
    setActuator(data.actuatorState);
  };

  return (
    <div style={{ padding: 30 }}>
      <h1 style={{ fontSize: 40, marginBottom: 30 }}>
        IoT Dashboard
      </h1>

      {/* Sensor Data */}
      <div style={{ marginBottom: 40 }}>
        <h2 style={{ fontSize: 26 }}>Sensor Readings</h2>
        <p>🌡 Temperature: {sensor.temperature}</p>
        <p>💧 Humidity: {sensor.humidity}</p>
        <p>🎤 Sound: {sensor.sound}</p>
        <p>⏱ Updated: {sensor.timestamp ? new Date(sensor.timestamp).toLocaleTimeString() : "—"}</p>
      </div>

      {/* Actuator Controls */}
      <div>
        <h2 style={{ fontSize: 26 }}>Actuators</h2>

        <button onClick={() => updateActuator("pump")}>
          Pump: {actuator.pump ? "ON" : "OFF"}
        </button>
        <br /><br />

        <button onClick={() => updateActuator("fan")}>
          Fan: {actuator.fan ? "ON" : "OFF"}
        </button>
        <br /><br />

        <button onClick={() => updateActuator("led")}>
          LED: {actuator.led ? "ON" : "OFF"}
        </button>
      </div>
    </div>
  );
}
