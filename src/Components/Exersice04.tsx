import React, { Component, type FormEvent } from "react";

type State = {
  progress: number;
  submitted: boolean;
};

export default class Exersice03 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      progress: 0,
      submitted: false,
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ progress: parseInt(e.target.value) });
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    this.setState({ submitted: true });
  };

  render() {
    return (
      <div style={{ margin: "20px" }}>
        <form onSubmit={this.handleSubmit}>
          <label>
            Tiến độ hoàn thành:{" "}
            {this.state.submitted ? this.state.progress + " %" : "%"}
          </label>
          <br />
          <input
            type="range"
            min="0"
            max="100"
            value={this.state.progress}
            onChange={this.handleChange}
          />
          <br />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
