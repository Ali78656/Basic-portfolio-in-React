import "./App.css";
import Intro from "./componets/Intro";
// import Features from "./componets/Features";
import Reviews from "./componets/Reviews";
import React, { Suspense, useState } from "react";
const Features = React.lazy(() => import("./componets/Features"));

function App() {
  const [showFeatures, setShowFeatures] = useState(false);
  return (
    <div className="App">
      <header className="App-header">
        <Intro />
        <Reviews />
        {/* {showFeatures ? <Features /> : null} */}

        {showFeatures ? (
          <Suspense fallback={<h3>Loading...</h3>}>
            <Features />
          </Suspense>
        ) : null}

        <button onClick={() => setShowFeatures(true)} className="btn">
          {" "}
          Show Features
        </button>
      </header>
    </div>
  );
}

export default App;
