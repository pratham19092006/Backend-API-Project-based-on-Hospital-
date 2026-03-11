const Patient = require("../models/Patient");
const mongoose = require("mongoose");

const buildPatientLookupQuery = (idOrPatientID) => {
  if (mongoose.Types.ObjectId.isValid(idOrPatientID)) {
    return { _id: idOrPatientID };
  }

  return { patientID: idOrPatientID };
};

const sanitizeUpdatePayload = (payload) => {
  const updatePayload = { ...payload };

  // Never allow ID mutation in updates.
  delete updatePayload.patientID;
  delete updatePayload._id;

  if (updatePayload.$set && typeof updatePayload.$set === "object") {
    delete updatePayload.$set.patientID;
    delete updatePayload.$set._id;
  }

  if (
    updatePayload.$setOnInsert &&
    typeof updatePayload.$setOnInsert === "object"
  ) {
    delete updatePayload.$setOnInsert.patientID;
    delete updatePayload.$setOnInsert._id;
  }

  return updatePayload;
};

const toTrimmedString = (value) =>
  typeof value === "string" ? value.trim() : "";

const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const RegisterNewPatient = async (req, res, next) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json({
      message: "Patient registered successfully",
      data: patient,
    });
  } catch (error) {
    next(error);
  }
};

const getAllPatients = async (req, res, next) => {
  try {
    const patients = await Patient.find().sort({ createdAt: -1 });
    res.status(200).json({
      count: patients.length,
      data: patients,
    });
  } catch (error) {
    next(error);
  }
};

const getPatientById = async (req, res, next) => {
  try {
    const patient = await Patient.findOne(buildPatientLookupQuery(req.params.id));

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.status(200).json({ data: patient });
  } catch (error) {
    next(error);
  }
};

const updatePatient = async (req, res, next) => {
  try {
    const updatePayload = sanitizeUpdatePayload(req.body);

    const patient = await Patient.findOneAndUpdate(
      buildPatientLookupQuery(req.params.id),
      updatePayload,
      {
      new: true,
      runValidators: true,
      }
    );

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.status(200).json({
      message: "Patient updated successfully",
      data: patient,
    });
  } catch (error) {
    next(error);
  }
};

const deletePatient = async (req, res, next) => {
  try {
    const patient = await Patient.findOneAndDelete(
      buildPatientLookupQuery(req.params.id)
    );

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.status(200).json({ message: "Patient deleted successfully" });
  } catch (error) {
    next(error);
  }
};

const searchPatientsByNameOrDisease = async (req, res, next) => {
  try {
    const { name, disease, q } = req.query;
    const routeTerm = req.params.term;

    const nameTerm = toTrimmedString(name);
    const diseaseTerm = toTrimmedString(disease);
    const qTerm = toTrimmedString(q) || toTrimmedString(routeTerm);

    const orConditions = [];

    if (nameTerm) {
      orConditions.push({
        fullName: { $regex: escapeRegex(nameTerm), $options: "i" },
      });
    }

    if (diseaseTerm) {
      orConditions.push({
        disease: { $regex: escapeRegex(diseaseTerm), $options: "i" },
      });
    }

    if (qTerm) {
      const escapedQTerm = escapeRegex(qTerm);
      orConditions.push({ fullName: { $regex: escapedQTerm, $options: "i" } });
      orConditions.push({ disease: { $regex: escapedQTerm, $options: "i" } });
    }

    if (!orConditions.length) {
      return res.status(400).json({
        message: "Provide at least one search term: name, disease, q, or /search/:term",
      });
    }

    const query = { $or: orConditions };

    const patients = await Patient.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      count: patients.length,
      data: patients,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  RegisterNewPatient,
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient,
  searchPatientsByNameOrDisease,
};
