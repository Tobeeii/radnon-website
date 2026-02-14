import "./Section2.css"
import Logo from "../../assets/Logos.png"
import Logo1 from "../../assets/Logo 1.png"
import Logo2 from "../../assets/Logo 2.png"
import Logo3 from "../../assets/Logo 3.png"
import Logo4 from "../../assets/Logo 4.png"
import Logo5 from "../../assets/Logo 5.png"
import Logo7 from "../../assets/Logo 7.png"

const Section2 = () => {
  return (
    <div className="sec-2-container">
      <h6>OUR HAPPY CLIENTS</h6>
      <div className="logo">
        <img className= "logos" src={Logo} alt="" />
        <img className= "logo-7" src={Logo7} alt="" />
        <img className= "logo-1" src={Logo1} alt="" />
        <img className= "logo-2" src={Logo2} alt="" />
        <img className= "logo-3" src={Logo3} alt="" />
        <img className= "logo-4" src={Logo4} alt="" />
        <img className= "logo-5" src={Logo5} alt="" />
      </div>
    </div>
  )
}

export default Section2
