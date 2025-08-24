import { Component, type ChangeEvent, type FormEvent } from "react";

type State = {
  color: string;
  submittedColor: string;
};

export default class Exersice02 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      color: "#000000",
      submittedColor: ""
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ color: e.target.value });
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    this.setState({ submittedColor: this.state.color });
  };

  render() {
    return (
      <div>
        <h2>
          Color: {this.state.submittedColor ? this.state.submittedColor : ""}
        </h2>

        <h3>Form</h3>
        <form onSubmit={this.handleSubmit}>
          <label htmlFor="color">Màu sắc</label><br />
          <input
            type="color"
            id="color"
            name="color"
            value={this.state.color}
            onChange={this.handleChange}
          />
          <br /><br />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
