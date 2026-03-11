const express = require("express");
const {
  RegisterNewPatient,
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient,
  searchPatientsByNameOrDisease,
} = require("../controllers/patientController");

const router = express.Router();

router.post("/new", RegisterNewPatient);
router.get("/getAll", getAllPatients);
router.get("/search/:term", searchPatientsByNameOrDisease);
router.get("/:id", getPatientById);
router.put("/:id", updatePatient);
router.delete("/:id", deletePatient);

module.exports = router;
