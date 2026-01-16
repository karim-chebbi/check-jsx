import React from 'react'
import ReactStars from 'react-stars';
import { product } from '../product';

const Rate = () => {
  return (
    <ReactStars
      value={product.rate}
      half={false}
      count={5}
      size={30}
      color2={"#ffd700"}
      edit={false}
    />
  );
}

export default Rate