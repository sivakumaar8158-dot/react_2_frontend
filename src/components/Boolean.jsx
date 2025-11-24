import image from '../assets/Images/geetha govindamh.webp';
import rashmikaimage from '../assets/Images/rashmika.jpg';
import posterimage from '../assets/Images/poster.webp';
import vijayimage from '../assets/Images/vijay-deverakonda.jpg';

const Boolean = ()=>{

  const on = true;
  const off = false;
  const value = null;

  const movieTicketDetails = [
    {moviename:"Geetha Govindam",time:"2pm to 5pm",location:"Babu Theater"},
    {moviename:"Geetha Govindam",time:"1pm to 4pm",location:"Kanthikeyan Cinemas"},
    {moviename:"Geetha Govindam",time:"9pm to 11pm",location:"Aruna Cinemas"}
  ];

  
  const heroname = `Vijay Devarangonda`;
  const heroinename = `Rashmika Mandhana`;

  const datas = {moviename:"Geetha Govindam",heroname:"Vijay Devarangonda",heroinename:"Rashmika Mandhana",year:"2018"};

  const para = `Geetha Govindam is a Telugu romantic-comedy film that follows the story of Vijay Govind, a sincere and innocent young lecturer who dreams of finding true love and settling down`;

  return(
    <>
      {on ? (
        <section>
          <div className="ternary">
            <img src={image} alt="banner" />
          </div>
        </section>
      ) : (
        <p>{`The image is not available`}</p>
      )}

      {value ?? (
        <section>
          <div className='nullish'>
            <p>{`${para}`}</p>
          </div>
        </section>
      )}

      {on && (
        <section>
          <div className='optional'>
            <img src={rashmikaimage} alt="" />
            <img src={posterimage} alt="" />
            <img src={vijayimage} alt="" />
          </div>
        </section>
      )}

      <section style={{marginTop:"20px",display:"flex",justifyContent:"center",alignItems:"center"}}>
        <div className='box'>
          <h1>{datas.moviename}</h1>
          <p>{datas.heroname}</p>
          <h3>{datas.heroinename}</h3>
          <h5>{datas.year}</h5>
        </div>
      </section>

      <div className='ticketmain'>
        {movieTicketDetails.map((e,i)=>(
          <div className='ticket_details' key={i}>
            <div className='ticket_booking'>
              <h1>Movie Name: {e.moviename}</h1>
              <p>Location:{e.location}</p>
              <p>Show Time:{e.time}</p>
              <button>Book Now</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
export default Boolean;