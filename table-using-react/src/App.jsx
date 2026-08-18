import React from "react";
import { students } from "./data";
import Counter from "./counter";

// function App() {
//   return (
//     <table border="1">
//       <thead>
//         <tr>
//           <th>Name</th>
//           <th>Course</th>
//           <th>Marks</th>
//           <th>Attendance</th>
//           <th>Final Status</th>
//         </tr>
//       </thead>
//       <tbody>
//         {students.map((student) => {
//           let status= "";
//           if(student.marks <50 ){
//             status= "Fail";
//           }
//           else if(student.marks>50 && student.attendance>60){
//             status= "Pass"
//           }
//           else{
//             status= "short attendance";
//           }
//           return (
//             <tr key={student.id}>
//               <td>{student.name}</td>
//               <td>{student.course}</td>
//               <td>{student.marks}</td>
//               <td>{student.attendance}%</td>
//               <td>{status}</td>
//             </tr>
//           );
//         })}
//       </tbody>
//     </table>
//   );
// }
function App() {
  return (
    <div>
      <Counter />
    </div>
  );
}



export default App;