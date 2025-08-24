import { Component } from "react";

export default class Pagination_b5 extends Component {
  render() {
    return (
      <div className="ex05-pagination">
        <button className="page-btn">&laquo;</button>
        <button className="page-btn is-active">1</button>
        <button className="page-btn">2</button>
        <button className="page-btn">3</button>
        <button className="page-btn">4</button>
        <button className="page-btn">&raquo;</button>
      </div>
    );
  }
}
