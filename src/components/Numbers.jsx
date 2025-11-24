const Numbers = () => {
  const table = [];

  for (let i = 1; i <= 10; i++) {
    table.push(
      <p key={i}>
        {i} x 5 = {i * 5}
      </p>
    );
  }

  return (
    <>
    <div style={{justifyContent:"center",alignItems:"center",display:"flex"}}>
    <div style={{backgroundColor:"blue",color:"white", width:"350px",display:"flex",flexDirection:"column", justifyContent:"center", alignItems:"center",  }}>
      <h2>Multiplication Table of 5</h2>
      {table}
    </div>
    </div>
    </>
  );
};

export default Numbers;
