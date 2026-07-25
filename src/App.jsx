import Header from './components/Header';
import AssignmentCard from './components/AssignmentCard';
import Footer from './components/Footer';
import { getAssignments } from './data/assignments';

function App() {
  const assignments = getAssignments();

  return (
    <div className="app">
      <Header />
      <main className="main">
        <div className="section-title">
          Asignaciones del Curso
        </div>
        {assignments.map((assignment, index) => (
          <AssignmentCard
            key={assignment.id}
            assignment={assignment}
            index={index}
          />
        ))}
      </main>
      <Footer />
    </div>
  );
}

export default App;
