import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function ComingSoon() {
  const launchDate = new Date("2025-12-01T00:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      } else {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-dark text-light">
      <div className="text-center p-4">
        {/* Logo / Name */}
        <h1 className="display-4 fw-bold text-primary mb-3">PrimeCart</h1>
        <p className="lead mb-4">
          🚀 A modern eCommerce platform that makes local marketing easy and powerful.
        </p>

        {/* Countdown Timer */}
        <div className="d-flex justify-content-center gap-3 mb-4">
          {Object.entries(timeLeft).map(([label, value]) => (
            <div key={label} className="bg-secondary rounded-3 p-3 shadow-sm">
              <h2 className="mb-0">{value}</h2>
              <small className="text-uppercase">{label}</small>
            </div>
          ))}
        </div>

        {/* Notify Form */}
        <form className="d-flex justify-content-center mb-4">
          <input
            type="email"
            className="form-control w-50 me-2"
            placeholder="Enter your email"
          />
          <button type="submit" className="btn btn-primary">
            Notify Me
          </button>
        </form>

        {/* Social Links */}
        <div className="d-flex justify-content-center gap-3">
          <a href="#" className="text-light fs-4"><i className="bi bi-facebook"></i></a>
          <a href="#" className="text-light fs-4"><i className="bi bi-twitter-x"></i></a>
          <a href="#" className="text-light fs-4"><i className="bi bi-instagram"></i></a>
          <a href="#" className="text-light fs-4"><i className="bi bi-linkedin"></i></a>
        </div>
      </div>
    </div>
  );
}
