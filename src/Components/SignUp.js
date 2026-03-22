import './SignUp.css';
import{useState} from 'react'
import{useNavigate}from 'react-router-dom'
function SignUp(){
    
   
     var [username, setUsername] = useState("");
     var [email, setEmail] = useState("");
     var [password, setPassword] = useState("");
     var [confirm, setConfirm] = useState("");
     var[error, setError] = useState("")

     var[usernameError, setUserNameError] = useState("");
     var[emailError, setEmailError] = useState("");
     var[passwordError, setPasswordError] = useState("");
     var[confirmError, setConfirmError] = useState("");
     var navigate = useNavigate();

      var go = () => {
        navigate("/signin")
      }
     var forU = (e) => {
        setUsername(e.target.value);
        setUserNameError("")
        setError("");
     }
     var forE = (e) => {
        setEmail(e.target.value);
        setEmailError("")
        setError("");
     }
     var forP = (e) =>{
        setPassword(e.target.value);
        setPasswordError("")
        setError("")
     }
     var forCP = (e) =>{
        setConfirm(e.target.value);
        setConfirmError("")
        setError("")
     }
   
     var SignUp = () => {
        
        if(username.length < 8){
            setUserNameError("user name must be greater than 8 character")
        }else{
             setUserNameError("")
        }
        if(username === ""){
            setUserNameError("username Required")
        }

        if(!email.endsWith("@gmail.com")){
            setEmailError("email must include @gmail.com")
        }else{
            setEmailError("")
        }
        if(email === ""){
            setEmailError("email required")
        } 

        if(password.length < 8 ){
            setPasswordError("password must be strong greater than 8 character")
        }else{
            setPasswordError("")
        }
        if(password === ""){
            setPasswordError("password required")
        }

        if(confirm !== password){
            setConfirmError("wrong password")
        }else{
            setConfirmError("")
        }

        if(confirm === ""){
            setConfirmError("required")
        }
        if(username.length > 8 && email.endsWith("@gmail.com") && password.length > 8 && confirm === password){
          
          setError("SignUp Successful")
        }else{
        
          setError("All fields are mandatory")
        }

     }

    return(
        <div className="su">
            <div className='re'>
            <h1>Sign Up</h1>
             <label>Username:</label> <br/>
             <input type='text' placeholder='username' onChange={forU}/> <br/>
             <span style={{color:"red"}}>{usernameError}</span> <br/>
             
             <label>Emailid:</label><br/>
             <input type='email' placeholder='emailid' onChange={forE}/><br/>
             <span style={{color:"red"}}>{emailError}</span> <br/>
            

             <label>Password</label> <br/>
             <input type='password' placeholder='password' onChange={forP}/> <br/>
             <span style={{color:"red"}} >{passwordError}</span> <br/>

             <label>Confirm Password</label> <br/>
             <input type='password' placeholder='Confirm password' onChange={forCP}/> <br/>
             <span style={{color:"red"}} >{confirmError}</span> <br/>

             <button onClick={SignUp}>Sign Up</button> <br/>
             <span style={{color: error==="SignUp successful"? "green":"red"}}>{error}</span> <br/>
              <hr/>
             <button onClick={go}>Already have an Account?</button>
            </div>
        </div>
    )
}
export default SignUp;