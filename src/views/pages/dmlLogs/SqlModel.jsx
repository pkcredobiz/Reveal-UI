import {
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CButton,
} from "@coreui/react";
import Editor from "@monaco-editor/react";






const SqlModel = ({ visible, onClose, data }) => {

    
   
    
    console.log("CompareModal data:", data);



    const handleOnClose = () => {   

       
        onClose();
    }


  return (
    <CModal size="xl" visible={visible} onClose={handleOnClose}>
      <CModalHeader>
        <CModalTitle>
          SQL Statement
         
        </CModalTitle>
      </CModalHeader>

      <CModalBody>
        

        
        <div className="rounded-xl overflow-hidden border">
                    <Editor
                      height="300px"
                      defaultLanguage="sql"
                      value={data}
                      theme="vs-light"
                      options={{
                        readOnly: true,
                        minimap: { enabled: false },
                        fontSize: 13,
                        scrollBeyondLastLine: false,
                        wordWrap: "on",
                        padding: { top: 12, bottom: 12 }
                      }}
                    />

          </div>
       

      </CModalBody>

      <CModalFooter>
        <CButton color="secondary" onClick={handleOnClose}>
          Close
        </CButton>
      </CModalFooter>
    </CModal>
  );
};


export default SqlModel;