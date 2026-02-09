import React, { useState } from 'react';
import { RingLoader } from 'react-spinners';
import './loader.css'

const Loader = ({isLoading}) => {

    if (!isLoading) return null

    return (

        <div className="loader-overlay">
            
            <div className="loader-container">
                <RingLoader
                    color={'#26667F'}
                    loading={isLoading}
                    // cssOverride={override}
                    size={150}
                    aria-label="Loading Spinner"
                    data-testid="loader"
                />
            </div>
        </div>
       
    )
}

export default Loader
