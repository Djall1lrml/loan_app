import Modal from "./Modal.js";
import { useState } from "react";
export default function LoanForm() {
  let hehe = null;
  const [btnclick, setbtnclick] = useState(false);
  const [inputForm, setInputForm] = useState({
    fname: "",
    phoneNbr: "",
    age: "",
    isemployee: false,
    salary: "",
  });
  hehe =
    inputForm.age < 18 ||
    inputForm.age > 100 ||
    inputForm.phoneNbr.length < 10 ||
    inputForm.phoneNbr.length > 12;
  const isdis =
    inputForm.fname == "" || inputForm.phoneNbr == "" || inputForm.age == "";
  function handleformsubmit(event) {
    event.preventDefault();

    setbtnclick(true);
  }
  function handledivclick() {
    if (btnclick) {
      setbtnclick(false);
    }
  }
  return (
    <div
      onClick={handledivclick}
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form
        style={{
          backgroundColor: "navy",
          width: "600px",
          color: "white",
          borderRadius: "20px",
        }}
      >
        <h1>Requesting Loan </h1>
        <hr />
        <label style={{ margin: "15px" }}>Name:</label>
        <br></br>
        <input
          style={{ margin: "15px" }}
          value={inputForm.fname}
          onChange={(event) => {
            setInputForm({ ...inputForm, fname: event.target.value });
          }}
        />
        <br></br>
        <label style={{ margin: "15px" }}>Phone number:</label>
        <br></br>
        <input
          style={{ margin: "15px" }}
          value={inputForm.phoneNbr}
          onChange={(event) => {
            setInputForm({ ...inputForm, phoneNbr: event.target.value });
          }}
        />
        <br></br>
        <label style={{ margin: "15px" }}>Age:</label>
        <br></br>
        <input
          style={{ margin: "15px" }}
          value={inputForm.age}
          onChange={(event) => {
            setInputForm({ ...inputForm, age: event.target.value });
          }}
        />
        <br></br>
        <label style={{ margin: "15px" }}>Are u an employee ?</label>
        <br></br>
        <input
          type="checkbox"
          style={{ margin: "15px" }}
          checked={inputForm.isemployee}
          onChange={(event) => {
            setInputForm({ ...inputForm, isemployee: event.target.checked });
          }}
        />
        <br></br>
        <label style={{ margin: "15px" }}>Salary:</label>
        <br></br>
        <select
          value={inputForm.salary}
          onChange={(event) => {
            setInputForm({ ...inputForm, salary: event.target.value });
          }}
        >
          <option>less than 500</option>
          <option>more than 500</option>
        </select>
        <br></br>
        <button
          style={{ margin: "15px" }}
          disabled={isdis}
          onClick={handleformsubmit}
        >
          submit
        </button>
      </form>
      <Modal
        isVisible={btnclick}
        errmsg={hehe ? "error cannot submit" : null}
      />
    </div>
  );
}
