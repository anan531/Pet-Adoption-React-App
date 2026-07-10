import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Navigation from './Navigation'

const ViewPets = () => {

    const[data,changeData] = useState([])

        const fetchData = () => {

            axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/pet.json").then(

                (response) => {

                    changeData(response.data)

                }

            ).catch()

        }


        useEffect(

            () => {

                    fetchData()

            }, []
            
        )

  return (
    <div>
        <Navigation/>
<h4 align="center">ADOPT PETS</h4>

<div className="container">
    <div className="row g-3">
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

<div className="container">
    <div className="row g-3">
            {data.map(

                (value,index) => {

                    return(

        <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

        <div class="card">
  <img src={value.image} class="card-img-top"height="480" alt="..."/>
  <div class="card-body">
    <h5 class="card-title">{value.petName}</h5>
    <p class="card-text">Species:{value.species}</p>
    <p class="card-text">Breed:{value.breed}</p>
    <p class="card-text">Age:{value.age}</p>
    <p class="card-text">Gender:{value.gender}</p>
    <p class="card-text">Adoption Fee:{value.adoptionFee}</p>
    <a href="#" class="btn btn-outline-success">ADOPT ME</a>
  </div>
</div>
</div>

                    )

                }

            )}




        </div>
    </div>
</div>


        </div>
    </div>
</div>

   
  )
}

export default ViewPets