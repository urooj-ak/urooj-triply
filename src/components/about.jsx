import countryFacts from "../api/countryData.json";

export const About = () => {
  return (
    <section className="section-about">
      <h1>Your Gateway To Global Adventure</h1>

      <div className="gradient-cards">
        {countryFacts.map(
          ({ id, pic, countryName, capital, population, interestingFact }) => (
            <div className="card" key={id}>
              
              <img
                src={pic}
                alt={countryName}
                className="country-image"
              />

              <div className="container bg-blue-box">
                <p className="card-title">{countryName}</p>

                <p>
                  <span className="card-description">Capital:</span> {capital}
                </p>

                <p>
                  <span className="population">Population:</span> {population}
                </p>

                <p>
                  <span className="interesting-fact">Interesting fact:</span>{" "}
                  {interestingFact}
                </p>
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
};
