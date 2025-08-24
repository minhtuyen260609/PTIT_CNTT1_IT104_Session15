import { Component, type ChangeEvent, type FormEvent } from "react";

type State = {
  email: string;
  submittedEmail: string;
};

export default class Exersice01 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      email: "",
      submittedEmail: ""
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ email: e.target.value });
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    this.setState({ submittedEmail: this.state.email });
  };

  render() {
    return (
      <div>
        <h3>Form</h3>
        <form onSubmit={this.handleSubmit}>
          <label htmlFor="email">Email</label><br />
          <input
            type="email"
            id="email"
            name="email"
            value={this.state.email}
            onChange={this.handleChange}
            required
          />
          <button type="submit">Submit</button>
        </form>

        {this.state.submittedEmail && (
          <p>{`{ email: '${this.state.submittedEmail}' }`}</p>
        )}
      </div>
    );
  }
}
