import { useEffect } from "react";

function About(){


    // useEffect(() =>{
    //   AboutUs();
    // },[])

    // const AboutUs = ()=>{


    // }
    return(<div className="about">
         <h1>Hi, I am Sumit Dongare</h1>
         <p>
        Welcome to Our Company! We are dedicated to providing the best services
        to our customers. Our mission is to deliver high-quality products with
        exceptional customer support.
      </p>
      <p>
        Founded in 2020, Our Company has rapidly grown by focusing on
        innovation and customer satisfaction. Our talented team of professionals
        works tirelessly to meet and exceed your expectations.
      </p>
      <h2>Our Values</h2>
      <ul>
        <li>Customer-first approach</li>
        <li>Innovation and creativity</li>
        <li>Integrity and transparency</li>
        <li>Continuous improvement</li>
      </ul>
    </div>)
}
export default About;