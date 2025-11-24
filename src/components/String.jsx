
const String = ()=>{
  const moviename = "Geetha Govindam";
  const year = 2018;
  const aboutmovie = "Geetha Govindam is a Telugu romantic-comedy film that follows the story of Vijay Govind, a sincere and innocent young lecturer who dreams of finding true love and settling down. His life takes an unexpected turn when he meets Geetha, a confident and straightforward woman he instantly falls for";
  const movieabout = "However, a misunderstanding during their first encounter makes Geetha develop a strong dislike toward him. Despite Vijay’s attempts to prove his innocence, she refuses to trust him. Fate brings them together again when their families become connected through a marriage alliance, forcing them to spend more time with each other. As Geetha gradually understands Vijay’s genuine character and good heart, her perspective changes, and their relationship slowly transforms into love. The film beautifully blends humor, emotions, misunderstandings, and family values, creating a heartwarming story about patience, trust, and true love";

  return(
    <>
      <div className="movie">
        <div className="aboutmovie">
          <h1>{moviename} {year}</h1>
          <p>{aboutmovie}</p>
        </div>
      </div>

      <div className="movie">
        <div className="aboutmovie">
          <h1>{moviename} {year}</h1>
          <p>{movieabout}</p>
        </div>
      </div>
    </>
  );
};
export default String;
