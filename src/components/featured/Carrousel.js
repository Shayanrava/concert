import React, { useState } from "react";
import Slider from "react-slick";
import slide_1 from "../../assets/images/mo_1.jpg"
import slide_2 from "../../assets/images/mo_2.jpg"
import slide_3 from "../../assets/images/mo_3.jpg"
import { Margin } from "@mui/icons-material";

function Carrousel() {
    var settings = {
        draggable:true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
    };

    return (
        <div>
            <Slider {...settings} style={{width:"100%" , Margin:"0px" }}>
                <div>
                    <div className="carrousel_image" style={{ background: `url(${slide_1})`, height: `${window.innerHeight}px`}} />
                </div>
                <div>
                    <div className="carrousel_image" style={{ background: `url(${slide_2})`, height: `${window.innerHeight}px` }}></div>
                </div>
                <div>
                    <div className="carrousel_image" style={{ background: `url(${slide_3})`, height: `${window.innerHeight}px` }}></div>
                </div>
            </Slider> 
        </div>
    )


}

export default Carrousel

