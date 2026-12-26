import Content from './components/Content';
import Header from './components/Header';

const TaskLogging = () => (
  <section className="notificationsFrame" aria-label="Registro de tareas">
    <div className="panel">
      <Header title="Registro de tareas" />
      <Content />
    </div>
  </section>
);

export default TaskLogging;
