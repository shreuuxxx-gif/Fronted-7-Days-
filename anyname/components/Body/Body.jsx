import React from 'react'
import "./Body.css"

const Body = ({value}) => {
    const { name, price, delivery, resimg } = value;

  return (
    <div>
        <div>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT66d8jsPBIoaw0xeBZWHL_T9OQPOBJDKeAlg&s" alt="" className='img'/>
        </div>
        <div>
            <img src="" alt="https://www.cubesnjuliennes.com/wp-content/uploads/2021/03/Best-Mutton-Biryani-Recipe.jpg" className='img' />
        </div>
        <div>
            <img src="https://www.cubesnjuliennes.com/wp-content/uploads/2021/03/Best-Mutton-Biryani-Recipe.jpg" alt="" className='img' />
        </div>
    </div>
  )
}

export default Body