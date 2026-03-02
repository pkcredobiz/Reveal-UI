import React, { useState } from "react";
// import 'bootstrap/dist/css/bootstrap.min.css';
import RiskSummary from "./RiskSummary";
import RiskBreakdown from "./RiskBreakdown";
import RiskCards from "./RiskCards";
import SecurityDetails from "./SecurityDetails";
import RiskDonut from "./RiskDonut";

import "./index.css"
import { getDbRishDashboardData, getMetadataTables, useGetDbListQuery } from "../../../services/data-service";
import { CCard, CCardBody } from "@coreui/react";
import Loader from '../../../components/loader/Loader'
import Select from 'react-select';

export default function RiskDashboard({  }) {

    const { data:dbList, error, isFetching } = useGetDbListQuery()
    const [dbSelected, setDbSelected] = useState('');
    const [riskData, setRiskData] = useState();
    const [loading, setLoading] = useState(false)

    const handleDbChange = (value) => {
        
        setDbSelected(value);
       

  }

    const getDatabaseDrift = (db) => {
          setLoading(true)
          let params = {
            db_name: dbSelected.db_name,
            
          } 
          getDbRishDashboardData( params).then((response) => {
            setLoading(false)
            console.log("Schema Drift Response:", response?.data)
            setRiskData(response?.data)
            console.log("Schema Drift Response tables:", response?.data)
    
            // setLoading(false)
          }).catch((error) => {
            setLoading(false)
            console.log("Error fetching data:", error)
            alert("Error while fetching data")
          })
      }

    
    return (
        <div className="container-fluid p-4 bg-light min-vh-100">
             <h4 className="mb-4">Database Risk Dashboard</h4>

            <div className="row g-3 mb-3">
                    <div className="col-lg-12">
            
                       <CCard className="mb-4">
                         
                          <CCardBody>
                            <div>
                              <h4>Select Database</h4>
                            </div>
                            <div className="db-name-container">
             
                              <Select
                                  value={dbSelected} // Pass the full object here
                                  onChange={handleDbChange}
                                  options={dbList}
                                  getOptionValue={(option) => option.db_name} // Use 'id' as the value key
                                  getOptionLabel={(option) => option.db_name} // Use 'name' as the label key
                                  className="mb-3 select-container"
                              />
                              {/* <CFormSelect size="md" className="mb-3" aria-label="Large select example" onChange={(event) => setDbSelected(event.target.value)}>
                                <option>Select</option>
                                <option value={'all'}>All</option>
                                {dbList.map((db, index) => (
            
                                  <option value={db.db_name}>{db.db_name}</option>
            
            
                                ))}
                              </CFormSelect> */}
                            </div>
                            <div >
                              <button className="btn btn-primary" onClick={(event) => getDatabaseDrift()}>Get Risk Data</button>
                            </div>
                          </CCardBody>
                        </CCard>
            
            
                       
                    </div>
                  </div>

            {riskData && (
<>    

            <RiskSummary
                score={riskData.overall_risk_score}
                level={riskData.risk_level}
            />

            <RiskBreakdown breakdown={riskData.breakdown} />

            <RiskCards breakdown={riskData.breakdown} />

            <SecurityDetails security={riskData.breakdown.security_risk.details} />
                </>
            )}
            

            <Loader isLoading={loading} />

        </div>
    );
}
