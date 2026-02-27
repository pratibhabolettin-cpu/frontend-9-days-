import React from 'react'

const Navbar = () => {
  return (
    
    <div>
     
      <div  style={{display:"flex",justifyContent:"space-around",boxShadow:"5px 5px 10px grey",backgroundColor:"pink"}}>
       
        <div   style={{display:"flex",flexDirection:"row",gap:"50px", backgroundColor:"pink",fontFamily:"inherit",fontSize:"30px"}}>
   
         <h1> Dote-Key!! </h1>
          <h4 style={{paddingTop:"10px" }}>Menu</h4>
          <h4  style={{paddingTop:"10px"}}>Deals</h4>
        </div>
  
        <div style={{display:"flex",flexDirection:"row",gap:"50px",fontFamily:"inherit" ,fontSize:"30px"}}>
          <h1>user</h1>
          <h3 style={{paddingTop:"18px"}}>SignIn👤 </h3>
          <h3 style={{paddingTop:"18px"}}>Cart🛒</h3>
          <h3 style={{paddingTop:"18px"}}>My products ❤️</h3>
        </div>
      </div>
     
        <div style={{backgroundColor:"pink" , color:"#080101", marginTop:"20px", gap:"20px", padding:"10px",
           display:"flex", flexDirection:"row",justifyContent:"center",fontFamily:"cursive",fontSize:"30px"}}>
            
                        <h3>"WEL COME TO YOUR GLOW ZONE!"</h3>
           
           
        </div>


       
    </div>
  )
}
export default Navbar

