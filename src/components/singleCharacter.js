import { useEffect, useState } from "react";
import { fetchCharacterById } from "../api/rickMortyService";

const SingleCharacter = ({ id, onClose }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await fetchCharacterById(id);
        setData(res.data);
      } catch (err) {
        alert("failed to fetch");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  return (
    <div style={modalStyle}>
      <div style={cardStyle}>
        <button style={{ float: "rght" }} onClick={onClose}>
          X
        </button>

        {loading ? (
          <p>loading...</p>
        ) : (
          <>
            <h3>{data?.name}</h3>
            <h3>{data?.name}</h3>
            <h3>origin: {data?.origin.name}</h3>
          </>
        )}
      </div>
    </div>
  );
};

export default SingleCharacter

const modalStyle = {
  position: "fixed",
  inset: 0,
  background: "#00000030",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const cardStyle = {
  background: "#fff",
  padding: 20,
  width: 300,
  borderRadius: "5px",
};
