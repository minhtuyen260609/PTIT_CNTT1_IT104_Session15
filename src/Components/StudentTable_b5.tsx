import { Component } from "react";

export type Student = {
  code: string;
  name: string;
  dob: string;   // dd/mm/yyyy
  email: string;
  active: boolean;
};

type Props = {
  students: Student[];
};

export default class StudentTable_b5 extends Component<Props> {
  render() {
    const { students } = this.props;

    return (
      <table className="ex05-table">
        <thead>
          <tr>
            <th>STT</th>
            <th>Mã sinh viên</th>
            <th>Tên sinh viên</th>
            <th>Ngày sinh</th>
            <th>Email</th>
            <th>Trạng thái</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, idx) => (
            <tr key={s.code}>
              <td>{idx + 1}</td>
              <td>{s.code}</td>
              <td>{s.name}</td>
              <td>{s.dob}</td>
              <td>{s.email}</td>
              <td>
                <span
                  className={
                    "ex05-badge " + (s.active ? "is-active" : "is-inactive")
                  }
                >
                  {s.active ? "đang hoạt động" : "ngừng hoạt động"}
                </span>
              </td>
              <td className="ex05-actions">
                <span className="chip chip-purple">Chặn</span>
                <span className="chip chip-orange">Sửa</span>
                <span className="chip chip-red">Xóa</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
}
