import axios from 'axios'
import React, { useState } from 'react'
import NavBar from './NavBar'

const AddTeam = () => {
    const [input, changeInput] = useState(
        {
            teamId: "",
            teamName: "",
            teamLeaderName: "",
            leaderEmail: "",
            leaderPhone: "",
            collegeName: "",
            numberOfMembers: "",
            projectTitle: "",
            problemStatement: "",
            techStack: "",
            mentorName: "",
            regDate: "",
            table: ""
        }
    )
    const inputHandler = (event) => {
        changeInput({ ...input, [event.target.name]: event.target.value })
    }
    const readValue = () => {
        console.log(input)
        axios.post("http://localhost:3000/add-entry", input).then(
            (response) => {
                console.log(response.data)
                alert("Entry added successfully")
            }
        ).catch(
            (error) => {
                console.log(error.response.data);
                alert(error.response.data.message);
            })
    }
    return (
        <div>
<NavBar/>
            <div className="container mt-4 mb-4">
                <div className="row">
                    <div className="col col-12 text-center">
                        <h1>Enter Team Details Here!</h1>
                        <div className="row g-4 mt-4">
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Team Id</label>
                                <input type="text" className="form-control" name="team"  value={input.teamId} onChange={inputHandler} />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Team Name</label>
                                <input type="text" className="form-control" name="teamName" value={input.teamName} onChange={inputHandler} />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Team Leader Name</label>
                                <input type="text" className="form-control" name="teamLeaderName" value={input.teamLeaderName} onChange={inputHandler} />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Leader Email</label>
                                <input type="text" className="form-control" name="leaderEmail" placeholder="abc@mail.com" value={input.leaderEmail} onChange={inputHandler} />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Leader Phone</label>
                                <input type="tel" className="form-control" name="leaderPhone"  value={input.leaderPhone} onChange={inputHandler} />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">College Name</label>
                                <input type="text" className="form-control" name="collegeName"  value={input.collegeName} onChange={inputHandler} />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Number of members</label>
                                <input type="text" className="form-control" name="numberOfMembers"  value={input.numberOfMembers} onChange={inputHandler} />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Project Title</label>
                                <input type="text" className="form-control" name="projectTitle"  value={input.projectTitle} onChange={inputHandler} />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Problem Statement</label>
                                <input type="text" className="form-control" name="problemStatement"  value={input.problemStatement} onChange={inputHandler} />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Tech Stack</label>
                                <input type="text" className="form-control" name="techStack"  value={input.techStack} onChange={inputHandler} />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Mentor Name</label>
                                <input type="text" className="form-control" name="mentorName"  value={input.mentorName} onChange={inputHandler} />

                            </div>

                            <div className="col col-12 col-sm-6 col-md-4">
                                <label htmlFor="" className="form-form">Date</label>
                                <input type="date" className="form-control" name="regDate" value={input.regDate} onChange={inputHandler} />
                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">
                                <label htmlFor="" className="form-form">Table</label>
                                <input type="text" className="form-control" name="table" value={input.table} onChange={inputHandler} />
                            </div>
                            <div className="col col-12">

                                <button className="btn btn-success" onClick={readValue}>Submit</button>

                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default AddTeam