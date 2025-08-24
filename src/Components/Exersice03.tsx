import { Component, type ChangeEvent, type FormEvent } from "react";

type State = {
  birthday: string;
  submittedBirthday: string;
};

export default class Exersice03 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = { birthday: "", submittedBirthday: "" };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ birthday: e.target.value });
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    this.setState({ submittedBirthday: this.state.birthday });
  };

  render() {
    const { birthday, submittedBirthday } = this.state;

    return (
      <div>
          <h4 style={{ marginBottom: 16 }}>
            Ngày sinh: {submittedBirthday}
          </h4>
        <form onSubmit={this.handleSubmit}>
          <input
            type="date"
            id="birthday"
            name="birthday"
            value={birthday}
            onChange={this.handleChange}
            required
          />
          <br /><br />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
