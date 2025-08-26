import React, { useState } from "react";

export default class Calculator extends React.Component {

  constructor(props){
    super(props);
    this.state = {
      input: "",
      result: 0
    };
  }

  calc(input) {
    try {
      if (input == "") return 0;
      return eval(input.replace(/×/g, "*").replaceAll(/÷/g, "/"));
    }
    catch {
      return 0;
    }
  }

  appendDigit(digit) {
    this.setState(prevState => {
      return {
        input: prevState.input + digit,
        result: this.calc(prevState.input + digit)
      }
    });
  }

  appendOperator(op) {
    this.setState(prevState => {
      return {
        input: prevState.input + op,
        result: prevState.result
      }
    });
  }

  clearOutput() {
    this.setState({
      input: "",
      result: 0
    });
  }

  deleteLastSymbol() {
    this.setState(prevState => {
      return {
        input: prevState.input.slice(0, -1),
        result: this.calc(prevState.input.slice(0, -1))
      }
    });
  }

  calculate() {
    this.setState(prevState => {
      return {
        input: String(this.calc(prevState.input)),
        result: this.calc(prevState.input)
      }
    });
  }

  makeNumBtn(content) {
    return <button className="numBtn" onClick={() => this.appendDigit(content)}>{content}</button>
  }

  makeOpBtn(content) {
    return (
      <button className="opBtn" onClick={() => this.appendOperator(content)}>{content}</button>
    )
  }

  render() {
    return (
      <div className="calculator">
        <div className="display">
          <div>{this.state.result}</div>
          <div>{this.state.input}</div>
        </div>
        <div className="keyboard">
          <button className="clear" onClick={() => this.clearOutput()}>C</button>
          <button className="delete" onClick={() => this.deleteLastSymbol()}>DEL</button>
          {this.makeOpBtn("%")}
          {this.makeOpBtn("÷")}
          {this.makeNumBtn(7)}
          {this.makeNumBtn(8)}
          {this.makeNumBtn(9)}
          {this.makeOpBtn("×")}
          {this.makeNumBtn(4)}
          {this.makeNumBtn(5)}
          {this.makeNumBtn(6)}
          {this.makeOpBtn("-")}
          {this.makeNumBtn(1)}
          {this.makeNumBtn(2)}
          {this.makeNumBtn(3)}
          {this.makeOpBtn("+")}
          {this.makeNumBtn(0)}
          {this.makeNumBtn(".")}
          <button className="equals" onClick={() => this.calculate()}>=</button>
        </div>
      </div>
    )
  }
}