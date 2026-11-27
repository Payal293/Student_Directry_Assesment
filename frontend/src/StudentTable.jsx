function StudentTable ({students}) {
   return (
    <div>
     <h2> student List </h2> 
     <table border = "1" cellPadding = "10" >
     <thead>
     <tr>
     <th>Name</th>
     <th>Email </th>
     <th>Marks </th>
     <th>Status </th>
     </tr>
     </thead>
     <tbody>
    {students.map((student) =>(
        <tr key={student.id}>
        <td>{student.name}</td>
        <td>{student.email}</td>
        <td>{student.marks}</td>
        <td>{student.status}</td>
        </tr>
     ))}
     </tbody>
     </table>
    </div>
   );
}

export default StudentTable; 