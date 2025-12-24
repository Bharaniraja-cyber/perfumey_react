import one from '../assets/images/one.jpg'
import two from '../assets/images/two.webp'
import three from '../assets/images/three.webp'

function Product(){
    return(
      <div className='product'>
        <div className='product_det'>
          <img src={one} alt="one" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea aliquid necessitatibus totam quae ex aliquam!</p>
        </div>
        <div className='product_det'>
          <img src={two} alt="two" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima similique illo fuga saepe. Quasi, assumenda.</p>
        </div>
        <div className='product_det'>
          <img src={three} alt="three" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem adipisci libero totam cumque doloremque accusamus.</p>
        </div>
        
      </div>
    )
}


export default Product