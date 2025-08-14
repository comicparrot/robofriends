import 'tachyons';

const Card = (props) => {
    const {name,email,fillColor,robotSelect} = props;

    return( 

        <div className='tc dib br3 pa3 ma2 grow bw2 shadow-5' style={{backgroundColor:fillColor}}>

            <img src={`https://robohash.org/${robotSelect+name}?200x200`} alt='robots'/>
            <div>
                <h2>{name}</h2>
                <p>{email}</p>
            </div>    
        </div>
    );
}

export default Card;
