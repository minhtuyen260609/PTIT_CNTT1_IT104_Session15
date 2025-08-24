import { Component } from "react";

interface CounterState {
  count: number;
}

class Coounter extends Component<Record<string,never>, CounterState> {
  state: CounterState = {
    count: 0
  };

  timerID: ReturnType<typeof setInterval> | undefined;

  componentDidMount() {
    this.timerID = setInterval(() => {
      this.setState((prevState) => ({
        count: prevState.count === 10 ? 0 : prevState.count + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timerID) {
      clearInterval(this.timerID);
    }
  }

  render() {
    return (
      <div>
        <h3>Giá trị Counter: {this.state.count}</h3>
      </div>
    );
  }
}

export default Coounter;