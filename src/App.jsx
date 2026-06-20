import { Component } from "react";
import Button from "./Components/Button/Button";
import Modal from "./Components/Modal/Modal";
import Form from "./Components/Form/Form";
import Title from "./Components/Title/Title";
import "./App.css";

class App extends Component {
  state = {
    isModal: false,
    userName: "Stanger",
  };

  handleToggleModal = () => {
    this.setState((prev) => ({ isModal: !prev.isModal }));
  };

  handleInputName = (name) => {
    this.setState({
      userName: name
    })
  }

  render() {
    const { isModal, userName } = this.state;
    console.log(this.state.userName);

    return (
      <>
        <Title userName={userName} />
        <Button onClick={this.handleToggleModal} text="open modal" />
        {isModal && (
          <Modal onClose={this.handleToggleModal}>
            <Form onInput={this.handleInputName} onClose={this.handleToggleModal} />
          </Modal>
        )}
      </>
    );
  }
}

export default App;
