import { useRouteError } from "react-router-dom"
function Error(){
  const err = useRouteError();
  console.log(err);
  
    return(
        <div>
            <h1>OPPss...!</h1>
            <p>Something went wrong...!</p>
            {/* <h3>{err.status}:{err.statusText}</h3> */}
        </div>
    )
}
export default Error;