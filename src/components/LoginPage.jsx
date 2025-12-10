import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { motion } from "framer-motion"; // eslint-disable-line
import assets from "../assets/assets";
import { X } from "lucide-react";
 
const LoginPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    language: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [otp, setOtp] = useState("");
  const [verificationId, setVerificationId] = useState("");
  const [otpError, setOtpError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [otpSentMessage, setOtpSentMessage] = useState("");
  const [tempId, setTempId] = useState(null);

  const AUTH_TOKEN =
    "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJDLTc2OTU0MUI3QjY3QzQ5MSIsImlhdCI6MTc1OTcyNDI0NywiZXhwIjoxOTE3NDA0MjQ3fQ.PuwWxKPkSqhjFXSKPQmXX7kU40BPCXQLqM6PLWNP_p-iq6PdYSEJn--uOyB4vdY2Dr89NrtuMcU-WsI5ih5NoA";
  const CUSTOMER_ID = "C-769541B7B67C491";

  const phoneRegex = /^\d{10}$/;

  const languages = [
    "English",
    "Hindi",
    "Tamil",
    "Telugu",
    "Kannada",
    "Malayalam",
    "Bengali",
    "Gujarati",
    "Marathi",
    "Punjabi",
  ];

  const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
    "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim",
    "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
    "West Bengal", "Delhi", "Puducherry", "Chandigarh", "Jammu and Kashmir",
    "Ladakh"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (successMessage) setSuccessMessage("");
    if (otpSentMessage) setOtpSentMessage("");
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Valid email is required";
    if (!formData.phone || !phoneRegex.test(formData.phone))
      newErrors.phone = "Valid 10-digit Indian phone number is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.language) newErrors.language = "Please select a language";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const checkPhoneExists = async (phoneNumber, name) => {
    try {
      const response = await axios.post(
        "https://tnscrm.twmresearchalert.com/gateway/leadReg.php",
        {
          mode: "checkPhone",
          phone: phoneNumber,
          name: name,
        }
      );

      if (response.data?.status === "success" && response.data?.tempId) {
        setTempId(response.data.tempId);
        return true; // Phone is available
      }
      return false;
    } catch (error) {
      // Check if phone already exists (409 status)
      if (error.response?.status === 409) {
        setSubmitError(
          error.response?.data?.message || "Phone number already exists"
        );
        toast.error("This phone number is already registered");
        return false;
      }
      // Other errors
      setSubmitError("Failed to check phone number. Please try again.");
      toast.error("Error checking phone number");
      return false;
    }
  };

  const sendOTP = async (phoneNumber) => {
    try {
      const url = "https://cpaas.messagecentral.com/verification/v3/send";
      const params = {
        countryCode: "91",
        flowType: "SMS",
        mobileNumber: phoneNumber,
        customerId: CUSTOMER_ID,
      };
      const response = await axios.post(url, null, {
        params,
        headers: { authToken: AUTH_TOKEN },
      });

      const id = response.data?.data?.verificationId;
      if (id) {
        setVerificationId(id);
        setShowOTPModal(true);
        setSubmitError("");
        setOtpSentMessage("OTP sent to your phone number!");
        toast.success("OTP sent successfully");
      } else {
        setSubmitError("Failed to send OTP");
        toast.error("Failed to send OTP");
      }
    } catch {
      setSubmitError("Failed to send OTP");
      toast.error("Failed to send OTP");
    }
  };

  const validateOTP = async (phoneNumber, verificationId, code) => {
    try {
      // First validate OTP
      const otpResponse = await axios.get(
        "https://cpaas.messagecentral.com/verification/v3/validateOtp",
        {
          params: {
            countryCode: "91",
            mobileNumber: phoneNumber,
            verificationId,
            customerId: CUSTOMER_ID,
            code,
          },
          headers: { authToken: AUTH_TOKEN },
        }
      );

      const status = otpResponse.data?.data?.verificationStatus;
      if (
        otpResponse.data.responseCode === 200 &&
        status === "VERIFICATION_COMPLETED"
      ) {
        toast.success("OTP verified successfully!");
        
        // Now submit the lead registration with proper mode and fields
        try {
          await axios.post(
            "https://tnscrm.twmresearchalert.com/gateway/leadReg.php",
            {
              mode: "submit",
              tempId: tempId,
              state: formData.state,
              language: formData.language, // Map language to interest as backend expects
            }
          );
          toast.success("Lead submitted successfully!");
          setSuccessMessage(
            "Successfully registered! Our team will reach out to you shortly to help you get started."
          );
          setShowOTPModal(false);
          setOtp("");
          setOtpError("");
          setOtpSentMessage("");
        } catch (regError) {
          // Handle registration errors separately
          const errorMessage = regError.response?.data?.message || 
                              "Failed to complete registration. Please try again.";
          setOtpError(errorMessage);
          toast.error(errorMessage);
        }
      } else {
        setOtpError("Invalid OTP. Please try again.");
        toast.error("OTP verification failed");
      }
    } catch {
      // Handle OTP validation errors
      setOtpError("Failed to validate OTP. Please try again.");
      toast.error("OTP validation error");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    setSubmitError("");
    
    // First check if phone number exists
    const phoneAvailable = await checkPhoneExists(formData.phone, formData.name);
    
    if (!phoneAvailable) {
      setIsSubmitting(false);
      return; // Error already displayed by checkPhoneExists
    }
    
    // If phone is available, send OTP
    await sendOTP(formData.phone);
    setIsSubmitting(false);
  };

  const handleOTPSubmit = (e) => {
    e.preventDefault();
    if (otp.length < 4) {
      setOtpError("OTP must be 4 digits");
      return;
    }
    setOtpError("");
    validateOTP(formData.phone, verificationId, otp);
  };
  

  return (
    <div id="register" className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-24 lg:pb-0">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-7xl mx-auto">
          {/* MOBILE LAYOUT */}
          <div className="lg:hidden space-y-8">
            {/* Logo Area */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-3"
            >
              <div className="flex items-center justify-center">
              <img src="/newlogonobg.png" alt="TNS Trading logo" className="w-14 h-14 object-contain" />
              </div>
              <span className="text-2xl font-bold text-white">TNS Trading</span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Elevate Your Trading with TNS
              </h1>
            </motion.div>

            {/* Subtext */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                Unlock unparalleled insights and boost your trading success with intelligent solutions powered by expert analysis and real-time market data.
              </p>
            </motion.div>

            {/* FORM - IN THE MIDDLE ON MOBILE */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  Start Your Journey
                </h2>
                <p className="text-gray-600 mb-8">
                  Join thousands of successful traders today
                </p>

                {submitError && (
                  <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded mb-4 text-sm">
                    {submitError}
                  </div>
                )}

                {otpSentMessage && !successMessage && (
                  <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded mb-4 text-sm">
                    {otpSentMessage}
                  </div>
                )}

                {successMessage ? (
                  <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded text-center">
                    <p className="font-semibold text-lg">{successMessage}</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4">
                      <div>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Full Name"
                          disabled={isSubmitting}
                          className={`w-full border ${
                            errors.name ? "border-red-400" : "border-gray-300"
                          } rounded-lg px-4 py-3.5 text-base focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all`}
                        />
                        {errors.name && (
                          <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Work Email"
                          disabled={isSubmitting}
                          className={`w-full border ${
                            errors.email ? "border-red-400" : "border-gray-300"
                          } rounded-lg px-4 py-3.5 text-base focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all`}
                        />
                        {errors.email && (
                          <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <input
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Phone"
                          maxLength="10"
                          disabled={isSubmitting}
                          className={`w-full border ${
                            errors.phone ? "border-red-400" : "border-gray-300"
                          } rounded-lg px-4 py-3.5 text-base focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all`}
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <select
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          disabled={isSubmitting}
                          className={`w-full border ${
                            errors.state ? "border-red-400" : "border-gray-300"
                          } rounded-lg px-4 py-3.5 text-base text-gray-700 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-white appearance-none`}
                        >
                          <option value="">State</option>
                          {states.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                        {errors.state && (
                          <p className="text-red-500 text-xs mt-1">{errors.state}</p>
                        )}
                      </div>

                      <div>
                        <select
                          name="language"
                          value={formData.language}
                          onChange={handleInputChange}
                          disabled={isSubmitting}
                          className={`w-full border ${
                            errors.language ? "border-red-400" : "border-gray-300"
                          } rounded-lg px-4 py-3.5 text-base text-gray-700 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-white appearance-none`}
                        >
                          <option value="">Preferred Language</option>
                          {languages.map((lang) => (
                            <option key={lang} value={lang}>
                              {lang}
                            </option>
                          ))}
                        </select>
                        {errors.language && (
                          <p className="text-red-500 text-xs mt-1">{errors.language}</p>
                        )}
                      </div>

                      <button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="w-full bg-teal-500 text-white font-bold py-4 rounded-lg hover:bg-teal-600 transition duration-300 disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-lg"
                      >
                        {isSubmitting ? "Sending OTP..." : "Get Started Now"}
                      </button>

                      <p className="text-xs text-gray-500 text-center leading-relaxed mt-4">
                        By submitting this form, you agree to receive communications from TNS Trading related to your inquiry. 
                        We respect your privacy and will never share your information.{" "}
                        <a href="#" className="text-teal-600 hover:underline">Privacy Policy</a>
                      </p>
                    </div>

                    {showOTPModal && (
                      <div className="mt-6 bg-teal-50 border-2 border-teal-200 p-6 rounded-xl">
                        <h3 className="text-teal-700 font-bold text-xl text-center mb-4">
                          Enter OTP
                        </h3>
                        <div className="space-y-4">
                          <input
                            type="text"
                            maxLength="6"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                            placeholder="Enter 6-digit OTP"
                            className={`w-full border-2 ${
                              otpError ? "border-red-400" : "border-gray-300"
                            } rounded-lg px-4 py-3 text-center text-lg font-semibold tracking-widest focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none`}
                          />
                          {otpError && (
                            <p className="text-red-500 text-sm text-center font-medium">
                              {otpError}
                            </p>
                          )}
                          <button
                            onClick={handleOTPSubmit}
                            className="w-full bg-teal-500 text-white font-bold py-3 rounded-lg hover:bg-teal-600 transition duration-300 shadow-lg"
                          >
                            Verify OTP
                          </button>
                          <button
                            onClick={() => setShowOTPModal(false)}
                            className="w-full text-teal-600 text-sm text-center hover:text-teal-700 hover:underline font-medium"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.div>

            {/* Rest of content AFTER the form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-4 text-white"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-teal-400">
                Transform Your Strategy with Expert Insights
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Understand market trends, enhance your strategy, and accelerate your growth with our cutting-edge trading platform. TNS provides actionable insights that allow you to make informed decisions with confidence.
              </p>
            </motion.div>

            {/* Statistics Boxes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              <div className="bg-blue-600 rounded-xl p-6 shadow-lg">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">95%</div>
                <div className="text-sm md:text-base text-blue-100">
                  Success Rate in Trade Execution
                </div>
              </div>
              <div className="bg-teal-500 rounded-xl p-6 shadow-lg">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">30%</div>
                <div className="text-sm md:text-base text-teal-100">
                  Average Increase in Returns
                </div>
              </div>
              <div className="bg-blue-600 rounded-xl p-6 shadow-lg">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">500K+</div>
                <div className="text-sm md:text-base text-blue-100">
                  Active Traders Worldwide
                </div>
              </div>
            </motion.div>

            {/* Why Choose Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-white"
            >
              <h2 className="text-3xl font-bold text-white mb-6">Why Choose TNS Trading?</h2>
              <ul className="space-y-4">
                {[
                  "Daily expert advice to solve your trading challenges",
                  "Short-term & long-term strategies for maximum profits",
                  "Precise resistance & support levels for smart decisions",
                  "Instant recommendations via SMS and app notifications"
                ].map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-300">
                    <span className="text-teal-400 text-xl font-bold mt-0.5">✓</span>
                    <span className="text-base md:text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* DESKTOP LAYOUT - Two Columns */}
          <div className="hidden lg:flex gap-8">
            {/* LEFT SECTION - Marketing Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="w-3/5 space-y-8 text-white"
            >
              {/* Logo Area */}
              <div className="flex items-center gap-3 mb-6"> 
                <img src="/newlogonobg.png" 
                alt="TNS Trading logo" 
                className="w-16 h-16 object-contain" /> 
                <span className="text-2xl font-bold text-white">
                  TNS Trading
                  </span> 
                  </div>

              {/* Main Headline */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Elevate Your Trading with TNS
              </h1>

              {/* Subtext */}
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl">
                Unlock unparalleled insights and boost your trading success with intelligent solutions powered by expert analysis and real-time market data.
              </p>

              {/* Mid-Section */}
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-teal-400">
                  Transform Your Strategy with Expert Insights
                </h2>
                <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">
                  Understand market trends, enhance your strategy, and accelerate your growth with our cutting-edge trading platform. TNS provides actionable insights that allow you to make informed decisions with confidence.
                </p>
              </div>

              {/* Statistics Boxes */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                <div className="bg-blue-600 rounded-xl p-6 shadow-lg">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">95%</div>
                  <div className="text-sm md:text-base text-blue-100">
                    Success Rate in Trade Execution
                  </div>
                </div>
                <div className="bg-teal-500 rounded-xl p-6 shadow-lg">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">30%</div>
                  <div className="text-sm md:text-base text-teal-100">
                    Average Increase in Returns
                  </div>
                </div>
                <div className="bg-blue-600 rounded-xl p-6 shadow-lg">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">500K+</div>
                  <div className="text-sm md:text-base text-blue-100">
                    Active Traders Worldwide
                  </div>
                </div>
              </div>

              {/* Why Choose Section */}
              <div className="pt-8">
                <h2 className="text-3xl font-bold text-white mb-6">Why Choose TNS Trading?</h2>
                <ul className="space-y-4">
                  {[
                    "Daily expert advice to solve your trading challenges",
                    "Short-term & long-term strategies for maximum profits",
                    "Precise resistance & support levels for smart decisions",
                    "Instant recommendations via SMS and app notifications"
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-300">
                      <span className="text-teal-400 text-xl font-bold mt-0.5">✓</span>
                      <span className="text-base md:text-lg">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* RIGHT SECTION - Registration Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-2/5"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10 mt-13">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  Start Your Journey
                </h2>
                <p className="text-gray-600 mb-8">
                  Join thousands of successful traders today
                </p>

                {submitError && (
                  <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded mb-4 text-sm">
                    {submitError}
                  </div>
                )}

                {otpSentMessage && !successMessage && (
                  <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded mb-4 text-sm">
                    {otpSentMessage}
                  </div>
                )}

                {successMessage ? (
                  <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded text-center">
                    <p className="font-semibold text-lg">{successMessage}</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4">
                      <div>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Full Name"
                          disabled={isSubmitting}
                          className={`w-full border ${
                            errors.name ? "border-red-400" : "border-gray-300"
                          } rounded-lg px-4 py-3.5 text-base focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all`}
                        />
                        {errors.name && (
                          <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Work Email"
                          disabled={isSubmitting}
                          className={`w-full border ${
                            errors.email ? "border-red-400" : "border-gray-300"
                          } rounded-lg px-4 py-3.5 text-base focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all`}
                        />
                        {errors.email && (
                          <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <input
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Phone"
                          maxLength="10"
                          disabled={isSubmitting}
                          className={`w-full border ${
                            errors.phone ? "border-red-400" : "border-gray-300"
                          } rounded-lg px-4 py-3.5 text-base focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all`}
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <select
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          disabled={isSubmitting}
                          className={`w-full border ${
                            errors.state ? "border-red-400" : "border-gray-300"
                          } rounded-lg px-4 py-3.5 text-base text-gray-700 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-white appearance-none`}
                        >
                          <option value="">State</option>
                          {states.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                        {errors.state && (
                          <p className="text-red-500 text-xs mt-1">{errors.state}</p>
                        )}
                      </div>

                      <div>
                        <select
                          name="language"
                          value={formData.language}
                          onChange={handleInputChange}
                          disabled={isSubmitting}
                          className={`w-full border ${
                            errors.language ? "border-red-400" : "border-gray-300"
                          } rounded-lg px-4 py-3.5 text-base text-gray-700 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-white appearance-none`}
                        >
                          <option value="">Preferred Language</option>
                          {languages.map((lang) => (
                            <option key={lang} value={lang}>
                              {lang}
                            </option>
                          ))}
                        </select>
                        {errors.language && (
                          <p className="text-red-500 text-xs mt-1">{errors.language}</p>
                        )}
                      </div>

                      <button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="w-full bg-teal-500 text-white font-bold py-4 rounded-lg hover:bg-teal-600 transition duration-300 disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-lg"
                      >
                        {isSubmitting ? "Sending OTP..." : "Get Started Now"}
                      </button>

                      <p className="text-xs text-gray-500 text-center leading-relaxed mt-4">
                        By submitting this form, you agree to receive communications from TNS Trading related to your inquiry. 
                        We respect your privacy and will never share your information.{" "}
                        <a href="#" className="text-teal-600 hover:underline">Privacy Policy</a>
                      </p>
                    </div>

                    {showOTPModal && (
                      <div className="mt-6 bg-teal-50 border-2 border-teal-200 p-6 rounded-xl">
                        <h3 className="text-teal-700 font-bold text-xl text-center mb-4">
                          Enter OTP
                        </h3>
                        <div className="space-y-4">
                          <input
                            type="text"
                            maxLength="6"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                            placeholder="Enter 6-digit OTP"
                            className={`w-full border-2 ${
                              otpError ? "border-red-400" : "border-gray-300"
                            } rounded-lg px-4 py-3 text-center text-lg font-semibold tracking-widest focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none`}
                          />
                          {otpError && (
                            <p className="text-red-500 text-sm text-center font-medium">
                              {otpError}
                            </p>
                          )}
                          <button
                            onClick={handleOTPSubmit}
                            className="w-full bg-teal-500 text-white font-bold py-3 rounded-lg hover:bg-teal-600 transition duration-300 shadow-lg"
                          >
                            Verify OTP
                          </button>
                          <button
                            onClick={() => setShowOTPModal(false)}
                            className="w-full text-teal-600 text-sm text-center hover:text-teal-700 hover:underline font-medium"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* FIXED BOTTOM CTA BUTTON */}
      <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-6 bg-gradient-to-t from-slate-950 via-slate-900 to-transparent pointer-events-none lg:hidden">
        <div className="pointer-events-auto max-w-md mx-auto">
          <button
            onClick={() => document.getElementById("register")?.scrollIntoView({ behavior: "smooth" })}
            className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 
                       text-white font-bold text-xl md:text-2xl py-5 md:py-6 rounded-2xl shadow-2xl 
                       transform hover:scale-105 active:scale-95 transition-all duration-300 
                       flex items-center justify-center gap-3"
          >
            <span>Get Started Now</span>
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;