export default function OwnerPage() {
  return (
    <div className="owner-page">
      <h1 className="owner-title" style={{ color: "gray" }}>
        11_Kasidate (Ong/อ๋อง) - JSD12
      </h1>

      {/* Picture placeholder with X cross lines */}
      {/* <div className="owner-picture">
        <svg
          className="picture-x"
          viewBox="0 0 220 180"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            x1="0"
            y1="0"
            x2="220"
            y2="180"
            stroke="#c8c3bb"
            strokeWidth="1.5"
          />
          <line
            x1="220"
            y1="0"
            x2="0"
            y2="180"
            stroke="#c8c3bb"
            strokeWidth="1.5"
          />
        </svg>
        <span className="picture-label">picture</span>
      </div> */}

      <img
        src="https://i0.wp.com/midwestfilmjournal.com/wp-content/uploads/2018/01/JohnnyEnglish.jpg?fit=800%2C450&ssl=1"
        alt="Johnny English"
        style={{
          width: "600px",
          height: "480px",
          objectFit: "cover",
          border: "1.5px solid #1a1a1a",
          display: "block",
          margin: "0 auto 32px",
        }}
      />

      <div>
        <p className="bio-title">Short Biography:</p>
        <p className="bio-text">
          Life is simple. So,enjoy your life. Be smile and do not stop learning.
        </p>
      </div>
    </div>
  );
}
