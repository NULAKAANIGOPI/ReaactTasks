import React, { useState } from 'react';
import './FormEx.css';
export default function FormEx() {
    let [name, setName] = useState("")
    let handleName = (e) => {
        setName(e.target.value);
    }
    let [email, setEmail] = useState(" ")
    let handleEmail = (e) => {
        setEmail(e.target.value);
    }
    let [password, setPassword] = useState(" ")
    let handlePassword = (e) => {
        setPassword(e.target.value);
    }
    let [contact, setContact] = useState("")
    let handleContact = (e) => {
        setContact(e.target.value);
    }
    let [gender, setGender] = useState("")
    let handleGender = (e) => {
        setGender(e.target.value);
    }
    let [course, setCourse] = useState([])
    // let handleCourse = (e) => {
    //     setCourse(e.target.value);
    // }
    let handleCourse = (e) => {
        if (e.target.checked) {
            setCourse([...course, e.target.value]);
        } else {
            setCourse(course.filter((c) => c !== e.target.value));
        }
    }
    let [address, setAddress] = useState("")
    let handleAddress = (e) => {
        setAddress(e.target.value);
    }
    let handleSubmit = (e) => {
        e.preventDefault();
        console.log("Name :" + name);
        console.log("Email :" + email);
        console.log("Password :" + password);
        console.log("Contact :" + contact);
        console.log("Gender :" + gender);
        console.log("Course :", course);
        console.log("Address :" + address);
    }
    return (
        <div className='container'>
            <div className='card' >
                <h1>Registration Form</h1>
                <form method="post" onSubmit={handleSubmit} >
                    <div className="box">
                        <label>Name:</label>
                        <input type="text" onChange={handleName} />
                    </div>
                    <div className="box">
                        <label>Email:</label>
                        <input type="email" onChange={handleEmail} />
                    </div>
                    <div className="box">
                        <label>Password:</label>
                        <input type="password" onChange={handlePassword} />
                    </div>
                    <div className="box">
                        <label>Contact:</label>
                        <input type="text" name="contact" onChange={handleContact} />
                    </div>
                    <div className="box">
                        <label>Gender:</label>
                        <div className="radio-group">
                            <label className="choice">
                                <input type="radio" name="gender" value="Male" onChange={handleGender} required /> Male
                            </label>
                            <label className="choice">
                                <input type="radio" name="gender" value="Female" onChange={handleGender} /> Female
                            </label>
                            <label className="choice">
                                <input type="radio" name="gender" value="Other" onChange={handleGender} /> Other</label>
                        </div>
                    </div>
                    <div className="box">
                        <label>Course:</label>
                        <div className="course-grid">
                            <label className="course-option">
                                <input type="checkbox" value="Java" onChange={handleCourse} /> Java
                            </label>
                            <label className="course-option">
                                <input type="checkbox" value="Python" onChange={handleCourse} /> Python
                            </label>
                            <label className="course-option">
                                <input type="checkbox" value="Web Development" onChange={handleCourse} /> Web Development
                            </label>
                            <label className="course-option">
                                <input type="checkbox" value="Data Science" onChange={handleCourse} /> Data Science
                            </label>
                        </div>
                    </div>
                    <div className="box">
                        <label>Address:</label>
                        <select name="address" onChange={handleAddress} required>
                            <option value="">Select Address</option>
                            <option value="Eluru">Eluru</option>
                            <option value="Vijayawada">Vijayawada</option>
                            <option value="Hyderabad">Hyderabad</option>
                            <option value="Chennai">Chennai</option>
                            <option value="Bangalore">Bangalore</option>
                            <option value="Visakhapatnam">Visakhapatnam</option>
                        </select>
                    </div>
                    <button type="submit" className='submit'>Submit</button>
                </form>
            </div>
        </div>
    )
}

