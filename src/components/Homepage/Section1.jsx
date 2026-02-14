import "./Section1.css"
import Vector from "../../assets/Vector.png"

const Section1 = () => {
  return (
    <div className="sec-1-container" id="home">
      <img className="img" src={Vector} alt="" />
      <p className="p-1">Join +5000 monthly advertisers</p>
      <h1>Streamline Your Billboard Management with Ease.</h1>
      <p className="p-2">Effortlessly find, book, and manage your billboard advertisements in one seamless platform, ensuring a smooth and efficient campaign experience.</p>
      <button className="btn-1">Get Started</button>
      <button className="btn-2">view available billboards</button>
    </div>
  )
}

export default Section1
