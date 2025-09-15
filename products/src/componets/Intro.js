import React from 'react'
import hplaptop from "../assests/hp.jpg";

const Intro = () => {
  return (
    <div>
        <img src={hplaptop} alt="laptop"/>
      <h1>Laptop</h1>
      <p>
        A laptop is a portable personal computer designed for mobile use. They
        are fitted with a keyboard. A laptop is a portable computer designed for
        convenience and mobility, combining a screen, keyboard, and trackpad in
        a single, compact unit. It offers the functionality of a desktop
        computer but with the advantage of portability, making it ideal for
        work, study, and entertainment on the go.
      </p>
    </div>
  );
}

export default Intro
