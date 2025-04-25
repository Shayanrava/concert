import React from 'react';
import { motion } from 'framer-motion';
import { Slide } from 'react-reveal';
import { digitsEnToFa } from 'persian-tools2';

function Discount() {

  return (
    <div className='center_wrapper'>
      <div className='discount_wrapper'>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className='discount_percentage'
        >
          <span>30%</span>
          <span> تخفیف </span>
        </motion.div>
      </div>
      <Slide>
       <div className='disc'></div>
      </Slide>
    </div>
  );
}

export default Discount;

