import {
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CButton,
} from "@coreui/react";
import LineageFlow from './LineageFlow'
import { getMetadataColumnLineage, getMetadataTableSamples } from "../../../services/data-service";
import { useEffect, useState } from "react";
import WideTable from "./WideTable";






const LineageModel = ({ visible, onClose, data }) => {

    const [loading, setLoading] = useState(false);
    const [details, setDetails] = useState('');
    const [samples, setSamples] = useState([]);
    console.log("CompareModal data:", data);


  const handleShowLineageModal = () => {
      
      
      setLoading(true)
        
        getMetadataColumnLineage(data).then((response) => {
          setLoading(false)
          
          setDetails(response?.data)
          console.log("Schema Drift Response tables:",   response?.data)
        //   setShowModal(true);
  
          // setLoading(false)
        }).error((err) => {
          setError("Failed to load metadata. Please try again.");
        })
  
      
    }


  const handleShowSamples = () => {
      
      console.log("handleShowSamples:", data)
      setLoading(true)
        
        let temp = {
          db: data.db,
          dbType : data.dbtype,
          table: data.table,
        }
        getMetadataTableSamples(temp).then((response) => {
          setLoading(false)
          
          setSamples(response?.data?.rows)
          console.log("Schema Drift Response tables:",   response?.data?.rows)
        //   setShowModal(true);
  
          // setLoading(false)
        }).catch((err) => {
          setError("Failed to load metadata. Please try again.");
        })
  
      
    }

    useEffect(() => {
        if (data) {
            try {
                if(data.type === 'lineage') {
                    handleShowLineageModal();
                } else {
                    handleShowSamples();
                }
            } catch (error) {
                
            }
        
        }   
    }, [data]);

    const handleOnClose = () => {   

        setDetails('');
        setSamples([]);
        onClose();
    }


  return (
    <CModal size="xl" visible={visible} onClose={handleOnClose}>
      <CModalHeader>
        <CModalTitle>
         {data?.type == 'lineage' ? 'Lineage View' : 'Sample Data View'}
         
        </CModalTitle>
      </CModalHeader>

      <CModalBody>
        

        
        {loading && <div className="loader-container">Fetching Data</div>}
        {details && <LineageFlow lineageData={details} />}
        {samples.length > 0 && 
            <WideTable data={samples} />
          
        }

      </CModalBody>

      <CModalFooter>
        <CButton color="secondary" onClick={handleOnClose}>
          Close
        </CButton>
      </CModalFooter>
    </CModal>
  );
};


export default LineageModel;