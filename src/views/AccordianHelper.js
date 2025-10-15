import React, { useState } from "react";
import { NavLink } from "react-router-dom";

import { Nav } from "react-bootstrap";
const activeRoute = (routeName) => {
  return location.pathname.indexOf(routeName) > -1 ? "active" : "";
};
function AccordianHelper({ prop }) {
  const [toogle, settoogle] = useState(false);

  const handletoogle = () => settoogle(!toogle);
  return (
    <>
    <NavLink
    to={prop.layout + prop.path}
    className="nav-link d-flex align-items-center justify-content-between"
    activeClassName="active"
    onClick={handletoogle}
  >
   
   <span className="d-flex align-items-center"><i className={prop.icon} />
    <p>{prop.name}</p></span>
  {prop.accordian?  <i className={` nc-icon ${toogle?'nc-stre-down':'nc-stre-right'} `} style={{marginRight:'4px'}}></i>:null}
  </NavLink>
  {toogle?(prop.accordian?
     <Nav>
       {prop.accordianpath?.map((item, key) => {
        if (!item.redirect)
          return (
            <li
              className={ 
                item.upgrade
                  ? "active active-pro"
                  : activeRoute(item.layout + item.path)
              }
              key={key}
            >
              {item?.accordian ? null : (
                <NavLink
                  to={item.layout + item.path}
                  className="nav-link"
                  activeClassName="active"
                >
                  <i className={item.icon} />
                  <p>{item.name}</p>
                </NavLink>
              )}
              
            </li>
          );
        return null;
      })}
    </Nav>:null):null}
    </>
  );
}

export default AccordianHelper;
