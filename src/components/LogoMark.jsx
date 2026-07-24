import {contactConfig as c} from "../config/contact";
export default function LogoMark(){
return <img className="logo" src={c.logoImage} onError={(e)=>e.currentTarget.style.display="none"} />;
}