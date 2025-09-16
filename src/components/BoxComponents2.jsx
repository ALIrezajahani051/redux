import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { counterSlice } from "../Redux/CounterSlice";

export default function BoxComponents2() {
  const counter = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  return (
    <>
      We are in this2
      <h3>{counter.value}</h3>
    </>
  );
}
