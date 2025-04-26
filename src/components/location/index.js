import React from 'react'

function Location() {
    return (
        <div className='location_wrapper'>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d73294.78990187227!2d51.33597106716621!3d35.72123346742178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f8e0710d5918403%3A0x74f5290b67841378!2z2KjYsdisINmF24zZhNin2K8!5e0!3m2!1sfa!2s!4v1745684754600!5m2!1sfa!2s"
                width="100%"
                height="500px"
                allowFullScreen
                referrerpolicy="no-referrer-when-downgrade">
            </iframe>
            <div className='location_tag'>
                <div style={{fontSize:"25px"}}> موقعیت مکانی </div>
            </div>
        </div>
    )
}

export default Location