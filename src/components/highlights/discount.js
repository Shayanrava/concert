import { digitsEnToFa } from 'persian-tools2';
import React, { useEffect, useState } from 'react';
import { Fade } from "react-awesome-reveal";
import { Slide } from 'react-reveal';
import MyButton from '../utils/myButton';



function Discount() {
  const [isInitial, setIsInitial] = useState(true)
  const [discountStart, setDiscountStart] = useState(0)
  const discountEnd = 30
  const percentage = () => {
    setIsInitial(false)
    if (discountStart < discountEnd) {
      setDiscountStart((discountStart) => discountStart + 1)
    }
  }

  useEffect(() => {
    if (!isInitial) {
      setTimeout(() => {
        percentage()
      }, 30);
    }
  }, [discountStart])
  return (
    <div className='center_wrapper'>
      <div className='discount_wrapper'>
        <Fade triggerOnce onVisibilityChange={(inView) => inView && percentage()}>
          <div className="discount_percentage">
            <span>{digitsEnToFa(discountStart)}%</span>
            <span>تخفیف</span>
          </div>
        </Fade>
        <Slide left>
          <div className='discount_description '>
            <h3> خرید قبل از {digitsEnToFa(1)}  تیر</h3>
            <p>
              تا قبل از یکم تیرماه، با خرید بلیت کنسرت محسن چاوشی از تخفیف ویژه ۳۰٪ بهره‌مند شوید.
              این فرصت طلایی را از دست ندهید و لحظاتی ناب و فراموش‌نشدنی را در کنار آثار ماندگار او تجربه کنید.
            </p>
            <MyButton text="خرید" bck="#ffa800" color="white" link="https://www.w3schools.com/"></MyButton>
          </div>
        </Slide>
      </div>
    </div>
  );
}

export default Discount;

