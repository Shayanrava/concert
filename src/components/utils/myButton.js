import React from 'react'
import Button from '@mui/material/Button';
import icon_ticket from "../../assets/icons/ticket.png"

function MyButton(props) {

    return (
        <Button variant="contained" href={props.link} size="small" style={{
            backgroundColor: props.bck,
            color: props.color,
        }}>
            <img  src={icon_ticket} className="iconImage " alt='icon_button' />
            {props.text}
        </Button>
    )
}

export default MyButton
