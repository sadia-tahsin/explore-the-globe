import { useState } from 'react';
import './Country.css'

const Country = ({country}) => {
    const [visited, setVisited] = useState(false);
    const handleClick = () => {
        setVisited(!visited);
    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
           <img src={country.flags.flags.png} alt='flags' className='h-16'></img> 
            <h3>{country.name.common}</h3>
            <h5>{country.capital.capital[0]}</h5>
            <button onClick={handleClick}>
                {
                    visited ? "Visited" : "Not Visited"
                }
            </button>
        </div>
    );
};

export default Country;