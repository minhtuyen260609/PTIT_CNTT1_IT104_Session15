import { Component } from "react";

export default class Filter_b5 extends Component {
  render() {
    return (
      <div className="ex05-filter">
        <select className="ex05-select">
          <option>Sắp xếp theo tuổi</option>
          <option>Tuổi tăng dần</option>
          <option>Tuổi giảm dần</option>
        </select>

        <input
          className="ex05-search"
          type="text"
          placeholder="Tìm kiếm từ khóa theo tên hoặc email"
        />
      </div>
    );
  }
}
