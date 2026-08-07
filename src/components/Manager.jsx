import React from 'react';
import { useRef, useState, useEffect } from 'react';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import 'react-toastify/dist/ReactToastify.css';
import './Manager.css';


const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])
    const [showPasswords, setShowPasswords] = useState({})

    const toggleShowPasswordInTable = (id) => {
        setShowPasswords(prev => ({
            ...prev,
            [id]: !prev[id]
        }))
    }

    useEffect(() => {
        let passwords = localStorage.getItem("passwords");
        if (passwords) {
            setPasswordArray(JSON.parse(passwords))
        }
    }, [])

    const copyText = (text) => {
        toast('Copied to clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
        navigator.clipboard.writeText(text)
    }

    const showPassword = () => {
        passwordRef.current.type = "text"
        console.log(ref.current.src)
        if (ref.current.src.includes("icons/eyecross.png")) {
            ref.current.src = "icons/eye.png"
            passwordRef.current.type = "password"
        }
        else {
            passwordRef.current.type = "text"
            ref.current.src = "icons/eyecross.png"
        }
    }

    const savePassword = () => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
            setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            console.log([...passwordArray, form])
            setform({ site: "", username: "", password: "" })
            toast('Password saved!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
        else {
            toast('Error: Password not saved!');
        }
    }

    const deletePassword = (id) => {
        console.log("Deleting password with id ", id)
        let c = confirm("Do you really want to delete this password?")
        if (c) {
            setPasswordArray(passwordArray.filter(item => item.id !== id))
            localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
            toast('Password Deleted!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
    }

    const editPassword = (id) => {
        console.log("Editing password with id ", id)
        setform(passwordArray.filter(i => i.id === id)[0])
        setPasswordArray(passwordArray.filter(item => item.id !== id))
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />

            <div className="manager-bg">
                <div className="manager-glow"></div>
            </div>

            <div className="manager-wrapper mycontainer">
                <h1 className="manager-title">
                    <span className="text-green-500"> &lt;</span>
                    <span>Pass</span><span className="text-green-500">Manager/&gt;</span>
                </h1>
                <p className="manager-subtitle">Your own Password Manager</p>

                <div className="form-container">
                    <input value={form.site} onChange={handleChange} placeholder='Enter website URL' className="form-input" type="text" name="site" id="site" />

                    <div className="form-row">
                        <input value={form.username} onChange={handleChange} placeholder='Enter Username' className="form-input" type="text" name="username" id="username" />

                        <div className="password-input-wrapper">
                            <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className="form-input" type="password" name="password" id="password" />
                            <span className="eye-icon-btn" onClick={showPassword}>
                                <img ref={ref} className="eye-icon" width={26} src="icons/eye.png" alt="eye" />
                            </span>
                        </div>
                    </div>

                    <button onClick={savePassword} className="save-btn">
                        <lord-icon src="https://cdn.lordicon.com/jgnvfzqg.json" trigger="hover"></lord-icon>
                        Save
                    </button>
                </div>

                <div className="passwords-container">
                    <h2 className="passwords-title">Your Credentials</h2>
                    {passwordArray.length === 0 && <div> No passwords to show</div>}

                    {passwordArray.length !== 0 &&
                        <div className="table-responsive-wrapper">
                            <table className="passwords-table">
                                <thead className="table-head">
                                    <tr>
                                        <th>Site</th>
                                        <th>Username</th>
                                        <th>Password</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="table-body">
                                    {passwordArray.map((item, index) => {
                                        return <tr key={index}>
                                            <td className="table-cell">
                                                <div className="cell-content">
                                                    <a href={item.site} target='_blank' rel="noreferrer">{item.site}</a>
                                                    <div className="copy-btn" onClick={() => { copyText(item.site) }} title="Copy URL">
                                                        <lord-icon style={{ "width": "20px", "height": "20px", "paddingTop": "3px", "paddingLeft": "3px" }} src="https://cdn.lordicon.com/iykgtsbt.json" trigger="hover"></lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="table-cell">
                                                <div className="cell-content">
                                                    <span>{item.username}</span>
                                                    <div className="copy-btn" onClick={() => { copyText(item.username) }} title="Copy Username">
                                                        <lord-icon style={{ "width": "20px", "height": "20px", "paddingTop": "3px", "paddingLeft": "3px" }} src="https://cdn.lordicon.com/iykgtsbt.json" trigger="hover"></lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="table-cell">
                                                <div className="cell-content">
                                                    <span>{showPasswords[item.id] ? item.password : "••••••••"}</span>
                                                    <div className="action-icons-group">
                                                        <div className="copy-btn" onClick={() => { copyText(item.password) }} title="Copy Password">
                                                            <lord-icon style={{ "width": "20px", "height": "20px", "paddingTop": "3px", "paddingLeft": "3px" }} src="https://cdn.lordicon.com/iykgtsbt.json" trigger="hover"></lord-icon>
                                                        </div>
                                                        <div className="toggle-btn" onClick={() => { toggleShowPasswordInTable(item.id) }} title={showPasswords[item.id] ? "Hide Password" : "Show Password"}>
                                                            <img className="table-eye-icon" src={showPasswords[item.id] ? "icons/eyecross.png" : "icons/eye.png"} alt="toggle show" width={18} height={18} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="table-cell action-cell">
                                                <span className="action-icon" onClick={() => { editPassword(item.id) }} title="Edit">
                                                    <lord-icon src="https://cdn.lordicon.com/gwlusjdu.json" trigger="hover" style={{ "width": "20px", "height": "20px" }}></lord-icon>
                                                </span>
                                                <span className="action-icon" onClick={() => { deletePassword(item.id) }} title="Delete">
                                                    <lord-icon src="https://cdn.lordicon.com/skkahier.json" trigger="hover" style={{ "width": "20px", "height": "20px" }}></lord-icon>
                                                </span>
                                            </td>
                                        </tr>
                                    })}
                                </tbody>
                            </table>
                        </div>}
                </div>
            </div>
        </>
    )
}

export default Manager;