
import Card from './Card'

const CardList = ({ robots,searchField,fillColor,robotSelect }) => {

  return (
    <div className="roboContainer">

        {
            robots.filter( (robot) => robot.name.toLowerCase().includes(searchField || ''))
                .map((robot1) => <Card key={robot1.id} name={robot1.name} email={robot1.email} fillColor={fillColor} robotSelect={robotSelect}/>)
        }

    </div>
  );
};

export default CardList;