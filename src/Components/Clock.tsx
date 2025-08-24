import { Component } from "react";

class Clock extends Component {
  state = {
    time: new Date()
  };

  timerID: ReturnType<typeof setInterval> | undefined;

  componentDidMount() {
    this.timerID = setInterval(() => {
      this.setState({ time: new Date() });
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timerID) {
      clearInterval(this.timerID);
    }
  }

  render() {
    const { time } = this.state;
    const hours = String(time.getHours()).padStart(2, "0");
    const minutes = String(time.getMinutes()).padStart(2, "0");
    const seconds = String(time.getSeconds()).padStart(2, "0");

    return (
      <div>
        <h3>
          Thời gian hiện tại: {hours} : {minutes} : {seconds}
        </h3>
      </div>
    );
  }
}

export default Clock;