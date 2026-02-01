export default function Modal({ isVisible, errmsg = null }) {
  if (isVisible) {
    return (
      <div
        style={{
          position: "absolute",
          width: "100vw",
          height: "100vh",
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ backgroundColor: "white", width: "90%", color: "green" }}>
          <h1 style={{ color: errmsg ? "red" : "green" }}>
            {errmsg != null
              ? errmsg
              : "the loan has been submitted succeesfully"}
          </h1>
        </div>
      </div>
    );
  } else {
    return <></>;
  }
}
