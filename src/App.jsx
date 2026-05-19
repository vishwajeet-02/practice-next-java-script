import Topmenu from "./componenet/Topmainu";
import Benner from "./componenet/Benner";
import Mycard from "./componenet/Mycard";
import Footer from "./componenet/Footer";



const App=()=>{
  return(
    <>
   
      
      <Topmenu/>
      
      <Benner/>
    <div className="Mycard">
      <Mycard/>
      </div><br />
      <div className="Footer">
       
      <Footer />
      </div>

      </>
      
      
  
  )
}
export default App;