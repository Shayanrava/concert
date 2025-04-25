import React from 'react'
import Zoom from 'react-reveal/Zoom';
import icon_calender from '../../assets/icons/calendar.png'
import icon_location from '../../assets/icons/location.png'
import { digitsEnToFa } from 'persian-tools2';


function ConcertInfo() {
    return (
        <div className='bck_black negetiv_margin_top' >
            <div className='center_wrapper'>
                <div className='cn_wrapper'>
                    <Zoom duration={500} >
                        <div className='cn_item'>
                            <div className='cn_outer'>
                                <div className='cn_inner'>
                                    <div className='cn_icon_square bck_red'></div>
                                    <div className='cn_icon' style={{background:`url(${icon_calender})`}}></div>
                                    <div className='cn_title '> تاریخ و زمان کنسرت </div>
                                    <div className='cn_desc'> شنبه {digitsEnToFa(20)} اردیبهشت {digitsEnToFa(1404)} </div>
                                </div>
                            </div>
                        </div>
                    </Zoom>

                    <Zoom duration={500} delay={150}>
                        <div className='cn_item'>
                            <div className='cn_outer'>
                                <div className='cn_inner'>
                                    <div className='cn_icon_square bck_yellow'></div>
                                    <div className='cn_icon' style={{background:`url(${icon_location})`}}></div>
                                    <div className='cn_title '> محل برگزاری </div>
                                    <div className='cn_desc'> تهران، بزرگراه همت ، برج میلاد </div>
                                </div>
                            </div>
                        </div>
                    </Zoom>
                </div>
            </div>
        </div>
    )
}

export default ConcertInfo