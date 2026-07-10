import React from 'react'
import Navigation from './Navigation'

const AddPet = () => {
  return (
    <div>
<Navigation />
<div class="card">
  <div class="card-body">
    <h5 class="card-title" align="center">ADD PET</h5>

    <div className="container">
        <div className="row g-3">
            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">


    <div className="row g-3">
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Pet ID</label>
<input type="text" className="form-control" />

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Pet Name</label>
<input type="text" className="form-control" />

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Species</label>
<input type="text" className="form-control" />

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Breed</label>
<input type="text" className="form-control" />
            
        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Age</label>
<input type="text" className="form-control" />

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Gender</label>
<select name="" id="" className="form-control">
    <option className="options">Male</option>
    <option className="options">Female</option>
    <option className="options">Other</option>
</select>

        </div>

        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
<label htmlFor="" className="form-label">Vaccinated</label>
<select name="" id="" className="form-control">
    <option className="options">Yes</option>
    <option className="options">No</option>
</select>

        </div>


        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Adoption Fee</label>
<input type="text" className="form-control" />

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Image URL</label>
<input type="text" className="form-control" />

        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

<label htmlFor="" className="form-label">Description</label>
<textarea name="" id="" className="form-control"></textarea>
        </div>
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

<button className="btn btn-outline-success">Add Pet</button>

        </div>
    </div>


            </div>
        </div>
    </div>

  </div>
</div>

    </div>
  )
}

export default AddPet