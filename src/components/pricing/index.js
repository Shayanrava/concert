import { Height } from '@mui/icons-material'
import { delay } from 'framer-motion'
import React, { useState } from 'react'
import { Zoom } from 'react-reveal'
import { position } from 'stylis'
import MyButton from '../utils/myButton'

function Pricing() {
    const [state, setState] = useState({
        pricing: [100, 150, 250],
        position: [' بالکن ', 'وسط ', 'جایگاه VIP'],
        desc: [
            "موقعیت در طبقه‌ی بالا و روبه‌روی صحنه، با دید کامل به سالن. مناسب برای افرادی که ترجیح می‌دهند اجرای کنسرت را از ارتفاع تماشا کنند. صندلی‌ها در این بخش ثابت و شماره‌دار هستند.",
            "و موقعیت در بخش مرکزی سالن، پشت جایگاه ویژه. دید مستقیم به صحنه و کیفیت صدای مطلوب. این جایگاه تعادلی بین دید خوب و فاصله‌ی مناسب از صحنه را فراهم می‌کند و موقعیتی استثنایی دارد .",
            "نزدیک‌ترین جایگاه به صحنه، با بهترین دید و کیفیت صدا. مناسب برای افرادی که می‌خواهند اجرای زنده را از نزدیک تجربه کنند. این بخش دارای صندلی‌های راحت‌تر و امکانات ویژه است."
        ],
        linkto: ["http://localhost3000/1", "http://localhost3000/2", "http://localhost3000/3"],
        delay: [500, 0, 500]
    })
    const showBox = () => {
        return state.pricing.map((item, index) => (
            <Zoom  delay={state.delay[index]} key={`${state.position}${index}`}>
                <div className='pricing_item'>
                    <div className='pricing_inner_wrapper'>
                        <div className='pricing_title'>
                            <span style={{ fontSize: "35px" }}>{item/*map is in price and item = price*/} هزار تومان </span>
                            <span style={{ fontSize: "20px" }}> {state.position[index]} </span>
                        </div>
                        <div className='pricing_description'>{state.desc[index]} </div>
                        <div className='pricing_buttons'>
                            <MyButton text="خرید" bck="#ffa800" color="white" link={state.linkto[index]} ></MyButton>
                        </div>
                    </div>
                </div>
            </Zoom>
        ))
    }
    return (
        <div className='bck_black'>
            <div className='center_wrapper pricing_section'>
                <h2> قیمت </h2>
                <div className='pricing_wrapper'>{showBox()} </div>
            </div>
        </div>
    )
}

export default Pricing