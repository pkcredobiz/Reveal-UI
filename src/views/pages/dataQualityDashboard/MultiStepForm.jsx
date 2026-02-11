import React, { useState } from "react";
import DatabaseForm from "./DatabaseForm";
import RuleSelector from "./RuleSelector";
import DataQualityResult from "./DataQualityResult";

export default function MultiStepForm() {
  const [step, setStep] = useState(1);

  // Parent global state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    city: "",
  });

  const [selectedRules, setSelectedRules] = useState(['NOT_NULL', 'PRIMARY_KEY_NOT_NULL', 'UNIQUE_VALUE', 'EMAIL_REGEX', 'PRICE_RANGE']);
  const [selectedCols, setSelectedCols] = useState([]);

  const [dbData, setDbData] = useState(null)
  const [dbSelected, setDbSelected] = useState(null)


  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => s - 1);

  const saveStepData = (dataFromStep) => {
    setFormData((prev) => ({ ...prev, ...dataFromStep }));
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <StepIndicator step={step} />

        {step === 1 && (
          <DatabaseForm
            defaultData={selectedCols}
            saveData={setSelectedCols}
            saveDbData={setDbData}
            dbData={dbData}
            parentDbSel={dbSelected}
            saveParentDbSel={setDbSelected}
            next={next}
          />
        )}

        {step === 2 && (
          <RuleSelector
            defaultData={selectedRules}
            saveData={setSelectedRules}
            next={next}
            back={back}
          />
        )}

        {step === 3 && <DataQualityResult data={{ ...formData, selectedRules, selectedCols }} back={back} />}
      </div>
    </div>
  );
}

/* ---------------- STEP 2 ---------------- */
function StepTwo({ defaultData, saveData, next, back }) {
  const [localData, setLocalData] = useState({
    age: defaultData.age,
    city: defaultData.city,
  });

  const handleNext = () => {
    saveData(localData);
    next();
  };

  return (
    <div>
      <h2 style={styles.title}>Additional Details</h2>

      <label>Age</label>
      <input
        style={styles.input}
        value={localData.age}
        onChange={(e) =>
          setLocalData({ ...localData, age: e.target.value })
        }
      />

      <label>City</label>
      <input
        style={styles.input}
        value={localData.city}
        onChange={(e) =>
          setLocalData({ ...localData, city: e.target.value })
        }
      />

      <div style={styles.btnRow}>
        <button style={styles.secondaryBtn} onClick={back}>
          ← Back
        </button>
        <button style={styles.primaryBtn} onClick={handleNext}>
          Submit →
        </button>
      </div>
    </div>
  );
}

/* ---------------- RESULT ---------------- */
function Result({ data, back }) {
  console.log("Final form data:", data);
  return (
    <div>
      <h2 style={styles.title}>Form Result</h2>

      <div style={styles.resultBox}>
        <p><strong>Name:</strong> {data.name}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Age:</strong> {data.age}</p>
        <p><strong>City:</strong> {data.city}</p>
      </div>

      <button style={styles.secondaryBtn} onClick={back}>
        ← Edit
      </button>
    </div>
  );
}

/* ---------------- STEPPER ---------------- */
function StepIndicator({ step }) {
  return (
    <div style={styles.stepper}>
      {[1, 2, 3].map((s) => (
        <div
          key={s}
          style={{
            ...styles.stepCircle,
            background: step >= s ? "#4CAF50" : "#ddd",
            color: step >= s ? "#fff" : "#333",
          }}
        >
          {s}
        </div>
      ))}
    </div>
  );
}



/* ---------------- STYLES ---------------- */
const styles = {
  page: {
    
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f8",
    fontFamily: "Arial",
  },
  card: {
    background: "#fff",
    width:'100%',
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  },
  title: { marginBottom: "15px" },
  input: {
    width: "100%",
    padding: "8px",
    marginTop: "5px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  primaryBtn: {
    marginTop: "10px",
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    background: "#4CAF50",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
  secondaryBtn: {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    background: "#ddd",
    color: "#333",
    fontWeight: "bold",
    cursor: "pointer",
    width: "100%",
  },
  btnRow: { display: "flex", gap: "10px" },
  stepper: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
  },
  stepCircle: {
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },
  resultBox: {
    background: "#f9fafb",
    padding: "12px",
    borderRadius: "6px",
    marginTop: "10px",
  },
};
