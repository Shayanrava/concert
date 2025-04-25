import { Drawer, List, ListItem } from "@mui/material";
import React, { useState } from "react";

function SideDrawer(props) {

    const { open, onClose } = props

    return (
        <Drawer anchor="right" open={open} onClose={() => onClose(false)}>
            <List component="nav">

                <ListItem button onClick={() => console.log("")}>
                    زمان باقی مانده
                </ListItem>

                <ListItem button onClick={() => console.log("")}>
                    توضیحات کنسرت
                </ListItem>

                <ListItem button onClick={() => console.log("")}>
                    ویژه ها
                </ListItem>

                <ListItem button onClick={() => console.log("")}>
                    قیمت
                </ListItem>

                <ListItem button onClick={() => console.log("")}>
                    آدرس
                </ListItem>
            </List>
        </Drawer>
    )


}

export default SideDrawer
