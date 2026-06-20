import { Component } from "react";
import './Button.css'

class Button extends Component {
    render() {

        return(
            <button onClick={this.props.onClick} type="button">{this.props.text}</button>
        )
    }
}

export default Button