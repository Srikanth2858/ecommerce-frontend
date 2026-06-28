import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Register() {
  return (
    <div>
      <Navbar />

      <h1 style={{ textAlign: "center", marginTop: "30px" }}>
        Register
      </h1>

      <form style={{ width: "300px", margin: "30px auto" }}>
        <input
          type="text"
          placeholder="Full Name"
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />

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
          Register
        </button>
      </form>

      <Footer />
    </div>
  );
}

export default Register;