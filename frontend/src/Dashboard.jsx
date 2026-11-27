function Dashboard({totalStudents, activeStudents}) {
    return (
        
    <div>
         <div>
    <h3>Total Students </h3>
    <h2>{totalStudents}</h2>
    </div>
    <div>
    <h3>Active Students </h3>
    <h2>{activeStudents}</h2>
    </div>
    </div>
    );
}

export default Dashboard;

