import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment, incrementByAmount } from "../Redux/Slicers/CounterSlice";

export default function BoxComponents() {
  const { counter, auth } = useSelector((state) => state);
  const dispatch = useDispatch();

  const [value, setValue] = useState(0);
  return (
    <>
      Hello Dear. {auth.firstName}
      <div>{counter.value}</div>
      <button
        onClick={() => {
          dispatch(increment());
        }}
      >
        {" "}
        click on me!!!{" "}
      </button>
      <div>
        <input
          style={{ marginTop: "50px" }}
          onChange={(e) => {
            console.log(e.target.value);
            setValue(e.target.value);
          }}
          value={value}
        />
        <button
          onClick={() => {
            dispatch(incrementByAmount({ amount: parseInt(value) }));
          }}
        >
          {" "}
          click on me for amount!!!{" "}
        </button>
      </div>
    </>
  );
}
