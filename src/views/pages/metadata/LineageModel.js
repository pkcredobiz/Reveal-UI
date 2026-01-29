import {
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CButton,
} from "@coreui/react";
import LineageFlow from './LineageFlow'
import { getMetadataColumnLineage } from "../../../services/data-service";
import { useEffect, useState } from "react";






const LineageModel = ({ visible, onClose, data }) => {

    const [loading, setLoading] = useState(false);
    const [details, setDetails] = useState('');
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

    useEffect(() => {
        if (data) {
            try {
                handleShowLineageModal();
            } catch (error) {
                
            }
        
        }   
    }, [data]);

    const handleOnClose = () => {   

        setDetails('');
        onClose();
    }


  return (
    <CModal size="xl" visible={visible} onClose={handleOnClose}>
      <CModalHeader>
        <CModalTitle>
         Lineage View
        </CModalTitle>
      </CModalHeader>

      <CModalBody>
        

        
        {loading && <div className="loader-container">Fetching Data</div>}
        {details && <LineageFlow lineageData={details} />}
      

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