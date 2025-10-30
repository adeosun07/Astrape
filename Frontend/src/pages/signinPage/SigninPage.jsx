import { useState } from "react";
import axios from "axios";
import styles from "../signupPage/signupPage.module.css"

export default function SigninPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/auth/login", {
        username: username,
        password: password,
      });
      localStorage.setItem("jwt", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      console.log(res);
      setMessage(res.data.message);
      window.location.href ="/products";
    } catch (error) {
      console.log(error);
    }
    console.log({ username: username, password: password });
  };

  return (
    <>
      <main className={styles.main}>
        <h1>Astrape</h1>
        <p>Sign in to view our products</p>
        {
            message && <p>
                {message}
            </p>
        }
        <form onSubmit={handleSignin}>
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
        <p>Not signed up yet? Create an <span><a href="/">account</a></span></p>
      </main>
    </>
  );
}
