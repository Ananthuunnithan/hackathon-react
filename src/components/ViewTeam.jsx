import axios from 'axios'
import React, { useEffect, useState } from 'react'
import NavBar from './NavBar'

const ViewTeam = () => {
    const[data,changeData]=useState([])
    const fetchData=()=>{
        axios.get("http://localhost:3000/view").then(
            (response)=>{
                changeData(response.data)
            }
        ).catch((error)=>{
            console.log(error)
        })
    }

    useEffect(
        ()=>{
            fetchData()
        },[]
    )
    return (
        <div>
<NavBar/>
            <table className="table text-center table-bordered custom-table border-dark">
                <thead className="table-dark">
                    <tr>
                        <th scope="col">Team ID</th>
                        <th scope="col">Team Name</th>
                        <th scope="col">Team Leader</th>
                        <th scope="col">Leader Email</th>
                        <th scope="col">Leader Phone</th>
                        <th scope="col">College Name</th>
                        <th scope="col">Members</th>
                        <th scope="col">Project Title</th>
                        <th scope="col">Problem Statement</th>
                        <th scope="col">Tech Stack</th>
                        <th scope="col">Mentor Name</th>
                        <th scope="col">Registration Date</th>
                        <th scope="col">Table No.</th>
                    </tr>
                </thead>

                <tbody>
                    {data.map((value, index) => {
                        return (
                            <tr key={value.teamId}>
                                <td>{value.teamId}</td>
                                <td>{value.teamName}</td>
                                <td>{value.teamLeaderName}</td>
                                <td>{value.leaderEmail}</td>
                                <td>{value.leaderPhone}</td>
                                <td>{value.collegeName}</td>
                                <td>{value.numberOfMembers}</td>
                                <td>{value.projectTitle}</td>
                                <td>{value.problemStatement}</td>
                                <td>{value.techStack}</td>
                                <td>{value.mentorName}</td>
                                <td>{value.regDate}</td>
                                <td>{value.table}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>

        </div>
    )
}

export default ViewTeam