import { useState } from "react";
import axios from "axios";
import styles from "./signupPage.module.css";

export default function SignupPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    console.log("submitting form");
    try {
      const res = await axios.post("http://localhost:4000/auth/register", {
        username: username,
        password: password,
      });
      console.log("form submitted", res);
      localStorage.setItem("jwt", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setMessage(res.data.message)
      console.log(res);
      window.location.href ="/products";
    } catch (error) {
      console.log(error);
      alert(error.response.data.message);
    }
    console.log({ username: username, password: password });
  };

  return (
    <>
      <main className= {styles.main}>
        <h1>Astrape</h1>
        <p>Signup to view our products</p>
        {message && <p>{message}</p>}
        <form onSubmit={handleSignup}>
          <input
            placeholder="Username"
            type="text"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
            }}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
          <button type="submit"> submit</button>
        </form>
        <p>already have an account? <span><a href="/login">login</a></span></p>
      </main>
    </>
  );
}
