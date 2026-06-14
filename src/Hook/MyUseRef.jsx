import React from "react";
import { useRef } from "react";

function MyUseRef() {
  const inputRef = useRef(); //object

  const onClickButton = () => {
    //console.log(inputRef.current);
    console.log(inputRef.current.value);
    inputRef.current.value = "";
    inputRef.current.focus();
  };

  return (
    <>
      <h2>MyUseRef</h2>
      <input type="text" ref={inputRef} />
      <button onClick={onClickButton}>Clear input</button>
    </>
  );
}

export default MyUseRef;
