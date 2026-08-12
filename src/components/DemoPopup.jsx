import React, { useEffect, useState } from "react";
import { COMPANY } from '@/lib/constants';

export default function DemoPopup() {
  const [showPopup, setShowPopup] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    company: "",
    users: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    setShowPopup(true);
  }, []);

  useEffect(() => {
    if (showPopup) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [showPopup]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "mobile") {
      const onlyNumbers = value.replace(/\D/g, "").slice(0, 10);

      setForm({
        ...form,
        mobile: onlyNumbers,
      });
    } else {
      setForm({
        ...form,
        [name]: value,
      });
    }

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }

    if (!form.mobile.trim()) {
      newErrors.mobile = "Mobile No is required";
    } else if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      newErrors.mobile = "Enter valid 10 digit mobile number";
    }

    if (
      form.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email = "Enter valid email";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const phone = COMPANY.phoneIntl.replace(/\D/g, '');
    const text = `Hi NexoraTech, I want a demo request.%0A%0AName: ${form.fullName}%0AEmail: ${form.email}%0AMobile: ${form.mobile}%0ACompany: ${form.company}%0AUsers: ${form.users}%0AMessage: ${form.message}`;
    const whatsappUrl = `https://wa.me/${phone}?text=${text}`;

    window.open(whatsappUrl, '_blank');

    setForm({
      fullName: "",
      email: "",
      mobile: "",
      company: "",
      users: "",
      message: "",
    });

    setShowPopup(false);
  };

  return (
    <>
      <style>{`

        /* =========================
           OVERLAY
        ========================= */

        .popup-overlay {
          position: fixed;
          inset: 0;
          z-index: 999999;

          display: flex;
          align-items: center;
          justify-content: center;

          padding: 16px;

          background: rgba(0, 0, 0, 0.72);

          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);

          overflow-y: auto;
        }

        /* =========================
           MAIN POPUP (standard/compact size)
        ========================= */

        .popup {
          position: relative;

          width: min(760px, 100%);
          min-height: 430px;

          display: grid;
          grid-template-columns: 50% 50%;

          overflow: hidden;

          border-radius: 9px;

          background:
            linear-gradient(
              135deg,
              #0e2f60,
              #078a3a,
              #16a34a
            );

          box-shadow:
            0 20px 60px rgba(0, 0, 0, 0.35);

          animation: popupIn 0.35s ease;
        }

        @keyframes popupIn {
          from {
            opacity: 0;
            transform: scale(0.94) translateY(15px);
          }

          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        /* =========================
           CLOSE
        ========================= */

        .close-btn {
          position: absolute;

          top: -8px;
          right: -8px;

          z-index: 100;

          width: 32px;
          height: 32px;

          display: flex;
          align-items: center;
          justify-content: center;

          border: 2px solid #ffffff;
          border-radius: 50%;

          background: #151515;
          color: #ffffff;

          font-size: 22px;
          font-weight: 300;

          line-height: 1;

          cursor: pointer;

          transition: 0.2s;
        }

        .close-btn:hover {
          transform: scale(1.08);
        }

        /* =========================
           LEFT SIDE
        ========================= */

        .left {
          position: relative;

          min-height: 430px;

          overflow: hidden;

          background:
            radial-gradient(
              circle at 25% 85%,
              rgba(22, 163, 74, 0.24),
              transparent 48%
            ),
            linear-gradient(
              135deg,
              #061b3a,
              #0e2f60,
              #078a3a
            );
        }

        .left-image {
          position: absolute;
          inset: 0;

          background-image: url("/loop.png");

          background-repeat: no-repeat;

          background-size: 300px 205px;

           background-position: 125px 225px;

          
        }

        .left-image2 {
          position: absolute;
          inset: 0;

          background-image: url("/mob.png");

          background-repeat: no-repeat;

          background-size: 150px 270px;

           background-position: 30px 95px;
        }
           

        .left-content {
          position: relative;

          z-index: 5;

          padding: 22px;
        }

        .left-content h3 {
          margin: 0;

          color: #ffffff;

          font-size: clamp(16px, 2.4vw, 16px);

          font-weight: 800;

          line-height: 1.14;

          letter-spacing: 1.8px;
        }

        .left-content p {
          max-width: 340px;

          margin: 22px 0 0;

          color: #ffffff;

          font-size: 12px;

          font-weight: 500;

          line-height: 1.45;
        }

        /* =========================
           GOOGLE RATING
        ========================= */

        .rating {
          position: absolute;

          left: 22px;
          bottom: 6px;

          display: flex;

          align-items: center;

          gap: 7px;

          z-index: 10;
        }

        .google {
          font-size: 19px;
          font-weight: 700;
          color: #4285f4;
        }

        .stars {
          color: #ffd21c;

          font-size: 10px;

          letter-spacing: 1px;
        }

        .rating-text {
          color: white;

          font-size: 8px;

          font-weight: 600;
        }

        /* =========================
           RIGHT FORM
        ========================= */

        .right {
          position: relative;
          z-index: 20;

          margin: 16px 20px 16px 0;

          padding: 16px 20px 8px;

          border-radius: 12px;

          background: #ffffff;

          display: flex;

          align-items: center;
        }

        .form {
          width: 100%;
        }

        .form-group {
          margin-bottom: 8px;
        }

        .input,
        .select,
        .textarea {
          width: 100%;

          border: 1px solid #d8d3ce;

          outline: none;

          background: #ffffff;

          color: #555555;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 12px;

          transition: 0.2s;
        }

        .input,
        .select {
          height: 34px;

          padding: 0 14px;

          border-radius: 20px;
        }

        .textarea {
          min-height: 48px;

          padding: 9px 14px;

          border-radius: 12px;

          resize: vertical;
        }

        .input::placeholder,
        .textarea::placeholder {
          color: #999999;
        }

        .input:focus,
        .select:focus,
        .textarea:focus {
          border-color: #7b3fc3;

          box-shadow:
            0 0 0 3px rgba(123, 63, 195, 0.1);
        }

        /* =========================
           SELECT
        ========================= */

        .select-box {
          position: relative;
        }

        .select {
          appearance: none;
          -webkit-appearance: none;

          cursor: pointer;
        }

        .select-arrow {
          position: absolute;

          right: 17px;
          top: 50%;

          transform: translateY(-50%);

          width: 0;
          height: 0;

          border-left: 4px solid transparent;
          border-right: 4px solid transparent;
          border-top: 5px solid #999999;

          pointer-events: none;
        }

        /* =========================
           ERROR
        ========================= */

        .error {
          border-color: #e53935 !important;
        }

        .error-message {
          display: block;

          margin: 3px 0 0 12px;

          color: #e53935;

          font-size: 9px;
        }

        /* =========================
           CONSENT
        ========================= */

        .consent {
          margin: 8px 0 12px;

          color: #888888;

          font-size: 9px;

          line-height: 1.4;
        }

        /* =========================
           BUTTON
        ========================= */

        .submit-btn {
          width: 100%;

          height: 36px;

          border: none;

          border-radius: 20px;

          background:
            linear-gradient(
              90deg,
              #078a3a,
              #16a34a
            );

          color: #ffffff;

          font-size: 18px;

          font-weight: 800;

          cursor: pointer;

          transition: 0.2s;
        }

        .submit-btn:hover {
          transform: translateY(-2px);

          box-shadow:
            0 6px 16px rgba(113, 49, 180, 0.3);
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 700px) {

          .popup {
            width: 94%;

            grid-template-columns: 48% 52%;
          }

          .left {
            min-height: 390px;
          }

          .left-content {
            padding: 18px;
          }

          .left-content h1 {
            font-size: 21px;
          }

          .left-content p {
            font-size: 11px;
            margin-top: 16px;
          }

          .right {
            margin: 14px 14px 14px 0;

            padding: 14px;
          }

          .input,
          .select {
            height: 32px;

            font-size: 11px;
          }

          .consent {
            font-size: 8.5px;
          }

          .submit-btn {
            height: 34px;

            font-size: 12px;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 560px) {

          .popup-overlay {
            align-items: center;
            justify-content: center;

            padding: 8px;

            overflow-y: auto;
          }

          .popup {
            width: 100%;
            max-width: 340px;

            display: block;

            min-height: auto;

            border-radius: 11px;
          }

          .close-btn {
            top: 6px;
            right: 6px;

            width: 26px;
            height: 26px;

            font-size: 18px;
          }

          /* LEFT */

          .left {
            min-height: 150px;

            height: 150px;
          }

          .left-image {
            background-size: auto 195px;

            background-position: left top;
          }

          .left-content {
            padding: 15px 13px;
          }

          .left-content h1 {
            font-size: 19px;

            line-height: 1.08;
          }

          .left-content p {
            max-width: 220px;

            margin-top: 10px;

            font-size: 10px;
          }

          .rating {
            left: 13px;

            bottom: 10px;
          }

          .google {
            font-size: 20px;
          }

          .stars {
            font-size: 9px;
          }

          .rating-text {
            font-size: 7.5px;
          }

          /* RIGHT */

          .right {
            margin: 0;

            padding: 14px 12px 13px;

            border-radius: 0;

            display: block;
          }

          .form-group {
            margin-bottom: 7px;
          }

          .input,
          .select {
            height: 32px;

            padding: 0 12px;

            font-size: 11px;
          }

          .textarea {
            min-height: 44px;

            padding: 8px 12px;

            font-size: 11px;
          }

          .consent {
            margin: 8px 1px 11px;

            font-size: 8.5px;

            line-height: 1.35;
          }

          .submit-btn {
            height: 33px;

            font-size: 12px;
          }
        }

        /* =========================
           SMALL MOBILE
        ========================= */

        @media (max-width: 340px) {

          .popup-overlay {
            padding: 5px;
          }

          .left {
            height: 135px;

            min-height: 135px;
          }

          .left-content {
            padding: 12px 11px;
          }

          .left-content h1 {
            font-size: 17px;
          }

          .left-content p {
            margin-top: 8px;

            font-size: 9px;
          }

          .rating {
            left: 11px;

            bottom: 8px;
          }

          .right {
            padding: 12px 10px 11px;
          }

          .input,
          .select {
            height: 30px;

            font-size: 10.5px;
          }

          .textarea {
            min-height: 40px;
          }

          .consent {
            font-size: 8px;
          }

          .submit-btn {
            height: 31px;

            font-size: 11px;
          }
        }

      `}</style>

      {showPopup && (
          <div 
            className="popup-overlay"
            onClick={() => setShowPopup(false)}
          >

            <div 
              className="popup"
              onClick={(e) => e.stopPropagation()}
            >

              {/* CLOSE */}
              <button
                className="close-btn"
                onClick={() => setShowPopup(false)}
              >
                ×
              </button>

              {/* ================= LEFT ================= */}

              <div className="left">

                <div className="left-image"></div>
                <div className="left-image2"></div>

                <div className="left-content">

                  <h3>
                    Everything Your Business  Needs
                    <br />
                   
                  </h3>

                  <div
  style={{
    display: "flex",
    alignItems: "baseline",
    gap: "8px",
    whiteSpace: "nowrap",
  }}
>
  <h3
    style={{
      color: "yellow",
      fontSize: "27px",
      margin: 0,
      paddingTop: "10px",
      lineHeight: 1,
    }}
  >
    Full Solution
  </h3>

  <span
    style={{
      color: "#ffffff",
      fontSize: "12px",
      fontWeight: "400",
    }}
  >
    - LEAD se DEAL tak
  </span>
</div>
                  

                </div>

                <div className="rating">

                  <div className="google">
                    G
                  </div>

                  <div>
                    <div className="stars">
                      ★★★★★
                    </div>

                    <div className="rating-text">
                      4.9 rating
                    </div>
                  </div>

                </div>

              </div>

              {/* ================= RIGHT ================= */}

              <div className="right">

                <form
                  className="form"
                  onSubmit={handleSubmit}
                  noValidate
                >

                  {/* FULL NAME */}

                  <div className="form-group">

                    <input
                      className={`input ${
                        errors.fullName ? "error" : ""
                      }`}
                      type="text"
                      name="fullName"
                      placeholder="Full Name"
                      value={form.fullName}
                      onChange={handleChange}
                    />

                    {errors.fullName && (
                      <span className="error-message">
                        {errors.fullName}
                      </span>
                    )}

                  </div>

                  {/* EMAIL */}

                  <div className="form-group">

                    <input
                      className={`input ${
                        errors.email ? "error" : ""
                      }`}
                      type="email"
                      name="email"
                      placeholder="Email ID"
                      value={form.email}
                      onChange={handleChange}
                    />

                    {errors.email && (
                      <span className="error-message">
                        {errors.email}
                      </span>
                    )}

                  </div>

                  {/* MOBILE */}

                  <div className="form-group">

                    <input
                      className={`input ${
                        errors.mobile ? "error" : ""
                      }`}
                      type="tel"
                      name="mobile"
                      placeholder="Mobile No"
                      value={form.mobile}
                      onChange={handleChange}
                    />

                    {errors.mobile && (
                      <span className="error-message">
                        {errors.mobile}
                      </span>
                    )}

                  </div>

                  {/* COMPANY */}

                  <div className="form-group">

                    <input
                      className="input"
                      type="text"
                      name="company"
                      placeholder="Company"
                      value={form.company}
                      onChange={handleChange}
                    />

                  </div>

                  {/* NO OF USER */}

                  <div className="form-group select-box">

                    <select
                      className="select"
                      name="users"
                      value={form.users}
                      onChange={handleChange}
                    >

                      <option value="">
                        No. of User
                      </option>

                      <option value="1-5">
                        1 - 5 Users
                      </option>

                      <option value="6-10">
                        6 - 10 Users
                      </option>

                      <option value="11-25">
                        11 - 25 Users
                      </option>

                      <option value="26-50">
                        26 - 50 Users
                      </option>

                      <option value="51-100">
                        51 - 100 Users
                      </option>

                      <option value="100+">
                        100+ Users
                      </option>

                    </select>

                    <span className="select-arrow"></span>

                  </div>

                  {/* MESSAGE */}

                  <div className="form-group">

                    <textarea
                      className="textarea"
                      name="message"
                      placeholder="Message"
                      value={form.message}
                      onChange={handleChange}
                    />

                  </div>

                  {/* CONSENT */}

                  <p className="consent">
                    By submitting this form, I consent to receive calls, WhatsApp messages, SMS, and emails regarding CRM solutions, demos, and related services.
                  </p>

                  {/* BUTTON */}

                  <button
                    type="submit"
                    className="submit-btn"
                  >
                    REQUEST DEMO
                  </button>

                </form>

              </div>

            </div>

          </div>
        )}

    </>
  );
}