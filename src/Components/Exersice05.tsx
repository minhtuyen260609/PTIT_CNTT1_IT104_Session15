import { Component } from "react";
import "./Exersice05.css";
import StudentManager_b5 from "./StudentManager_b5";
import Filter_b5 from "./Filter_b5";
import StudentTable_b5, { type Student } from "./StudentTable_b5";
import Pagination_b5 from "./Pagination_b5";

export default class Exersice05 extends Component {
  render() {
    // dữ liệu mẫu đúng như hình
    const students: Student[] = [
      {
        code: "SV001",
        name: "Nguyễn Văn A",
        dob: "21/12/2023",
        email: "nva@gmail.com",
        active: true,
      },
      {
        code: "SV002",
        name: "Nguyễn Thị B",
        dob: "21/11/2022",
        email: "ntb@gmail.com",
        active: false,
      },
    ];

    return (
      <div className="ex05-container">
        <StudentManager_b5 />
        <Filter_b5 />
        <StudentTable_b5 students={students} />
        <Pagination_b5 />
      </div>
    );
  }
}
