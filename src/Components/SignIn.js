
import './SignIn.css';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function SignIn() {
  const users = [
    { id: 1, uName: "Sumit", pass: "su123" },
    { id: 2, uName: "Yash", pass: "ya123" },
    { id: 3, uName: "Smair", pass: "sa123" },
    { id: 4, uName: "Nikhil", pass: "ns123" },
    { id: 5, uName: "Chaitanya", pass: "cp123"},
    { id: 6, uName: "Hemant", pass: "hr123"}
  ];

  var navigate = useNavigate();
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [error, setError] = useState("");

  const forU = (e) => {
    setU(e.target.value);
    setError(""); // clear error when user types
  };

  const forP = (e) => {
    setP(e.target.value);
    setError(""); // clear error when user types
  };

  const login = () => {
    const matchedUser = users.find(user => u === user.uName && p === user.pass);

    if (matchedUser) {
      navigate("/home");
    } else {
      setError("Invalid username or password");
    }   
  };
    var navigate = useNavigate()
    var su = () => {
      navigate("/signup");
    };
  return (
    <div className="si">
      <div className="in">
        <h1>Sign In</h1>
        <label>Please Enter Username...</label><br />
        <input className='ui' type='text' placeholder='Username...' onChange={forU} /><br /><br />
        <label>Please enter Password...</label><br />
        <input className='pa' type='password' placeholder='Password...' onChange={forP} /><br/>
        <p className="error-msg">{error}</p> <br/>
        <button className='btn' onClick={login}>Login</button>
        
        <hr/>

        <button className='ca' onClick={su} >Create New Account</button>
        



        

        {/* Debug output – can remove in production */}
        
      </div>
    </div>
  );
}

export default SignIn;
