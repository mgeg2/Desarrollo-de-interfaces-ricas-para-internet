import ActivityItem from './ActivityItem';

const activities = [
  {
    name: 'Francisca',
    time: 'Hace una hora',
    description: 'Fui a comer con amigos',
  },
  {
    name: 'Paco',
    time: '10:00 am',
    description: 'Leí un artículo sobre tecnología',
  },
  {
    name: 'Quica',
    time: '10:00 am',
    description: 'Escribí notas sobre un proyecto importante',
  },
  {
    name: 'Curro',
    time: '2:21 pm',
    description: 'Preparé la presentación para la reunión de mañana',
  },
];

const Content = () => (
  <div className="content">
    <div className="line" aria-hidden="true"></div>
    {activities.map((activity) => (
      <ActivityItem key={activity.name} {...activity} />
    ))}
  </div>
);

export default Content;
