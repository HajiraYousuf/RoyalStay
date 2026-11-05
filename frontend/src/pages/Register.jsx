import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services"; // ama wadadaada saxda ah ee api

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("auth/register/", {
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        fullName: formData.fullName,
      });

      // Markuu guulaysto u gudbi Login-ka
      navigate("/login");
    } catch (err) {
      console.error(err.response?.data);
      setError("Waa dhacay qalad diiwaangelinta ah. Fadlan dib u hubi xogta.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm border border-stone-200">
        <h2 className="font-serif text-2xl font-bold text-[#173d35] mb-2">Create Account</h2>
        <p className="text-xs text-stone-500 mb-6">Enter your details to register a new account.</p>

        {error && <div className="mb-4 rounded-xl bg-red-50 p-3 text-xs text-red-600">{error}</div>}

        <form onSubmit={handleRegister} className="space-y-4 text-xs">
          <div>
            <label className="block font-medium text-stone-700 mb-1">Full Name</label>
            <input
              type="text"
              name="fullName"
              required
              placeholder="Ahmed Mohamed"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f]"
            />
          </div>

          <div>
            <label className="block font-medium text-stone-700 mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              required
              placeholder="ahmed@gmail.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f]"
            />
          </div>

          <div>
            <label className="block font-medium text-stone-700 mb-1">Phone Number</label>
            <input
              type="text"
              name="phone"
              required
              placeholder="+252 63 XXXXXXX"
              value={formData.phone}
              onChange={handleChange}
              className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f]"
            />
          </div>

          <div>
            <label className="block font-medium text-stone-700 mb-1">Password</label>
            <input
              type="password"
              name="password"
              required
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#12372f] py-3 font-bold text-white transition hover:bg-[#205747]"
          >
            Create account
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-stone-500">
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-[#173d35] underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;