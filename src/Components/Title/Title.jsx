import { Component } from "react";

class Title extends Component{
    render() {
        return(
            <>
                <p>
                    Hello, 
                    <span> {this.props.userName}</span>
                </p>
            </>
        )
    }
}

export default Title