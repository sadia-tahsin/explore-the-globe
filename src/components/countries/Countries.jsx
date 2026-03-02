import  {use } from 'react';
import Country from '../Country/Country';
import './Countries.css'
const Countries = ({promiseOfCountry}) => {
    const countriesData = use(promiseOfCountry);

    console.log(countriesData)
    return (
        <div className='countries'>
           {
            countriesData.countries.map(country => 
            <Country country={country} key={country.cca3.cca3}>
            </Country>)
           }
            
        </div>
    );
};

export default Countries;