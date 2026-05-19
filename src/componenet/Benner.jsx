import Carousel from 'react-bootstrap/Carousel';
import new1 from '../images/new1.jpg';
import new2 from '../images/new2.jpg';
import new3 from '../images/new3.jpg';
const Benner = () => {
  return (
   <>
   
   <Carousel fade>
      <Carousel.Item>
        <img src={new1} width="100%" height="600" />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
         <img src={new2} width="100%" height="600"/>
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
         <img src={new3} width="100%" height="600" />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
   
   
   
   </>
  );
};

export default Benner;