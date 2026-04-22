import Star from './Star';

type StarsProps = {
  count: number;
};

const Stars = ({ count }: StarsProps) => {
  const isValidNumber = !Number.isNaN(count) && count >= 1 && count <= 5;

  return isValidNumber ? (
    <ul className="card-body-stars u-clearfix">
      {Array.from({ length: count }, (_, index) => (
        <Star key={index} />
      ))}
    </ul>
  ) : (
    <span>count is not a number or count not in range 1-5</span>
  );
};

export default Stars;
