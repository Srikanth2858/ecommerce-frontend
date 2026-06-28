import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Login() {
  return (
    <div>
      <Navbar />

      <h1 style={{ textAlign: "center", marginTop: "30px" }}>
        Login
      </h1>

      <form style={{ width: "300px", margin: "30px auto" }}>
        <input
          type="email"
          placeholder="Email"
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        <input
          type="password"
          placeholder="Password"
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        <button style={{ width: "100%", padding: "10px" }}>
          Login
        </button>
      </form>

      <Footer />
    </div>
  );
}

export default Login;