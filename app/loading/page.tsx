import React, { useEffect, useState } from "react";
import "./App.css"; // CSS here or styled-components

function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading (e.g., fetch or window.onload)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // 2 seconds delay

    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      {isLoading ? (
        <div className="loading-screen">
          <div className="loader"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <div className="main-content">
          <h1>Welcome to My React App</h1>
          <p>This is your content!</p>
        </div>
      )}
    </div>
  );
}

export default App;
