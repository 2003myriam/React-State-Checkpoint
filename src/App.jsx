
import React from 'react';
import './App.css'

class App extends React.Component{
  state ={ 
    fullName:"",
    bio:"",
    profession:"",
    montre:false,
  };
  handleClick=()=>
  {
    this.setState({
    fullName:"Myriam",
    bio:"hey",
    profession:"ok",
     montre: !this.state.montre
    })
   }
  
render() {
  
    if (!this.state.montre) {
      return (
        <>
          <button onClick={this.handleClick}>Show Profile</button>
        </>
      );
    }

    
    return (
      <>
        <h1>Nom: {this.state.fullName}</h1>
        <p>Bio : {this.state.bio}</p>
        <h2>Profession : {this.state.profession}</h2>
        <button onClick={this.handleClick}>Hide Profile</button>
      </>
    );
  }
 
}
 


export default App
