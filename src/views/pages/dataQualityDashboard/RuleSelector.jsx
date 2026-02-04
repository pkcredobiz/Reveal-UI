// RuleSelector.jsx
import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import './index.css';

// Added default value for onToggle: () => {}
const RuleSelector = ({ 
  rules = ['NOT_NULL', 'PRIMARY_KEY_NOT_NULL', 'UNIQUE_VALUE', 'EMAIL_REGEX', 'PRICE_RANGE'], 
  // selected = [], 
  // onToggle = () => {} ,
  defaultData,
  saveData,
  next,
  back,
}) => {

  const [selectedRules, setSelectedRules] = useState(defaultData);

  
  const handleRuleToggle = (ruleName) => {
    console.log("Toggling rule:", ruleName);
    setSelectedRules(prev =>
      prev.includes(ruleName)
        ? prev.filter(r => r !== ruleName)
        : [...prev, ruleName]
    );
  };


  const handleNext = () => {
    saveData(selectedRules);
    next();
  };
  const handleBack = () => {
    saveData(selectedRules);
    back();
  };

  return (
    <div className="rules-container">
      
      
      <div class="card validation-card">

              <div class="section-header">
                <span class="shield">🛡️</span>
                <h2>Validation Rules</h2>
              </div>

              <p class="subtitle">Enable validation rules:</p>

              <div class="toggle-group">
                 
                
                  {rules.map((rule) => {
                    const isSelected = selectedRules.includes(rule);
                    
                    return (

                      <>
                         <label class="toggle-item" key={rule} onClick={(e) => e.stopPropagation()}  >
                          <input type="checkbox" 
                            hidden 
                            checked={isSelected}
                            onChange={(e) => {
                              e.stopPropagation();
                              handleRuleToggle(rule);
                            }}
                          />
                          <span class="toggle-switch"></span>
                          <span class="toggle-label">{rule}</span>
                        </label>  
                      
                        {/* <div 
                          key={rule} 
                          className={`rule-card ${isSelected ? 'active' : ''}`}
                          onClick={() => onToggle(rule)} // This is the call that was failing
                        >
                          <input 
                            type="checkbox" 
                            className="custom-checkbox" 
                            checked={isSelected}
                            readOnly 
                          />
                          <span className="rule-label">{rule}</span>
                        </div> */}
                      </>
                    );
                  })}
                
                
              </div>


            </div>

             <div style={styles.btnRow}>
        <button style={styles.secondaryBtn} onClick={handleBack}>
          ← Back
        </button>
        <button style={styles.primaryBtn} onClick={handleNext}>
          Submit →
        </button>
      </div>

     
    </div>
  );
};

export default RuleSelector;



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
    width: "400px",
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
