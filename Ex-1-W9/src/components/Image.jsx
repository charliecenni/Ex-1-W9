import { Component } from "react";

class Image extends Component{
    render(){
        return(
            <>
            <img 
            src={this.props.imageSrc}
            alt={this.props.altDesc}
            className="img"
            />
            <button>Sono un bottone collegato alle immagini</button>
            </>
        );
       
    }

}

export default Image;