import { AppBar, IconButton, Toolbar } from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import React, { useState } from "react";
import SideDrawer from "./SideDrawer";

function Header() {
    const [drawerOpen, setDrawerOpen] = useState(false)

    function toggleDrawer(value) {
        setDrawerOpen(value)

    }
    return (
        <AppBar position="fixed" style={{
            backgroundColor: 'dodgerblue',
            boxShadow: "none",
            padding: "10px 0px",

        }}>
            <Toolbar>
                <div className="header_logo">
                    <div>
                        <div className="heder_logo_venue" style={{ fontSize: "20px" }}>
                            محسن چاووشی
                        </div>
                        <div className="header_logo_title">
                            کنسرت
                        </div>
                    </div>
                    <IconButton aria-label="Menu" color="inherit" onClick={() => toggleDrawer(true)}>
                        <MenuIcon ></MenuIcon>
                    </IconButton>
                </div>
                <SideDrawer open={drawerOpen} onClose={toggleDrawer} >

                </SideDrawer>
            </Toolbar>
        </AppBar>
    )


}

export default Header