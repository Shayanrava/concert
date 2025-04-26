import React from 'react'
import { Fade } from "react-awesome-reveal";

function Footer() {
  return (
    <footer className='bck_red'>
        <Fade delay={500}>
            <div> کنسرت چاووشی </div>
            <div className='footer_copyright'> تمامی حقوق این وبسایت محفوظ می باشد </div>
        </Fade>
    </footer>
    
  )
}

export default Footer