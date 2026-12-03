

let countries = [
    {name: "Sweden", capital: "Stockholm", population: 10.5},
    {name: "Norway", capital: "Oslo", population: 5.4},
    {name: "Finland", capital: "Helsinki", population: 5.5},
    {name: "Denmark", capital: "Copenhagen", population: 5.8},
    {name: "Iceland", capital: "Reykjavik", population: 0.3}

];


function CountryList(){
    return (
        <>
            <table className="table">
                <thead>
                    <tr>
                        <th><b>Country</b></th>
                        <th><b>Capital</b></th>
                        <th><b>Population</b></th>
                    </tr>
                </thead>
                <tbody>
                    {countries.map((country) => (
                        <tr>
                            <td>{country.name}</td>
                            <td>{country.capital}</td>
                            <td>{country.population} million</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );

}

export default CountryList