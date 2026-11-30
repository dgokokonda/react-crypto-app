import { useCounterStore } from "@/store";

export default function CounterDemo() {
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);
  const reset = useCounterStore((state) => state.reset);
  // const setCount = useCounterStore((state) => state.setCount);

  return (
    <div style={{ margin: "80px auto", padding: "16px", border: "1px solid #ddd", borderRadius: "8px", background: "#f9f9f9" }}>
      <p>Count: <strong>{count}</strong></p>
      <div style={{ display: "flex", gap: "8px" }}>
        <button onClick={decrement}>-</button>
        <button onClick={reset}>Reset</button>
        <button onClick={increment}>+</button>
      </div>
      {/* <div style={{ marginTop: "8px" }}>
        <label>Set value: </label>
        <input
          type="number"
          style={{ marginLeft: "8px" }}
          onChange={(e) => setCount(Number(e.target.value))}
        />
      </div> */}
    </div>
  );
}
