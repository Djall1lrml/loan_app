import logo from "./logo.svg";
import "./App.css";
import LoanForm from "./LoanForm.js";
import { useState } from "react";
function App() {
  return (
    <div className="App" style={{ margin: "70px" }}>
      <LoanForm />
    </div>
  );
}
export default App;
