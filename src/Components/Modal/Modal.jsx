import { Component } from "react";
import "./Modal.css";
import { createPortal } from "react-dom";

const modalRoot = document.getElementById("root-modal");

class Modal extends Component {
  componentDidMount() {
    window.addEventListener("keydown", this.handleEscClose)
  }

  componentWillUnmount() {
    window.removeEventListener("keydown", this.handleEscClose)
  }

  handleEscClose = (event) => {
    if (event.code === "Escape") {
        this.props.onClose();
        console.log(this.props);
    }
  }

  handleBackdropClick = (event) => {
    if(event.target === event.currentTarget) {
        this.props.onClose();
    }
  }

  render() {
    const { children, onClose } = this.props;

    return createPortal(
      <div onClick={this.handleBackdropClick} className="backdrop">
        <div className="modal">
          <button onClick={onClose} className="close-button" type="button">
            X
          </button>
          {children}
        </div>
      </div>,
      modalRoot,
    );
  }
}

export default Modal;
