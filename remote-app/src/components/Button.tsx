import React from "react";

declare global {
  interface Window {
    hostReact?: typeof React;
  }
}

console.log("Host React:", window.hostReact);
console.log("Remote React:", React);
console.log("Same instance:", window.hostReact === React);
console.log(React.version);
console.log(import.meta.url);

interface ButtonProps {
  text: string;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({ text, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 hover:cursor-pointer"
    >
      {text}
    </button>
  );
};

export default Button;
