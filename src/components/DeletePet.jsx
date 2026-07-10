import React from 'react'
import Navigation from './Navigation'

const DeletePet = () => {
  return (
    <div>
<Navigation />
<h4 align="center">DELETE PET</h4>

<div className="container">
    <div className="row g-3">
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col xl-12 col-xxl-12">

            <div className="container">
                <div className="row g-3">
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

<label htmlFor="" className="form-label">Pet ID</label>
<input type="text" className="form-control" />

                    </div>
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

<button className="btn btn-outline-success">DELETE</button>

                    </div>
                </div>
            </div>
            
        </div>
    </div>
</div>

    </div>
  )
}

export default DeletePet