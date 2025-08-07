import { useCallback, useEffect, useState } from 'react';

function App() {
  const [length, setlength] = useState(8);
  const [allownumber, setallownumber] = useState(false);
  const [allowchar, setallowchar] = useState(false);
  const [password, setpassword] = useState("");

  const passwordgenerator = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (allownumber) str += "0123456789";
    if (allowchar) str += "!@#$%^&*-_+=[]{}~`";

    let pass = "";
    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * str.length);
      pass += str.charAt(index);
    }

    setpassword(pass);
  }, [length, allowchar, allownumber]);

  useEffect(() => {
    passwordgenerator();
  }, [passwordgenerator]);
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
  }, []);
  

  return (
    <>
      <div style={{
        background: "black", width: "100%", height: "100vh",
        display: "flex", justifyContent: "center", alignItems: "center"
      }}>
        <div style={{ background: "grey", width: "500px", padding: "20px" }}>
          <div>
            <input type="text" value={password} readOnly style={{ width: "80%" }} />
            <button
              onClick={() => {
                navigator.clipboard.writeText(password);
              }}
            >
              Copy
            </button>
          </div>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <label>Length ({length})</label>
              <input
                type="range"
                min={6}
                max={99}
                value={length}
                onChange={(e) => setlength(Number(e.target.value))}
              />
            </div>

            <div style={{ display: "flex", alignItems: "center" }}>
              <input
                type="checkbox"
                checked={allownumber}
                onChange={(e) => setallownumber(e.target.checked)}
              />
              <label>Number</label>
            </div>

            <div style={{ display: "flex", alignItems: "center" }}>
              <input
                type="checkbox"
                checked={allowchar}
                onChange={(e) => setallowchar(e.target.checked)}
              />
              <label>Special Char</label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
