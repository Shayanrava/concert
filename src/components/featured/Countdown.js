import React, { useEffect, useState } from 'react'
import { Slide } from 'react-reveal'
import { digitsEnToFa } from 'persian-tools2';

function Countdown() {
    const dedline = "May, 9,2025"
    const [days, setDays] = useState("00")
    const [hours, setHours] = useState("00")
    const [minutes, setMinutes] = useState("00")
    const [seconds, setSeconds] = useState("00")

    const countDownCalculator = (dedline) => {
        const time = Date.parse(dedline) - Date.parse(new Date())

        if (time < 0) {
            console.log("date passed")
        } else {
            const mySeconds = Math.floor((time / 1000) % 60)
            const myMinutes = Math.floor((time / 1000) / 60 % 60)
            const myHours = Math.floor((time / 1000) / 3600 % 24)
            const myDays = Math.floor((time / 1000) / 86400)

            setSeconds(String(mySeconds).padStart(2, '0'))
            setMinutes(String(myMinutes).padStart(2, '0'))
            setHours(String(myHours).padStart(2, '0'))
            setDays(String(myDays))
        }
    }

    useEffect(() => {
        setInterval(() => {
            countDownCalculator(dedline)
        }, 1e3)

    }, [])

    return (
        <Slide right delay={1000}>
            <div className='countdown_wrapper'>
                <div className='countdown_top'>
                    شروع کنسرت در
                </div>
                <div className='countdown_bottom '>
                    <div className='countdown_item'>
                        <div className='countdown_time'> {digitsEnToFa(days)} </div>
                        <div className='countdown_tag'>  روز </div>
                    </div>

                    <div className='countdown_item'>
                        <div className='countdown_time'>{digitsEnToFa(hours)}</div>
                        <div className='countdown_tag'> ساعت  </div>
                    </div>

                    <div className='countdown_item'>
                        <div className='countdown_time'> {digitsEnToFa(minutes)} </div>
                        <div className='countdown_tag'> دقیقه </div>
                    </div>

                    <div className='countdown_item'>
                        <div className='countdown_time'> {digitsEnToFa(seconds)} </div>
                        <div className='countdown_tag'> ثانیه </div>
                    </div>
                </div>
            </div>
        </Slide>

    )
}

export default Countdown

