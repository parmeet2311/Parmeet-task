import { useCallback, useEffect, useState } from "react";
import { fetchLocations } from "../api/rickMortyService";
import { debounce } from "../utils/debouse";

export function Locations() {
  const [data, setData] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetchLocations({ page });
      setData(res.data.results);
      setTotalPages(res.data.info.pages);
      console.log("res", res.data.results);
    } catch (err) {
      console.log("err", err);
    } finally {
      setLoading(false);
    }
  }, [page]);

  const deboucedFetch = useCallback(debounce(fetchData, 500), [fetchData]);

  useEffect(() => {
    deboucedFetch();
    return deboucedFetch.cancel
  }, [deboucedFetch]);

  return (
    <div>
        <h2>Locations</h2>

        {/* Filters */}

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
              <th>Type</th>
             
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
                  <td>{item.type}</td>
                 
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
    </div>
  );
}
