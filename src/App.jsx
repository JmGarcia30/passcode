import { useState } from "react";
import "./App.css";

export default function App() {
  const [display, setDisplay] = useState("INPUT CODE");
  const [savedPin, setSavedPin] = useState("1234567890");
  const [userInput, setUserInput] = useState("");
  const [mode, setMode] = useState("normal");

  const handleClick = (value) => {
    switch (value) {
      case "RESET":
        setDisplay("INPUT CODE");
        setUserInput("");
        setMode("normal");
        break;

      case "NAME":
        setDisplay("Jose Miguel Garcia");
        setUserInput("");
        setMode("normal");
        break;

      case "SUBJ":
        setDisplay("CPEITEL3");
        setUserInput("");
        setMode("normal");
        break;

      case "PIN":
        setMode("verify_current");
        setUserInput("");
        setDisplay("ENTER CURRENT CODE");
        break;

      case "ENTER":
        if (mode === "verify_current") {
          if (userInput === savedPin) {
            setMode("enter_new");
            setUserInput("");
            setDisplay("ENTER NEW CODE");
          } else {
            setDisplay("INVALID CODE");
            setUserInput("");
            setMode("verify_current");
          }
        } else if (mode === "enter_new") {
          if (userInput.length >= 8) {
            setSavedPin(userInput);
            setDisplay("CHANGE CODE SUCCESSFUL");
            setUserInput("");
            setMode("normal");
          } else {
            setDisplay("CODE SHOULD BE 8 DIGITS");
            setUserInput("");
            setMode("enter_new");
          }
        } else {
          if (userInput === savedPin) {
            setDisplay("OPEN");
          } else {
            setDisplay("LOCKED");
          }
          setUserInput("");
          setMode("normal");
        }
        break;

      default:
        if (/^[0-9]$/.test(value)) {
          const nextInput = userInput + value;
          setUserInput(nextInput);
          setDisplay(nextInput);
        } else {
          setDisplay("INPUT CODE");
          setUserInput("");
          setMode("normal");
        }
        break;
    }
  };

  return (
    <div className="container">
      <div className="keypad">
        <div id= "title"><h2>Security System</h2></div>
        <div className="display-screen">
          <span className="display-text">{display}</span>
        </div>

        <div className="row">
          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>
        </div>

        <div className="row">
          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>
        </div>

        <div className="row">
          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>
        </div>

        <div className="row">
          <button className="action-btn" onClick={() => handleClick("RESET")}>RESET</button>
          <button onClick={() => handleClick("0")}>0</button>
          <button className="action-btn" onClick={() => handleClick("ENTER")}>ENTER</button>
        </div>

        <div className="row">
          <button className="action-btn" onClick={() => handleClick("NAME")}>NAME</button>
          <button className="action-btn" onClick={() => handleClick("SUBJ")}>SUBJ</button>
          <button className="action-btn" onClick={() => handleClick("PIN")}>PIN</button>
        </div>
      </div>
    </div>
  );
}