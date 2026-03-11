const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    patientID: {
      type: String,
      required: [true, "Patient ID is required"],
      unique: true,
      immutable: true,
      trim: true,
      minlength: [3, "Patient ID must be 3 characters long"],
      maxlength: [3, "Patient ID must be 3 characters long"],
    },
    fullName: {
      type: String,
      required: [true, "Full Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    phoneNumber: {
      type: String,
      required: [true, "Phone Number is required"],
      trim: true,
    },
    age: {
      type: Number,
      min: [1, "Age must be a positive number"],
      required: [true, "Age is required"],
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      default: "Other",
    },
    disease: {
      type: String,
      required: [true, "Disease/Diagnosis is required"],
      trim: true,
    },
    doctorAssigned: {
      type: String,
      required: [true, "Doctor Assigned is required"],
      trim: true,
    },
    admissionDate: {
      type: Date,
      default: Date.now,
    },
    roomNumber: {
      type: String,
      trim: true,
      default: "N/A",
    },
    patientType: {
      type: String,
      enum: ["Inpatient", "Outpatient"],
      default: "Outpatient",
    },
    status: {
      type: String,
      enum: ["Admitted", "Discharged"],
      default: "Admitted",
    },
  },
  {
    timestamps: true,
    collection: "MSE_1",
  }
);

module.exports = mongoose.model("Patient", patientSchema);
