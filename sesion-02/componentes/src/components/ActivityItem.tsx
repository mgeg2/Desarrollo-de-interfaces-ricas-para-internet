type ActivityItemProps = {
  name: string;
  time: string;
  description: string;
};

const ActivityItem = ({ name, time, description }: ActivityItemProps) => (
  <article className="item">
    <div className="avatar">
      <img alt={name} src={`/images/${name.toLowerCase()}.jpg`} />
    </div>
    <span className="time">{time}</span>
    <p>{description}</p>
  </article>
);

export default ActivityItem;
