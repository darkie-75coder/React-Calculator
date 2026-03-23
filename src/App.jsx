import React, { useState } from "react";

const App = () => {
  const [display, setDisplay] = useState("");

  function changeDisplay(num) {
    if (num === "AC") {
      setDisplay("");
    } else if (num === "DEL") {
      setDisplay((prev) => {
        return prev.slice(0, -1);
      });
    } else if (num === "=") {
      setDisplay(eval(display).toString());
    } else {
      setDisplay((prev) => {
        return prev + num;
      });
    }
  }

  return (
    <div className="calculator">
      <form action="">
        <div>
          <input type="text" value={display} />
        </div>
        <div>
          <input
            type="button"
            value="AC"
            onClick={() => {
              changeDisplay("AC");
            }}
          />
          <input
            type="button"
            value="DEL"
            onClick={() => {
              changeDisplay("DEL");
            }}
          />
          <input
            type="button"
            value="."
            onClick={() => {
              changeDisplay(".");
            }}
          />
          <input
            type="button"
            value="/"
            onClick={() => {
              changeDisplay("/");
            }}
          />
        </div>
        <div>
          <input
            type="button"
            value="7"
            onClick={() => {
              changeDisplay("7");
            }}
          />
          <input
            type="button"
            value="8"
            onClick={() => {
              changeDisplay("8");
            }}
          />
          <input
            type="button"
            value="9"
            onClick={() => {
              changeDisplay("9");
            }}
          />
          <input
            type="button"
            value="*"
            onClick={() => {
              changeDisplay("*");
            }}
          />
        </div>
        <div>
          <input
            type="button"
            value="4"
            onClick={() => {
              changeDisplay("4");
            }}
          />
          <input
            type="button"
            value="5"
            onClick={() => {
              changeDisplay("5");
            }}
          />
          <input
            type="button"
            value="6"
            onClick={() => {
              changeDisplay("6");
            }}
          />
          <input
            type="button"
            value="-"
            onClick={() => {
              changeDisplay("-");
            }}
          />
        </div>
        <div>
          <input
            type="button"
            value="1"
            onClick={() => {
              changeDisplay("1");
            }}
          />
          <input
            type="button"
            value="2"
            onClick={() => {
              changeDisplay("2");
            }}
          />
          <input
            type="button"
            value="3"
            onClick={() => {
              changeDisplay("3");
            }}
          />
          <input
            type="button"
            value="+"
            onClick={() => {
              changeDisplay("+");
            }}
          />
        </div>
        <div>
          <input
            type="button"
            value="00"
            onClick={() => {
              changeDisplay("00");
            }}
          />
          <input
            type="button"
            value="0"
            onClick={() => {
              changeDisplay("0");
            }}
          />
          <input
            type="button"
            value="="
            className="eql"
            onClick={() => {
              changeDisplay("=");
            }}
          />
        </div>
      </form>
    </div>
  );
};

export default App;
