import { useState, type FormEvent } from "react";
import signupImg from "../assets/img/1200 (5).webp";

export default function Signup() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="signup-section">
      <div className="container signup-section__content">
        <figure className="signbio">
          <img
            src={signupImg}
            alt="Commercial tractor-trailer staged outside a logistics terminal"
            className="regdis"
          />
        </figure>

        <form className="form" onSubmit={handleSubmit}>
          <div className="form__group">
            <label htmlFor="fullname" className="form__label">Full Name</label>
            <input id="fullname" type="text" className="form__control" placeholder="Full name" required />
          </div>

          <div className="form__group">
            <label htmlFor="email" className="form__label">Email Address</label>
            <input id="email" type="email" className="form__control" placeholder="client@example.com" required />
          </div>

          <div className="form__group">
            <label htmlFor="confirm-email" className="form__label">Confirm Email Address</label>
            <input id="confirm-email" type="email" className="form__control" placeholder="client@example.com" required />
          </div>

          <div className="form__group">
            <label htmlFor="password" className="form__label">Password</label>
            <input id="password" type="password" className="form__control" required />
          </div>

          <div className="form__group">
            <label htmlFor="confirm-password" className="form__label">Confirm Password</label>
            <input id="confirm-password" type="password" className="form__control" required />
          </div>

          <div className="form__group">
            <label htmlFor="dob" className="form__label">Date of Birth</label>
            <input id="dob" type="date" className="form__control" required />
          </div>

          <div className="form__group">
            <label htmlFor="gender" className="form__label">Gender</label>
            <select id="gender" className="form__control" defaultValue="">
              <option value="" disabled>Select an option</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <button type="submit" className="btn btn--success">
            {submitted ? "Request Received" : "Submit"}
          </button>
        </form>
      </div>
    </section>
  );
}