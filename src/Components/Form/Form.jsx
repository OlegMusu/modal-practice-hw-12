import { Component } from "react";
import "./Form.css";
import Button from "../Button/Button";

class Form extends Component {
  state = {
    name: "",
  };

  handleInputChange = (event) => {
    const { value } = event.target;
    this.setState({
      name: value,
    });
  };

  handleNameSubmit = (event) => {
    event.preventDefault()
    this.props.onInput(this.state.name)
    this.props.onClose()
  }

  render() {
    const { name } = this.state;

    return (
      <form onSubmit={this.handleNameSubmit} className="form-styled">
        <input
          onChange={this.handleInputChange}
          value={name}
          className="form-input"
          placeholder="enter name"
          type="text"
        />
        <button className="form-button" type="submit">send</button>
      </form>
    );
  }
}

export default Form;
