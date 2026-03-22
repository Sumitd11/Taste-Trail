import {useNavigate} from 'react-router-dom'

function Welcome(){

    var navigate = useNavigate();

    function proceed(){
        navigate('/signin')
    }

    return(<div className="welcome">
        <div className="welcome-container">
            <h1 className="wh">WelCome To Taste Trail</h1>
        <button onClick={proceed} className="proceed">Wel Come</button>
        </div>
    </div>)
}
export default Welcome;