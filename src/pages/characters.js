import { useCallback, useEffect, useState } from "react";
import { fetchCharacters } from "../api/rickMortyService";
import { debounce } from "../utils/debouse";
import SingleCharacter from "../components/singleCharacter";

export function List() {
  const [data, setData] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [species, setSpecies] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetchCharacters({ name, status, species, page });
      setData(res.data.results);
      setTotalPages(res.data.info.pages);
      console.log("res", res.data.results);
    } catch (err) {
      console.log("err", err);
    } finally {
      setLoading(false);
    }
  }, [name, status, species, page]);

  const deboucedFetch = useCallback(debounce(fetchData, 500), [fetchData]);

  useEffect(() => {
    deboucedFetch();
    return deboucedFetch.cancel
  }, [deboucedFetch]);

  return (
    <div>
        <h2>Characters</h2>

        {/* Filters */}
<div>
    <input placeholder="Search name..." value={name} onChange={(e)=>{
        setPage(1)
        setName(e.target.value)
    }}/>
</div>

<div>
    <input placeholder="Search Status..." value={status} onChange={(e)=>{
        setPage(1)
        setStatus(e.target.value)
    }}/>
</div>

<div>
    <input placeholder="Search Species..." value={species} onChange={(e)=>{
        setPage(1)
        setSpecies(e.target.value)
    }}/>
</div>

        {/* Fetching logic */}
      {loading ? (
        <p>loading...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Status</th>
              <th>Species</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={"4"}> No data found</td>
              </tr>
            ) : (
              data.map((item) => (
                <tr style={{cursor:"pointer"}} onClick={()=> setSelectedId(item.id)} key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.status}</td>
                  <td>{item.species}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

      <div>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          {" "}
          Prev
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          {" "}
          Next
        </button>
      </div>

      {selectedId && <SingleCharacter id= {selectedId} onClose={()=> setSelectedId(null)}/>}
    </div>
  );
}
