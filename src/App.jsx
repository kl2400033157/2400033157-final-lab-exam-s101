import React from "react";

/////////////////////// Reusable Components ///////////////////////

// Button Component
const Button = ({ text, color = "blue", onClick }) => {
  const styles = {
    backgroundColor: color,
    padding: "10px 18px",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "10px"
  };

  return <button style={styles} onClick={onClick}>{text}</button>;
};

// Input Component
const Input = ({ label, placeholder, type = "text" }) => {
  return (
    <div style={{ marginBottom: "15px" }}>
      <label style={{ fontWeight: "bold" }}>{label}</label> <br />
      <input
        type={type}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "8px",
          borderRadius: "5px",
          border: "1px solid #bbb",
          marginTop: "5px"
        }}
      />
    </div>
  );
};

// Card Component
const Card = ({ title, background = "#f2f2f2", children }) => {
  return (
    <div
      style={{
        background: background,
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.15)",
        marginBottom: "20px"
      }}
    >
      <h2 style={{ marginBottom: "10px" }}>{title}</h2>
      {children}
    </div>
  );
};

/////////////////////// Pages ///////////////////////

// Page One
const PageOne = () => {
  return (
    <div>
      <h1>Page One</h1>
      <Card title="Login Form" background="#e3e3ff">
        <Input label="Username" placeholder="Enter username" />
        <Input label="Password" type="password" placeholder="Enter password" />
        <Button text="Login" color="green" />
      </Card>
    </div>
  );
};

// Page Two
const PageTwo = () => {
  return (
    <div>
      <h1>Page Two</h1>
      <Card title="Action Card" background="#fff4c4">
        <p>This demonstrates customizable button styles.</p>
        <Button text="Click Me" color="red" />
      </Card>
    </div>
  );
};

/////////////////////// Main App ///////////////////////

export default function App() {
  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Reusable UI Component Library
      </h1>

      <div style={{ display: "flex", gap: "30px" }}>
        <div style={{ flex: 1 }}>
          <PageOne />
        </div>
        <div style={{ flex: 1 }}>
          <PageTwo />
        </div>
      </div>
    </div>
  );
}
