import "./App.css";
import React from "react";
import Header from "./components/Header";
// import HomePage from "./screens/Homepage";
import ExplainLikePage from "./screens/ExplainLike";
declare global {
  interface Window {
    hostReact?: typeof React;
  }
}
if (typeof window !== "undefined") {
  window.hostReact = React;
}

console.log(React.version);

function App() {
  return (
    <>
      <main className="w-full">
        <Header />
        <ExplainLikePage />
      </main>
    </>
  );
}

export default App;
