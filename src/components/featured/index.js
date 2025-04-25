import React, { useState } from "react";
import Carrousel from "./Carrousel";
import Countdown from "./Countdown";
import { Margin } from "@mui/icons-material";

function Featured() {

    return (
        <div style={{ position: "relative" }}>
            <Carrousel></Carrousel>
            <div className="artist_name">
                <div className="wrapper">
                    محسن چاووشی
                </div>
            </div>
            <Countdown></Countdown>
        </div>
    )


}

export default Featured

