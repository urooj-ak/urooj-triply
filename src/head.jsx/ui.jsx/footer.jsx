import { NavLink } from "react-router-dom";
import footercontact from "../../api/footerapi.json";
import { MdPlace, MdCall, MdEmail } from "react-icons/md";

export const Footers = () => {

  const footerIcon = {
    location: <MdPlace />,
    phone: <MdCall />,
    email: <MdEmail />
  };

  return (
    <footer className="footer-section">
      <div className="container grid grid-three-cols">
        {footercontact.map((curData, index) => {
          const { icon, title, details } = curData;

          return (
            <div className="footer-contact" key={index}>
              <div className="icon">
                {footerIcon[icon]}
              </div>

              <div className="footer-contact-text">
                <p className="footer-title">{title}</p>
                <p className="footer-details">{details}</p>
              </div>
            </div>
          );
        })}
      </div>
    
      <div className=" copyright-area">
        <div className="copywrite-content">

          <p> 
            copyright &copy=2026, All Right Reserved
          </p> 
          <NavLink to="https://www.w3schools.com/react/" target="blank">
          reactbyuj
          </NavLink>
        </div>
      
<div className="footer-menu">
  <ul>
    <li>
      <NavLink to="/">home</NavLink>
    </li>
    <li>
      <NavLink to="/contact">contact</NavLink>
    </li>
  </ul>
</div>
</div>
    </footer>
  );
};     